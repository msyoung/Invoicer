export type Status = 'Accepted' | 'Sent' | 'Draft' | 'Paid' | 'Pending' | 'Overdue';

export interface Client {
  id: string;
  name: string;
  contactName: string;
  email: string;
  address: string;
  type: 'business' | 'store' | 'apartment' | 'architecture';
  isNew?: boolean;
}

export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
}

export interface Proposal {
  id: string;
  clientId: string;
  title: string;
  status: Status;
  date: string;
  amount: number;
  lineItems: LineItem[];
  terms: string;
}

export interface Invoice {
  id: string;
  proposalId?: string;
  clientId: string;
  status: Status;
  date: string;
  dueDate: string;
  amount: number;
  lineItems: LineItem[];
  taxRate: number;
}
