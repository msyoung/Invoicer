import React from 'react';
import { Search, Plus, Filter, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { cn, formatCurrency } from '../lib/utils';
import { motion } from 'motion/react';

interface InvoiceCardProps {
  id: string;
  client: string;
  status: 'Pending' | 'Paid' | 'Overdue';
  amount: number;
  date: string;
  onClick: () => void;
}

function InvoiceCard({ id, client, status, amount, date, onClick }: InvoiceCardProps) {
  const statusConfig = {
    Pending: { styles: "border border-primary bg-[#D9D5CF]", icon: Clock },
    Paid: { styles: "border border-secondary text-secondary italic", icon: CheckCircle2 },
    Overdue: { styles: "border border-primary bg-primary text-white", icon: AlertCircle },
  };

  const Config = statusConfig[status];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={onClick}
      className={cn(
        "bg-background p-8 border border-primary relative overflow-hidden group hover:-translate-y-1 transition-transform cursor-pointer",
        status === 'Overdue' && "border-t-8 border-t-primary"
      )}
    >
      <div className="flex justify-between items-start mb-6">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.3em] mb-2 text-primary/60">{client}</p>
          <h3 className="text-3xl font-serif italic text-on-surface leading-none tracking-tighter">Invoice #{id}</h3>
        </div>
        <span className={cn("inline-flex items-center px-4 py-1 text-[9px] font-bold uppercase tracking-widest", Config.styles)}>
          {status}
        </span>
      </div>
      <div className="flex items-center justify-between mt-10 border-t border-primary/10 pt-4">
        <div>
          <p className="text-[9px] uppercase font-bold tracking-[0.2em] text-primary/40 mb-1">Due Date</p>
          <p className="text-xs font-bold text-primary">{date}</p>
        </div>
        <div className="text-right">
          <p className="text-[9px] uppercase font-bold tracking-[0.2em] text-primary/40 mb-1">Balance</p>
          <p className="text-2xl font-serif italic text-primary tracking-tighter">{formatCurrency(amount)}</p>
        </div>
      </div>
    </motion.div>
  );
}

interface InvoicesProps {
  onDetail: (id: string) => void;
  onNew: () => void;
}

export default function Invoices({ onDetail, onNew }: InvoicesProps) {
  return (
    <div className="px-12 pt-10 pb-32 max-w-4xl mx-auto space-y-12">
      {/* Header */}
      <div className="border-b border-primary pb-6">
        <h2 className="text-6xl font-serif italic text-primary tracking-tighter">Invoices</h2>
        <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-primary/40 mt-2">Fiscal Statement — Ledger Collection</p>
      </div>

      {/* Search & Filter */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-6 top-1/2 -translate-y-1/2 text-primary" />
          <input 
            type="text" 
            placeholder="SEARCH LEDGER..." 
            className="w-full h-[60px] pl-16 pr-6 bg-transparent border border-primary text-[10px] font-bold tracking-[0.2em] focus:outline-none focus:ring-0 uppercase placeholder:text-primary/20"
          />
        </div>
        <button className="h-[60px] w-[60px] flex items-center justify-center border border-primary bg-background hover:bg-primary hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(18,18,18,0.1)]">
          <Filter className="w-5 h-5" />
        </button>
      </div>

      {/* List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <InvoiceCard 
          id="1024"
          client="Northwest Strategic"
          status="Pending"
          amount={7763.35}
          date="Oct 28, 2023"
          onClick={() => onDetail("1024")}
        />
        <InvoiceCard 
          id="1023"
          client="Globex Inc"
          status="Paid"
          amount={4200.00}
          date="Oct 15, 2023"
          onClick={() => onDetail("1023")}
        />
        <InvoiceCard 
          id="1022"
          client="Stark Industrial"
          status="Overdue"
          amount={12500.00}
          date="Oct 01, 2023"
          onClick={() => onDetail("1022")}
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
