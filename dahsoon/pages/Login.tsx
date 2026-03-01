
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { IMAGES } from '../constants';
import { GoogleGenAI } from "@google/genai";

const Login: React.FC = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [welcomeMsg, setWelcomeMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchWelcome = async () => {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: `Write a 10-word welcoming nomadic greeting for a traveler logging into 'Dahsoon'.`,
        });
        setWelcomeMsg(response.text || "Welcome back to the caravan.");
      } catch (e) {
        setWelcomeMsg("Welcome back to the caravan.");
      }
    };
    fetchWelcome();
  }, [isRegister]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate auth
    setTimeout(() => {
      setIsLoading(false);
      alert(isRegister ? "Registration Successful" : "Login Successful");
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row animate-in fade-in duration-700 bg-[#fdfbf7]">
      {/* Left side: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-24 pt-32 lg:pt-0">
        <div className="w-full max-w-md space-y-12">
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2 group mb-8">
              <span className="material-symbols-outlined text-primary group-hover:-translate-x-1 transition-transform">west</span>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Back to Earth</span>
            </Link>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-[#181311]">
              {isRegister ? 'Join the' : 'Caravan'} <br /> 
              <span className="text-primary italic font-editorial font-normal">{isRegister ? 'Legacy.' : 'Registry.'}</span>
            </h1>
            <p className="text-lg text-gray-500 font-serif italic">
              {welcomeMsg || "Your digital passport to the Horn."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {isRegister && (
              <div className="space-y-2">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-4">Nomad Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="Guled Ahmed" 
                  className="w-full h-14 bg-white border border-gray-100 rounded-2xl px-6 text-sm focus:ring-primary focus:border-primary transition-all shadow-sm"
                />
              </div>
            )}
            
            <div className="space-y-2">
              <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-4">Email Channel</label>
              <input 
                type="email" 
                required
                placeholder="nomad@dahsoon.com" 
                className="w-full h-14 bg-white border border-gray-100 rounded-2xl px-6 text-sm focus:ring-primary focus:border-primary transition-all shadow-sm"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-4">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Secret Key</label>
                {!isRegister && <button type="button" className="text-[8px] font-black text-primary uppercase tracking-widest hover:underline">Forgot?</button>}
              </div>
              <input 
                type="password" 
                required
                placeholder="••••••••" 
                className="w-full h-14 bg-white border border-gray-100 rounded-2xl px-6 text-sm focus:ring-primary focus:border-primary transition-all shadow-sm"
              />
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full h-16 bg-[#181311] text-white rounded-2xl font-black uppercase tracking-[0.3em] text-[10px] shadow-2xl hover:bg-primary transition-all active:scale-95 flex items-center justify-center gap-3"
            >
              {isLoading ? (
                <div className="size-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <span className="material-symbols-outlined text-lg">{isRegister ? 'person_add' : 'login'}</span>
                  {isRegister ? 'Initialize Access' : 'Authenticate'}
                </>
              )}
            </button>
          </form>

          <div className="space-y-6 text-center">
            <div className="flex items-center gap-4 text-gray-200">
               <div className="h-px flex-1 bg-gray-100"></div>
               <span className="text-[9px] font-black uppercase tracking-widest">Or transit via</span>
               <div className="h-px flex-1 bg-gray-100"></div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
               <button className="h-14 bg-white border border-gray-100 rounded-2xl flex items-center justify-center gap-3 hover:bg-gray-50 transition-all shadow-sm">
                  <img src="https://www.google.com/favicon.ico" className="size-4 grayscale" alt="Google" />
                  <span className="text-[9px] font-black uppercase tracking-widest">Google</span>
               </button>
               <button className="h-14 bg-white border border-gray-100 rounded-2xl flex items-center justify-center gap-3 hover:bg-gray-50 transition-all shadow-sm">
                  <span className="material-symbols-outlined text-gray-400 text-lg">public</span>
                  <span className="text-[9px] font-black uppercase tracking-widest">Apple</span>
               </button>
            </div>

            <p className="text-sm font-serif italic text-gray-500">
              {isRegister ? 'Already part of the caravan?' : "Don't have a passport yet?"}{' '}
              <button 
                onClick={() => setIsRegister(!isRegister)}
                className="text-primary font-bold not-italic hover:underline cursor-pointer"
              >
                {isRegister ? 'Login instead' : 'Register now'}
              </button>
            </p>
          </div>
        </div>
      </div>

      {/* Right side: Image / Visuals */}
      <div className="hidden lg:block w-1/2 relative overflow-hidden bg-[#181311]">
         <img 
           src={isRegister ? IMAGES.LAAS_GEEL : IMAGES.WARSHEIKH} 
           alt="Auth visuals" 
           className="w-full h-full object-cover opacity-50 transition-all duration-1000 scale-105"
         />
         <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#181311]/40"></div>
         
         <div className="absolute bottom-20 left-20 right-20 space-y-6 text-white">
            <div className="size-16 rounded-2xl bg-primary flex items-center justify-center shadow-2xl mb-10">
               <span className="material-symbols-outlined text-4xl">fingerprint</span>
            </div>
            <h3 className="text-4xl font-bold tracking-tighter leading-none">The Vault of <br /> the Horn.</h3>
            <p className="text-lg text-white/50 font-serif italic leading-relaxed max-w-sm">
               "Your credentials are the key to unlocking hidden itineraries and ancestral journals saved for the eyes of the curious."
            </p>
            <div className="flex gap-4 pt-4">
               <div className="px-4 py-2 rounded-full border border-white/10 backdrop-blur-md bg-white/5 text-[8px] font-black uppercase tracking-[0.2em] flex items-center gap-2">
                  <span className="size-1.5 bg-green-500 rounded-full animate-pulse"></span>
                  Encrypted Session
               </div>
               <div className="px-4 py-2 rounded-full border border-white/10 backdrop-blur-md bg-white/5 text-[8px] font-black uppercase tracking-[0.2em]">
                  GDPR Compliant
               </div>
            </div>
         </div>

         {/* Decorative elements */}
         <div className="absolute top-20 right-20 text-white/10">
            <span className="material-symbols-outlined text-[12rem] rotate-12">explore</span>
         </div>
      </div>
    </div>
  );
};

export default Login;
