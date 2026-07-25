import React from 'react';
import { MapPin, Phone, Mail, Clock, Heart, ShieldCheck, Github } from 'lucide-react';
import { SHOP_INFO } from '../data/moruyaData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-950 text-stone-400 border-t border-stone-800 pb-20 md:pb-12 pt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Col */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-stone-950 font-black text-lg">
                ME
              </div>
              <span className="text-xl font-bold font-serif text-white">Moruya Eats</span>
            </div>
            <p className="text-xs leading-relaxed text-stone-400">
              Fresh 100% Aussie beef burgers, beer-battered Moruya River seafood, loaded fries & barista espresso at 73 Vulcan St, Moruya.
            </p>
          </div>

          {/* Location & Contact */}
          <div className="space-y-2 text-xs">
            <h4 className="font-bold text-stone-200 uppercase tracking-wider text-[11px]">Location & Contact</h4>
            <p className="flex items-center gap-2 text-stone-300">
              <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>73 Vulcan St, Moruya NSW 2537</span>
            </p>
            <p className="flex items-center gap-2 text-stone-300">
              <Phone className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>(02) 4474 1234</span>
            </p>
            <p className="flex items-center gap-2 text-stone-300">
              <Mail className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>hello@moruyaeats.com.au</span>
            </p>
          </div>

          {/* Opening Hours */}
          <div className="space-y-2 text-xs">
            <h4 className="font-bold text-stone-200 uppercase tracking-wider text-[11px]">Opening Hours</h4>
            <p className="text-stone-300">Mon - Thu: 10:30 AM - 8:30 PM</p>
            <p className="text-stone-300">Fri - Sat: 10:00 AM - 9:30 PM</p>
            <p className="text-stone-300">Sunday: 11:00 AM - 8:00 PM</p>
          </div>

          {/* Vercel Deployment Notice */}
          <div className="space-y-2 text-xs bg-stone-900/80 p-4 rounded-xl border border-stone-800">
            <h4 className="font-bold text-amber-400 flex items-center gap-1.5 text-[11px] uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" /> Vercel Deployment Ready
            </h4>
            <p className="text-stone-400 text-[11px] leading-relaxed">
              This repository is fully configured for continuous deployment on Vercel or GitHub Pages. Connect your repository to deploy instantly!
            </p>
          </div>

        </div>

        <div className="pt-8 border-t border-stone-900 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} Moruya Eats. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            <span>for Moruya & Eurobodalla Shire</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
