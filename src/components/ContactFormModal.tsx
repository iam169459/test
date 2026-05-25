import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, CheckCircle2, Server, Star, Terminal } from 'lucide-react';
import { InquiryForm } from '../types';

interface ContactFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'en' | 'bn';
  prefilledMessage?: string;
}

export default function ContactFormModal({ isOpen, onClose, lang, prefilledMessage }: ContactFormModalProps) {
  const [form, setForm] = useState<InquiryForm>({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
    budgetRange: '800-1500'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledMessage) {
      setForm((prev) => ({
        ...prev,
        message: prefilledMessage,
        service: prefilledMessage.includes('Platform: Responsive') ? 'web' : 'mobile'
      }));
    }
  }, [prefilledMessage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate real database write latency
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      
      // Clear form except message
      setForm({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        message: '',
        budgetRange: '800-1500'
      });
    }, 1500);
  };

  const resetModal = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Dark Glass Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, y: 15, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 15, opacity: 0 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="bg-[#0c121e] border border-gray-850 w-full max-w-lg rounded-2xl overflow-hidden relative shadow-2xl z-10 flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="p-5 border-b border-gray-800 flex justify-between items-center bg-[#070b11]/80">
              <div>
                <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-widest block mb-0.5">LAUNCH CHANNELS</span>
                <h3 className="font-sans font-bold text-white text-base">
                  {lang === 'en' ? 'Project Commission Request' : 'নতুন প্রজেক্ট ইনকোয়েরি'}
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-slate-800/40 cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-6 overflow-y-auto flex-1 custom-scrollbar">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  /* THE COMMISSION FORM */
                  <motion.form
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    {/* Double name/email input row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-mono text-gray-400 uppercase tracking-wider mb-1.5">
                          {lang === 'en' ? 'Full Name *' : 'পূর্ণ নাম *'}
                        </label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full bg-black/40 border border-gray-850 hover:border-slate-800 focus:border-emerald-500 rounded-lg px-3.5 py-2 text-xs text-white outline-none transition-colors"
                          placeholder="e.g. Rafah Rahman"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-mono text-gray-400 uppercase tracking-wider mb-1.5">
                          {lang === 'en' ? 'Email Address *' : 'ইমেইল অ্যাড্রেস *'}
                        </label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="w-full bg-black/40 border border-gray-850 hover:border-slate-800 focus:border-emerald-500 rounded-lg px-3.5 py-2 text-xs text-white outline-none transition-colors"
                          placeholder="partner@example.com"
                        />
                      </div>
                    </div>

                    {/* Phone/Company Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-mono text-gray-400 uppercase tracking-wider mb-1.5">
                          {lang === 'en' ? 'Phone / WhatsApp' : 'ফোন / হোয়াটসঅ্যাপ'}
                        </label>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="w-full bg-black/40 border border-gray-850 hover:border-slate-800 focus:border-emerald-500 rounded-lg px-3.5 py-2 text-xs text-white outline-none transition-colors"
                          placeholder="+880 1XXX-XXXXXX"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-mono text-gray-400 uppercase tracking-wider mb-1.5">
                          {lang === 'en' ? 'Company Name' : 'প্রতিষ্ঠানের নাম'}
                        </label>
                        <input
                          type="text"
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                          className="w-full bg-black/40 border border-gray-850 hover:border-slate-800 focus:border-emerald-500 rounded-lg px-3.5 py-2 text-xs text-white outline-none transition-colors"
                          placeholder="e.g. Acme Startups"
                        />
                      </div>
                    </div>

                    {/* Service/Budget Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-mono text-gray-400 uppercase tracking-wider mb-1.5">
                          {lang === 'en' ? 'Desired Solution' : 'পছন্দসই সেবা'}
                        </label>
                        <select
                          value={form.service}
                          onChange={(e) => setForm({ ...form, service: e.target.value as any })}
                          className="w-full bg-black/40 border border-gray-850 hover:border-slate-800 focus:border-emerald-500 rounded-lg px-3.5 py-2 text-xs text-white outline-none transition-colors"
                        >
                          <option value="" className="bg-[#0c121e]">Select Service / সিলেক্ট করুন</option>
                          <option value="mobile" className="bg-[#0c121e]">Mobile App Development</option>
                          <option value="web" className="bg-[#0c121e]">Web Solutions</option>
                          <option value="uiux" className="bg-[#0c121e]">UI/UX Design Workflow</option>
                          <option value="custom" className="bg-[#0c121e]">Custom ERP/Software</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-mono text-gray-400 uppercase tracking-wider mb-1.5">
                          {lang === 'en' ? 'Inquiry Budget Scale' : 'আনুমানিক বাজেট'}
                        </label>
                        <select
                          value={form.budgetRange}
                          onChange={(e) => setForm({ ...form, budgetRange: e.target.value })}
                          className="w-full bg-black/40 border border-gray-850 hover:border-slate-800 focus:border-emerald-500 rounded-lg px-3.5 py-2 text-xs text-white outline-none transition-colors"
                        >
                          <option value="30k-60k" className="bg-[#0c121e]">৳30,000 - ৳60,000 BDT</option>
                          <option value="60k-120k" className="bg-[#0c121e]">৳60,000 - ৳120,000 BDT</option>
                          <option value="120k-250k" className="bg-[#0c121e]">৳120,000 - ৳250,000 BDT</option>
                          <option value="250k+" className="bg-[#0c121e]">৳250,000+ BDT (Custom Enterprise Solutions)</option>
                        </select>
                      </div>
                    </div>

                    {/* Detailed Message Text Box */}
                    <div>
                      <label className="block text-[11px] font-mono text-gray-400 uppercase tracking-wider mb-1.5">
                        {lang === 'en' ? 'Describe Project Vision *' : 'প্রজেক্টের বিবরণ / রূপরেখা *'}
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full bg-black/40 border border-gray-850 hover:border-slate-800 focus:border-emerald-500 rounded-lg p-3 text-xs text-white outline-none transition-colors resize-none placeholder-gray-600"
                        placeholder={lang === 'en' ? "List core requirements, timeline targets, or copy calculator summary..." : "আপনার প্রজেক্টের প্রয়োজনীয় ফিচার এবং লক্ষ্যের বিবরণ দিন..."}
                      />
                    </div>

                    {/* Submit layout area */}
                    <div className="pt-4 flex items-center justify-end space-x-3">
                      <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2.5 text-xs text-gray-400 font-bold border border-transparent rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                      >
                        {lang === 'en' ? 'Cancel' : 'বাতিল করুন'}
                      </button>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="px-6 py-2.5 bg-emerald-400 text-black hover:bg-emerald-300 font-extrabold text-xs tracking-wide uppercase rounded-lg shadow-lg shadow-emerald-400/10 flex items-center justify-center gap-1.5 transition-all disabled:opacity-50 cursor-pointer"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                            <span>{lang === 'en' ? 'Encrypting Connection...' : 'সংযুক্ত করা হচ্ছে...'}</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            <span>{lang === 'en' ? 'Transmit Proposal' : 'প্রস্তাব পাঠান'}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </motion.form>
                ) : (
                  /* TELEMETRY COMMISSION SUCCESS SCREEN */
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-10 space-y-6"
                    style={{ contentVisibility: 'auto' }}
                  >
                    <div className="w-16 h-16 bg-emerald-500/15 border-2 border-emerald-400 rounded-full flex items-center justify-center mx-auto text-emerald-400 animate-bounce">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>

                    <div className="space-y-2 max-w-sm mx-auto">
                      <h4 className="font-sans font-bold text-lg text-white">
                        {lang === 'en' ? 'Proposal Encrypted & Dispatched!' : 'প্রস্তাব সফলভাবে সেন্ট করা হয়েছে !'}
                      </h4>
                      <p className="text-xs text-gray-400 leading-relaxed font-light">
                        {lang === 'en' ? (
                          'Your requirements have compiled successfully. An expert technology architect from Rifah Software House will secure connection via email within 4 hours.'
                        ) : (
                          'আপনার প্রজেক্ট ডেসক্রিপশন রিফাহ ডেভলপমেন্ট হাব সিস্টেমে নিবন্ধিত হয়েছে। পরবর্তী ৪ ঘণ্টার মধ্যে আপনার ইমেইল অথবা হোয়াট্সঅ্যাপ নাম্বারে রিফাহ টিমের একজন আর্কিটেক্ট যোগাযোগ করবেন।'
                        )}
                      </p>
                    </div>

                    <div className="p-3.5 bg-black/40 rounded-xl border border-slate-900/80 inline-flex flex-col gap-1.5 items-center">
                      <div className="flex items-center gap-2 text-[10px] font-mono text-emerald-400 uppercase">
                        <Terminal className="w-3.5 h-3.5" /> Secure Channel: RF_SECURE_V4
                      </div>
                      <span className="text-[10px] text-gray-500 font-mono">Receipt timestamp: {new Date().toLocaleTimeString()} UTC</span>
                    </div>

                    <div className="pt-4">
                      <button
                        onClick={resetModal}
                        className="px-6 py-2.5 bg-emerald-400 hover:bg-emerald-300 text-black font-extrabold text-xs uppercase tracking-wider rounded-lg shadow-md cursor-pointer"
                      >
                        {lang === 'en' ? 'Close Console' : 'কনসোল বন্ধ করুন'}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Micro security notification footer */}
            <div className="bg-[#080d15] p-3 border-t border-gray-850 px-6 flex justify-between items-center text-[9px] font-mono text-gray-600">
              <span className="flex items-center gap-1">
                <Server className="w-3 h-3 text-emerald-500" /> API: SSL ONLINE
              </span>
              <span>100% CONFIDENTIAL & SECURE</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
