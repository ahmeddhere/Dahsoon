
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-background-dark text-white pt-24 pb-12 rounded-t-[3.5rem] mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="size-6 text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">explore</span>
              </div>
              <h2 className="text-xl font-bold font-display">Dahsoon</h2>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-sm">
              Somalia’s untold navigator. Crafting journeys into the untouched landscapes and rich history of the Horn of Africa.
            </p>
            <div className="flex gap-4">
              <a href="#" className="size-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary transition-all duration-300">
                <span className="material-symbols-outlined text-lg">public</span>
              </a>
              <a href="#" className="size-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary transition-all duration-300">
                <span className="material-symbols-outlined text-lg">share</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white text-xs font-bold uppercase tracking-[0.2em] mb-8">Explore</h3>
            <ul className="space-y-4">
              <li><Link to="/destinations" className="text-gray-400 hover:text-primary text-sm transition-colors">All Destinations</Link></li>
              <li><Link to="/plan-trip" className="text-gray-400 hover:text-primary text-sm transition-colors">Plan Your Trip</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-primary text-sm transition-colors">Local Guides</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-primary text-sm transition-colors">Safety Protocol</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-xs font-bold uppercase tracking-[0.2em] mb-8">Company</h3>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-gray-400 hover:text-primary text-sm transition-colors">About Dahsoon</Link></li>
              <li><Link to="/journal" className="text-gray-400 hover:text-primary text-sm transition-colors">The Journal</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-primary text-sm transition-colors">Careers</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-primary text-sm transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-xs font-bold uppercase tracking-[0.2em] mb-8">Stay Inspired</h3>
            <p className="text-gray-400 text-sm mb-6">Join our monthly dispatch for hidden gems and nomad stories.</p>
            <form className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Email address"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
              />
              <button className="w-full bg-primary text-white font-bold py-3.5 rounded-xl hover:bg-background-dark transition-all shadow-lg">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500">
          <p>© 2024 DAHSOON. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
