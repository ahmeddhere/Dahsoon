
import React from 'react';
import { EXPERIENCES, IMAGES } from '../constants';

const Experiences: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500">
      {/* Experience Hero */}
      <section className="relative h-[80vh] flex items-end px-6 overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMAGES.HERO_MAIN} alt="Experience landscape" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background-light via-black/30 to-transparent"></div>
        </div>
        <div className="max-w-7xl mx-auto w-full pb-20 relative z-10 space-y-6">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent-teal/20 text-accent-teal border border-accent-teal/30 text-[10px] font-black uppercase tracking-[0.3em] backdrop-blur-md">
            Curated Journeys
          </span>
          <h1 className="text-7xl md:text-9xl font-medium text-white font-serif leading-none">
            Immersive <br /> Experiences
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-light max-w-2xl leading-relaxed">
            Venture beyond the ordinary. Discover the soul of the Horn through curated trails and forgotten stories.
          </p>
        </div>
      </section>

      {/* Categories Sticky Nav */}
      <div className="sticky top-20 z-40 px-6 py-8">
        <div className="max-w-4xl mx-auto glass-nav rounded-full p-2 border border-white/50 shadow-xl shadow-black/5 flex items-center gap-2 overflow-x-auto hide-scrollbar">
          {['All Experiences', 'Cultural Immersion', 'Coastal Sailing', 'Desert Treks', 'Archaeological'].map((cat, i) => (
            <button 
              key={cat} 
              className={`px-8 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                i === 0 ? 'bg-primary text-white shadow-lg shadow-primary/20 hover:bg-background-dark' : 'hover:bg-white/50 text-[#181311]/70'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-20 space-y-32">
        {/* Top Rated Experiences */}
        <section>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-4">
              <h2 className="text-5xl md:text-7xl font-medium font-serif">Top Rated Experiences</h2>
              <p className="text-gray-500 text-lg max-w-lg">Our most sought-after journeys, tested and loved by fellow nomads.</p>
            </div>
            <div className="flex gap-3">
              <button className="size-14 rounded-full border border-gray-200 flex items-center justify-center hover:bg-white transition-colors">
                <span className="material-symbols-outlined text-2xl">chevron_left</span>
              </button>
              <button className="size-14 rounded-full border border-gray-200 flex items-center justify-center hover:bg-white transition-colors">
                <span className="material-symbols-outlined text-2xl">chevron_right</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="group flex flex-col cursor-pointer">
                <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden mb-8 shadow-sm">
                  <img src={exp.imageUrl} alt={exp.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                  {exp.tag && (
                    <div className="absolute top-6 left-6 z-20">
                      <span className="bg-white/95 backdrop-blur-md px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest text-[#181311]">
                        {exp.tag}
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                </div>
                <div className="px-2 space-y-4">
                  <div className="flex items-center gap-6 text-[10px] font-black text-primary tracking-[0.2em] uppercase">
                    <span className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-lg">schedule</span>
                      {exp.duration}
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-lg">signal_cellular_alt</span>
                      {exp.difficulty}
                    </span>
                  </div>
                  <h3 className="text-3xl font-medium font-serif group-hover:text-primary transition-colors">{exp.title}</h3>
                  <p className="text-gray-500 leading-relaxed line-clamp-2">{exp.description}</p>
                  <div className="pt-4 flex items-center justify-between border-t border-gray-100">
                    <span className="text-xl font-bold">From {exp.price}</span>
                    <button className="size-12 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all">
                      <span className="material-symbols-outlined">arrow_forward</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Seasonal Adventure Callout */}
        <section className="bg-[#f2efe9] rounded-[4rem] p-10 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 blur-[120px] rounded-full"></div>
          <div className="max-w-3xl mb-16 space-y-4">
            <span className="text-primary font-black uppercase tracking-[0.3em] text-xs">Limited Time</span>
            <h2 className="text-5xl md:text-8xl font-medium font-serif leading-none">Seasonal <br /> Adventures</h2>
            <p className="text-xl text-gray-600 font-light leading-relaxed">
              Experience Somalia when the landscape transforms. From the monsoon-fed greenery of the south to the migrating whale sharks of the Gulf.
            </p>
          </div>

          <div className="space-y-12">
            <div className="group grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-white rounded-[3rem] p-8 shadow-xl shadow-black/5 border border-white/40">
              <div className="aspect-square rounded-[2rem] overflow-hidden">
                <img src={IMAGES.LAG_BADANA} alt="Seasonal" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
              </div>
              <div className="space-y-8 pr-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-accent-teal text-sm font-black uppercase tracking-widest">
                    <span className="material-symbols-outlined">cloudy_snowing</span>
                    Post-Monsoon Peak
                  </div>
                  <h3 className="text-4xl md:text-6xl font-medium font-serif">Lag Badana Wild Bloom</h3>
                  <p className="text-gray-500 text-lg leading-relaxed">
                    During October and November, the southern forests explode in vibrant flora. Trek through ancient mangroves and see rare endemic birds.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-8 border-y border-gray-100 py-8">
                  <div>
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">Window</span>
                    <span className="text-xl font-medium">Oct — Nov</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">Group Size</span>
                    <span className="text-xl font-medium">Max 6 People</span>
                  </div>
                </div>
                <div className="flex items-center gap-8">
                  <span className="text-3xl font-bold">$2,100 <span className="text-sm text-gray-400 font-normal">/ person</span></span>
                  <button className="bg-primary text-white px-10 py-5 rounded-2xl font-bold hover:bg-background-dark transition-all flex items-center gap-3">
                    Reserve Slot
                    <span className="material-symbols-outlined">calendar_today</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Experiences;
