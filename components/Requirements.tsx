import React, { useState } from 'react';
    import { Send, Check, AlertCircle } from 'lucide-react';
    
    export const SubmitResource: React.FC = () => {
      const [formData, setFormData] = useState({
        orgName: '',
        category: '',
        description: '',
        contact: ''
      });
      const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
    
      const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');
        // Simulate API call
        setTimeout(() => {
          setStatus('success');
          setFormData({ orgName: '', category: '', description: '', contact: '' });
        }, 1500);
      };
    
      return (
        <section id="submit" className="py-24 bg-white dark:bg-slate-950 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              
              {/* Left Side Info */}
              <div>
                <span className="text-brand-600 dark:text-brand-400 font-bold tracking-wider uppercase text-sm">Get Involved</span>
                <h2 className="text-4xl md:text-5xl font-display font-bold mt-2 mb-6 text-slate-900 dark:text-white">
                  Know a resource we missed?
                </h2>
                <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                  Our community grows stronger when we share information. If you know of a non-profit, event, or service in Forsyth County that should be listed, let us know!
                </p>
                
                <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <AlertCircle size={20} className="text-brand-500" />
                    Submission Guidelines
                  </h3>
                  <ul className="space-y-3 text-slate-600 dark:text-slate-400">
                    <li className="flex gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-2"></span>
                      Must be located within Forsyth County limits.
                    </li>
                    <li className="flex gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-2"></span>
                      Services should be free or low-cost.
                    </li>
                    <li className="flex gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-2"></span>
                      Verified non-profit or government status preferred.
                    </li>
                  </ul>
                </div>
              </div>
    
              {/* Right Side Form */}
              <div className="bg-white dark:bg-slate-900 p-8 md:p-10 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 relative overflow-hidden">
                
                {status === 'success' ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-white dark:bg-slate-900 z-10 animate-fade-in-up">
                    <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mb-6">
                      <Check size={40} />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
                    <p className="text-slate-500 text-center max-w-xs">Your submission has been received and will be reviewed by our team shortly.</p>
                    <button 
                      onClick={() => setStatus('idle')}
                      className="mt-8 text-brand-600 font-medium hover:text-brand-700"
                    >
                      Submit another
                    </button>
                  </div>
                ) : null}
    
                <form onSubmit={handleSubmit} className={`space-y-6 transition-opacity duration-300 ${status === 'success' ? 'opacity-0' : 'opacity-100'}`}>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Organization Name</label>
                    <input
                      required
                      type="text"
                      value={formData.orgName}
                      onChange={e => setFormData({...formData, orgName: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-brand-500 outline-none transition-all"
                      placeholder="e.g. Downtown Food Pantry"
                    />
                  </div>
    
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Category</label>
                    <select
                      required
                      value={formData.category}
                      onChange={e => setFormData({...formData, category: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-brand-500 outline-none transition-all"
                    >
                      <option value="">Select a category...</option>
                      <option value="Food">Food Assistance</option>
                      <option value="Health">Health & Wellness</option>
                      <option value="Housing">Housing</option>
                      <option value="Education">Education</option>
                      <option value="Events">Events</option>
                    </select>
                  </div>
    
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Description</label>
                    <textarea
                      required
                      rows={4}
                      value={formData.description}
                      onChange={e => setFormData({...formData, description: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-brand-500 outline-none transition-all resize-none"
                      placeholder="Tell us about the services provided..."
                    />
                  </div>
    
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full py-4 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold shadow-lg hover:shadow-brand-500/25 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {status === 'submitting' ? (
                      'Submitting...'
                    ) : (
                      <>
                        Submit Resource <Send size={18} />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      );
    };