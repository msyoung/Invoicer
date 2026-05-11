import React from 'react';
import { Search, Plus, Filter, FileDown } from 'lucide-react';
import { cn, formatCurrency } from '../lib/utils';
import { motion } from 'motion/react';
import { jsPDF } from 'jspdf';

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

  const handleExportPDF = (e: React.MouseEvent) => {
    e.stopPropagation();
    const doc = new jsPDF();
    
    // Set font
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("PROPOSAL", 20, 30);
    
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(`DATE: ${new Date().toLocaleDateString()}`, 150, 30);
    
    doc.setLineWidth(0.5);
    doc.line(20, 35, 190, 35);
    
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("CLIENT", 20, 50);
    doc.setFont("helvetica", "normal");
    doc.text(client, 20, 55);
    
    doc.setFont("helvetica", "bold");
    doc.text("SUBJECT", 20, 70);
    doc.setFont("helvetica", "normal");
    doc.text(title, 20, 75);
    
    doc.setFont("helvetica", "bold");
    doc.text("STATUS", 20, 90);
    doc.setFont("helvetica", "normal");
    doc.text(status, 20, 95);
    
    doc.setFont("helvetica", "bold");
    doc.text(dateLabel, 150, 50);
    doc.setFont("helvetica", "normal");
    doc.text(date, 150, 55);
    
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("TOTAL ESTIMATE", 20, 120);
    doc.text(formatCurrency(amount), 150, 120);
    
    doc.setLineWidth(0.1);
    doc.line(20, 125, 190, 125);
    
    doc.setFontSize(10);
    doc.setFont("helvetica", "italic");
    doc.text("Generated via Ledger Aesthetic Archive System", 20, 140);
    
    doc.save(`proposal_${client.replace(/\s+/g, '_').toLowerCase()}.pdf`);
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
        <div className="flex flex-col items-end gap-2">
          <span className={cn("inline-flex items-center px-4 py-1 text-[9px] font-bold", statusStyles[status])}>
            {status}
          </span>
          <button 
            onClick={handleExportPDF}
            className="p-2 border border-primary/10 hover:border-primary hover:bg-primary hover:text-white transition-all text-primary/40"
            title="Download PDF"
          >
            <FileDown className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="flex items-center justify-between mt-10 border-t border-primary/10 pt-4">
        <div className="flex flex-col">
          <span className="text-primary/40 text-[9px] uppercase font-bold tracking-[0.2em]">{dateLabel}</span>
          <span className="text-xs font-bold text-primary">{date}</span>
        </div>
        <div className="text-center">
          <span className="text-primary/40 text-[9px] uppercase font-bold tracking-[0.2em]">Fee</span>
          <p className="text-xl font-serif italic text-on-surface tracking-tighter">{formatCurrency(amount)}</p>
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
    <div className="px-6 md:px-12 pt-10 pb-32 max-w-4xl mx-auto space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-primary pb-6 gap-6 md:gap-0">
        <div>
          <h2 className="text-4xl md:text-6xl font-serif italic text-primary tracking-tighter">Proposals</h2>
          <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-primary/40 mt-2">Active Agreements — Archive Series</p>
        </div>
        <button 
          onClick={onNew}
          className="bg-primary text-on-primary px-6 py-3 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] transition-all hover:bg-background hover:text-primary border border-primary shadow-[4px_4px_0px_0px_rgba(18,18,18,0.1)] w-full md:w-auto justify-center"
        >
          <Plus className="w-3 h-3" />
          Drafting
        </button>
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
        className="fixed bottom-28 right-6 md:right-12 bg-primary text-on-primary w-16 h-16 rounded-none border border-primary flex items-center justify-center hover:bg-background hover:text-primary transition-all active:scale-95 z-50 shadow-[6px_6px_0px_0px_rgba(18,18,18,0.1)]"
      >
        <Plus className="w-8 h-8" strokeWidth={1} />
      </button>
    </div>
  );
}
