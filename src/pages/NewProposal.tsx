import React, { useState } from 'react';
import { ArrowLeft, MoreVertical, Search, UserPlus, FileText, ListChecks, Gavel, Trash2, PlusCircle, Save, Send } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface NewProposalProps {
  onBack: () => void;
}

export default function NewProposal({ onBack }: NewProposalProps) {
  const [step, setStep] = useState(2);

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      {/* Top Bar */}
      <header className="bg-background sticky top-0 z-50 flex justify-between items-center w-full px-6 md:px-12 h-20 border-b border-primary">
        <div className="flex items-center gap-2 md:gap-4">
          <button onClick={onBack} className="hover:opacity-70 transition-opacity p-2 flex items-center justify-center">
            <ArrowLeft className="w-5 h-5 md:w-6 md:h-6 text-primary" />
          </button>
          <h1 className="text-lg md:text-xl font-bold tracking-tighter uppercase italic text-primary underline decoration-secondary decoration-2 underline-offset-4">New Proposal</h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="hover:opacity-70 transition-opacity p-2 flex items-center justify-center border border-primary">
            <MoreVertical className="w-5 h-5 md:w-6 md:h-6 text-primary" />
          </button>
        </div>
      </header>

      <main className="flex-1 px-6 md:px-12 py-10 max-w-4xl mx-auto w-full pb-44">
        {/* Progress Stepper */}
        <div className="mb-12">
          <div className="flex items-center justify-between relative mb-4">
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-primary/20 -z-10 translate-y-[-50%]"></div>
            <div className="absolute top-1/2 left-0 w-2/3 h-[1px] bg-primary -z-10 translate-y-[-50%]"></div>
            <div className="bg-primary text-on-primary w-8 h-8 flex items-center justify-center text-[10px] font-bold">01</div>
            <div className="bg-primary text-on-primary w-8 h-8 flex items-center justify-center text-[10px] font-bold italic">02</div>
            <div className="bg-background border border-primary text-primary w-8 h-8 flex items-center justify-center text-[10px] font-bold opacity-30">03</div>
          </div>
          <div className="flex justify-between">
            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-primary">Registry</span>
            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-primary italic">Definition</span>
            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-primary/30">Confirmation</span>
          </div>
        </div>

        <form className="space-y-10">
          {/* Client Selection */}
          <section className="bg-background p-6 md:p-10 border border-primary shadow-none">
            <h2 className="text-xl font-serif italic text-primary mb-6 flex items-center gap-3">
              <UserPlus className="w-5 h-5 text-secondary" />
              Client Definition
            </h2>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-6 top-1/2 -translate-y-1/2 text-primary" />
              <input 
                type="text" 
                className="w-full pl-16 pr-6 h-14 bg-transparent border border-primary text-[11px] font-bold uppercase tracking-[0.1em] focus:outline-none focus:ring-0 transition-all placeholder:text-primary/10"
                placeholder="SEARCH REGISTRY..."
              />
            </div>
            <div className="mt-8 flex gap-4 overflow-x-auto hide-scrollbar">
              <div className="flex-shrink-0 border border-secondary px-6 py-3 flex items-center gap-4 bg-background hover:bg-secondary hover:text-white transition-all cursor-pointer">
                <div className="w-8 h-8 border border-secondary flex items-center justify-center font-bold text-xs italic">AA</div>
                <span className="text-[10px] font-bold uppercase tracking-[0.1em]">Acme Agency</span>
              </div>
              <div className="flex-shrink-0 border border-primary/20 px-6 py-3 flex items-center gap-4 opacity-40 hover:opacity-100 transition-opacity cursor-pointer">
                <div className="w-8 h-8 border border-primary/40 flex items-center justify-center font-bold text-xs italic">GT</div>
                <span className="text-[10px] font-bold uppercase tracking-[0.1em]">Global Tech</span>
              </div>
            </div>
          </section>

          {/* Proposal Identity */}
          <section className="bg-background p-6 md:p-10 border border-primary shadow-none">
            <h2 className="text-xl font-serif italic text-primary mb-6 flex items-center gap-3">
              <FileText className="w-5 h-5 text-secondary" />
              Subject
            </h2>
            <input 
              type="text" 
              className="w-full h-14 px-6 bg-transparent border border-primary text-[11px] font-bold uppercase tracking-[0.1em] focus:outline-none focus:ring-0 transition-all"
              defaultValue="Branding & Identity System"
            />
          </section>

          {/* Line Items */}
          <section className="space-y-6">
            <div className="flex justify-between items-end border-b border-primary pb-4">
              <h2 className="text-xl font-serif italic text-primary flex items-center gap-3">
                <ListChecks className="w-5 h-5 text-secondary" />
                Line Items
              </h2>
              <button type="button" className="text-[9px] font-bold uppercase tracking-[0.2em] text-primary/40 hover:text-primary transition-colors flex items-center gap-2">
                <PlusCircle className="w-3 h-3" />
                Add Entry
              </button>
            </div>

            {/* Item Card 1 */}
            <div className="bg-background border border-primary border-t-8 border-t-secondary p-8 space-y-6">
              <div className="flex justify-between gap-6 border-b border-primary/10 pb-4">
                <input 
                  type="text" 
                  className="flex-1 bg-transparent text-xl font-serif italic text-on-surface outline-none"
                  defaultValue="Logo Exploration & Guidelines"
                />
                <button className="text-primary hover:text-red-600 transition-colors"><Trash2 className="w-5 h-5" /></button>
              </div>
              <div className="grid grid-cols-2 gap-10">
                <div className="space-y-2">
                  <label className="text-[9px] text-primary/40 uppercase font-bold tracking-[0.3em]">Volume</label>
                  <input type="number" className="w-full h-12 px-4 bg-transparent border border-primary text-[11px] font-bold" defaultValue="1" />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] text-primary/40 uppercase font-bold tracking-[0.3em]">Credit rate ($)</label>
                  <input type="number" className="w-full h-12 px-4 bg-transparent border border-primary text-[11px] font-bold" defaultValue="2500" />
                </div>
              </div>
            </div>

            {/* Item Card 2 */}
            <div className="bg-background border border-primary p-8 space-y-6 opacity-60 hover:opacity-100 transition-opacity">
              <div className="flex justify-between gap-6 border-b border-primary/10 pb-4">
                <input 
                  type="text" 
                  className="flex-1 bg-transparent text-xl font-serif italic text-on-surface outline-none"
                  defaultValue="Brand Strategy Workshop"
                />
                <button className="text-primary/20 hover:text-red-400 transition-colors"><Trash2 className="w-5 h-5" /></button>
              </div>
              <div className="grid grid-cols-2 gap-10">
                <div className="space-y-2">
                  <label className="text-[9px] text-primary/40 uppercase font-bold tracking-[0.3em]">Volume</label>
                  <input type="number" className="w-full h-12 px-4 bg-transparent border border-primary text-[11px] font-bold" defaultValue="2" />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] text-primary/40 uppercase font-bold tracking-[0.3em]">Credit rate ($)</label>
                  <input type="number" className="w-full h-12 px-4 bg-transparent border border-primary text-[11px] font-bold" defaultValue="750" />
                </div>
              </div>
            </div>
          </section>

          {/* Terms & Conditions */}
          <section className="bg-background p-6 md:p-10 border border-primary shadow-none">
            <h2 className="text-xl font-serif italic text-primary mb-6 flex items-center gap-3">
              <Gavel className="w-5 h-5 text-secondary" />
              Protocols
            </h2>
            <textarea 
              className="w-full p-6 bg-transparent border border-primary text-[11px] font-bold tracking-[0.05em] focus:outline-none focus:ring-0 leading-relaxed uppercase placeholder:text-primary/20"
              rows={4}
              defaultValue="Payment is due within 15 days of invoice date. 50% upfront deposit required to begin work. All intellectual property transfers upon final payment."
            />
          </section>
        </form>
      </main>

      {/* Fixed Action Bar */}
      <div className="fixed bottom-0 left-0 w-full px-6 md:px-12 py-4 md:py-8 bg-background border-t border-primary grid grid-cols-2 gap-4 md:gap-8 z-40 shadow-none h-28 md:h-32 items-center">
        <button className="flex items-center justify-center gap-2 md:gap-3 h-14 md:h-16 border border-primary text-primary font-bold text-[9px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.4em] hover:bg-primary hover:text-on-primary transition-all shadow-[4px_4px_0px_0px_rgba(18,18,18,0.1)]">
          <Save className="w-3 h-3 md:w-4 md:h-4" />
          Archive Draft
        </button>
        <button className="flex items-center justify-center gap-2 md:gap-3 h-14 md:h-16 bg-primary text-on-primary font-bold text-[9px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.4em] shadow-[8px_8px_0px_0px_rgba(18,18,18,0.1)] hover:bg-secondary transition-all active:translate-x-1 active:translate-y-1">
          <Send className="w-3 h-3 md:w-4 md:h-4" />
          Transmit Agreement
        </button>
      </div>
    </div>
  );
}
