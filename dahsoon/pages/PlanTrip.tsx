
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { IMAGES } from '../constants';

interface Expedition {
  id: string;
  title: string;
  date: string;
  duration: string;
  region: string;
  price: string;
  spotsLeft: number;
  status: 'Confirmed' | 'Almost Full' | 'Limited';
  image: string;
}

const UPCOMING_TRIPS: Expedition[] = [
  {
    id: 't1',
    title: 'The Great Northern Heritage Loop',
    date: 'Oct 12 - Oct 22, 2024',
    duration: '10 Days',
    region: 'Somaliland',
    price: '$2,850',
    spotsLeft: 3,
    status: 'Almost Full',
    image: IMAGES.LAAS_GEEL
  },
  {
    id: 't2',
    title: 'Benadir Coastal Sanctuary',
    date: 'Nov 05 - Nov 12, 2024',
    duration: '7 Days',
    region: 'Banadir',
    price: '$1,950',
    spotsLeft: 6,
    status: 'Confirmed',
    image: IMAGES.LIIDO
  },
  {
    id: 't3',
    title: 'Misty Peaks of Cal Madow',
    date: 'Dec 01 - Dec 10, 2024',
    duration: '9 Days',
    region: 'Puntland',
    price: '$3,200',
    spotsLeft: 2,
    status: 'Limited',
    image: IMAGES.CAL_MADOW
  },
  {
    id: 't4',
    title: 'The Adal Empire Chronicles',
    date: 'Jan 15 - Jan 22, 2025',
    duration: '7 Days',
    region: 'Somaliland',
    price: '$2,100',
    spotsLeft: 8,
    status: 'Confirmed',
    image: IMAGES.ZEILA
  }
];

const PlanTrip: React.FC = () => {
  const [forecast, setForecast] = useState<string | null>(null);
  const [isLoadingForecast, setIsLoadingForecast] = useState(true);

  useEffect(() => {
    const fetchNomadicForecast = async () => {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: "Search for current weather trends and local cultural events in Somalia for the next 3 months. Summarize in 30 words which region is 'prime' for travel right now and why.",
          config: {
            tools: [{ googleSearch: {} }]
          }
        });
        setForecast(response.text || null);
      } catch (e) {
        console.error("Forecast Error:", e);
      } finally {
        setIsLoadingForecast(false);
      }
    };
    fetchNomadicForecast();
  }, []);

  return (
    <div className="animate-in fade-in duration-700 bg-[#fdfbf7]">
      {/* Editorial Header */}
      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-baseline justify-between gap-6 border-b border-gray-100 pb-12">
          <div className="space-y-4">
            <span className="text-primary font-black uppercase tracking-[0.4em] text-[10px]">Expedition Registry</span>
            <h1 className="text-6xl md:text-8xl font-bold text-[#181311] tracking-tighter leading-none">
              Upcoming <br /> <span className="text-primary italic font-editorial font-normal">Journeys.</span>
            </h1>
          </div>
          <p className="text-gray-500 text-lg max-w-sm font-serif italic">
            "We don't just plan trips; we curate chapters of history. Join a curated caravan into the heart of the Horn."
          </p>
        </div>
      </section>

      {/* Live Nomadic Forecast (Gemini Powered) */}
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <div className="bg-[#181311] rounded-[3rem] p-8 md:p-12 text-white relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/20 transition-all duration-1000"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
            <div className="flex-shrink-0 flex flex-col items-center">
               <div className="relative">
                  <span className="material-symbols-outlined text-primary text-5xl animate-pulse">radar</span>
                  <div className="absolute -top-1 -right-1 size-3 bg-primary rounded-full border-2 border-[#181311]"></div>
               </div>
               <span className="text-[9px] font-black uppercase tracking-widest text-primary mt-4">Live Intelligence</span>
            </div>
            
            <div className="flex-1 space-y-4">
               <h3 className="text-xl font-bold uppercase tracking-widest text-white/40">Seasonal Intelligence Brief</h3>
               {isLoadingForecast ? (
                 <div className="space-y-2">
                   <div className="h-4 w-3/4 bg-white/5 rounded-full animate-pulse"></div>
                   <div className="h-4 w-1/2 bg-white/5 rounded-full animate-pulse"></div>
                 </div>
               ) : (
                 <p className="text-lg md:text-2xl font-serif italic text-white/90 leading-relaxed">
                   {forecast || "The Horn is currently shifting seasons. Ideal conditions for coastal explorations are emerging."}
                 </p>
               )}
            </div>
            
            <div className="hidden lg:block w-px h-24 bg-white/10"></div>
            
            <div className="hidden lg:grid grid-cols-2 gap-8 text-center">
               <div>
                  <span className="block text-2xl font-bold">28°C</span>
                  <span className="text-[8px] font-black text-white/30 uppercase tracking-widest">Avg Temp</span>
               </div>
               <div>
                  <span className="block text-2xl font-bold">Low</span>
                  <span className="text-[8px] font-black text-white/30 uppercase tracking-widest">Humidity</span>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trips Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-40">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {UPCOMING_TRIPS.map((trip) => (
            <div key={trip.id} className="group bg-white rounded-[3.5rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-700 flex flex-col">
              <div className="relative h-[400px] overflow-hidden">
                <img 
                  src={trip.image} 
                  alt={trip.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                <div className="absolute top-8 left-8 flex flex-col gap-3">
                  <span className="px-4 py-1.5 bg-white/95 backdrop-blur-md rounded-full text-[9px] font-black uppercase tracking-widest text-[#181311] shadow-xl">
                    {trip.region}
                  </span>
                </div>

                <div className="absolute top-8 right-8">
                   <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest text-white shadow-xl flex items-center gap-2 ${
                     trip.status === 'Almost Full' ? 'bg-orange-600' : 
                     trip.status === 'Limited' ? 'bg-red-600' : 'bg-green-600'
                   }`}>
                     <span className="size-1.5 bg-white rounded-full animate-pulse"></span>
                     {trip.status}
                   </div>
                </div>

                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.2em] mb-3 opacity-80">
                    <span className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-sm">calendar_today</span>
                      {trip.date}
                    </span>
                    <span className="size-1 bg-white/40 rounded-full"></span>
                    <span className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-sm">schedule</span>
                      {trip.duration}
                    </span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold tracking-tighter leading-none">{trip.title}</h3>
                </div>
              </div>

              <div className="p-10 flex flex-col sm:flex-row items-center justify-between gap-8 border-t border-gray-50 mt-auto">
                <div className="flex flex-col">
                   <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Expedition Cost</span>
                   <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-[#181311]">{trip.price}</span>
                      <span className="text-xs text-gray-400 font-medium italic">/ All-inclusive</span>
                   </div>
                </div>
                
                <div className="flex items-center gap-6">
                   <div className="text-right">
                      <span className="block text-[10px] font-black text-primary uppercase tracking-widest">{trip.spotsLeft} Seats Remaining</span>
                      <div className="flex gap-1 mt-1 justify-end">
                         {[...Array(8)].map((_, i) => (
                           <div key={i} className={`size-1.5 rounded-full ${i < (8 - trip.spotsLeft) ? 'bg-gray-200' : 'bg-primary'}`}></div>
                         ))}
                      </div>
                   </div>
                   <button className="size-16 rounded-[1.5rem] bg-[#181311] text-white flex items-center justify-center hover:bg-primary transition-all shadow-xl hover:-translate-y-1 active:scale-95 group">
                      <span className="material-symbols-outlined text-2xl transition-transform group-hover:rotate-[-45deg]">north_east</span>
                   </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Request CTA */}
        <div className="mt-20 bg-[#f2efe9] rounded-[4rem] p-10 md:p-20 flex flex-col items-center text-center space-y-8 border border-primary/5">
           <div className="size-20 rounded-full bg-white flex items-center justify-center shadow-xl mb-4">
              <span className="material-symbols-outlined text-4xl text-primary">edit_calendar</span>
           </div>
           <div className="space-y-4 max-w-2xl">
              <h2 className="text-4xl md:text-6xl font-bold text-[#181311] tracking-tighter">None of these fit?</h2>
              <p className="text-lg text-gray-500 font-serif italic leading-relaxed">
                "Our schedule is just the beginning. We specialize in mapping private routes for solo explorers and private families."
              </p>
           </div>
           <button className="px-12 py-5 bg-[#181311] text-white rounded-2xl font-black uppercase tracking-[0.3em] text-[10px] shadow-2xl hover:bg-primary transition-all hover:scale-105 active:scale-95">
              Request Private Expedition
           </button>
        </div>
      </section>

      {/* Archive / Past Journeys Teaser */}
      <section className="bg-[#181311] py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-20">
           <div className="flex-1 space-y-8">
              <span className="text-primary font-black uppercase tracking-[0.5em] text-[10px]">Legacy Feed</span>
              <h3 className="text-4xl md:text-7xl font-bold text-white tracking-tighter leading-none">Past <br /> Expeditions.</h3>
              <p className="text-xl text-white/40 font-serif italic leading-relaxed max-w-md">
                "Relive the moments from our August transit through the Sanaag mountains. A visual archive of the untold."
              </p>
              <button className="text-primary text-[10px] font-black uppercase tracking-widest border-b-2 border-primary pb-2 hover:text-white hover:border-white transition-all">
                View Archive
              </button>
           </div>
           <div className="flex-1 grid grid-cols-2 gap-4">
              <div className="aspect-[3/4] rounded-3xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                 <img src={IMAGES.WARSHEIKH} className="w-full h-full object-cover" alt="Past Trip" />
              </div>
              <div className="aspect-[3/4] rounded-3xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 translate-y-12">
                 <img src={IMAGES.ZEILA} className="w-full h-full object-cover" alt="Past Trip" />
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default PlanTrip;
