import React, { useState, useMemo } from 'react';
import { Search, Plus, Filter, Clock, CheckCircle2, AlertCircle, Calendar, Download } from 'lucide-react';
import { cn, formatCurrency } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { useStore, InvoiceStatus } from '../lib/store';

interface InvoiceCardProps {
  key?: React.Key;
  id: string;
  client: string;
  status: InvoiceStatus;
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
      layout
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
        <div className="text-center">
          <p className="text-[9px] uppercase font-bold tracking-[0.2em] text-primary/40 mb-1">Balance</p>
          <p className="text-xl font-serif italic text-primary tracking-tighter">{formatCurrency(amount)}</p>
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
  const { invoices } = useStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<InvoiceStatus | 'All'>('All');
  const [showFilters, setShowFilters] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const filteredInvoices = useMemo(() => {
    return invoices.filter(invoice => {
      const matchesSearch = invoice.client.toLowerCase().includes(search.toLowerCase()) || 
                           invoice.id.includes(search);
      const matchesStatus = statusFilter === 'All' || invoice.status === statusFilter;
      
      const invoiceDate = new Date(invoice.date);
      const matchesDate = (!startDate || invoiceDate >= new Date(startDate)) && 
                          (!endDate || invoiceDate <= new Date(endDate));

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [invoices, search, statusFilter, startDate, endDate]);

  const handleExportCSV = () => {
    const headers = ['ID', 'Client', 'Status', 'Amount', 'Date'];
    const rows = filteredInvoices.map(inv => [
      `#${inv.id}`,
      inv.client,
      inv.status,
      inv.amount.toFixed(2),
      inv.date
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `ledger_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const statuses: (InvoiceStatus | 'All')[] = ['All', 'Pending', 'Paid', 'Overdue'];

  return (
    <div className="px-6 md:px-12 pt-10 pb-32 max-w-4xl mx-auto space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-primary pb-6 gap-6 md:gap-0">
        <div>
          <h2 className="text-4xl md:text-6xl font-serif italic text-primary tracking-tighter">Invoices</h2>
          <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-primary/40 mt-2">Fiscal Statement — Ledger Collection</p>
        </div>
        <button 
          onClick={onNew}
          className="bg-primary text-on-primary px-6 py-3 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] transition-all hover:bg-background hover:text-primary border border-primary shadow-[4px_4px_0px_0px_rgba(18,18,18,0.1)] w-full md:w-auto justify-center"
        >
          <Plus className="w-3 h-3" />
          Issuance
        </button>
      </div>

      {/* Search & Filter */}
      <div className="space-y-6">
        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-6 top-1/2 -translate-y-1/2 text-primary" />
            <input 
              type="text" 
              placeholder="SEARCH LEDGER..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-[60px] pl-16 pr-6 bg-transparent border border-primary text-[10px] font-bold tracking-[0.2em] focus:outline-none focus:ring-0 uppercase placeholder:text-primary/20"
            />
          </div>
          <button 
            onClick={handleExportCSV}
            title="Export to CSV"
            className="h-[60px] w-[60px] flex items-center justify-center border border-primary bg-background hover:bg-secondary hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(18,18,18,0.1)] group"
          >
            <Download className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              "h-[60px] w-[60px] flex items-center justify-center border border-primary transition-all shadow-[4px_4px_0px_0px_rgba(18,18,18,0.1)]",
              showFilters ? "bg-primary text-white" : "bg-background text-primary"
            )}
          >
            <Filter className={cn("w-5 h-5 transition-transform", showFilters && "rotate-180")} />
          </button>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="bg-background border border-primary p-6 md:p-10 space-y-10 mb-6 shadow-[8px_8px_0px_0px_rgba(18,18,18,0.05)]">
                <div className="space-y-4">
                  <h4 className="text-[9px] font-bold uppercase tracking-[0.4em] text-primary/40">Status Classification</h4>
                  <div className="flex flex-wrap gap-4">
                    {statuses.map((status) => (
                      <button
                        key={status}
                        onClick={() => setStatusFilter(status)}
                        className={cn(
                          "px-6 py-2 text-[10px] font-bold uppercase tracking-[0.2em] border transition-all",
                          statusFilter === status 
                            ? "bg-primary text-white border-primary" 
                            : "bg-transparent border-primary/20 text-primary/40 hover:border-primary hover:text-primary"
                        )}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <h4 className="text-[9px] font-bold uppercase tracking-[0.4em] text-primary/40">Temporal Origin</h4>
                    <div className="flex items-center gap-4 border border-primary h-14 px-6 bg-[#D9D5CF]/10">
                      <Calendar className="w-4 h-4 text-primary" />
                      <input 
                        type="date" 
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="bg-transparent border-none text-[10px] font-bold text-primary focus:ring-0 w-full uppercase"
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-[9px] font-bold uppercase tracking-[0.4em] text-primary/40">Temporal Termination</h4>
                    <div className="flex items-center gap-4 border border-primary h-14 px-6 bg-[#D9D5CF]/10">
                      <Calendar className="w-4 h-4 text-primary" />
                      <input 
                        type="date" 
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="bg-transparent border-none text-[10px] font-bold text-primary focus:ring-0 w-full uppercase"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredInvoices.map((invoice) => (
            <InvoiceCard 
              key={invoice.id}
              id={invoice.id}
              client={invoice.client}
              status={invoice.status}
              amount={invoice.amount}
              date={invoice.date}
              onClick={() => onDetail(invoice.id)}
            />
          ))}
        </AnimatePresence>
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
