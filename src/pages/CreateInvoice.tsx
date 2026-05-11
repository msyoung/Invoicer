import React from 'react';
import { 
  ArrowLeft, 
  MoreVertical, 
  Check, 
  Building2, 
  Plus, 
  Save, 
  Send 
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useStore } from '../lib/store';

interface CreateInvoiceProps {
  onBack: () => void;
}

export default function CreateInvoice({ onBack }: CreateInvoiceProps) {
  const { invoices, setInvoices } = useStore();

  const handleCreate = () => {
    const newInvoice = {
      id: (1024 + invoices.length + 1).toString(),
      client: "Acme Creative Agency",
      status: "Pending" as const,
      amount: 4140.00,
      date: new Date(Date.now() + 86400000 * 2).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), // 2 days from now
      reminderSent: false,
    };
    setInvoices([...invoices, newInvoice]);
    onBack();
  };

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <header className="bg-background sticky top-0 z-50 flex justify-between items-center w-full px-6 md:px-12 h-20 border-b border-primary">
        <div className="flex items-center gap-2 md:gap-4">
          <button onClick={onBack} className="hover:opacity-70 transition-opacity p-2 flex items-center justify-center">
            <ArrowLeft className="w-5 h-5 md:w-6 md:h-6 text-primary" />
          </button>
          <h1 className="text-lg md:text-xl font-bold tracking-tighter uppercase italic text-primary">Create Invoice</h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="hover:opacity-70 transition-opacity p-2 flex items-center justify-center border border-primary">
            <MoreVertical className="w-5 h-5 md:w-6 md:h-6 text-primary" />
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 md:px-12 pt-10 pb-40 w-full space-y-12">
        {/* Progress Tracker */}
        <div className="flex items-center justify-between px-4 md:px-10">
          <div className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 border border-primary bg-secondary flex items-center justify-center text-on-secondary">
              <Check className="w-4 h-4 stroke-[3]" />
            </div>
            <span className="text-[9px] font-bold text-primary uppercase tracking-[0.3em] text-center border-b border-primary pb-1">Proposal</span>
          </div>
          <div className="flex-grow h-[1px] bg-primary/20 mx-6 -mt-8"></div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 border-2 border-primary bg-background flex items-center justify-center text-primary italic">
              <span className="text-[10px] font-bold">02</span>
            </div>
            <span className="text-[9px] font-bold text-primary uppercase tracking-[0.3em] text-center font-serif italic">Invoice</span>
          </div>
          <div className="flex-grow h-[1px] bg-primary/20 mx-6 -mt-8 opacity-40"></div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 border border-primary/20 bg-background flex items-center justify-center text-primary/20 opacity-40">
              <span className="text-[10px] font-bold">03</span>
            </div>
            <span className="text-[9px] font-bold text-primary/20 uppercase tracking-[0.3em] text-center opacity-40">Payment</span>
          </div>
        </div>

        {/* Header Section */}
        <div className="border-b border-primary pb-6">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-[9px] font-bold border border-secondary text-secondary px-4 py-1 tracking-[0.3em] uppercase italic">Auto-Generated</span>
            <span className="text-[9px] font-bold text-primary/40 tracking-[0.3em] uppercase">Ref: Proposal #104</span>
          </div>
          <h2 className="text-6xl font-serif italic text-primary tracking-tighter">New Statement</h2>
        </div>

        {/* Client Details */}
        <section className="bg-background border border-primary p-6 md:p-10 shadow-none">
          <div className="flex justify-between items-end mb-8 text-[9px] font-bold uppercase tracking-[0.4em] text-primary/40 border-b border-primary pb-4">
            <h3>Recipient Archive</h3>
            <button className="text-primary hover:text-secondary transition-colors underline decoration-1 underline-offset-4 tracking-widest">Edit Entry</button>
          </div>
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 text-center md:text-left">
            <div className="w-16 h-16 md:w-20 md:h-20 border border-primary bg-[#D9D5CF] flex items-center justify-center">
              <Building2 className="w-8 h-8 md:w-10 md:h-10 text-primary/10" strokeWidth={0.5} />
            </div>
            <div className="space-y-2">
              <p className="text-2xl font-serif italic text-primary tracking-tighter leading-none">Acme Creative Agency</p>
              <p className="text-[10px] font-bold text-secondary uppercase tracking-[0.2em] italic">billing@acmecreative.com</p>
              <p className="text-[10px] font-bold text-primary/40 uppercase tracking-[0.1em] mt-2">123 Design District, NY 10012</p>
            </div>
          </div>
        </section>

        {/* Professional Services */}
        <section className="bg-background border border-primary overflow-hidden shadow-none divide-y divide-primary/10">
          <div className="p-10 bg-[#D9D5CF]/10 text-[10px] font-bold uppercase tracking-[0.4em] text-primary/60 border-b border-primary">
            <h3>Logistics Breakdown</h3>
          </div>
          <div className="p-10 flex justify-between items-start group hover:bg-primary/5 transition-colors">
            <div className="flex-grow pr-10">
              <p className="text-xl font-serif italic text-primary mb-2">Brand Identity Phase 1</p>
              <p className="text-[10px] font-bold uppercase text-primary/40 tracking-tight leading-relaxed">Strategy, logo design prototypes, and semantic guidelines.</p>
            </div>
            <div className="text-center flex flex-col gap-1">
              <p className="text-base font-serif italic text-primary tracking-tighter">$2,400.00</p>
              <p className="text-[9px] font-bold text-primary/40 uppercase tracking-[0.2em]">Volume: 01</p>
            </div>
          </div>
          <div className="p-10 flex justify-between items-start group hover:bg-primary/5 transition-colors">
            <div className="flex-grow pr-10">
              <p className="text-xl font-serif italic text-primary mb-2">UI/UX Component Library</p>
              <p className="text-[10px] font-bold uppercase text-primary/40 tracking-tight leading-relaxed">20 core archival design system elements.</p>
            </div>
            <div className="text-center flex flex-col gap-1">
              <p className="text-base font-serif italic text-primary tracking-tighter">$1,200.00</p>
              <p className="text-[9px] font-bold text-primary/40 uppercase tracking-[0.2em]">Volume: 01</p>
            </div>
          </div>
          <button className="w-full p-10 flex items-center justify-center gap-4 hover:bg-primary hover:text-white transition-all text-primary border-t border-primary group">
            <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" />
            <span className="text-[11px] font-bold uppercase tracking-[0.4em]">Append Line Item</span>
          </button>
        </section>

        {/* Totals */}
        <section className="bg-background border border-primary p-6 md:p-12 shadow-none">
          <div className="space-y-6">
            <div className="flex flex-col items-center justify-center text-[10px] font-bold text-primary/40 uppercase tracking-[0.3em] gap-1">
              <span>Cumulative Subtotal</span>
              <span className="text-primary italic">$3,600.00</span>
            </div>
            <div className="flex flex-col items-center justify-center text-[10px] font-bold text-primary/40 uppercase tracking-[0.3em] gap-4">
              <div className="flex items-center gap-4">
                <span>Tax Allocation (%)</span>
                <input 
                  type="text" 
                  className="w-16 h-10 text-center border border-primary bg-transparent font-bold text-[11px] outline-none text-primary" 
                  defaultValue="15" 
                />
              </div>
              <span className="text-primary italic">$540.00</span>
            </div>
            <div className="pt-8 border-t border-primary flex flex-col items-center justify-center gap-2">
              <span className="text-[12px] font-bold text-primary uppercase tracking-[0.5em]">Total Statement</span>
              <span className="text-3xl font-serif italic text-secondary tracking-tighter">$4,140.00</span>
            </div>
          </div>
        </section>

        {/* Actions */}
        <div className="flex flex-col gap-6 pt-6">
          <button 
            onClick={handleCreate}
            className="w-full h-16 bg-primary text-on-primary font-bold text-[10px] uppercase tracking-[0.4em] flex items-center justify-center gap-4 hover:bg-secondary transition-all shadow-[8px_8px_0px_0px_rgba(18,18,18,0.1)] active:translate-x-1 active:translate-y-1"
          >
            <Send className="w-4 h-4" />
            Transmit Artifact
          </button>
          <button 
            onClick={handleCreate}
            className="w-full h-16 border border-primary text-primary font-bold text-[10px] uppercase tracking-[0.4em] flex items-center justify-center gap-4 hover:bg-primary hover:text-on-primary transition-all shadow-[4px_4px_0px_0px_rgba(18,18,18,0.1)]"
          >
            <Save className="w-4 h-4" />
            Archive Statement
          </button>
        </div>
      </main>
    </div>
  );
}
