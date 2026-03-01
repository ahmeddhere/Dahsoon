
import React from 'react';
import { JOURNAL_ENTRIES } from '../constants';

const Journal: React.FC = () => {
  const featured = JOURNAL_ENTRIES[0];
  const others = JOURNAL_ENTRIES.slice(1);

  return (
    <div className="pt-20 pb-24 animate-in fade-in duration-500">
      <header className="max-w-4xl mx-auto px-6 text-center mb-16">
        <span className="text-primary text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">The Nomadic Journal</span>
        <h1 className="text-5xl md:text-7xl font-black font-editorial text-[#181311] leading-[1] mb-6">Stories from <br /> the Horn.</h1>
        <p className="text-lg text-gray-500 font-serif italic max-w-xl mx-auto leading-relaxed">
          Capturing the soul of Somalia through photography essays and untold narratives.
        </p>
      </header>

      {/* Featured Entry */}
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <article className="group relative rounded-[2.5rem] overflow-hidden cursor-pointer shadow-2xl">
          <div className="aspect-[21/9] w-full relative">
            <img src={featured.imageUrl} alt={featured.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#181311]/90 via-[#181311]/30 to-transparent"></div>
          </div>
          <div className="absolute inset-0 flex items-end p-8 md:p-16">
            <div className="max-w-2xl space-y-6">
              <div className="flex items-center gap-4">
                <span className="px-3 py-1 bg-primary text-[9px] font-black uppercase tracking-widest rounded-full text-white">
                  {featured.category}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/70">
                  {featured.readTime} • By {featured.author}
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold font-editorial text-white leading-tight">
                {featured.title}
              </h2>
              <p className="text-lg text-white/80 font-serif leading-relaxed line-clamp-2 italic">
                {featured.excerpt}
              </p>
              <button className="flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-full font-bold text-[10px] uppercase tracking-widest hover:bg-background-dark transition-all shadow-xl">
                Read Story
                <span className="material-symbols-outlined text-base">arrow_right_alt</span>
              </button>
            </div>
          </div>
        </article>
      </section>

      {/* Grid Entries */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-12 border-b border-gray-100 pb-6">
          <h3 className="text-2xl font-bold font-editorial text-[#181311]">Latest Dispatches</h3>
          <div className="hidden md:flex gap-8">
            {['All', 'Culture', 'Travel', 'History'].map((cat, i) => (
              <button key={cat} className={`text-[10px] font-black uppercase tracking-widest transition-colors ${i === 0 ? 'text-primary border-b border-primary pb-1' : 'text-gray-400 hover:text-[#181311]'}`}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
          {JOURNAL_ENTRIES.map((entry) => (
            <article key={entry.id} className="group cursor-pointer">
              <div className="aspect-[4/3] rounded-[2rem] overflow-hidden mb-6 shadow-xl shadow-black/5">
                <img src={entry.imageUrl} alt={entry.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-primary text-[9px] font-black uppercase tracking-widest">{entry.category}</span>
                  <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{entry.date}</span>
                </div>
                <h4 className="text-xl font-bold font-editorial leading-tight group-hover:text-primary transition-colors">
                  {entry.title}
                </h4>
                <p className="text-gray-500 text-sm font-serif leading-relaxed line-clamp-3 italic">
                  {entry.excerpt}
                </p>
                <div className="pt-3 flex items-center gap-2 group/link">
                  <span className="text-[10px] font-black uppercase tracking-widest border-b border-gray-200 group-hover/link:border-primary transition-colors">Read More</span>
                  <span className="material-symbols-outlined text-base transition-transform group-hover/link:translate-x-1">arrow_forward</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-20 flex justify-center">
          <button className="px-12 py-4 bg-primary text-white border-2 border-primary rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-background-dark hover:border-background-dark transition-all active:scale-95">
            Load Older Stories
          </button>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="max-w-7xl mx-auto px-6 mt-24">
        <div className="bg-[#f9f6f0] rounded-[3rem] p-10 md:p-20 text-center border border-primary/5 relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-6 relative z-10">
            <div className="size-12 bg-white rounded-full flex items-center justify-center mx-auto shadow-lg">
              <span className="material-symbols-outlined text-primary text-2xl">mail</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold font-editorial">Stay with the Caravan.</h2>
            <p className="text-base text-gray-600 font-serif italic leading-relaxed">
              Join our community for monthly dispatches of hidden gems and nomad stories.
            </p>
            <form className="flex flex-col md:flex-row gap-3">
              <input 
                type="email" 
                placeholder="Email address" 
                className="flex-1 h-14 px-6 rounded-2xl border-none bg-white text-base focus:ring-2 focus:ring-primary/20 shadow-sm"
              />
              <button className="h-14 px-10 bg-primary text-white rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-background-dark transition-all">
                Join Journal
              </button>
            </form>
            <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Respecting your privacy since 2023.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Journal;
