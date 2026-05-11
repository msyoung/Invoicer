import React from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  Receipt, 
  Users, 
  Settings as SettingsIcon,
  Menu,
  UserCircle
} from 'lucide-react';
import { cn } from '../lib/utils';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  title: string;
}

export default function Layout({ children, activeTab, setActiveTab, title }: LayoutProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'proposals', label: 'Proposals', icon: FileText },
    { id: 'invoices', label: 'Invoices', icon: Receipt },
    { id: 'clients', label: 'Clients', icon: Users },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="bg-background sticky top-0 z-50 flex justify-between items-center w-full px-6 md:px-12 h-20 border-b border-primary">
        <div className="flex items-center gap-2 md:gap-4">
          <button className="hover:opacity-70 transition-opacity p-2 flex items-center justify-center">
            <Menu className="w-5 h-5 md:w-6 md:h-6 text-primary" />
          </button>
          <h1 className="text-lg md:text-xl font-bold tracking-tighter uppercase italic text-primary">{title || 'Financier'}</h1>
        </div>
        <button className="hover:opacity-70 transition-opacity p-2 rounded-full flex items-center justify-center border border-primary">
          <UserCircle className="w-5 h-5 md:w-6 md:h-6 text-primary" />
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-grow pb-32">
        {children}
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 w-full z-50 bg-background h-24 flex justify-around items-center px-4 border-t border-primary/20 pb-safe shadow-none">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id || (activeTab === 'new-proposal' && item.id === 'proposals') || (activeTab === 'invoice-detail' && item.id === 'invoices') || (activeTab === 'create-invoice' && item.id === 'invoices');
          
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "flex flex-col items-center justify-center transition-all p-2 flex-1",
                isActive ? "text-primary border-b-2 border-primary" : "text-primary/40 hover:text-primary"
              )}
            >
              <Icon className={cn("w-5 h-5 mb-1")} strokeWidth={isActive ? 2 : 1.5} />
              <span className="text-[9px] uppercase tracking-[0.2em] font-bold">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
