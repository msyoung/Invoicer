import React, { useState } from 'react';
import { 
  ArrowLeft, 
  MoreVertical, 
  Receipt, 
  Mail, 
  MessageSquare, 
  Send,
  CheckCircle2,
  CreditCard,
  Loader2
} from 'lucide-react';
import { cn, formatCurrency } from '../lib/utils';
import { motion } from 'motion/react';

interface InvoiceDetailProps {
  onBack: () => void;
}

export default function InvoiceDetail({ onBack }: InvoiceDetailProps) {
  const [isPaying, setIsPaying] = useState(false);

  // Mock data for the current detail view
  const invoiceData = {
    id: "1024",
    amount: 7763.35,
    clientName: "Northwest Strategic Partners"
  };

  const handlePayment = async () => {
    setIsPaying(true);
    try {
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          invoiceId: invoiceData.id,
          amount: invoiceData.amount,
          clientName: invoiceData.clientName
        }),
      });

      const session = await response.json();
      if (session.url) {
        window.location.href = session.url;
      } else {
        throw new Error(session.error || 'Failed to create payment session');
      }
    } catch (error) {
      console.error('Payment Error:', error);
      alert('Unable to initiate settlement. Please verify configuration.');
    } finally {
      setIsPaying(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <header className="bg-background sticky top-0 z-50 border-b border-primary flex justify-between items-center w-full px-12 h-20">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="hover:opacity-70 transition-opacity p-2 flex items-center justify-center">
            <ArrowLeft className="w-6 h-6 text-primary" />
          </button>
          <h1 className="text-xl font-bold tracking-tighter uppercase italic text-primary">Invoice #1024</h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="hover:opacity-70 transition-opacity p-2 flex items-center justify-center border border-primary">
            <MoreVertical className="w-6 h-6 text-primary" />
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 md:px-12 pt-10 pb-40 space-y-12 w-full">
        {/* Client Card */}
        <section className="bg-background border border-primary p-6 md:p-10 shadow-none">
          <div className="flex flex-col md:flex-row items-start justify-between mb-8 gap-6 md:gap-0">
            <div>
              <span className="inline-flex items-center border border-secondary px-6 py-2 text-[9px] font-bold uppercase tracking-[0.3em] text-secondary mb-6 italic">
                Derived from Proposal #782
              </span>
              <h2 className="text-xl font-serif italic text-primary mb-2">Recipient Entity</h2>
            </div>
            <div className="w-16 h-16 md:w-20 md:h-20 border border-primary bg-[#D9D5CF] flex items-center justify-center overflow-hidden">
               <Receipt className="w-8 h-8 md:w-10 md:h-10 text-primary/10" strokeWidth={0.5} />
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-2xl font-serif italic text-on-surface leading-none tracking-tighter">Northwest Strategic Partners</p>
            <p className="text-[10px] uppercase font-bold text-primary tracking-[0.2em] opacity-40 italic">Attn: James Henderson</p>
            <p className="text-[10px] uppercase font-bold text-primary tracking-[0.1em] mt-4">4820 Skyline Dr, Seattle, WA 98101</p>
            <p className="text-[10px] font-bold text-secondary tracking-widest uppercase border-b border-secondary inline-block pb-1">james.h@nwstrategic.com</p>
          </div>
        </section>

        {/* Services Card */}
        <section className="bg-background border border-primary overflow-hidden shadow-none">
          <div className="p-10 border-b border-primary flex justify-between items-center bg-[#D9D5CF]/30">
            <h2 className="text-xl font-serif italic text-primary">Statement of Logistics</h2>
            <Receipt className="w-5 h-5 text-primary" />
          </div>
          <div className="divide-y divide-primary/10">
            <div className="p-10 flex justify-between items-start group hover:bg-primary/5 transition-colors">
              <div className="space-y-2">
                <p className="text-lg font-serif italic">Strategic Brand Audit</p>
                <p className="text-[10px] uppercase font-bold text-primary/40 leading-relaxed max-w-[240px]">Comprehensive analysis of current brand positioning and semantic alignment.</p>
                <p className="text-[9px] font-bold text-primary uppercase tracking-[0.2em]">15.0 units × $175.00/unit</p>
              </div>
              <div className="flex flex-col items-center justify-center">
                <p className="text-lg font-serif italic text-primary tracking-tighter">{formatCurrency(2625.00)}</p>
              </div>
            </div>
            <div className="p-10 flex justify-between items-start group hover:bg-primary/5 transition-colors">
              <div className="space-y-2">
                <p className="text-lg font-serif italic">Digital Assets Design</p>
                <p className="text-[10px] uppercase font-bold text-primary/40 leading-relaxed max-w-[240px]">Custom iconography and high-fidelity archival components.</p>
                <p className="text-[9px] font-bold text-primary uppercase tracking-[0.2em]">22.0 units × $150.00/unit</p>
              </div>
              <div className="flex flex-col items-center justify-center">
                <p className="text-lg font-serif italic text-primary tracking-tighter">{formatCurrency(3300.00)}</p>
              </div>
            </div>
            <div className="p-10 flex justify-between items-start group hover:bg-primary/5 transition-colors">
              <div className="space-y-2">
                <p className="text-lg font-serif italic">Marketing Automation</p>
                <p className="text-[10px] uppercase font-bold text-primary/40 leading-relaxed max-w-[240px]">Configuration of lead nurturing non-linear workflows.</p>
                <p className="text-[9px] font-bold text-primary uppercase tracking-[0.2em]">Flat Artifact Fee</p>
              </div>
              <div className="flex flex-col items-center justify-center">
                <p className="text-lg font-serif italic text-primary tracking-tighter">{formatCurrency(1250.00)}</p>
              </div>
            </div>
          </div>
          <div className="bg-[#D9D5CF]/10 p-10 flex flex-col gap-4">
            <div className="flex flex-col items-center justify-center text-[10px] text-primary/40 font-bold uppercase tracking-[0.3em] gap-1">
              <p>Cumulative Subtotal</p>
              <p>$7,175.00</p>
            </div>
            <div className="flex flex-col items-center justify-center text-[10px] text-primary/40 font-bold uppercase tracking-[0.3em] gap-1">
              <p>Indexed Tax (8.2%)</p>
              <p>$588.35</p>
            </div>
            <div className="flex flex-col items-center justify-center pt-6 border-t border-primary w-full">
              <p className="text-[10px] font-bold text-primary uppercase tracking-[0.5em] mb-2">Total Settlement</p>
              <p className="text-3xl font-serif italic text-secondary tracking-tighter">$7,763.35</p>
            </div>
          </div>
        </section>

        {/* Actions Card */}
        <section className="bg-background border border-primary p-10 shadow-none">
          <div className="flex items-center gap-3 mb-10 border-b border-primary/10 pb-4">
            <Send className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-serif italic text-primary">Transmission Logistics</h2>
          </div>
          <div className="flex flex-col gap-6">
            <button 
              onClick={handlePayment}
              disabled={isPaying}
              className="flex items-center justify-center gap-4 h-20 bg-secondary text-white font-bold text-[10px] uppercase tracking-[0.4em] hover:opacity-90 transition-all shadow-[8px_8px_0px_0px_rgba(18,18,18,0.1)] active:translate-x-1 active:translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              {isPaying ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <CreditCard className="w-5 h-5 group-hover:scale-110 transition-transform" />
              )}
              Direct Settlement (Stripe)
            </button>
            <button className="flex items-center justify-center gap-4 h-16 bg-primary text-on-primary font-bold text-[10px] uppercase tracking-[0.4em] hover:bg-secondary transition-all shadow-[6px_6px_0px_0px_rgba(18,18,18,0.1)]">
              <Mail className="w-4 h-4" />
              Direct Transmission
            </button>
            <div className="grid grid-cols-2 gap-6">
              <button className="flex items-center justify-center gap-4 h-16 border border-primary text-primary font-bold text-[10px] uppercase tracking-[0.4em] hover:bg-primary hover:text-on-primary transition-all shadow-[4px_4px_0px_0px_rgba(18,18,18,0.1)]">
                <MessageSquare className="w-4 h-4" />
                Text Msg
              </button>
              <button className="flex items-center justify-center gap-4 h-16 border border-primary bg-[#D9D5CF]/20 text-primary font-bold text-[10px] uppercase tracking-[0.4em] hover:bg-secondary hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(18,18,18,0.1)]">
                <CheckCircle2 className="w-4 h-4" />
                Settle
              </button>
            </div>
          </div>
          <p className="mt-10 text-center text-[10px] font-bold text-primary/40 italic uppercase tracking-[0.4em]">
            Artifact last transmitted on Oct 12, 2023
          </p>
        </section>
      </main>
    </div>
  );
}
