
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { DESTINATIONS } from '../constants';

const InteractiveMap: React.FC<{ className?: string }> = ({ className }) => {
  const navigate = useNavigate();
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [hoveredDest, setHoveredDest] = useState<string | null>(null);
  
  const containerRef = useRef<HTMLDivElement>(null);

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
    return { x, y };
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setOffset({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY * -0.001;
    const newScale = Math.min(Math.max(scale + delta, 0.5), 4);
    setScale(newScale);
  };

  const resetMap = () => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div 
      ref={containerRef}
      className={`relative overflow-hidden cursor-grab active:cursor-grabbing bg-[#fcf7ef] rounded-[3.5rem] border border-primary/5 shadow-inner ${className}`}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
    >
      {/* Map Content Layer */}
      <div 
        className="absolute inset-0 transition-transform duration-75 ease-out origin-center"
        style={{ 
          transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
        }}
      >
        <div className="relative w-full h-full p-20 flex items-center justify-center">
          <div className="relative w-full aspect-[4/5] max-w-md">
             {/* Somalia SVG Outline */}
             <svg viewBox="0 0 400 500" className="w-full h-full fill-primary/10 stroke-primary/30 stroke-[0.5] transition-colors hover:fill-primary/15">
                <path d="M120,50 L350,20 L380,250 L300,350 L250,550 L180,580 L150,450 L100,350 Z" />
             </svg>

             {/* Destination Pins */}
             {DESTINATIONS.map((dest) => {
               const pos = calculatePosition(dest.coordinates.lat, dest.coordinates.lng);
               return (
                 <div 
                   key={dest.id}
                   className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                   style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                 >
                    <button 
                      className="relative group flex flex-col items-center"
                      onMouseEnter={() => setHoveredDest(dest.id)}
                      onMouseLeave={() => setHoveredDest(null)}
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/destinations/${dest.id}`);
                      }}
                    >
                      {/* Pulse */}
                      <div className="absolute inset-0 size-4 bg-primary/20 rounded-full animate-ping"></div>
                      
                      {/* Pin */}
                      <div className={`size-3 rounded-full border-2 border-white shadow-xl transition-all duration-300 ${hoveredDest === dest.id ? 'bg-background-dark scale-150' : 'bg-primary'}`}></div>
                      
                      {/* Tooltip */}
                      <div className={`absolute bottom-full mb-3 px-3 py-1.5 bg-background-dark text-white rounded-xl text-[8px] font-black uppercase tracking-widest whitespace-nowrap transition-all duration-300 ${hoveredDest === dest.id ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-2 scale-90 pointer-events-none'}`}>
                        {dest.name}
                      </div>
                    </button>
                 </div>
               );
             })}
          </div>
        </div>
      </div>

      {/* Control Overlays */}
      <div className="absolute bottom-8 right-8 flex flex-col gap-2 z-20">
        <button 
          onClick={(e) => { e.stopPropagation(); setScale(prev => Math.min(prev + 0.2, 4)); }}
          className="size-10 rounded-xl bg-white border border-gray-100 shadow-xl flex items-center justify-center text-background-dark hover:text-primary transition-all"
        >
          <span className="material-symbols-outlined text-xl">add</span>
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); setScale(prev => Math.max(prev - 0.2, 0.5)); }}
          className="size-10 rounded-xl bg-white border border-gray-100 shadow-xl flex items-center justify-center text-background-dark hover:text-primary transition-all"
        >
          <span className="material-symbols-outlined text-xl">remove</span>
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); resetMap(); }}
          className="size-10 rounded-xl bg-white border border-gray-100 shadow-xl flex items-center justify-center text-background-dark hover:text-primary transition-all"
        >
          <span className="material-symbols-outlined text-xl">restart_alt</span>
        </button>
      </div>

      <div className="absolute top-8 left-8 z-20 pointer-events-none">
        <div className="px-4 py-2 bg-white/80 backdrop-blur-md rounded-full border border-gray-100 shadow-sm flex items-center gap-2">
           <span className="material-symbols-outlined text-primary text-xs animate-pulse">radar</span>
           <span className="text-[8px] font-black uppercase tracking-widest text-background-dark/60">Live Coordinates</span>
        </div>
      </div>
    </div>
  );
};

export default InteractiveMap;
