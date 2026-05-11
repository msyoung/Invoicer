import React from 'react';
import { Search, MoreVertical, Plus, Building2, Store, Building, PencilRuler } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface ClientCardProps {
  name: string;
  contact: string;
  email: string;
  type: 'business' | 'store' | 'apartment' | 'architecture';
  isNew?: boolean;
}

const icons = {
  business: Building2,
  store: Store,
  apartment: Building,
  architecture: PencilRuler,
};

const bgColors = {
  business: "bg-primary-fixed",
  store: "bg-secondary-fixed",
  apartment: "bg-tertiary-fixed",
  architecture: "bg-primary-container",
};

function ClientCard({ name, contact, email, type, isNew }: ClientCardProps) {
  const Icon = icons[type];
  
  return (
    <motion.div 
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className={cn(
        "bg-background border border-primary p-6 flex items-center gap-6 hover:translate-x-2 transition-all cursor-pointer",
        isNew && "border-l-8 border-l-secondary"
      )}
    >
      <div className={cn("w-16 h-16 border border-primary flex items-center justify-center")}>
        <Icon className={cn("w-6 h-6 text-primary")} strokeWidth={1} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3">
          <h3 className="text-xl font-serif italic text-primary truncate leading-none">{name}</h3>
          {isNew && (
            <span className="text-[8px] font-bold uppercase tracking-[0.2em] border border-secondary text-secondary px-2 py-0.5 italic">Added</span>
          )}
        </div>
        <p className="text-[10px] uppercase font-bold text-primary/40 tracking-[0.1em] mt-1">{contact}</p>
        <p className="text-[9px] font-bold text-primary/20 truncate uppercase tracking-widest mt-0.5">{email}</p>
      </div>
      <button className="text-primary p-1 hover:opacity-100 opacity-40 transition-opacity">
        <MoreVertical className="w-5 h-5" />
      </button>
    </motion.div>
  );
}

export default function Clients() {
  return (
    <div className="px-6 md:px-12 pt-10 pb-32 max-w-4xl mx-auto space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-primary pb-6 gap-6 md:gap-0">
        <div>
          <h2 className="text-4xl md:text-6xl font-serif italic text-primary tracking-tighter">Clients</h2>
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/40 mt-1">Registry of Professional Affiliates</p>
        </div>
        <button className="bg-primary text-on-primary px-6 py-3 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] transition-all hover:bg-background hover:text-primary border border-primary shadow-[4px_4px_0px_0px_rgba(18,18,18,0.1)] w-full md:w-auto justify-center">
          <Plus className="w-3 h-3" />
          Enrolment
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-6 top-1/2 -translate-y-1/2 text-primary" />
        <input 
          type="text" 
          placeholder="SEARCH REGISTRY..." 
          className="w-full pl-16 pr-6 py-4 bg-transparent border border-primary text-[10px] font-bold tracking-[0.2em] focus:outline-none focus:ring-0 placeholder:text-primary/10 uppercase"
        />
      </div>

      {/* List */}
      <div className="space-y-6">
        <ClientCard 
          name="Stellar Dynamics Inc."
          contact="Sarah Jenkins"
          email="s.jenkins@stellardynamics.com"
          type="business"
        />
        <ClientCard 
          name="Blue Horizon Creative"
          contact="Michael Chen"
          email="m.chen@bluehorizon.io"
          type="store"
        />
        <ClientCard 
          name="Vanguard Logistics"
          contact="Elena Rodriguez"
          email="erodriguez@vanguard.co"
          type="business"
        />
        <ClientCard 
          name="Apex Architecture"
          contact="David Miller"
          email="dmiller@apex-arch.com"
          type="architecture"
          isNew
        />

        {/* Promo UI */}
        <div className="mt-16 relative h-64 border border-primary group overflow-hidden">
          <div className="absolute inset-0 bg-[#D9D5CF] flex items-center justify-center opacity-40 group-hover:scale-105 transition-transform duration-700">
             <Building2 className="w-32 h-32 text-primary/10" strokeWidth={0.5} />
          </div>
          <div className="absolute inset-0 border border-primary/10 flex items-end p-10 bg-gradient-to-t from-primary/5 to-transparent">
            <div>
               <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary mb-4">Scale Invariant</p>
               <p className="text-3xl font-serif italic text-primary leading-none tracking-tighter">
                Manage up to 500 active clients with the Professional Plan.
              </p>
              <div className="w-24 h-[1px] bg-primary mt-6 opacity-30"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
