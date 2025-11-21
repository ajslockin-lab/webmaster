import React from 'react';
import { ExternalLink, MapPin, Star, Calendar, ArrowRight, Sparkles } from 'lucide-react';

const featuredResources = [
  {
    id: 1,
    title: "The Place of Forsyth",
    category: "Emergency Assistance",
    description: "Serving Forsyth County for over 45 years with financial assistance, food, clothing, and workforce development programs.",
    image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=1000",
    location: "2550 The Place Cir",
    icon: Star,
    accent: "bg-orange-500"
  },
  {
    id: 2,
    title: "Cumming Fairgrounds",
    category: "Community Events",
    description: "The heart of entertainment in Cumming, hosting the annual Country Fair, rodeos, and large-scale community gatherings.",
    image: "https://images.unsplash.com/photo-1544270941-47df99819346?auto=format&fit=crop&q=80&w=1000",
    location: "235 Castleberry Rd",
    icon: Calendar,
    accent: "bg-blue-500"
  },
  {
    id: 3,
    title: "Forsyth County Library",
    category: "Education & Tech",
    description: "A vital hub for learning with four branches offering technology access, literacy programs, and community meeting spaces.",
    image: "https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&q=80&w=1000",
    location: "585 Dahlonega St",
    icon: Sparkles,
    accent: "bg-purple-500"
  }
];

export const FeaturedResources: React.FC = () => {
  return (
    <section id="featured" className="py-24 bg-white dark:bg-slate-950 relative reveal overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50 dark:bg-slate-900/50 -skew-x-12 transform translate-x-32 -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <span className="text-brand-600 dark:text-brand-400 font-bold tracking-wider uppercase text-sm flex items-center gap-2">
              <span className="w-8 h-[2px] bg-brand-500"></span>
              Community Spotlight
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mt-3 text-slate-900 dark:text-white">
              Featured <span className="italic text-slate-500 dark:text-slate-500">Pillars</span>
            </h2>
          </div>
          <a href="#directory" className="group flex items-center gap-2 px-6 py-3 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-medium transition-all hover:bg-brand-500 hover:text-white">
            View all 15+ resources 
            <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredResources.map((resource, index) => (
            <div key={resource.id} className="group relative rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col h-full isolate">
              
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity duration-500"></div>
                <img 
                  src={resource.image} 
                  alt={resource.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000 ease-out"
                />
                <div className={`absolute top-4 left-4 z-20 ${resource.accent} text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-lg flex items-center gap-1.5 tracking-wide`}>
                  <resource.icon size={12} />
                  {resource.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-grow relative">
                {/* Hover Decoration */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-50 dark:bg-brand-900/20 rounded-bl-[4rem] -mr-4 -mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors relative z-10">
                  {resource.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6 flex-grow leading-relaxed text-base relative z-10">
                  {resource.description}
                </p>
                
                <div className="flex items-center justify-between pt-6 border-t border-slate-100 dark:border-slate-800 mt-auto relative z-10">
                  <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm font-medium">
                    <MapPin size={18} className="text-brand-500" />
                    <span className="truncate max-w-[140px]">{resource.location}</span>
                  </div>
                  <button className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white flex items-center justify-center hover:bg-brand-600 hover:text-white transition-all duration-300 hover:scale-110 shadow-sm">
                    <ExternalLink size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};