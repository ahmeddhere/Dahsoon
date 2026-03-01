
import React, { useState } from 'react';
// Changed import from 'react-router-dom' to 'react-router' to fix export errors
import { Link, useNavigate } from 'react-router-dom';
import { DESTINATIONS, IMAGES } from '../constants';
import { SafetyRating } from '../types';

const Home: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/destinations?search=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      navigate('/destinations');
    }
  };

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
        {/* Background Layer */}
        <div className="absolute inset-0 z-0">
          <img 
            src={IMAGES.HERO_MAIN} 
            alt="Somalia landscape" 
            className="w-full h-full object-cover animate-[scale-up_20s_ease-out_infinite_alternate]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-background-light/95"></div>
        </div>

        {/* Content Layer */}
        <div className="relative z-10 w-full max-w-4xl text-center flex flex-col items-center">
          {/* Text Hierarchy */}
          <div className="space-y-6 mb-12 animate-in slide-in-from-bottom-4 duration-1000">
            <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-2xl leading-[1.1] font-display">
              Discover the <br /> 
              <span className="text-primary italic font-normal">Untouched Soul</span>
            </h1>
            
            {/* Shorter Enhanced Slogan */}
            <div className="flex flex-col items-center gap-3">
              <div className="h-px w-12 bg-primary/50"></div>
              <span className="inline-block text-white font-black text-[10px] md:text-xs uppercase tracking-[0.5em] drop-shadow-lg px-6 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10">
                Somalia’s Untold Navigator
              </span>
            </div>
          </div>

          {/* Compact Search Area */}
          <div className="w-full max-w-xl animate-in slide-in-from-bottom-8 duration-1000 delay-200">
            <form 
              onSubmit={handleSearch}
              className="group bg-white/10 backdrop-blur-3xl p-1.5 rounded-full shadow-2xl border border-white/20 flex items-center transition-all hover:bg-white/15"
            >
              <div className="flex-1 relative flex items-center px-4 md:px-6">
                <span className="material-symbols-outlined text-white/60 group-focus-within:text-primary transition-colors">search</span>
                <input 
                  type="text" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Where to?"
                  className="w-full h-10 md:h-12 bg-transparent border-none focus:ring-0 text-white placeholder:text-white/40 text-sm md:text-base font-medium"
                />
              </div>
              <button 
                type="submit"
                className="bg-primary hover:bg-background-dark text-white h-10 md:h-12 px-6 md:px-8 rounded-full font-black text-[10px] md:text-xs uppercase tracking-widest transition-all flex items-center gap-2 active:scale-95 shadow-lg"
              >
                Explore
                <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-1">arrow_right_alt</span>
              </button>
            </form>

            {/* Quick Category Links */}
            <div className="flex flex-wrap items-center justify-center gap-6 mt-8">
              {[
                { label: 'Nature', icon: 'forest' },
                { label: 'History', icon: 'history_edu' },
                { label: 'Coastal', icon: 'water' }
              ].map((cat) => (
                <button 
                  key={cat.label}
                  type="button"
                  onClick={() => navigate(`/destinations?cat=${cat.label}`)}
                  className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-all group"
                >
                  <span className="material-symbols-outlined text-base opacity-40 group-hover:text-primary group-hover:opacity-100 transition-all">{cat.icon}</span>
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/20 animate-pulse">
          <span className="text-[8px] font-black uppercase tracking-[0.4em]">Scroll</span>
          <span className="material-symbols-outlined text-base">expand_more</span>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="max-w-7xl mx-auto px-6 py-32">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <span className="text-primary font-bold uppercase tracking-widest text-xs">Curated Selection</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#181311]">Featured Destinations</h2>
          </div>
          <div className="flex gap-3">
            <button className="size-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-white transition-colors">
              <span className="material-symbols-outlined">west</span>
            </button>
            <button className="size-12 rounded-full bg-[#181311] text-white flex items-center justify-center">
              <span className="material-symbols-outlined">east</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DESTINATIONS.slice(0, 3).map((dest) => (
            <Link key={dest.id} to={`/destinations/${dest.id}`} className="group flex flex-col bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-50">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={dest.imageUrl} alt={dest.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-5 right-5 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
                  <span className={`material-symbols-outlined text-sm ${dest.safety === SafetyRating.HIGH ? 'text-green-600' : 'text-amber-500'}`}>
                    {dest.safety === SafetyRating.HIGH ? 'verified_user' : 'shield'}
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#181311]">{dest.safety}</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <div className="p-8 space-y-3">
                <div className="flex items-center gap-2 text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em]">
                  <span className="material-symbols-outlined text-sm">location_on</span>
                  {dest.location}
                </div>
                <h3 className="text-2xl font-bold text-[#181311] transition-colors group-hover:text-primary">{dest.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">{dest.description}</p>
                <div className="pt-4 flex items-center justify-between border-t border-gray-100 mt-2">
                  <span className="text-xs font-bold uppercase tracking-widest border-b-2 border-primary pb-1">Explore Guide</span>
                  <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">north_east</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Guide Section */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="bg-[#fcf7ef] rounded-[3.5rem] p-8 md:p-20 border border-primary/5">
          <div className="space-y-8 relative z-10 max-w-2xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest">
              <span className="material-symbols-outlined text-lg">explore</span>
              Navigator
            </span>
            <h2 className="text-5xl md:text-7xl font-bold text-[#181311] leading-[1.1] font-display">
              Navigate the <br /> Horn.
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mx-auto max-w-xl">
              Explore the diverse regions of Somalia. From the misty peaks of the north to the pristine beaches of the south. We invite you to discover the untouched landscapes and rich history of the Horn of Africa.
            </p>
          </div>
        </div>
      </section>
      
      <style>{`
        @keyframes scale-up {
          from { transform: scale(1); }
          to { transform: scale(1.15); }
        }
      `}</style>
    </div>
  );
};

export default Home;
