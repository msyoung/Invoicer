/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Layout from './components/Layout';
import AutomationManager from './components/AutomationManager';
import Dashboard from './pages/Dashboard';
import Proposals from './pages/Proposals';
import NewProposal from './pages/NewProposal';
import Invoices from './pages/Invoices';
import InvoiceDetail from './pages/InvoiceDetail';
import CreateInvoice from './pages/CreateInvoice';
import Clients from './pages/Clients';
import Settings from './pages/Settings';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [prevTab, setPrevTab] = useState('dashboard');

  const handleTabChange = (newTab: string) => {
    setPrevTab(activeTab);
    setActiveTab(newTab);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'proposals':
        return <Proposals onNew={() => handleTabChange('new-proposal')} />;
      case 'new-proposal':
        return <NewProposal onBack={() => handleTabChange('proposals')} />;
      case 'invoices':
        return (
          <Invoices 
            onDetail={() => handleTabChange('invoice-detail')} 
            onNew={() => handleTabChange('create-invoice')} 
          />
        );
      case 'invoice-detail':
        return <InvoiceDetail onBack={() => handleTabChange('invoices')} />;
      case 'create-invoice':
        return <CreateInvoice onBack={() => handleTabChange('invoices')} />;
      case 'clients':
        return <Clients />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  const titles: Record<string, string> = {
    dashboard: 'Financier',
    proposals: 'Proposals',
    'new-proposal': 'New Proposal',
    invoices: 'Invoices',
    'invoice-detail': 'Invoice Detail',
    'create-invoice': 'Create Invoice',
    clients: 'Clients',
    settings: 'Settings',
  };

  // Some pages have their own header (wizard-like), so we wrap with Layout only if needed
  const isWizardPage = ['new-proposal', 'invoice-detail', 'create-invoice'].includes(activeTab);

  if (isWizardPage) {
    return (
      <>
        <AutomationManager />
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </>
    );
  }

  return (
    <>
      <AutomationManager />
      <Layout 
        activeTab={activeTab} 
        setActiveTab={handleTabChange}
        title={titles[activeTab]}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </Layout>
    </>
  );
}

