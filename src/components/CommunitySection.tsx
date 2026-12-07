import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, ScanLine, Search, TrendingUp, Send, CheckCircle2, Lightbulb, WifiOff } from 'lucide-react';
import { CommunityStats, SuggestionList, fetchStats, fetchSuggestions, sendSuggestion } from '../utils/communityApi';

const CATEGORIES = ['Not sure', 'Wet', 'Dry', 'Recyclable', 'E-Waste', 'Hazardous'];

export const CommunitySection: React.FC = () => {
  const [stats, setStats] = useState<CommunityStats | null>(null);
  const [suggestions, setSuggestions] = useState<SuggestionList | null>(null);
  const [loaded, setLoaded] = useState(false);

  const [item, setItem] = useState('');
  const [category, setCategory] = useState('Not sure');
  const [note, setNote] = useState('');
  const [website, setWebsite] = useState(''); // hidden anti-bot field
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; msg: string } | null>(null);

  const refresh = async () => {
    const [s, g] = await Promise.all([fetchStats(), fetchSuggestions()]);
    setStats(s);
    setSuggestions(g);
    setLoaded(true);
  };

  useEffect(() => {
    refresh();
    const onChange = () => setTimeout(refresh, 400);
    window.addEventListener('ecosort:stats-changed', onChange);
    const t = setInterval(refresh, 60_000);
    return () => {
      window.removeEventListener('ecosort:stats-changed', onChange);
      clearInterval(t);
    };
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (item.trim().length < 2) {
      setResult({ ok: false, msg: 'Please enter the item name.' });
      return;
    }
    setSending(true);
    const r = await sendSuggestion({ item, category, note, website });
    setSending(false);
    if (r.ok) {
      setResult({ ok: true, msg: `Thanks! “${item.trim()}” was sent to the EcoSort team.` });
      setItem('');
      setNote('');
      setCategory('Not sure');
      refresh();
    } else {
      setResult({ ok: false, msg: r.error || 'Could not save. Try again.' });
    }
  };

  const online = loaded && stats !== null;
  const maxCount = Math.max(1, ...(stats?.topItems.map((t) => t.count) ?? [1]));

  return (
    <section id="community" className="py-16 relative z-10 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          className="max-w-3xl mb-8"
        >
          <div className="inline-flex items-center gap-2 bg-emerald-950 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3 border border-emerald-700/60">
            <Users className="w-4 h-4" /> Community
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Sorting together</h2>
          <p className="mt-3 text-slate-300">Live numbers from everyone using EcoSort, and a place to tell us about items we’re missing.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Live stats */}
          <div className="lg:col-span-7 rounded-3xl bg-[#0b2413]/90 border border-emerald-800/60 p-6">
            {!loaded ? (
              <p className="text-sm text-slate-400">Loading live stats…</p>
            ) : !online ? (
              <p className="text-sm text-slate-300 flex gap-2">
                <WifiOff className="w-4 h-4 flex-shrink-0 mt-0.5 text-slate-400" />
                Live community stats appear on the hosted website when you’re online.
              </p>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-[#07190c] border border-emerald-800/60 p-4">
                    <Search className="w-5 h-5 text-emerald-400" />
                    <p className="mt-2 text-3xl font-extrabold text-white tabular-nums">{stats!.checks.toLocaleString('en-IN')}</p>
                    <p className="text-sm text-slate-300">items checked</p>
                  </div>
                  <div className="rounded-2xl bg-[#07190c] border border-emerald-800/60 p-4">
                    <ScanLine className="w-5 h-5 text-lime-300" />
                    <p className="mt-2 text-3xl font-extrabold text-white tabular-nums">{stats!.scans.toLocaleString('en-IN')}</p>
                    <p className="text-sm text-slate-300">identified by photo</p>
                  </div>
                </div>
                <h3 className="mt-6 text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-400" /> Most checked items
                </h3>
                {stats!.topItems.length === 0 ? (
                  <p className="mt-3 text-sm text-slate-400">No checks yet. Search an item above to be the first.</p>
                ) : (
                  <ul className="mt-3 space-y-2">
                    {stats!.topItems.map((t) => (
                      <li key={t.id} className="text-sm">
                        <div className="flex justify-between text-slate-200">
                          <span>{t.name}</span>
                          <span className="tabular-nums text-slate-400">{t.count}</span>
                        </div>
                        <div className="mt-1 h-2 rounded-full bg-emerald-950 overflow-hidden">
                          <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-lime-300" style={{ width: `${(t.count / maxCount) * 100}%` }} />
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}
          </div>

          {/* Suggest a missing item */}
          <form onSubmit={submit} className="lg:col-span-5 rounded-3xl bg-[#0b2413]/90 border border-emerald-800/60 p-6">
            <h3 className="font-bold text-white flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-lime-300" /> Can’t find an item?
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Suggest it and we’ll add it to EcoSort.</p>

            <label htmlFor="sg-item" className="block mt-4 text-xs font-bold text-slate-300">Item name</label>
            <input
              id="sg-item"
              value={item}
              onChange={(e) => setItem(e.target.value)}
              maxLength={60}
              placeholder="e.g. Broken earphones"
              className="mt-1 w-full bg-[#07190c] border border-emerald-800/70 rounded-xl px-3 py-2.5 text-base text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
            />
            <label htmlFor="sg-cat" className="block mt-3 text-xs font-bold text-slate-300">Which bin do you think?</label>
            <select
              id="sg-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-1 w-full bg-[#07190c] border border-emerald-800/70 rounded-xl px-3 py-2.5 text-base text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
            >
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
            <label htmlFor="sg-note" className="block mt-3 text-xs font-bold text-slate-300">Note (optional)</label>
            <textarea
              id="sg-note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={200}
              rows={2}
              placeholder="Anything that helps us classify it"
              className="mt-1 w-full bg-[#07190c] border border-emerald-800/70 rounded-xl px-3 py-2.5 text-base text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
            />
            {/* Hidden from people, tempting for bots */}
            <input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} className="hidden" aria-hidden="true" />

            <button
              type="submit"
              disabled={sending}
              className="mt-4 w-full inline-flex items-center justify-center gap-2 h-11 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold disabled:opacity-60"
            >
              <Send className="w-4 h-4" /> {sending ? 'Sending…' : 'Send suggestion'}
            </button>
            {result && (
              <p className={`mt-3 text-sm flex gap-2 ${result.ok ? 'text-lime-300' : 'text-rose-300'}`}>
                {result.ok && <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" />} {result.msg}
              </p>
            )}
            {suggestions && suggestions.latest.length > 0 && (
              <div className="mt-5">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Recently suggested ({suggestions.total})</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {suggestions.latest.map((s) => (
                    <span key={s.createdAt + s.item} className="text-xs px-2.5 py-1 rounded-full bg-[#07190c] border border-emerald-800/60 text-slate-200">{s.item}</span>
                  ))}
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
