import React from 'react';
import { Search, Plus, Filter } from 'lucide-react';
import { cn, formatCurrency } from '../lib/utils';
import { motion } from 'motion/react';

interface ProposalItemProps {
  client: string;
  title: string;
  status: 'Accepted' | 'Sent' | 'Draft';
  dateLabel: string;
  date: string;
  amount: number;
}

function ProposalCard({ client, title, status, dateLabel, date, amount }: ProposalItemProps) {
  const statusStyles = {
    Accepted: "border border-secondary text-secondary italic",
    Sent: "border border-primary/20 text-primary/40 uppercase tracking-widest",
    Draft: "border border-primary bg-primary text-white uppercase tracking-widest",
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-background p-8 border border-primary relative overflow-hidden group hover:-translate-y-1 transition-transform"
    >
      <div className="flex justify-between items-start mb-6">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.3em] mb-2 text-primary/60">{client}</p>
          <h3 className="text-3xl font-serif italic text-on-surface leading-none tracking-tighter">{title}</h3>
        </div>
        <span className={cn("inline-flex items-center px-4 py-1 text-[9px] font-bold", statusStyles[status])}>
          {status}
        </span>
      </div>
      <div className="flex items-center justify-between mt-10 border-t border-primary/10 pt-4">
        <div className="flex flex-col">
          <span className="text-primary/40 text-[9px] uppercase font-bold tracking-[0.2em]">{dateLabel}</span>
          <span className="text-xs font-bold text-primary">{date}</span>
        </div>
        <div className="text-right">
          <span className="text-primary/40 text-[9px] uppercase font-bold tracking-[0.2em]">Fee</span>
          <p className="text-2xl font-serif italic text-on-surface tracking-tighter">{formatCurrency(amount)}</p>
        </div>
      </div>
    </motion.div>
  );
}

interface ProposalsProps {
  onNew: () => void;
}

export default function Proposals({ onNew }: ProposalsProps) {
  return (
    <div className="px-12 pt-10 pb-32 max-w-4xl mx-auto space-y-10">
      {/* Header */}
      <div className="border-b border-primary pb-6">
        <h2 className="text-6xl font-serif italic text-primary tracking-tighter">Proposals</h2>
        <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-primary/40 mt-2">Active Agreements — Archive Series</p>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
          <Search className="w-4 h-4 text-primary" />
        </div>
        <input 
          type="text" 
          placeholder="SEARCH ARCHIVE..." 
          className="w-full h-[60px] pl-16 pr-6 bg-transparent border border-primary rounded-none text-[10px] font-bold tracking-[0.2em] focus:outline-none focus:ring-0 uppercase placeholder:text-primary/20"
        />
      </div>

      {/* List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <ProposalCard 
          client="Acme Corp"
          title="Cloud Migration"
          status="Accepted"
          dateLabel="Deadline"
          date="Oct 24, 2023"
          amount={12500}
        />
        <ProposalCard 
          client="Global Tech Hub"
          title="Security Audit"
          status="Sent"
          dateLabel="Issued"
          date="Oct 28, 2023"
          amount={4200}
        />
        <ProposalCard 
          client="Stellar Design"
          title="UI/UX Revamp"
          status="Draft"
          dateLabel="Revision"
          date="Yesterday"
          amount={8900}
        />
        <ProposalCard 
          client="Local Bakery Co"
          title="Inventory Dev"
          status="Accepted"
          dateLabel="Deadline"
          date="Nov 05, 2023"
          amount={2150}
        />
      </div>

      {/* FAB */}
      <button 
        onClick={onNew}
        className="fixed bottom-28 right-12 bg-primary text-on-primary w-16 h-16 rounded-none border border-primary flex items-center justify-center hover:bg-background hover:text-primary transition-all active:scale-95 z-50 shadow-[6px_6px_0px_0px_rgba(18,18,18,0.1)]"
      >
        <Plus className="w-8 h-8" strokeWidth={1} />
      </button>
    </div>
  );
}
