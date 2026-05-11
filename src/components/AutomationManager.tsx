import React, { useEffect, useState } from 'react';
import { useStore } from '../lib/store';
import { Mail, Check, AlertCircle, Clock } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export default function AutomationManager() {
  const { invoices, automationEnabled, updateInvoice } = useStore();
  const [notifications, setNotifications] = useState<{ id: string; message: string; type: 'success' | 'warning' }[]>([]);

  const addNotification = (message: string, type: 'success' | 'warning') => {
    const id = Math.random().toString(36).substr(2, 9);
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000);
  };

  useEffect(() => {
    if (!automationEnabled) return;

    // Simulate an automation check every 30 seconds
    const interval = setInterval(() => {
      const now = new Date();
      
      invoices.forEach(invoice => {
        if (invoice.status === 'Paid') return;
        
        const dueDate = new Date(invoice.date);
        const diffTime = dueDate.getTime() - now.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        // Check for Overdue
        if (diffDays < 0 && invoice.status !== 'Overdue') {
          updateInvoice(invoice.id, { status: 'Overdue' });
          addNotification(`Invoice #${invoice.id} is now OVERDUE. Sending alert to ${invoice.client}.`, 'warning');
        }

        // Check for Upcoming (3 days before)
        if (diffDays <= 3 && diffDays >= 0 && !invoice.reminderSent) {
          updateInvoice(invoice.id, { reminderSent: true });
          addNotification(`Upcoming payment reminder transmitted for Invoice #${invoice.id}.`, 'success');
        }
      });
    }, 30000);

    return () => clearInterval(interval);
  }, [invoices, automationEnabled, updateInvoice]);

  return (
    <div className="fixed top-6 right-6 z-[100] flex flex-col gap-4 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {notifications.map((notif) => (
          <motion.div
            key={notif.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="pointer-events-auto"
          >
            <div className="bg-background border border-primary p-6 shadow-[8px_8px_0px_0px_rgba(18,18,18,0.1)] flex items-start gap-4">
              <div className="flex-shrink-0 mt-1">
                {notif.type === 'success' ? (
                  <Mail className="w-5 h-5 text-secondary" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-primary" />
                )}
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1">
                  {notif.type === 'success' ? 'Transmission Logic' : 'Status Breach'}
                </p>
                <p className="text-xs font-serif italic text-primary leading-tight">
                  {notif.message}
                </p>
              </div>
              <button 
                onClick={() => setNotifications(prev => prev.filter(n => n.id !== notif.id))}
                className="opacity-20 hover:opacity-100 transition-opacity"
              >
                <Check className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
