import React from 'react';
import { MapPin, Phone, Mail, Clock, ExternalLink, Navigation, CheckCircle2, Star, ShieldCheck, Heart } from 'lucide-react';
import { SHOP_INFO } from '../data/moruyaData';

export const ShopDetailsSection: React.FC = () => {
  const currentDay = new Date().toLocaleDateString('en-US', { weekday: 'long' });

  return (
    <section className="py-12 bg-stone-950 text-stone-100 min-h-[60vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="border-b border-stone-800 pb-6 space-y-2">
          <span className="text-amber-500 font-semibold text-xs uppercase tracking-widest flex items-center gap-1.5">
            <MapPin className="w-4 h-4" /> Eurobodalla Shire • Moruya Town Center
          </span>
          <h2 className="text-3xl sm:text-4xl font-black font-serif text-white tracking-tight">
            About Moruya Eats
          </h2>
          <p className="text-stone-400 text-sm max-w-2xl">
            Located conveniently at 73 Vulcan St in Moruya. We take pride in serving high-quality burgers, local seafood, and craft coffee to Moruya residents and visitors along the South Coast.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Contact & Location Info */}
          <div className="space-y-6 lg:col-span-1">
            
            {/* Quick Contact Card */}
            <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 shadow-xl space-y-5">
              <h3 className="text-lg font-bold font-serif text-white border-b border-stone-800 pb-3 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-amber-400" /> Location & Contact
              </h3>

              <div className="space-y-4 text-sm text-stone-300">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-stone-100 text-xs uppercase tracking-wider font-extrabold text-amber-400/90">
                      Address
                    </strong>
                    <p className="text-stone-200 font-semibold mt-0.5">{SHOP_INFO.address}</p>
                    <p className="text-xs text-stone-400">Opposite Moruya River parklands</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-stone-100 text-xs uppercase tracking-wider font-extrabold text-amber-400/90">
                      Phone Number
                    </strong>
                    <a
                      href={`tel:${SHOP_INFO.phone}`}
                      className="text-stone-200 font-semibold hover:text-amber-400 transition-colors block mt-0.5"
                    >
                      {SHOP_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-stone-100 text-xs uppercase tracking-wider font-extrabold text-amber-400/90">
                      Email Address
                    </strong>
                    <a
                      href={`mailto:${SHOP_INFO.email}`}
                      className="text-stone-200 font-semibold hover:text-amber-400 transition-colors block mt-0.5"
                    >
                      {SHOP_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Get Directions Button */}
              <a
                href={SHOP_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow transition-colors mt-2"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 ml-auto" />
              </a>
            </div>

            {/* Features & Amenities */}
            <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 shadow-xl space-y-4">
              <h3 className="text-base font-bold text-white border-b border-stone-800 pb-2">
                Dine-In & Service Amenities
              </h3>
              <div className="grid grid-cols-1 gap-2.5">
                {SHOP_INFO.features.map((feat) => (
                  <div key={feat} className="flex items-center gap-2.5 text-xs text-stone-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Center Column: Operating Hours Table */}
          <div className="space-y-6 lg:col-span-1">
            <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 shadow-xl space-y-5">
              <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                <h3 className="text-lg font-bold font-serif text-white flex items-center gap-2">
                  <Clock className="w-5 h-5 text-amber-400" /> Operating Hours
                </h3>
                <span className="bg-emerald-950 text-emerald-400 text-xs font-bold px-2.5 py-0.5 rounded-full border border-emerald-800/50">
                  Open Today
                </span>
              </div>

              <div className="space-y-2">
                {SHOP_INFO.hours.map((h) => {
                  const isToday = h.day === currentDay;
                  return (
                    <div
                      key={h.day}
                      className={`flex items-center justify-between p-3 rounded-xl text-xs transition-colors ${
                        isToday
                          ? 'bg-amber-500/10 border border-amber-500/40 font-bold text-amber-300'
                          : 'bg-stone-950/60 border border-stone-800 text-stone-300'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span>{h.day}</span>
                        {isToday && (
                          <span className="text-[10px] bg-amber-500 text-stone-950 px-1.5 py-0.2 rounded uppercase font-black">
                            Today
                          </span>
                        )}
                      </div>
                      <span className="font-mono">
                        {h.open} - {h.close}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="p-3 bg-stone-950 rounded-xl border border-stone-800 text-xs text-stone-400 space-y-1">
                <p className="font-semibold text-stone-200">Delivery Service Hours</p>
                <p>Delivery orders accepted up to 30 minutes prior to closing time.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Google Maps Location View */}
          <div className="space-y-6 lg:col-span-1">
            <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 shadow-xl space-y-4">
              <h3 className="text-lg font-bold font-serif text-white flex items-center justify-between">
                <span>Google Map Location</span>
                <span className="text-xs text-stone-400 font-normal">73 Vulcan St</span>
              </h3>

              {/* Map Preview Graphic */}
              <div className="relative h-64 rounded-xl overflow-hidden bg-stone-950 border border-stone-800 group">
                <iframe
                  title="Moruya Eats Google Maps Location"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'grayscale(0.2) contrast(1.1)' }}
                  loading="lazy"
                  allowFullScreen
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1612.4!2d150.0804764!3d-35.9108442!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b15f14cdd41d7cb%3A0x21217829bcad39d7!2sMoruya%20Eats!5e0!3m2!1sen!2sau!4v1700000000000"
                />

                <div className="absolute top-3 left-3 bg-stone-950/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-stone-800 text-xs font-semibold text-stone-200 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  <span>73 Vulcan St, Moruya NSW 2537</span>
                </div>
              </div>

              <p className="text-xs text-stone-400 leading-relaxed">
                Easily accessible along Vulcan St in central Moruya. Dedicated parking bay in rear and outdoor seating overlooking the river parklands.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
