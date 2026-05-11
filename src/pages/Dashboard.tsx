import React from 'react';
import { Plus, TrendingUp, Clock, CheckCircle2, DollarSign, Mail } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { cn, formatCurrency } from '../lib/utils';
import { motion } from 'motion/react';

const data = [
  { name: 'Jan', value: 2400 },
  { name: 'Feb', value: 3200 },
  { name: 'Mar', value: 2000 },
  { name: 'Apr', value: 4000 },
  { name: 'May', value: 2800 },
];

export default function Dashboard() {
  return (
    <div className="px-6 md:px-12 pt-10 space-y-12 max-w-4xl mx-auto font-sans">
      {/* Revenue Card */}
      <motion.section 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-secondary p-6 md:p-10 relative overflow-hidden border border-primary"
      >
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100%" height="100%" fill="url(#grid)" />
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
          </svg>
        </div>
        <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-on-secondary opacity-60 mb-4">Cumulative Revenue</p>
        <div className="flex flex-col items-center gap-2">
          <h2 className="text-5xl font-serif italic text-on-secondary tracking-tighter text-center">$128,450.00</h2>
          <div className="flex items-center gap-3">
             <span className="text-[10px] font-bold border border-on-secondary text-on-secondary px-3 py-1">+12% INDEX</span>
          </div>
        </div>
        <div className="mt-8">
          <button className="bg-background text-primary border border-primary px-6 py-3 text-[10px] font-bold uppercase tracking-[0.2em] flex items-center gap-2 hover:bg-primary hover:text-white transition-all shadow-[4px_4px_0px_0px_#121212]">
            <Plus className="w-3 h-3" />
            Issue Invoice
          </button>
        </div>
      </motion.section>

      {/* Stats Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-background border border-primary p-6 md:p-8 relative shadow-none">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="flex items-center justify-between w-full">
            <Clock className="w-4 h-4 text-primary" />
            <div className="w-2 h-2 bg-secondary rounded-full"></div>
          </div>
          <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-primary/60">Outstanding</p>
          <p className="text-2xl font-serif italic text-primary w-full">$14,200</p>
          <p className="text-[10px] font-bold uppercase text-primary/40">8 units</p>
        </div>
        </div>
        <div className="bg-background border border-primary p-8 shadow-none">
        <div className="flex flex-col items-center gap-2 text-center">
           <div className="flex items-center w-full">
             <TrendingUp className="w-4 h-4 text-primary" />
           </div>
          <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-primary/60">Pending</p>
          <p className="text-2xl font-serif italic text-primary w-full">$8,940</p>
          <p className="text-[10px] font-bold uppercase text-primary/40">3 units</p>
        </div>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="space-y-6">
        <div className="flex justify-between items-end border-b border-primary pb-4">
          <h3 className="text-4xl font-serif italic text-primary tracking-tighter leading-none">Activity</h3>
          <button className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/40 hover:text-primary transition-colors">Archive View</button>
        </div>
        <div className="divide-y divide-primary/10">
          <div className="py-6 flex items-center gap-6 group hover:pl-2 transition-all">
            <div className="w-12 h-12 border border-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold tracking-tight uppercase">Proposal #104 accepted</p>
              <p className="text-[10px] uppercase tracking-[0.1em] text-primary/40">Acme Corp — 2 hrs ago</p>
            </div>
            <span className="text-[9px] font-bold border border-secondary text-secondary px-3 py-1 uppercase tracking-widest italic">Confirmed</span>
          </div>
          <div className="py-6 flex items-center gap-6 group hover:pl-2 transition-all">
             <div className="w-12 h-12 border border-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
              <DollarSign className="w-4 h-4" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold tracking-tight uppercase">Invoice #88 paid</p>
              <p className="text-[10px] uppercase tracking-[0.1em] text-primary/40">Globex Inc — 5 hrs ago</p>
            </div>
            <span className="text-[9px] font-bold bg-primary text-white px-3 py-1 uppercase tracking-widest italic">Settled</span>
          </div>
          <div className="py-6 flex items-center gap-6 group hover:pl-2 transition-all">
             <div className="w-12 h-12 border border-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
              <Mail className="w-4 h-4" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold tracking-tight uppercase">Invoice #89 sent</p>
              <p className="text-[10px] uppercase tracking-[0.1em] text-primary/40">Stark Ind. — Yesterday</p>
            </div>
            <span className="text-[9px] font-bold border border-primary/20 text-primary/20 px-3 py-1 uppercase tracking-widest italic tracking-tighter">In Transit</span>
          </div>
        </div>
      </section>

      {/* Cash Flow */}
      <section className="space-y-6">
        <h3 className="text-4xl font-serif italic text-primary tracking-tighter border-b border-primary pb-4">Flux</h3>
        <div className="border border-primary p-6 md:p-10 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis dataKey="name" axisLine={{ stroke: '#121212' }} tickLine={false} tick={{ fontSize: 10, fill: '#121212', fontWeight: 'bold' }} />
              <YAxis hide />
              <Tooltip 
                cursor={{ fill: 'rgba(18, 18, 18, 0.05)' }}
                contentStyle={{ borderRadius: '0px', border: '1px solid #121212', backgroundColor: '#F4F1EE', fontSize: '12px' }}
              />
              <Bar dataKey="value" fill="#121212" radius={0} barSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
