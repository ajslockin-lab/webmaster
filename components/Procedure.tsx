import React, { useState } from 'react';
import { HelpCircle, Utensils, Home, GraduationCap, HeartPulse, Gavel, CheckCircle, RefreshCw, ArrowRight, Activity, Heart, Hand, Truck } from 'lucide-react';

export const ResourceWizard: React.FC = () => {
  const [step, setStep] = useState(0);
  const [selection, setSelection] = useState<string | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [path, setPath] = useState<'need' | 'give' | null>(null);

  const startOptions = [
    { id: 'need', label: 'I Need Help', sub: 'Find resources for me or family', icon: HelpCircle },
    { id: 'give', label: 'I Want to Help', sub: 'Volunteer or Donate', icon: Heart },
  ];

  const needSteps = [
    {
      question: "What is your primary need?",
      options: [
        { id: 'basic', label: 'Basic Essentials', sub: 'Food, Housing, Clothing', icon: Home },
        { id: 'health', label: 'Health & Care', sub: 'Medical, Mental, Rehab', icon: HeartPulse },
        { id: 'growth', label: 'Growth & Future', sub: 'Education, Jobs, Legal', icon: GraduationCap },
      ]
    },
    {
      question: "How urgent is this?",
      options: [
        { id: 'urgent', label: 'Immediate Crisis', sub: 'I need help right now', icon: Activity },
        { id: 'soon', label: 'Next Few Days', sub: 'Running low on supplies', icon: Utensils },
        { id: 'info', label: 'Planning Ahead', sub: 'Just researching', icon: CheckCircle },
      ]
    }
  ];

  const giveSteps = [
    {
      question: "How would you like to contribute?",
      options: [
        { id: 'time', label: 'Volunteer Time', sub: 'Events, Mentorship', icon: Hand },
        { id: 'items', label: 'Donate Goods', sub: 'Food, Clothes, Supplies', icon: Truck },
        { id: 'money', label: 'Financial Gift', sub: 'Secure Donations', icon: Heart },
      ]
    }
  ];

  const currentSteps = path === 'give' ? giveSteps : needSteps;

  const handleStart = (id: string) => {
    setPath(id as 'need' | 'give');
    setStep(0);
  };

  const handleOptionClick = (id: string) => {
    setSelection(id);
    setHistory([...history, id]);
    setTimeout(() => {
      setStep(prev => prev + 1);
      setSelection(null);
    }, 400);
  };

  const resetWizard = () => {
    setStep(0);
    setSelection(null);
    setHistory([]);
    setPath(null);
  };

  return (
    <section id="wizard" className="py-24 bg-brand-50 dark:bg-slate-900/50 reveal border-y border-brand-100 dark:border-slate-800 no-print">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] shadow-2xl shadow-brand-900/10 overflow-hidden border border-slate-200 dark:border-slate-700 relative min-h-[600px] flex flex-col">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-brand-600 to-brand-500 p-10 text-white text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full blur-2xl -ml-12 -mb-12"></div>
            
            <h2 className="text-4xl font-display font-bold relative z-10 mb-2">Community Connector</h2>
            <p className="text-brand-100 relative z-10 text-lg">Whether you need support or want to give back, we'll guide you.</p>
          </div>

          {/* Content Area */}
          <div className="flex-grow p-8 md:p-16 flex flex-col justify-center items-center transition-all duration-500">
            {!path ? (
               <div className="w-full max-w-3xl animate-fade-in-up">
                 <h3 className="text-3xl md:text-4xl font-bold text-center mb-12 text-slate-800 dark:text-white">
                   Where should we start?
                 </h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   {startOptions.map((opt) => (
                     <button
                       key={opt.id}
                       onClick={() => handleStart(opt.id)}
                       className="group relative p-8 rounded-3xl border-2 border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 hover:border-brand-300 dark:hover:border-brand-700 text-left transition-all duration-300 hover:-translate-y-2 hover:shadow-xl flex flex-col items-center text-center"
                     >
                       <div className="w-24 h-24 rounded-2xl mb-6 flex items-center justify-center transition-all duration-300 shadow-sm bg-white dark:bg-slate-700 text-brand-500 group-hover:bg-brand-500 group-hover:text-white group-hover:scale-110">
                         <opt.icon size={48} strokeWidth={1.5} />
                       </div>
                       <span className="block font-bold text-2xl mb-2 text-slate-900 dark:text-white">{opt.label}</span>
                       <span className="text-base text-slate-500 dark:text-slate-400">{opt.sub}</span>
                     </button>
                   ))}
                 </div>
               </div>
            ) : step < currentSteps.length ? (
              <div className="w-full max-w-3xl animate-fade-in-up" key={step}>
                {/* Progress Bar */}
                <div className="mb-12 flex justify-center items-center gap-4">
                   <div className="flex gap-3">
                     {currentSteps.map((_, i) => (
                       <div key={i} className={`h-2.5 rounded-full transition-all duration-500 ${i === step ? 'w-12 bg-brand-500' : i < step ? 'w-2.5 bg-brand-300' : 'w-2.5 bg-slate-200 dark:bg-slate-700'}`}></div>
                     ))}
                     <div className="w-2.5 h-2.5 rounded-full bg-slate-200 dark:bg-slate-700"></div>
                   </div>
                </div>

                <h3 className="text-3xl md:text-4xl font-bold text-center mb-12 text-slate-800 dark:text-white">
                  {currentSteps[step].question}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {currentSteps[step].options.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => handleOptionClick(opt.id)}
                      className={`group relative p-8 rounded-3xl border-2 text-left transition-all duration-300 hover:-translate-y-2 hover:shadow-xl flex flex-col items-center text-center ${
                        selection === opt.id
                          ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 ring-4 ring-brand-500/20'
                          : 'border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 hover:border-brand-300 dark:hover:border-brand-700'
                      }`}
                    >
                      <div className={`w-20 h-20 rounded-2xl mb-6 flex items-center justify-center transition-all duration-300 shadow-sm ${
                        selection === opt.id ? 'bg-brand-500 text-white scale-110' : 'bg-white dark:bg-slate-700 text-brand-500 group-hover:bg-brand-500 group-hover:text-white group-hover:scale-110'
                      }`}>
                        <opt.icon size={36} strokeWidth={1.5} />
                      </div>
                      <span className="block font-bold text-xl mb-2 text-slate-900 dark:text-white">{opt.label}</span>
                      <span className="text-sm text-slate-500 dark:text-slate-400 leading-tight">{opt.sub}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center animate-fade-in-up w-full max-w-2xl">
                <div className="w-28 h-28 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg animate-blob">
                  <CheckCircle size={56} />
                </div>
                <h3 className="text-4xl font-bold mb-6 text-slate-900 dark:text-white">
                  {path === 'give' ? 'Great Ways to Help!' : 'Matches Found!'}
                </h3>
                <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">
                  {path === 'give' 
                    ? "Based on your interest in volunteering, we recommend connecting with The Place of Forsyth and Mentor Me North Georgia."
                    : "We found several resources that match your needs. Check out the Family Promise center and local food pantries below."
                  }
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <a 
                    href="#directory"
                    onClick={resetWizard}
                    className="px-10 py-4 bg-brand-600 text-white rounded-2xl font-bold hover:bg-brand-700 transition-colors shadow-xl shadow-brand-500/30 flex items-center justify-center gap-2"
                  >
                    View Matches <ArrowRight size={20} />
                  </a>
                  <button 
                    onClick={resetWizard}
                    className="px-10 py-4 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 rounded-2xl font-bold hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors flex items-center justify-center gap-2"
                  >
                    <RefreshCw size={20} /> Start Over
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};