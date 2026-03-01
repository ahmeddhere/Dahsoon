
import React, { useState, useMemo, useEffect } from 'react';
// Changed import from 'react-router-dom' to 'react-router' to fix export errors
import { useLocation, Link } from 'react-router-dom';
import { DESTINATIONS } from '../constants';
import { SafetyRating } from '../types';
import { GoogleGenAI } from "@google/genai";

const Destinations: React.FC = () => {
  const location = useLocation();
  const [search, setSearch] = useState('');
  const [selectedCats, setSelectedCats] = useState<string[]>([]);
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  
  // Using Gemini for AI search insights
  const [aiInsight, setAiInsight] = useState<string | null>(null);

  // Effect to handle URL parameters (search and cat)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const urlSearch = params.get('search');
    const urlCat = params.get('cat');
    
    if (urlSearch) setSearch(urlSearch);
    if (urlCat) setSelectedCats([urlCat]);
  }, [location.search]);

  // Gemini AI Insight effect
  useEffect(() => {
    const fetchInsight = async () => {
      if (search.trim().length < 3) {
        setAiInsight(null);
        return;
      }
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: `Given the Somali travel search term "${search}", provide one short (max 15 words) intriguing fact or travel tip about it.`,
        });
        setAiInsight(response.text || null);
      } catch (e) {
        console.error("AI Insight error", e);
      }
    };
    const timer = setTimeout(fetchInsight, 800);
    return () => clearTimeout(timer);
  }, [search]);

  const filteredDestinations = useMemo(() => {
    return DESTINATIONS.filter(dest => {
      const matchesSearch = dest.name.toLowerCase().includes(search.toLowerCase()) || 
                          dest.location.toLowerCase().includes(search.toLowerCase()) ||
                          dest.description.toLowerCase().includes(search.toLowerCase());
      const matchesCat = selectedCats.length === 0 || selectedCats.includes(dest.category);
      const matchesRegion = selectedRegions.length === 0 || selectedRegions.includes(dest.region);
      return matchesSearch && matchesCat && matchesRegion;
    });
  }, [search, selectedCats, selectedRegions]);

  const toggleFilter = (val: string, type: 'cat' | 'region') => {
    const setter = type === 'cat' ? setSelectedCats : setSelectedRegions;
    const current = type === 'cat' ? selectedCats : selectedRegions;
    if (current.includes(val)) setter(current.filter(i => i !== val));
    else setter([...current, val]);
  };

  const resetFilters = () => {
    setSelectedCats([]);
    setSelectedRegions([]);
    setSearch('');
  };

  return (
    <div className="pt-20 pb-24 px-6 max-w-7xl mx-auto animate-in fade-in duration-500">
      <header className="mb-12">
        <nav className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span className="material-symbols-outlined text-xs">chevron_right</span>
          <span className="text-[#181311]">Destinations</span>
        </nav>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <h1 className="text-4xl md:text-6xl font-bold text-[#181311] leading-[1.1] font-display">
              Explore the Hidden <br /> <span className="text-primary italic font-editorial font-normal">Soul of Somalia</span>
            </h1>
            <p className="text-gray-500 text-sm max-w-lg">Discover curated destinations across the Horn of Africa, from historical landmarks to untouched coastal paradises.</p>
          </div>
          <div className="flex flex-col gap-2">
            <div className="relative w-full md:w-[360px]">
              <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-gray-400">search</span>
              <input 
                type="text" 
                value={search}
                // FIXED: Changed setSearchTerm to setSearch as defined in the useState hook
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search gems..." 
                className="w-full h-14 pl-14 pr-6 rounded-2xl border-gray-100 bg-white shadow-sm focus:ring-primary/20 focus:border-primary transition-all text-base"
              />
              {search && (
                <button 
                  onClick={() => setSearch('')}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-300 hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              )}
            </div>
            {aiInsight && (
              <div className="flex items-center gap-2 px-4 py-2 bg-primary/5 rounded-xl animate-in slide-in-from-top-1">
                <span className="material-symbols-outlined text-primary text-sm">auto_awesome</span>
                <p className="text-[10px] font-bold text-primary/80 uppercase tracking-widest italic">{aiInsight}</p>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar */}
        <aside className="w-full lg:w-64 flex-shrink-0 space-y-8">
          <div className="bg-[#fcf7ef] p-6 rounded-[2rem] border border-primary/5">
            <div className="space-y-8">
              <div>
                <h3 className="font-bold text-lg mb-5 flex items-center gap-2 uppercase tracking-widest text-[9px] text-gray-400">
                  <span className="material-symbols-outlined text-primary text-lg">category</span>
                  Category
                </h3>
                <div className="space-y-3">
                  {['Nature', 'History', 'Coastal'].map((cat) => (
                    <label key={cat} className="flex items-center gap-2.5 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        checked={selectedCats.includes(cat)}
                        onChange={() => toggleFilter(cat, 'cat')}
                        className="size-4 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer"
                      />
                      <span className={`text-sm font-medium transition-colors ${selectedCats.includes(cat) ? 'text-primary font-bold' : 'text-gray-600 group-hover:text-primary'}`}>{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-5 flex items-center gap-2 uppercase tracking-widest text-[9px] text-gray-400">
                  <span className="material-symbols-outlined text-primary text-lg">location_on</span>
                  Region
                </h3>
                <div className="space-y-3">
                  {['Somaliland', 'Puntland', 'Banadir', 'Jubaland'].map((reg) => (
                    <label key={reg} className="flex items-center gap-2.5 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        checked={selectedRegions.includes(reg)}
                        onChange={() => toggleFilter(reg, 'region')}
                        className="size-4 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer"
                      />
                      <span className={`text-sm font-medium transition-colors ${selectedRegions.includes(reg) ? 'text-primary font-bold' : 'text-gray-600 group-hover:text-primary'}`}>{reg}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button 
                onClick={resetFilters}
                className="w-full py-3 bg-primary text-white text-xs font-black uppercase tracking-widest rounded-xl hover:bg-background-dark transition-all active:scale-95 shadow-sm"
              >
                Clear All
              </button>
            </div>
          </div>
        </aside>

        {/* Results */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-8">
            <p className="text-gray-400 font-bold uppercase tracking-widest text-[9px]">
              Found {filteredDestinations.length} Hidden Gems
            </p>
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#181311] cursor-pointer bg-white px-4 py-2 rounded-full border border-gray-100 shadow-sm hover:border-primary/30 transition-all">
              Sort: Popularity
              <span className="material-symbols-outlined text-base">expand_more</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredDestinations.map((dest) => (
              <Link 
                key={dest.id} 
                to={`/destinations/${dest.id}`}
                className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-50 flex flex-col h-full hover:-translate-y-1"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={dest.imageUrl} alt={dest.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                  <div className="absolute top-4 left-4 bg-accent-teal/90 backdrop-blur-md px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest text-background-dark border border-white/20">
                    {dest.category}
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1 shadow-sm">
                    <span className={`material-symbols-outlined text-xs ${dest.safety === SafetyRating.HIGH ? 'text-green-600' : 'text-amber-500'}`}>
                      {dest.safety === SafetyRating.HIGH ? 'verified_user' : 'shield'}
                    </span>
                    <span className="text-[8px] font-black text-gray-900 uppercase tracking-widest">{dest.safety === SafetyRating.HIGH ? 'High' : 'Mod'}</span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-gray-400 text-[9px] font-black uppercase tracking-widest mb-3">
                    <span className="material-symbols-outlined text-xs">location_on</span>
                    {dest.location}
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors font-serif">{dest.name}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed line-clamp-3 mb-6 italic">{dest.description}</p>
                  <div className="mt-auto pt-5 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-[10px] font-black text-primary uppercase tracking-widest border-b-2 border-primary pb-1">Explore Heritage</span>
                    <button className="size-11 bg-primary text-white rounded-xl flex items-center justify-center hover:bg-background-dark transition-all hover:scale-105 shadow-md">
                      <span className="material-symbols-outlined text-base">north_east</span>
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filteredDestinations.length === 0 && (
            <div className="text-center py-24 bg-gray-50 rounded-[2.5rem] border-2 border-dashed border-gray-200">
              <div className="size-20 bg-white rounded-full flex items-center justify-center mx-auto shadow-lg mb-6">
                <span className="material-symbols-outlined text-4xl text-gray-200">explore_off</span>
              </div>
              <h4 className="text-xl font-serif mb-2">No Hidden Gems Found</h4>
              <p className="text-gray-500 text-sm max-w-xs mx-auto">Try adjusting your filters or search terms.</p>
              <button onClick={resetFilters} className="mt-6 text-primary text-xs font-black uppercase tracking-widest hover:underline flex items-center gap-2 mx-auto">
                <span className="material-symbols-outlined text-xs">refresh</span>
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Destinations;
