import React from 'react';
import { 
  Building2, 
  Palette, 
  Database, 
  Edit3, 
  ChevronRight, 
  FileOutput, 
  Trash2,
  Save,
  ChevronsUpDown,
  Mail
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';
import { useStore } from '../lib/store';

export default function Settings() {
  const { automationEnabled, setAutomationEnabled } = useStore();

  return (
    <div className="max-w-4xl mx-auto px-6 md:px-12 pt-10 space-y-16 pb-40">
      <header className="border-b border-primary pb-6">
        <h2 className="text-4xl md:text-6xl font-serif italic text-primary tracking-tighter">Settings</h2>
        <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-primary/40 mt-1">System Configuration — Workspace Prefs</p>
      </header>

      {/* Business Profile */}
      <section className="space-y-6">
        <div className="flex items-center gap-3 text-secondary px-1">
          <Building2 className="w-4 h-4" />
          <h3 className="text-[10px] font-bold uppercase tracking-[0.4em]">Corporate Identity</h3>
        </div>
        <div className="bg-background border border-primary p-6 md:p-10 space-y-10 shadow-none">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-10">
            <div className="relative">
              <div className="w-24 h-24 md:w-28 md:h-28 border border-primary flex items-center justify-center bg-[#D9D5CF]">
                 <Building2 className="w-12 h-12 md:w-16 md:h-16 text-primary/10" strokeWidth={0.5} />
              </div>
              <button className="absolute -bottom-3 -right-3 bg-primary text-on-primary p-2 border border-primary hover:bg-background hover:text-primary transition-colors">
                <Edit3 className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 text-center md:text-left">
              <p className="text-2xl font-serif italic text-on-surface leading-none tracking-tighter">Entity Definition</p>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary/40 mt-2">Adjust visual identifier and naming.</p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-2 px-1">
              <label className="text-[9px] font-bold text-primary/40 uppercase tracking-[0.3em]">Business Identifier</label>
              <input 
                type="text" 
                className="w-full h-14 px-6 bg-transparent border border-primary text-[11px] font-bold uppercase tracking-[0.1em] focus:outline-none focus:ring-0 transition-all placeholder:text-primary/10"
                defaultValue="Acme Consulting Group" 
              />
            </div>
            <div className="space-y-2 px-1">
              <label className="text-[9px] font-bold text-primary/40 uppercase tracking-[0.3em]">Physical Nexus</label>
              <textarea 
                className="w-full p-6 bg-transparent border border-primary text-[11px] font-bold uppercase tracking-[0.1em] focus:outline-none focus:ring-0 transition-all resize-none"
                rows={3}
                defaultValue="123 Financial Plaza, Suite 400
New York, NY 10001
United States"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Branding */}
      <section className="space-y-6">
        <div className="flex items-center gap-3 text-secondary px-1">
          <Palette className="w-4 h-4" />
          <h3 className="text-[10px] font-bold uppercase tracking-[0.4em]">Visual Signature</h3>
        </div>
        <div className="bg-background border border-primary p-10 shadow-none">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-2">
              <label className="text-[9px] font-bold text-primary/40 uppercase tracking-[0.3em]">Signature Tone</label>
              <div className="flex items-center border border-primary">
                 <div className="w-14 h-14 bg-secondary"></div>
                 <div className="flex-grow px-6 font-bold text-[10px] tracking-[0.1em]">#0051D5</div>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[9px] font-bold text-primary/40 uppercase tracking-[0.3em]">Typographic Core</label>
              <div className="flex items-center justify-between h-14 px-6 border border-primary">
                <span className="font-bold text-[10px] tracking-[0.1em] uppercase">Inter Sans</span>
                <ChevronsUpDown className="w-4 h-4 text-primary" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Automated Reminders */}
      <section className="space-y-6">
        <div className="flex items-center gap-3 text-secondary px-1">
          <Mail className="w-4 h-4" />
          <h3 className="text-[10px] font-bold uppercase tracking-[0.4em]">Automation Protocols</h3>
        </div>
        <div className="bg-background border border-primary p-10 space-y-10 shadow-none">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xl font-serif italic text-on-surface leading-none tracking-tighter">Email Reminders</p>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary/40 mt-2">Automatically notify clients of pending balances.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                checked={automationEnabled}
                onChange={(e) => setAutomationEnabled(e.target.checked)}
              />
              <div className="w-14 h-7 bg-[#D9D5CF] peer-focus:outline-none rounded-none border border-primary peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-primary after:border-primary after:border after:h-6 after:w-6 after:transition-all peer-checked:bg-secondary/20"></div>
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-2">
              <label className="text-[9px] font-bold text-primary/40 uppercase tracking-[0.3em]">Reminder Cadence</label>
              <div className="flex items-center justify-between h-14 px-6 border border-primary">
                <span className="font-bold text-[10px] tracking-[0.1em] uppercase">3 Days Before Due</span>
                <ChevronsUpDown className="w-4 h-4 text-primary" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[9px] font-bold text-primary/40 uppercase tracking-[0.3em]">Overdue Frequency</label>
              <div className="flex items-center justify-between h-14 px-6 border border-primary">
                <span className="font-bold text-[10px] tracking-[0.1em] uppercase">Weekly post-deadline</span>
                <ChevronsUpDown className="w-4 h-4 text-primary" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Data Management */}
      <section className="space-y-6">
        <div className="flex items-center gap-3 text-secondary px-1">
          <Database className="w-4 h-4" />
          <h3 className="text-[10px] font-bold uppercase tracking-[0.4em]">Artifact Management</h3>
        </div>
        <div className="border border-primary divide-y divide-primary">
          <button className="w-full flex items-center justify-between p-10 hover:bg-primary hover:text-white transition-all group">
            <div className="flex items-center gap-8 text-left">
              <div className="w-14 h-14 border border-primary flex items-center justify-center group-hover:border-white">
                <FileOutput className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xl font-serif italic">Data Exportation</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-40 group-hover:opacity-100">Fetch archive as JSON/CSV.</p>
              </div>
            </div>
            <ChevronRight className="w-6 h-6 opacity-40 group-hover:opacity-100" />
          </button>
          <button className="w-full flex items-center justify-between p-10 hover:bg-secondary hover:text-white transition-all group text-left">
            <div className="flex items-center gap-8">
              <div className="w-14 h-14 border border-primary flex items-center justify-center group-hover:border-white">
                <Trash2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xl font-serif italic">Purge Registry</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-40 group-hover:opacity-100">Permanently delete local artifacts.</p>
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* Primary Action */}
      <div className="pt-6">
        <button className="w-full h-16 bg-primary text-on-primary font-bold text-[10px] uppercase tracking-[0.4em] shadow-none hover:bg-background hover:text-primary border border-primary transition-all flex items-center justify-center gap-3 shadow-[8px_8px_0px_0px_rgba(18,18,18,0.1)]">
          <Save className="w-4 h-4" />
          Commit Changes
        </button>
      </div>
    </div>
  );
}
