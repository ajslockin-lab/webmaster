
import React, { useState } from 'react';
import { TrendingUp, UserCheck, Building, Calendar, Calculator, ArrowRight, Heart } from 'lucide-react';

const StatCard = ({ icon: Icon, value, label, delay }: { icon: any, value: string, label: string, delay: string }) => {
  return (
    <div className="relative p-6 md:p-8 rounded-2xl bg-white/5 dark:bg-slate-800/50 border border-white/10 backdrop-blur-sm group hover:bg-white/10 transition-all duration-500 reveal" style={{ transitionDelay: delay }}>
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-400 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
      <div className="w-12 h-12 bg-brand-500/20 rounded-xl flex items-center justify-center text-brand-300 mb-4 group-hover:scale-110 transition-transform duration-300">
        <Icon size={24} />
      </div>
      <div className="text-4xl md:text-5xl font-display font-bold mb-2 text-white tracking-tight">
        {value}
      </div>
      <div className="text-sm uppercase tracking-widest font-medium text-brand-200/80 group-hover:text-brand-200 transition-colors">
        {label}
      </div>
    </div>
  );
};

const ImpactCalculator = () => {
  const [amount, setAmount] = useState(50);

  const metrics = {
    meals: Math.floor(amount / 2.50), // $2.50 per meal
    hours: (amount / 25).toFixed(1),   // $25 per hour of support
    kits: Math.floor(amount / 15)      // $15 per hygiene kit
  };

  return (
    <div className="mt-16 bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl reveal">
      <div className="flex flex-col md:flex-row gap-12 items-center">
        <div className="flex-1 space-y-6">
          <div className="flex items-center gap-3 text-brand-300 font-bold uppercase tracking-wider text-sm">
            <Calculator size={18} />
            <span>Interactive Tool</span>
          </div>
          <h3 className="text-3xl font-bold text-white">See Your Impact</h3>
          <p className="text-slate-300 text-lg">
            Curious how financial support helps our local non-profits? Use this calculator to see how far a donation goes in Forsyth County.
          </p>
          
          <div className="space-y-4 pt-4">
            <div className="flex justify-between text-white font-medium">
              <span>Donation Amount</span>
              <span className="text-brand-300 text-2xl font-bold">${amount}</span>
            </div>
            <input 
              type="range" 
              min="10" 
              max="500" 
              step="10"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand-500 hover:accent-brand-400 transition-all"
            />
            <div className="flex justify-between text-xs text-slate-500 uppercase font-bold tracking-widest">
              <span>$10</span>
              <span>$500</span>
            </div>
          </div>
        </div>

        <div className="flex-1 w-full">
          <div className="grid grid-cols-1 gap-4">
            <div className="bg-slate-900/50 p-6 rounded-2xl border border-white/5 flex items-center gap-6 transform hover:scale-102 transition-transform">
              <div className="w-16 h-16 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400">
                <UtensilsIcon />
              </div>
              <div>
                <div className="text-3xl font-bold text-white">{metrics.meals}</div>
                <div className="text-slate-400 text-sm uppercase tracking-wider">Nutritious Meals Provided</div>
              </div>
            </div>
            
            <div className="bg-slate-900/50 p-6 rounded-2xl border border-white/5 flex items-center gap-6 transform hover:scale-102 transition-transform">
               <div className="w-16 h-16 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400">
                <Heart size={28} />
              </div>
              <div>
                <div className="text-3xl font-bold text-white">{metrics.kits}</div>
                <div className="text-slate-400 text-sm uppercase tracking-wider">Hygiene Kits Distributed</div>
              </div>
            </div>

             <div className="bg-slate-900/50 p-6 rounded-2xl border border-white/5 flex items-center gap-6 transform hover:scale-102 transition-transform">
               <div className="w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                <ClockIcon />
              </div>
              <div>
                <div className="text-3xl font-bold text-white">{metrics.hours} hrs</div>
                <div className="text-slate-400 text-sm uppercase tracking-wider">Crisis Counseling Funded</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Simple icons for the calculator to avoid extra imports if possible, or just use Lucide
const UtensilsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>
);

const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
);

export const CommunityStats: React.FC = () => {
  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden no-print">
      {/* Dynamic Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-brand-950 to-slate-900"></div>
        <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-800 via-slate-900 to-slate-900"></div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-[80px] animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-purple-600/20 rounded-full blur-[80px] animate-pulse-slow" style={{ animationDelay: '1s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-900/50 border border-brand-700 text-brand-300 text-xs font-bold uppercase tracking-wider mb-4">
               <TrendingUp size={12} />
               Annual Impact Report
             </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 leading-tight">
              Strength in <span className="text-brand-400">Numbers</span>
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed">
              Forsyth County is one of the fastest-growing communities in Georgia. Our network adapts to meet the increasing needs of our diverse population through collaboration and dedicated service.
            </p>
          </div>
          <div className="text-right hidden md:block">
            <p className="text-sm text-slate-400">Last updated: May 2025</p>
            <p className="text-sm text-slate-400">Source: Forsyth County Chamber</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <StatCard 
            icon={UserCheck} 
            value="260k+" 
            label="Community Members" 
            delay="0ms"
          />
          <StatCard 
            icon={Building} 
            value="300+" 
            label="Non-Profit Org's" 
            delay="100ms"
          />
           <StatCard 
            icon={Calendar} 
            value="1.2k" 
            label="Annual Events" 
            delay="200ms"
          />
           <StatCard 
            icon={TrendingUp} 
            value="$5M+" 
            label="Aid Distributed" 
            delay="300ms"
          />
        </div>

        <ImpactCalculator />

        <div className="mt-16 p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-brand-500/10 animate-pulse"></div>
          <h3 className="relative z-10 text-2xl font-bold mb-4">Join the Movement</h3>
          <p className="relative z-10 text-slate-300 max-w-2xl mx-auto mb-8">
            Whether you need help or want to help, your involvement makes Cumming stronger. Sign up for our monthly newsletter to stay connected.
          </p>
          <form className="relative z-10 flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="px-6 py-3 rounded-xl bg-slate-800 border border-slate-600 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-brand-400 outline-none flex-grow"
            />
            <button type="submit" className="px-6 py-3 rounded-xl bg-brand-500 hover:bg-brand-400 text-white font-bold transition-colors shadow-lg shadow-brand-500/25 flex items-center gap-2 justify-center group">
              Subscribe <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
