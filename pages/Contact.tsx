
import React, { useState } from 'react';
import { storageService } from '../services/storage';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setStatus('sending');
    try {
      await storageService.sendMessage(formData);
      setStatus('sent');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-20">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h1 className="text-5xl font-extrabold text-slate-900 mb-6">Get in Touch</h1>
          <p className="text-xl text-slate-600 mb-10 leading-relaxed">
            Have questions about your fitness journey or feedback for our team? We'd love to hear from you.
          </p>
          
          <div className="space-y-8">
            <ContactInfo icon="📍" label="Location" detail="Silicon Valley, California" />
            <ContactInfo icon="📧" label="Email" detail="hello@vitalityflow.com" />
            <ContactInfo icon="📞" label="Support" detail="+1 (888) 123-4567" />
          </div>
        </div>

        <div className="glass p-10 rounded-[2rem] shadow-2xl border border-white/50">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
              <input 
                type="text" required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
              <input 
                type="email" required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Message</label>
              <textarea 
                rows={4} required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
                placeholder="How can we help you?"
              />
            </div>
            
            <button 
              type="submit"
              disabled={status === 'sending'}
              className="w-full py-5 bg-orange-500 text-white rounded-2xl font-bold shadow-xl shadow-orange-200 hover:bg-orange-600 disabled:opacity-50 transition-all"
            >
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
            
            {status === 'sent' && (
              <p className="text-center text-green-600 font-medium animate-bounce mt-4">
                Message sent successfully! We'll be in touch soon.
              </p>
            )}
            {status === 'error' && (
              <p className="text-center text-red-600 font-medium mt-4">
                Oops! Something went wrong. Please try again.
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

const ContactInfo = ({ icon, label, detail }: any) => (
  <div className="flex gap-5 items-center">
    <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-2xl">
      {icon}
    </div>
    <div>
      <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">{label}</p>
      <p className="text-lg font-bold text-slate-700">{detail}</p>
    </div>
  </div>
);

export default Contact;
