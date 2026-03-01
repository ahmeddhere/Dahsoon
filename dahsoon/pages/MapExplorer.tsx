
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { DESTINATIONS } from '../constants';

const MapExplorer: React.FC = () => {
  const [activePin, setActivePin] = useState<string | null>(null);

  // Geographic boundaries for Somalia roughly:
  // Lat: -1.6 to 12.0
  // Lng: 40.9 to 51.4
  const mapBounds = {
    minLat: -2,
    maxLat: 13,
    minLng: 40,
    maxLng: 53
  };

  const calculatePosition = (lat: number, lng: number) => {
    const x = ((lng - mapBounds.minLng) / (mapBounds.maxLng - mapBounds.minLng)) * 100;
    const y = 100 - ((lat - mapBounds.minLat) / (mapBounds.maxLat - mapBounds.minLat)) * 100;
    return { left: `${x}%`, top: `${y}%` };
  };

  return (
    <div className="min-h-screen pt-24 pb-12 bg-background-light animate-in fade-in duration-700">
      <div className="max-w-7xl mx-auto px-6 h-[calc(100vh-160px)] flex flex-col">
        <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-primary font-black uppercase tracking-[0.4em] text-[10px]">Territorial Navigator</span>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-background-dark">
              The <span className="text-primary italic font-editorial font-normal">Horn</span> Atlas.
            </h1>
          </div>
          <p className="text-gray-400 text-sm max-w-xs font-serif italic">
            "Navigate the ancient trade routes and modern sanctuaries across the red Somali earth."
          </p>
        </header>

        <div className="flex-grow bg-white rounded-[3.5rem] border border-gray-100 shadow-2xl relative overflow-hidden group">
          {/* Map Grid / Background */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
            <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(#181311 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
          </div>

          {/* Styled Map Container */}
          <div className="relative w-full h-full flex items-center justify-center p-12">
            <div className="relative w-full h-full max-w-4xl max-h-full">
              {/* This is a symbolic SVG shape of Somalia for background context */}
              <svg viewBox="0 0 400 600" className="absolute inset-0 w-full h-full opacity-[0.07] fill-background-dark pointer-events-none transition-opacity group-hover:opacity-[0.1]">
                <path d="M120,50 L350,20 L380,250 L300,350 L250,550 L180,580 L150,450 L100,350 Z" />
              </svg>

              {/* Destination Pins */}
              {DESTINATIONS.map((dest) => {
                const pos = calculatePosition(dest.coordinates.lat, dest.coordinates.lng);
                const isActive = activePin === dest.id;

                return (
                  <div 
                    key={dest.id} 
                    className="absolute z-10 -translate-x-1/2 -translate-y-1/2 transition-all duration-300"
                    style={pos}
                  >
                    <button 
                      onMouseEnter={() => setActivePin(dest.id)}
                      onMouseLeave={() => setActivePin(null)}
                      onClick={() => setActivePin(dest.id === activePin ? null : dest.id)}
                      className={`relative group flex items-center justify-center`}
                    >
                      {/* Pulsing ring */}
                      <div className={`absolute inset-0 rounded-full bg-primary/20 animate-ping ${isActive ? 'opacity-100' : 'opacity-0'}`}></div>
                      
                      {/* Main Pin */}
                      <div className={`size-4 rounded-full border-2 transition-all duration-500 shadow-xl ${isActive ? 'bg-primary border-white scale-150' : 'bg-white border-primary group-hover:scale-125'}`}></div>

                      {/* Info Card (Floating) */}
                      <div className={`absolute bottom-full mb-4 left-1/2 -translate-x-1/2 w-64 p-6 bg-white rounded-[2rem] shadow-2xl border border-gray-100 transition-all duration-500 transform origin-bottom ${isActive ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-2 pointer-events-none'}`}>
                        <div className="relative aspect-video rounded-2xl overflow-hidden mb-4">
                           <img src={dest.imageUrl} alt={dest.name} className="w-full h-full object-cover" />
                           <div className="absolute top-2 left-2 px-2 py-0.5 bg-primary rounded-full text-[7px] font-black text-white uppercase tracking-widest">{dest.category}</div>
                        </div>
                        <h4 className="text-sm font-black text-background-dark uppercase tracking-widest mb-1">{dest.name}</h4>
                        <p className="text-[10px] text-gray-500 font-serif italic line-clamp-2 mb-4">"{dest.description}"</p>
                        <Link 
                          to={`/destinations/${dest.id}`}
                          className="flex items-center justify-between text-[8px] font-black text-primary uppercase tracking-[0.2em] border-t border-gray-50 pt-4 group/link"
                        >
                          Explore Archive
                          <span className="material-symbols-outlined text-[14px] transition-transform group-hover/link:translate-x-1">north_east</span>
                        </Link>
                      </div>
                    </button>
                    
                    {/* Label (always visible but fades out when active) */}
                    <div className={`absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] font-black uppercase tracking-[0.2em] transition-opacity ${isActive ? 'opacity-0' : 'opacity-30 group-hover:opacity-100 text-background-dark'}`}>
                       {dest.name}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Map UI Controls */}
          <div className="absolute bottom-10 left-10 flex flex-col gap-3">
             <button className="size-12 rounded-2xl bg-white border border-gray-100 shadow-xl flex items-center justify-center text-background-dark hover:text-primary transition-all">
                <span className="material-symbols-outlined">add</span>
             </button>
             <button className="size-12 rounded-2xl bg-white border border-gray-100 shadow-xl flex items-center justify-center text-background-dark hover:text-primary transition-all">
                <span className="material-symbols-outlined">remove</span>
             </button>
          </div>

          <div className="absolute top-10 right-10 flex gap-4">
             <div className="px-6 py-3 rounded-full bg-white/90 backdrop-blur-md border border-gray-100 shadow-xl flex items-center gap-3">
                <div className="size-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-[9px] font-black uppercase tracking-widest text-background-dark">6 Active Coordinates</span>
             </div>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-8 flex items-center gap-10 overflow-x-auto hide-scrollbar pb-4">
           {['History', 'Coastal', 'Nature'].map(cat => (
             <div key={cat} className="flex items-center gap-3 whitespace-nowrap">
                <div className="size-2 rounded-full bg-primary"></div>
                <span className="text-[9px] font-black uppercase tracking-widest text-gray-400">{cat} Cluster</span>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default MapExplorer;
