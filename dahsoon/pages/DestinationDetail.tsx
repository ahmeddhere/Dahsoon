
import React, { useMemo, useState, useEffect, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { DESTINATIONS } from '../constants';
import { SafetyRating } from '../types';
import { GoogleGenAI } from "@google/genai";

const DestinationDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  
  // Gemini State for AI Vision only
  const [aiImage, setAiImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Review Form State
  const [isReviewFormOpen, setIsReviewFormOpen] = useState(false);
  const [newReview, setNewReview] = useState({
    name: '',
    origin: '',
    rating: 5,
    comment: ''
  });

  const destination = useMemo(() => {
    return DESTINATIONS.find(d => d.id === id);
  }, [id]);

  const handleAIVision = async () => {
    if (!destination) return;
    setIsGenerating(true);
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: [{ text: `A cinematic, ultra-high definition sunset view of ${destination.name} in Somalia. Vivid colors, golden hour lighting, travel photography style.` }] },
        config: { imageConfig: { aspectRatio: "16:9" } }
      });
      const imagePart = response.candidates?.[0]?.content?.parts.find(p => p.inlineData);
      if (imagePart?.inlineData) {
        setAiImage(`data:image/png;base64,${imagePart.inlineData.data}`);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsGenerating(false);
    }
  };

  // State for testimonials so we can add to them
  const [testimonials, setTestimonials] = useState([
    {
      name: "Elias Vance",
      origin: "Berlin, DE",
      rating: 5,
      comment: "An absolute spiritual experience. The silence of the caves at dawn is something I'll never forget. Dahsoon made the journey seamless."
    },
    {
      name: "Sara Warsame",
      origin: "Toronto, CA",
      rating: 5,
      comment: "Seeing the heritage of my ancestors in such vivid color was overwhelming. Truly a world-class destination that everyone should see."
    },
    {
      name: "Marco Rossi",
      origin: "Milan, IT",
      rating: 4,
      comment: "The landscape is rugged but the hospitality is unparalleled. A must-visit for any serious explorer looking for the untold stories of the Horn."
    }
  ]);

  const activities = useMemo(() => {
    if (!destination) return [];
    
    const categoryActivities: Record<string, { title: string, desc: string, icon: string }[]> = {
      'History': [
        { title: 'Archaeological Walk', desc: 'Guided stroll through ancient ruins with a local historian.', icon: 'history_edu' },
        { title: 'Sunset Photography', desc: 'Capture the golden hour hitting prehistoric rock art or ruins.', icon: 'photo_camera' },
        { title: 'Oral History Circle', desc: 'Listen to elders share stories of the Adal Sultanate.', icon: 'record_voice_over' },
        { title: 'Heritage Conservation', desc: 'Learn about local efforts to protect these millennia-old sites.', icon: 'account_balance' },
        { title: 'Ancient Numismatics', desc: 'Handle and learn about the gold and silver coins minted during the height of the Adal Sultanate.', icon: 'currency_exchange' },
        { title: 'Manuscript Scriptorium', desc: 'Witness the delicate restoration of 15th-century manuscripts in a traditional scholarly setting.', icon: 'auto_stories' },
        { title: 'Citadel Night Watch', desc: 'An atmospheric evening gathering within the stone bastions of an ancient defensive fort.', icon: 'fort' }
      ],
      'Coastal': [
        { title: 'Dhow Sailing', desc: 'Traditional boat trip along the turquoise Indian Ocean coast.', icon: 'sailing' },
        { title: 'Seafood Gastronomy', desc: 'Taste freshly caught lobster and fish prepared in local spices.', icon: 'restaurant' },
        { title: 'Snorkeling Expedition', desc: 'Discover untouched coral reefs and vibrant marine life.', icon: 'scuba_diving' },
        { title: 'Artisanal Market Tour', desc: 'Visit local fishing villages and craft markets.', icon: 'shopping_bag' },
        { title: 'Pearl Diver Heritage', desc: 'A tribute to the centuries-old pearling tradition, exploring the depths with local free-divers.', icon: 'water_drop' },
        { title: 'Mangrove Labyrinth', desc: 'Navigate the silent, winding waterways of coastal mangrove forests via traditional canoe.', icon: 'kayaking' },
        { title: 'Dhow Construction', desc: 'Visit the shipyards where master craftsmen build ocean-going dhows without nails or power tools.', icon: 'handyman' }
      ],
      'Nature': [
        { title: 'Endemic Trekking', desc: 'Identify rare flora and fauna found only in this region.', icon: 'hiking' },
        { title: 'Starlight Camping', desc: 'Sleep under the vast Somali sky in high-end nomadic tents.', icon: 'camping' },
        { title: 'Waterfall Meditation', desc: 'Relax by hidden freshwater falls in the mountain ranges.', icon: 'waterfall_chart' },
        { title: 'Bird Watching', desc: 'Spot unique migratory birds in their natural habitats.', icon: 'visibility' },
        { title: 'Frankincense Harvest', desc: 'Follow local families into the mountains to learn the ancestral methods of tapping Boswellia trees.', icon: 'nature_people' },
        { title: 'Misty Plateau Ridge', desc: 'A challenging hike to the highest ridges where unique flora thrives in cloud-mist.', icon: 'terrain' },
        { title: 'Nomadic Navigation', desc: 'Spend an evening learning how the Somali nomads navigated using only the constellations.', icon: 'auto_awesome' }
      ]
    };

    return categoryActivities[destination.category] || categoryActivities['Nature'];
  }, [destination]);

  const allImages = useMemo(() => {
    return destination ? [destination.imageUrl, ...(destination.galleryImages || [])] : [];
  }, [destination]);

  const nextSlide = useCallback(() => {
    setCarouselIndex((prev) => (prev + 1) % allImages.length);
  }, [allImages.length]);

  const prevSlide = useCallback(() => {
    setCarouselIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  }, [allImages.length]);

  const nextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) return;
    
    setTestimonials(prev => [newReview, ...prev]);
    setTestimonialIndex(0);
    setIsReviewFormOpen(false);
    setNewReview({ name: '', origin: '', rating: 5, comment: '' });
    alert("Thank you for sharing your experience with the caravan.");
  };

  // Automatic transition logic for background carousel
  useEffect(() => {
    if (isPaused || selectedImageIndex !== null || allImages.length <= 1) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 3000);

    return () => clearInterval(interval);
  }, [nextSlide, isPaused, selectedImageIndex, allImages.length]);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImageIndex === null) return;
      
      if (e.key === 'Escape') setSelectedImageIndex(null);
      if (e.key === 'ArrowRight') setSelectedImageIndex((prev) => (prev! + 1) % allImages.length);
      if (e.key === 'ArrowLeft') setSelectedImageIndex((prev) => (prev! - 1 + allImages.length) % allImages.length);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImageIndex, allImages.length]);

  if (!destination) {
    return (
      <div className="pt-32 pb-24 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4 text-[#181311]">Gem Not Found</h1>
        <p className="text-gray-500 mb-8">The hidden gem you are looking for has returned to the shadows.</p>
        <Link to="/destinations" className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-background-dark transition-all">
          <span className="material-symbols-outlined text-sm">west</span>
          Back to Destinations
        </Link>
      </div>
    );
  }

  return (
    <div className="relative bg-[#fdfbf7] selection:bg-primary/20">
      {/* Lightbox / Zoom Modal */}
      {selectedImageIndex !== null && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl flex items-center justify-center animate-in fade-in duration-300"
          onClick={() => setSelectedImageIndex(null)}
        >
          {/* Controls */}
          <button 
            className="absolute top-8 right-8 z-[110] text-white/50 hover:text-white transition-colors"
            onClick={(e) => { e.stopPropagation(); setSelectedImageIndex(null); }}
          >
            <span className="material-symbols-outlined text-4xl">close</span>
          </button>

          <button 
            className="absolute left-4 md:left-12 z-[110] size-16 rounded-full bg-white/5 border border-white/10 text-white flex items-center justify-center hover:bg-white hover:text-black transition-all"
            onClick={(e) => { e.stopPropagation(); setSelectedImageIndex((prev) => (prev! - 1 + allImages.length) % allImages.length); }}
          >
            <span className="material-symbols-outlined text-3xl">west</span>
          </button>

          <button 
            className="absolute right-4 md:right-12 z-[110] size-16 rounded-full bg-white/5 border border-white/10 text-white flex items-center justify-center hover:bg-white hover:text-black transition-all"
            onClick={(e) => { e.stopPropagation(); setSelectedImageIndex((prev) => (prev! + 1) % allImages.length); }}
          >
            <span className="material-symbols-outlined text-3xl">east</span>
          </button>

          <div className="relative max-w-6xl max-h-[85vh] px-4 animate-in zoom-in-95 duration-500">
            <img 
              src={allImages[selectedImageIndex]} 
              alt="Fullscreen view" 
              className="w-full h-full object-contain rounded-2xl shadow-[0_0_100px_rgba(0,0,0,0.5)]"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="absolute -bottom-12 left-0 right-0 text-center text-white/40 text-[10px] font-black uppercase tracking-[0.5em]">
              Frame {selectedImageIndex + 1} / {allImages.length}
            </div>
          </div>
        </div>
      )}

      {/* Chapter 1: The Gateway (Hero) */}
      <section className="relative h-[75vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={destination.imageUrl} 
            alt={destination.name} 
            className="w-full h-full object-cover animate-[hero-zoom_60s_linear_infinite_alternate]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181311] via-[#181311]/40 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#181311]/20 via-transparent to-transparent"></div>
        </div>
        
        <div className="max-w-7xl mx-auto w-full px-6 pb-20 md:pb-28 relative z-10">
          <button 
            onClick={() => navigate(-1)}
            className="mb-12 inline-flex items-center gap-3 text-white/60 hover:text-white transition-all group px-5 py-2 rounded-full border border-white/10 backdrop-blur-md bg-white/5"
          >
            <span className="material-symbols-outlined text-lg transition-transform group-hover:-translate-x-1">west</span>
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Archives</span>
          </button>
          
          <div className="space-y-6 max-w-4xl">
            <div className="flex flex-wrap items-center gap-4 animate-in slide-in-from-left-4 duration-700">
              <span className="px-4 py-1.5 bg-primary rounded-full text-[9px] font-black uppercase tracking-widest text-white shadow-xl shadow-primary/20">
                {destination.category}
              </span>
              <span className="text-white/70 text-[10px] font-black uppercase tracking-[0.4em] flex items-center gap-2">
                <span className="material-symbols-outlined text-xs">location_on</span>
                {destination.region}
              </span>
            </div>

            <h1 className="text-5xl md:text-8xl font-extrabold text-white leading-none tracking-tighter drop-shadow-xl animate-in slide-in-from-bottom-8 duration-1000">
              {destination.name}
            </h1>
          </div>
        </div>

        <div className="absolute bottom-10 right-10 z-20 hidden lg:block animate-in fade-in duration-1000 delay-500 opacity-40">
           <span className="text-[9px] font-black text-white uppercase tracking-[0.5em]">{destination.location}</span>
        </div>
      </section>

      {/* Chapter 2: Practicalities */}
      <div className="max-w-7xl mx-auto px-6 -mt-12 relative z-30">
        <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl shadow-black/10 border border-gray-100 flex flex-wrap items-center justify-around gap-10">
          <div className="flex flex-col items-center">
            <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2">Safety</span>
            <div className="flex items-center gap-2">
              <span className={`material-symbols-outlined text-xl ${destination.safety === SafetyRating.HIGH ? 'text-green-500' : 'text-amber-500'}`}>
                {destination.safety === SafetyRating.HIGH ? 'verified_user' : 'shield'}
              </span>
              <span className="text-sm font-bold text-[#181311]">{destination.safety}</span>
            </div>
          </div>
          <div className="h-10 w-px bg-gray-100 hidden md:block"></div>
          <div className="flex flex-col items-center">
            <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2">Cluster</span>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-xl">explore</span>
              <span className="text-sm font-bold text-[#181311]">{destination.category}</span>
            </div>
          </div>
          <div className="h-10 w-px bg-gray-100 hidden md:block"></div>
          <div className="flex flex-col items-center">
            <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2">Heritage</span>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-accent-teal text-xl">auto_awesome</span>
              <span className="text-sm font-bold text-[#181311]">Ancestral</span>
            </div>
          </div>
        </div>
      </div>

      {/* Chapter 3: Narrative */}
      <main className="max-w-4xl mx-auto px-6 py-32 space-y-32">
        <section className="space-y-16">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
               <div className="h-px w-6 bg-primary"></div>
               <span className="text-primary font-black uppercase tracking-[0.4em] text-[9px]">The Essence</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-[#181311] tracking-tighter leading-tight">Unveiling the Narrative.</h2>
            <p className="text-2xl text-[#181311]/80 leading-relaxed font-serif italic border-l-4 border-primary/20 pl-10 py-4">
              "{destination.description}"
            </p>
          </div>
          <div className="prose prose-xl prose-stone max-w-none">
            <div className="text-xl text-[#181311]/80 leading-[1.9] space-y-10 first-letter:text-8xl first-letter:font-black first-letter:text-primary first-letter:mr-5 first-letter:float-left first-letter:leading-[0.8] font-medium">
              {destination.history.split('\n\n')[0]}
            </div>
          </div>
        </section>
      </main>

      {/* Chapter 4: Visual chronicle (Auto-Swapping Carousel with Zoom) */}
      <section className="bg-[#110e0c] py-32 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 space-y-16 relative z-10">
          <div className="flex items-end justify-between text-white">
            <div className="space-y-2">
              <span className="text-primary text-[10px] font-black uppercase tracking-[0.5em]">Visual Journey</span>
              <h3 className="text-3xl md:text-5xl font-bold tracking-tighter">Gallery Showcase</h3>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={handleAIVision}
                disabled={isGenerating}
                className={`px-6 py-2 rounded-full border border-primary/40 text-primary text-[9px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-primary hover:text-white transition-all ${isGenerating ? 'opacity-50 cursor-wait' : ''}`}
              >
                <span className="material-symbols-outlined text-sm">{isGenerating ? 'hourglass_top' : 'auto_awesome'}</span>
                {isGenerating ? 'Visualizing...' : 'AI Sunset Vision'}
              </button>
              <button 
                onClick={prevSlide}
                className="size-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-primary hover:border-primary transition-all active:scale-90"
              >
                <span className="material-symbols-outlined">west</span>
              </button>
              <button 
                onClick={nextSlide}
                className="size-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-primary hover:border-primary transition-all active:scale-90"
              >
                <span className="material-symbols-outlined">east</span>
              </button>
            </div>
          </div>

          <div 
            className="relative group h-[500px] md:h-[700px] rounded-[3.5rem] overflow-hidden shadow-2xl"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {aiImage ? (
              <div className="absolute inset-0 animate-in fade-in zoom-in-110 duration-1000">
                <img src={aiImage} alt="AI Sunset" className="w-full h-full object-cover" />
                <div className="absolute top-10 left-10 z-20">
                  <span className="bg-primary/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest text-white flex items-center gap-2">
                    <span className="material-symbols-outlined text-xs">auto_awesome</span>
                    AI Generated Vision
                  </span>
                </div>
                <button 
                  onClick={() => setAiImage(null)}
                  className="absolute bottom-10 right-10 z-20 text-white/60 text-[9px] font-black uppercase tracking-widest hover:text-white transition-colors border-b border-white/20"
                >
                  Return to Archive
                </button>
              </div>
            ) : (
              allImages.map((img, idx) => (
                <div
                  key={idx}
                  className={`absolute inset-0 transition-all duration-1000 ease-in-out transform ${
                    idx === carouselIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-110 pointer-events-none'
                  }`}
                >
                  <img 
                    src={img} 
                    alt={`Gallery ${idx}`} 
                    className="w-full h-full object-cover"
                  />
                  <div 
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent cursor-zoom-in group/item flex items-center justify-center"
                    onClick={() => setSelectedImageIndex(idx)}
                  >
                    <div className="opacity-0 group-hover/item:opacity-100 transition-opacity duration-500 scale-90 group-hover/item:scale-100">
                      <div className="size-20 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white">
                        <span className="material-symbols-outlined text-4xl">zoom_in</span>
                      </div>
                    </div>
                  </div>
                  <div className="absolute bottom-10 left-10 text-white/60 text-[9px] font-black uppercase tracking-[0.4em]">
                    Capture {idx + 1} of {allImages.length}
                  </div>
                </div>
              ))
            )}
            
            {!aiImage && (
              <div className="absolute bottom-10 right-10 flex gap-2">
                {allImages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCarouselIndex(idx)}
                    className={`size-1.5 rounded-full transition-all duration-500 ${
                      idx === carouselIndex ? 'w-8 bg-primary' : 'bg-white/30'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Chapter 5: Legacy Continued */}
      <main className="max-w-4xl mx-auto px-6 py-32 space-y-32">
        <section className="space-y-12">
          <div className="prose prose-xl prose-stone max-w-none text-gray-600 leading-[1.8] space-y-8">
            {destination.history.split('\n\n').slice(1).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </section>

        {/* Experience List */}
        <section className="space-y-16">
          <div className="flex items-center justify-between">
            <h3 className="text-3xl font-bold tracking-tighter text-[#181311]">The Experience</h3>
            <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Itinerary</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {activities.map((act, i) => (
              <div key={i} className="group p-10 bg-white rounded-[3rem] border border-gray-100 hover:border-primary/20 hover:shadow-xl transition-all duration-500">
                <div className="size-16 rounded-2xl bg-gray-50 text-[#181311] flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  <span className="material-symbols-outlined text-3xl">{act.icon}</span>
                </div>
                <h4 className="text-xl font-bold mb-3 tracking-tight">{act.title}</h4>
                <p className="text-gray-500 leading-relaxed text-sm font-medium">{act.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Traveler Testimonials Section */}
        <section className="pt-32">
          <div className="bg-[#fcfaf4] rounded-[3.5rem] p-8 md:p-12 border border-primary/5 shadow-xl shadow-black/5 overflow-hidden">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
              <div className="space-y-2 text-center md:text-left">
                <span className="text-primary text-[10px] font-black uppercase tracking-[0.4em]">Voices of the Caravan</span>
                <h3 className="text-3xl font-bold tracking-tighter text-[#181311]">Traveler Testimonials</h3>
              </div>
              <button 
                onClick={() => setIsReviewFormOpen(!isReviewFormOpen)}
                className="flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-2xl font-black uppercase tracking-widest text-[9px] hover:bg-background-dark transition-all shadow-lg active:scale-95 group"
              >
                <span className={`material-symbols-outlined text-base transition-transform ${isReviewFormOpen ? 'rotate-45' : ''}`}>
                  {isReviewFormOpen ? 'close' : 'add'}
                </span>
                {isReviewFormOpen ? 'Cancel Review' : 'Leave a Review'}
              </button>
            </div>

            {/* Review Form - Toggleable */}
            {isReviewFormOpen && (
              <div className="mb-16 p-8 bg-white rounded-[2.5rem] border border-gray-100 shadow-inner animate-in slide-in-from-top-4 duration-500">
                <form onSubmit={handleReviewSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-4">Full Name</label>
                      <input 
                        type="text" 
                        required
                        value={newReview.name}
                        onChange={(e) => setNewReview(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="E.g. Guled Ahmed" 
                        className="w-full h-14 bg-gray-50 border-none rounded-2xl px-6 text-sm focus:ring-primary transition-all shadow-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-4">Origin City</label>
                      <input 
                        type="text" 
                        required
                        value={newReview.origin}
                        onChange={(e) => setNewReview(prev => ({ ...prev, origin: e.target.value }))}
                        placeholder="E.g. London, UK" 
                        className="w-full h-14 bg-gray-50 border-none rounded-2xl px-6 text-sm focus:ring-primary transition-all shadow-sm"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-4">Rating</label>
                    <div className="flex items-center gap-3 ml-4 h-14">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewReview(prev => ({ ...prev, rating: star }))}
                          className="group focus:outline-none"
                        >
                          <span 
                            className={`material-symbols-outlined text-2xl transition-all ${star <= newReview.rating ? 'text-primary' : 'text-gray-200'}`}
                            style={{ fontVariationSettings: star <= newReview.rating ? "'FILL' 1" : "'FILL' 0" }}
                          >
                            star
                          </span>
                        </button>
                      ))}
                      <span className="text-[10px] font-black text-primary/50 uppercase tracking-widest ml-2">{newReview.rating} Stars</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-4">Nomadic Reflection</label>
                    <textarea 
                      required
                      value={newReview.comment}
                      onChange={(e) => setNewReview(prev => ({ ...prev, comment: e.target.value }))}
                      placeholder="Share your experience under the Somali stars..." 
                      rows={4}
                      className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 text-sm focus:ring-primary transition-all shadow-sm"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full h-16 bg-[#181311] text-white rounded-2xl font-black uppercase tracking-[0.3em] text-[10px] shadow-xl hover:bg-primary transition-all active:scale-95"
                  >
                    Submit into Archives
                  </button>
                </form>
              </div>
            )}

            <div className="relative">
              {/* Testimonial Carousel Content */}
              <div className="flex flex-col items-center text-center max-w-2xl mx-auto space-y-6 min-h-[220px]">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span 
                      key={i} 
                      className={`material-symbols-outlined text-lg ${i < testimonials[testimonialIndex].rating ? 'text-primary' : 'text-gray-300'}`}
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                  ))}
                </div>
                
                <div className="relative">
                  <span className="material-symbols-outlined absolute -top-4 -left-8 text-primary/10 text-6xl select-none">format_quote</span>
                  <p className="text-xl md:text-2xl text-[#181311]/80 font-serif italic leading-relaxed relative z-10 animate-in fade-in duration-500">
                    "{testimonials[testimonialIndex].comment}"
                  </p>
                </div>

                <div className="pt-4 animate-in fade-in slide-in-from-bottom-2 duration-700">
                  <h4 className="text-sm font-black text-[#181311] uppercase tracking-[0.2em]">{testimonials[testimonialIndex].name}</h4>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">{testimonials[testimonialIndex].origin}</p>
                </div>
              </div>

              {/* Carousel Navigation */}
              <div className="flex items-center justify-center gap-6 mt-12">
                <button 
                  onClick={prevTestimonial}
                  className="size-12 rounded-full border border-[#181311]/10 flex items-center justify-center hover:bg-[#181311] hover:text-white transition-all active:scale-90"
                >
                  <span className="material-symbols-outlined text-xl">west</span>
                </button>
                
                <div className="flex gap-2">
                  {testimonials.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setTestimonialIndex(idx)}
                      className={`size-1.5 rounded-full transition-all duration-500 ${
                        idx === testimonialIndex ? 'w-8 bg-primary' : 'bg-[#181311]/10'
                      }`}
                    />
                  ))}
                </div>

                <button 
                  onClick={nextTestimonial}
                  className="size-12 rounded-full border border-[#181311]/10 flex items-center justify-center hover:bg-[#181311] hover:text-white transition-all active:scale-90"
                >
                  <span className="material-symbols-outlined text-xl">east</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation Footer */}
        <section className="text-center pt-32 border-t border-gray-100 space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-6xl font-bold text-[#181311] tracking-tighter">The journey continues.</h2>
            <p className="text-gray-400 font-serif italic text-lg">Explore more of the Somali archives.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <Link 
              to="/destinations" 
              className="px-10 py-5 bg-primary text-white rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-background-dark transition-all flex items-center gap-3"
            >
              Back to Catalog
              <span className="material-symbols-outlined text-base">arrow_right_alt</span>
            </Link>
            <Link 
              to="/journal" 
              className="px-10 py-5 bg-primary text-white rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-background-dark transition-all flex items-center gap-3"
            >
              The Journal
              <span className="material-symbols-outlined text-base">auto_stories</span>
            </Link>
          </div>
        </section>
      </main>

      <style>{`
        @keyframes hero-zoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.15); }
        }
      `}</style>
    </div>
  );
};

export default DestinationDetail;
