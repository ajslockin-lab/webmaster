import React from 'react';
import { Code2 } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="bg-slate-900 dark:bg-white p-1.5 rounded-lg text-white dark:text-slate-900">
            <Code2 size={20} />
          </div>
          <span className="font-display font-bold text-lg text-slate-900 dark:text-white">
            TSA Webmaster
          </span>
        </div>
        
        <div className="text-sm text-slate-500 dark:text-slate-400 text-center md:text-right">
          <p>Based on the 2025 & 2026 National TSA Conference Guidelines.</p>
          <p className="mt-1">Designed for educational purposes.</p>
        </div>
      </div>
    </footer>
  );
};