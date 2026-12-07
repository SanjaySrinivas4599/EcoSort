import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin, Navigation, Phone, Clock, ExternalLink, Building2, MessageCircle, AlertTriangle, Factory, Tag, Info, Star,
} from 'lucide-react';
import {
  AREAS, DROP_POINTS, CORPORATIONS, CITY_HELPLINES, FAR_KM, distanceKm, CorporationId,
} from '../data/dropOffData';

const CORP_ORDER: CorporationId[] = ['west', 'north', 'central', 'south', 'east'];
const CORP_SHORT: Record<CorporationId, string> = { west: 'West', north: 'North', central: 'Central', south: 'South', east: 'East' };

/** "97434 40440" → "tel:+919743440440", "080-2297 5803" → "tel:+918022975803", "1800 572 9298" → "tel:18005729298" */
function telHref(num: string): string {
  const digits = num.replace(/\D/g, '');
  if (digits.startsWith('1800') || digits.length <= 4) return `tel:${digits}`;
  if (digits.startsWith('0')) return `tel:+91${digits.slice(1)}`;
  return `tel:+91${digits}`;
}

const PhoneLink: React.FC<{ num: string; strong?: boolean }> = ({ num, strong }) => (
  <a
    href={telHref(num)}
    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 border transition-colors tabular-nums whitespace-nowrap ${
      strong ? 'bg-amber-500 hover:bg-amber-400 text-[#1a1206] border-amber-400 font-bold' : 'bg-[#120d05] hover:bg-amber-950 text-amber-100 border-amber-800/70 font-semibold'
    }`}
  >
    <Phone className="w-3.5 h-3.5" /> {num}
  </a>
);

export const DropOffFinder: React.FC = () => {
  const [areaName, setAreaName] = useState('Mathikere');
  const area = AREAS.find((a) => a.name === areaName) ?? AREAS[0];

  const ranked = useMemo(
    () =>
      DROP_POINTS.map((p) => ({ ...p, km: distanceKm(area.lat, area.lng, p.lat, p.lng) })).sort((a, b) => a.km - b.km),
    [area],
  );
  const nearest = ranked[0];
  const isFar = nearest.km > FAR_KM;
  const corps = area.corp.map((id) => CORPORATIONS[id]);
  const mainCorp = corps[0];
  const directions = (address: string) =>
    `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(`${area.name}, Bengaluru`)}&destination=${encodeURIComponent(address)}`;
  const mapsSearch = `https://www.google.com/maps/search/${encodeURIComponent(`e-waste collection centre near ${area.name}, Bengaluru`)}`;

  return (
    <section id="dropoff" className="py-16 relative z-10 bg-gradient-to-b from-[#0a1408]/80 to-[#06150a]/90 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + area picker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-8"
        >
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 bg-amber-950 text-amber-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3 border border-amber-700/60">
              <Navigation className="w-4 h-4" /> Drop-off Finder · Bengaluru
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Where do I take it?</h2>
            <p className="mt-3 text-slate-300 leading-relaxed">
              Pick your area. We’ll show the closest places that accept e-waste, with address, timings and phone number,
              plus the civic control room for your area if nothing is close by.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#1b1408]/90 border border-amber-700/60 rounded-3xl p-5 shadow-[0_0_30px_rgba(245,158,11,0.15)]">
            <label htmlFor="area" className="text-xs font-bold text-amber-300 uppercase tracking-wider">Your area</label>
            <select
              id="area"
              value={areaName}
              onChange={(e) => setAreaName(e.target.value)}
              className="mt-2 w-full bg-[#120d05] border border-amber-800/70 rounded-xl px-3 py-3 text-base text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            >
              {CORP_ORDER.map((cid) => (
                <optgroup key={cid} label={`${CORP_SHORT[cid]} Bengaluru`}>
                  {AREAS.filter((a) => a.corp[0] === cid).map((a) => (
                    <option key={a.name} value={a.name}>{a.name}</option>
                  ))}
                </optgroup>
              ))}
            </select>
            <p className="mt-2 text-[11px] text-slate-400">
              Comes under: <span className="text-amber-200 font-semibold">{corps.map((c) => c.name).join(' / ')}</span>
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Nearest drop-off points */}
          <div className="lg:col-span-7 space-y-3">
            <AnimatePresence mode="wait">
              {isFar && (
                <motion.div
                  key={`far-${areaName}`}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex gap-3 rounded-2xl border border-rose-700/50 bg-rose-950/40 p-4"
                >
                  <AlertTriangle className="w-5 h-5 text-rose-300 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-slate-200">
                    <p className="font-bold text-rose-200">No listed drop-off point near {areaName}</p>
                    <p className="mt-0.5">
                      The closest is about {nearest.km.toFixed(0)} km away. Call the <b>{CORP_SHORT[mainCorp.id]} Bengaluru control room</b> on{' '}
                      <a href={telHref(mainCorp.mobile)} className="font-bold text-amber-300 underline">{mainCorp.mobile}</a> to ask about e-waste
                      pickup or the nearest ward collection point, or use the pickup numbers below.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider pt-1">Nearest drop-off points</h3>

            <AnimatePresence mode="popLayout">
              {ranked.slice(0, 3).map((p, i) => (
                <motion.article
                  key={`${areaName}-${p.name}`}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className={`rounded-2xl border p-5 ${
                    i === 0 && !isFar ? 'bg-[#1b1408]/95 border-amber-500/70 shadow-[0_0_25px_rgba(245,158,11,0.18)]' : 'bg-[#0b2413]/90 border-emerald-800/60'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      {i === 0 && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-300 mb-1">
                          <Star className="w-3 h-3" /> Closest to {areaName}
                        </span>
                      )}
                      <h4 className="font-bold text-white text-lg leading-snug">{p.name}</h4>
                      <p className="text-xs text-slate-400">{p.operator}</p>
                    </div>
                    <span className="text-sm font-extrabold text-amber-300 tabular-nums whitespace-nowrap">~{p.km.toFixed(1)} km</span>
                  </div>

                  <p className="mt-3 text-sm text-slate-200 flex gap-2">
                    <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" /> {p.address}
                  </p>
                  {p.hours && (
                    <p className="mt-1.5 text-sm text-slate-300 flex gap-2">
                      <Clock className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" /> {p.hours}
                    </p>
                  )}
                  {p.note && <p className="mt-1.5 text-xs text-lime-300">{p.note}</p>}

                  <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
                    {p.phones.map((n) => <PhoneLink key={n} num={n} />)}
                    <a
                      href={directions(p.address)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-colors"
                    >
                      <Navigation className="w-3.5 h-3.5" /> Directions
                    </a>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>

            <p className="text-xs text-slate-400 flex gap-2 pt-1">
              <Info className="w-4 h-4 flex-shrink-0 text-slate-500" />
              <span>
                Distances are approximate, straight-line from the centre of {areaName}. Call before you go, because timings change.{' '}
                <a href={mapsSearch} target="_blank" rel="noopener noreferrer" className="text-amber-300 hover:text-amber-200 font-semibold">
                  Search more places on the map ↗
                </a>
              </span>
            </p>
          </div>

          {/* Civic contacts */}
          <aside className="lg:col-span-5 space-y-4">
            <div className={`rounded-3xl border p-5 ${isFar ? 'bg-[#1b1408]/95 border-amber-500/70 shadow-[0_0_25px_rgba(245,158,11,0.18)]' : 'bg-[#0b2413]/90 border-emerald-800/60'}`}>
              <h3 className="font-bold text-white flex items-center gap-2">
                <Building2 className="w-5 h-5 text-amber-300" /> Your civic contact
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">For pickup of bulky e-waste, the nearest ward collection point, or illegal dumping.</p>

              {corps.map((c, idx) => (
                <div key={c.id} className="mt-4 rounded-2xl bg-[#120d05] border border-amber-900/60 p-4">
                  <p className="text-sm font-bold text-amber-200">
                    {c.name} — control room{corps.length > 1 && idx === 0 ? ' (main)' : ''}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2 text-sm">
                    <PhoneLink num={c.mobile} strong={idx === 0} />
                    {c.landlines.map((n) => <PhoneLink key={n} num={n} />)}
                  </div>
                  <p className="mt-2 text-[11px] text-slate-400">The mobile number also takes WhatsApp messages.</p>
                </div>
              ))}
              {corps.length > 1 && (
                <p className="mt-2 text-[11px] text-slate-400">{areaName} is split between two corporations. If one can’t help, try the other or call 1533.</p>
              )}

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                <div className="rounded-xl bg-[#120d05] border border-amber-900/60 p-3">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">GBA helpline · 24×7</p>
                  <div className="mt-1.5"><PhoneLink num={CITY_HELPLINES.gba} /></div>
                </div>
                <div className="rounded-xl bg-[#120d05] border border-amber-900/60 p-3">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Waste complaints · WhatsApp</p>
                  <a
                    href={`https://wa.me/91${CITY_HELPLINES.wasteWhatsApp.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 bg-[#0f3d1c] hover:bg-[#145226] text-lime-200 border border-lime-800/60 font-semibold tabular-nums"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> {CITY_HELPLINES.wasteWhatsApp}
                  </a>
                </div>
              </div>
              <p className="mt-2 text-[11px] text-slate-500">Send a photo and your location on WhatsApp for dumping or missed pickups.</p>
            </div>

            {/* Regulator */}
            <div className="rounded-3xl border border-emerald-800/60 bg-[#0b2413]/90 p-5">
              <h3 className="font-bold text-white flex items-center gap-2">
                <Factory className="w-5 h-5 text-amber-300" /> {CITY_HELPLINES.kspcb.name}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">The pollution board that licenses e-waste collectors and recyclers. Ask them for the list of authorised centres.</p>
              <p className="mt-3 text-sm text-slate-300 flex gap-2">
                <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" /> {CITY_HELPLINES.kspcb.address}
              </p>
              <div className="mt-3 flex flex-wrap gap-2 text-sm">
                <PhoneLink num={CITY_HELPLINES.kspcb.phone} />
                <span className="inline-flex items-center rounded-lg px-2.5 py-1.5 bg-[#120d05] text-amber-100 border border-amber-800/70 font-semibold">{CITY_HELPLINES.kspcb.email}</span>
              </div>
              <a href="https://kspcb.karnataka.gov.in/" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-amber-300 hover:text-amber-200">
                KSPCB website <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="rounded-2xl border border-sky-800/50 bg-sky-950/30 p-4 flex gap-3">
              <Tag className="w-5 h-5 text-sky-300 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-slate-300">
                <b className="text-sky-200">Brand take-back:</b> phone, laptop and appliance makers must take back their old products under the
                E-Waste Management Rules. Look for “recycle” or “take back” on the brand’s India website.
              </p>
            </div>
          </aside>
        </div>

        <div className="mt-6 flex items-start gap-2 text-xs text-slate-400">
          <Info className="w-4 h-4 flex-shrink-0 text-slate-500" />
          <span>Avoid selling e-waste to informal scrap dealers. Unsafe burning and acid stripping release lead and mercury into the air and water near homes.</span>
        </div>
      </div>
    </section>
  );
};
