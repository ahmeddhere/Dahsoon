
import React, { useState } from 'react';
import { IMAGES } from '../constants';
import { GoogleGenAI } from "@google/genai";

const About: React.FC = () => {
  const [manifesto, setManifesto] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateManifesto = async () => {
    setIsGenerating(true);
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: "Write a high-end, poetic, and inspiring 40-word manifesto for 'Dahsoon', a Somali luxury travel brand that navigates hidden heritage and untouched landscapes. Focus on themes of nomadic wisdom and the 'untold' beauty of the Horn of Africa.",
      });
      setManifesto(response.text || null);
    } catch (e) {
      console.error(e);
      setManifesto("To navigate is to breathe. We are the pulse of the Horn, mapping the stories the world forgot.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="animate-in fade-in duration-700 bg-[#fdfbf7] selection:bg-primary/20 overflow-x-hidden">
      {/* Editorial Hero Section */}
      <section className="relative min-h-screen flex items-center px-6 pt-20">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-10 relative z-10">
            <div className="space-y-4">
              <span className="text-primary font-black uppercase tracking-[0.5em] text-[10px] animate-in slide-in-from-left-4 duration-500">
                The Dahsoon Narrative
              </span>
              <h1 className="text-6xl md:text-9xl font-bold text-[#181311] tracking-tighter leading-[0.9] animate-in slide-in-from-bottom-8 duration-700">
                Mapping the <br /> 
                <span className="text-primary italic font-editorial font-normal">Invisible.</span>
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-gray-500 font-serif italic max-w-xl leading-relaxed animate-in fade-in duration-1000 delay-300">
              "We were born from the dust of ancient caravan routes and the spray of the Indian Ocean. Dahsoon is not a travel agency; it is a legacy project for the Horn."
            </p>
            <div className="flex items-center gap-6 pt-4 animate-in fade-in duration-1000 delay-500">
              <button 
                onClick={generateManifesto}
                disabled={isGenerating}
                className="group relative px-10 py-5 bg-[#181311] text-white rounded-2xl font-black uppercase tracking-[0.3em] text-[10px] overflow-hidden transition-all hover:shadow-2xl active:scale-95"
              >
                <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                <span className="relative z-10 flex items-center gap-2">
                  {isGenerating ? 'Consulting Ancestors...' : 'Generate 2024 Manifesto'}
                  {!isGenerating && <span className="material-symbols-outlined text-sm">auto_awesome</span>}
                </span>
              </button>
            </div>
          </div>
          
          <div className="lg:col-span-5 relative">
            <div className="aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl relative group">
              <img 
                src={IMAGES.LAAS_GEEL} 
                alt="Ancient Rock Art" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#181311]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            {/* Float Floating Element */}
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-[2.5rem] shadow-2xl border border-gray-50 max-w-[280px] hidden md:block animate-bounce-slow">
              <span className="material-symbols-outlined text-primary text-4xl mb-4">format_quote</span>
              <p className="text-sm font-serif italic text-gray-600 leading-relaxed">
                "In every grain of Somali sand lies a story five millennia deep. Our job is to listen."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Manifesto Display (AI Generated) */}
      {manifesto && (
        <section className="max-w-5xl mx-auto px-6 py-20 animate-in slide-in-from-bottom-10 duration-1000">
          <div className="bg-[#181311] rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
            <div className="relative z-10 space-y-8">
              <span className="text-primary font-black uppercase tracking-[0.5em] text-[10px]">Current Manifesto</span>
              <h2 className="text-3xl md:text-5xl font-serif italic text-white leading-relaxed max-w-3xl mx-auto">
                "{manifesto}"
              </h2>
              <div className="flex justify-center gap-2">
                <div className="h-1 w-12 bg-primary rounded-full"></div>
                <div className="h-1 w-4 bg-white/20 rounded-full"></div>
                <div className="h-1 w-4 bg-white/20 rounded-full"></div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Brand Pillars Section */}
      <section className="py-40 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <div className="space-y-12 sticky top-32">
            <div className="space-y-6">
              <span className="text-primary font-black uppercase tracking-[0.5em] text-[10px]">The Dahsoon Way</span>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none text-[#181311]">Our Three <br /> <span className="text-primary italic font-editorial font-normal">Pillars.</span></h2>
            </div>
            <p className="text-lg text-gray-500 max-w-md font-medium leading-relaxed">
              We operate at the intersection of preservation, hospitality, and modern exploration.
            </p>
            <div className="pt-8">
              <div className="flex items-center gap-4 text-gray-300">
                <span className="text-6xl font-black">03</span>
                <span className="text-[10px] font-black uppercase tracking-[0.3em] leading-tight">Core <br /> Principles</span>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            {[
              { 
                num: '01', 
                title: 'Radical Visibility', 
                desc: 'Bringing the world’s focus to the Horn’s hidden gems through high-impact storytelling and photography.',
                icon: 'visibility',
                color: 'bg-primary'
              },
              { 
                num: '02', 
                title: 'Ancestral Stewardship', 
                desc: 'Supporting local nomadic communities in preserving their physical and oral heritage.',
                icon: 'temple_buddhist',
                color: 'bg-accent-teal'
              },
              { 
                num: '03', 
                title: 'The Safe Frontier', 
                desc: 'Utilizing real-time data and local intelligence to define a new standard for safe Somali travel.',
                icon: 'shield_with_heart',
                color: 'bg-background-dark'
              }
            ].map((pillar) => (
              <div key={pillar.num} className="group bg-white p-12 rounded-[3.5rem] border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <div className="flex items-start justify-between mb-8">
                  <div className={`size-16 rounded-2xl ${pillar.color} text-white flex items-center justify-center shadow-xl`}>
                    <span className="material-symbols-outlined text-3xl">{pillar.icon}</span>
                  </div>
                  <span className="text-5xl font-black text-gray-50 opacity-0 group-hover:opacity-100 transition-opacity duration-700">{pillar.num}</span>
                </div>
                <h3 className="text-3xl font-bold mb-4 text-[#181311] tracking-tight">{pillar.title}</h3>
                <p className="text-gray-500 text-lg leading-relaxed font-serif italic">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Heritage Stats Strip */}
      <section className="bg-[#181311] py-24 overflow-hidden relative">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
           <div className="flex animate-marquee whitespace-nowrap">
              {[...Array(10)].map((_, i) => (
                <span key={i} className="text-[150px] font-black text-white mr-20 tracking-tighter uppercase">Dahsoon Navigator Heritage Expedition Nomadic</span>
              ))}
           </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-wrap justify-between gap-12">
          {[
            { label: 'Archaeological Sites', val: '142+' },
            { label: 'Local Guides', val: '24' },
            { label: 'Uncharted Miles', val: '1.2k' },
            { label: 'Legacy Years', val: '5k+' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <span className="block text-6xl md:text-8xl font-black text-primary leading-none tracking-tighter">{stat.val}</span>
              <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.4em] mt-4 block">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership / Partnerships */}
      <section className="py-40 max-w-7xl mx-auto px-6">
        <div className="bg-[#221510] rounded-[4rem] p-10 md:p-24 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center overflow-hidden relative">
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px] translate-y-1/2 translate-x-1/2"></div>
          
          <div className="text-white space-y-10 relative z-10">
            <div className="space-y-4">
               <span className="text-primary font-black uppercase tracking-[0.5em] text-[10px]">The Nomadic Liaison</span>
               <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none">Partner <br /> with the <br /> <span className="text-primary italic font-editorial font-normal">Horn.</span></h2>
            </div>
            <p className="text-xl text-white/50 leading-relaxed font-serif italic max-w-md">
              "We are seeking guides, scholars, and sanctuary owners who share our vision for a sustainable, celebrated Somalia."
            </p>
            <div className="flex gap-10 pt-6">
               <div className="space-y-2">
                 <span className="text-[9px] font-black text-white/30 uppercase tracking-widest block">Direct Pulse</span>
                 <a href="mailto:liaison@dahsoon.com" className="text-xl font-bold hover:text-primary transition-colors">liaison@dahsoon.com</a>
               </div>
               <div className="space-y-2">
                 <span className="text-[9px] font-black text-white/30 uppercase tracking-widest block">Global Ops</span>
                 <a href="tel:+252610000000" className="text-xl font-bold hover:text-primary transition-colors">+252 61 000 0000</a>
               </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-xl p-8 md:p-14 rounded-[3.5rem] border border-white/10 relative z-10">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[9px] font-black text-white/40 uppercase tracking-widest ml-4">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="E.g. Guled Ahmed" 
                    className="w-full h-14 bg-white/5 border border-white/10 rounded-2xl px-6 text-white text-sm focus:ring-primary focus:border-primary transition-all placeholder:text-white/20" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-black text-white/40 uppercase tracking-widest ml-4">Email Channel</label>
                  <input 
                    type="email" 
                    placeholder="E.g. hello@nomad.com" 
                    className="w-full h-14 bg-white/5 border border-white/10 rounded-2xl px-6 text-white text-sm focus:ring-primary focus:border-primary transition-all placeholder:text-white/20" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[9px] font-black text-white/40 uppercase tracking-widest ml-4">Inquiry Focus</label>
                <select className="w-full h-14 bg-[#1e1411] border border-white/10 rounded-2xl px-6 text-white/60 text-sm focus:ring-primary focus:border-primary appearance-none">
                   <option>General Partnership</option>
                   <option>Local Guide Application</option>
                   <option>Media & Press</option>
                   <option>Investment Inquiry</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[9px] font-black text-white/40 uppercase tracking-widest ml-4">Manifesto Brief</label>
                <textarea 
                  rows={4} 
                  placeholder="Tell us about your connection to the Horn..." 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white text-sm focus:ring-primary focus:border-primary transition-all placeholder:text-white/20"
                ></textarea>
              </div>
              <button className="w-full h-16 bg-primary text-white rounded-2xl font-black uppercase tracking-[0.3em] text-[10px] shadow-2xl hover:bg-white hover:text-primary transition-all active:scale-95">
                Dispatch Message
              </button>
            </form>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-bounce-slow {
          animation: bounce 6s ease-in-out infinite;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  );
};

export default About;
