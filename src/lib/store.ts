import { create } from 'zustand';

export type InvoiceStatus = 'Pending' | 'Paid' | 'Overdue';

export interface Invoice {
  id: string;
  client: string;
  status: InvoiceStatus;
  amount: number;
  date: string;
  reminderSent?: boolean;
}

interface AppState {
  invoices: Invoice[];
  automationEnabled: boolean;
  setInvoices: (invoices: Invoice[]) => void;
  updateInvoice: (id: string, updates: Partial<Invoice>) => void;
  setAutomationEnabled: (enabled: boolean) => void;
}

export const useStore = create<AppState>((set) => ({
  invoices: [
    {
      id: "1024",
      client: "Northwest Strategic",
      status: "Pending",
      amount: 7763.35,
      date: "Oct 28, 2026", // Set to future/recent for testing
      reminderSent: false,
    },
    {
      id: "1023",
      client: "Globex Inc",
      status: "Paid",
      amount: 4200.00,
      date: "Oct 15, 2023",
      reminderSent: false,
    },
    {
      id: "1022",
      client: "Stark Industrial",
      status: "Overdue",
      amount: 12500.00,
      date: "Oct 01, 2023",
      reminderSent: false,
    }
  ],
  automationEnabled: true,
  setInvoices: (invoices) => set({ invoices }),
  updateInvoice: (id, updates) => set((state) => ({
    invoices: state.invoices.map(inv => inv.id === id ? { ...inv, ...updates } : inv)
  })),
  setAutomationEnabled: (enabled) => set({ automationEnabled: enabled }),
}));
