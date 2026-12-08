import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ImageUp, X, Loader2, ArrowRight, AlertTriangle, ShieldCheck, ImagePlus, RefreshCw } from 'lucide-react';
import { WasteItem, categoryLabel, wasteData } from '../data/wasteData';
import { identifyImage, loadScanner, onLoadStage, ItemMatch, LoadStage } from '../utils/wasteScanner';

interface PhotoIdentifyModalProps {
  open: boolean;
  onClose: () => void;
  onSelectItem: (item: WasteItem) => void;
}

type Status = 'idle' | 'loading-model' | 'analysing' | 'done' | 'no-match' | 'model-error';

/** Below this probability for the best item, the photo is reported as not recognised. */
const MIN_CONFIDENCE = 0.06;

const BIN_STYLE: Record<string, string> = {
  Wet: 'bg-emerald-600 text-white',
  Dry: 'bg-blue-600 text-white',
  Recyclable: 'bg-yellow-400 text-slate-900',
  'E-Waste': 'bg-amber-500 text-slate-900',
  Hazardous: 'bg-red-600 text-white',
};

/** Identify an item from a photo (upload, or take one with the phone's camera app). */
export const ScannerModal: React.FC<PhotoIdentifyModalProps> = ({ open, onClose, onSelectItem }) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [matches, setMatches] = useState<ItemMatch[]>([]);
  const [stage, setStage] = useState<{ s: LoadStage; p?: number }>({ s: 'downloading' });

  useEffect(() => {
    onLoadStage((s, p) => setStage({ s, p }));
    return () => onLoadStage(null);
  }, []);

  useEffect(() => {
    if (!open) return;
    setPhoto(null);
    setMatches([]);
    setStatus('idle');
    loadScanner().catch(() => undefined); // warm up the model in the background
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const analyse = async (img: HTMLImageElement) => {
    setMatches([]);
    setStatus('loading-model');
    try {
      await loadScanner();
    } catch {
      setStatus('model-error');
      return;
    }
    setStatus('analysing');
    try {
      const ranked = await identifyImage(img);
      // Very flat result = the photo doesn't look like any item we know
      if (ranked[0].confidence < MIN_CONFIDENCE) {
        setMatches([]);
        setStatus('no-match');
      } else {
        setMatches(ranked.slice(0, 4).filter((m, i) => i === 0 || m.confidence >= 0.03));
        setStatus('done');
      }
    } catch {
      setStatus('model-error');
    }
  };

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setPhoto(url);
      analyse(img);
    };
    img.onerror = () => setStatus('no-match');
    img.src = url;
  };

  const choose = (item: WasteItem) => {
    onClose();
    onSelectItem(item);
  };

  const best = matches[0];
  const unsure = best && best.confidence < 0.3;
  const busy = status === 'loading-model' || status === 'analysing';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-0 sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Identify an item from a photo"
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-lg max-h-[95vh] overflow-y-auto bg-[#0b2413] border border-emerald-700/60 rounded-t-3xl sm:rounded-3xl shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 pt-5 pb-3">
              <div>
                <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
                  <ImagePlus className="w-5 h-5 text-lime-300" /> Identify by photo
                </h2>
                <p className="text-xs text-slate-400">Add a photo of one item. We’ll tell you which bin it goes in.</p>
              </div>
              <button type="button" onClick={onClose} aria-label="Close" className="w-10 h-10 rounded-xl bg-emerald-950 hover:bg-emerald-900 flex items-center justify-center">
                <X className="w-5 h-5 text-slate-200" />
              </button>
            </div>

            {/* Photo area: click or tap to choose a photo */}
            <button
              type="button"
              onClick={() => !busy && fileRef.current?.click()}
              className="mx-5 w-[calc(100%-2.5rem)] relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#07190c] border-2 border-dashed border-emerald-700/70 hover:border-lime-400/80 transition-colors flex items-center justify-center"
            >
              {photo ? (
                <img src={photo} alt="Your item" className="absolute inset-0 w-full h-full object-contain bg-black" />
              ) : (
                <span className="flex flex-col items-center gap-3 px-6 text-center">
                  <ImageUp className="w-10 h-10 text-lime-300" />
                  <span className="text-base font-bold text-white">Choose or take a photo</span>
                  <span className="text-xs text-slate-400">On a phone you can use the camera or your gallery</span>
                </span>
              )}
              {busy && (
                <span className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center gap-2 text-center px-6">
                  <Loader2 className="w-8 h-8 text-lime-300 animate-spin" />
                  <span className="text-sm font-semibold text-white">{status === 'analysing'
                      ? 'Identifying item…'
                      : stage.s === 'preparing-items'
                        ? `Learning all ${wasteData.length} items… ${Math.round((stage.p ?? 0) * 100)}%`
                        : 'Loading the recogniser…'}
                  </span>
                  {status === 'loading-model' && <span className="text-xs text-slate-300">First time only: downloads about 90 MB, then works much faster.</span>}
                </span>
              )}
            </button>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onFile} />

            <div className="px-5 pt-4">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                disabled={busy}
                className="w-full inline-flex items-center justify-center gap-2 h-12 rounded-xl bg-lime-400 hover:bg-lime-300 text-[#06150a] font-extrabold disabled:opacity-50"
              >
                {photo ? <RefreshCw className="w-4 h-4" /> : <ImageUp className="w-5 h-5" />} {photo ? 'Try another photo' : 'Choose photo'}
              </button>
            </div>

            <div className="px-5 pt-4 pb-5">
              {status === 'done' && best && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
                  {unsure && (
                    <p className="text-xs text-amber-200 bg-amber-950/50 border border-amber-800/60 rounded-xl px-3 py-2">
                      Not fully sure about this one. Check the alternatives below, or type the item name in the search box.
                    </p>
                  )}
                  <div className="rounded-2xl bg-[#07190c] border border-lime-600/60 p-4">
                    <div className="flex items-center gap-3">
                      <span className="text-4xl">{best.item.icon}</span>
                      <div className="min-w-0 flex-1">
                        <p className="text-lg font-extrabold text-white leading-tight">{best.item.name}</p>
                        <p className="text-xs text-slate-400">{Math.round(best.confidence * 100)}% match · {Math.round(best.categoryConfidence * 100)}% sure of the bin</p>
                      </div>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className={`text-sm font-extrabold px-3 py-1 rounded-full ${BIN_STYLE[best.item.category]}`}>{best.item.binColor}</span>
                      <span className="text-sm font-semibold text-slate-200">{categoryLabel(best.item.category)}</span>
                    </div>
                    <button type="button" onClick={() => choose(best.item)} className="mt-4 w-full inline-flex items-center justify-center gap-2 h-11 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold">
                      Show how to dispose <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                  {matches.length > 1 && (
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Not this? It might be</p>
                      <div className="flex flex-wrap gap-2">
                        {matches.slice(1, 4).map((m) => (
                          <button key={m.item.id} type="button" onClick={() => choose(m.item)} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#07190c] border border-emerald-800/70 hover:border-emerald-500 text-sm text-slate-100">
                            <span>{m.item.icon}</span> {m.item.name}
                            <span className="text-[10px] text-slate-400">· {m.item.binColor}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {status === 'no-match' && (
                <p className="text-sm text-slate-200 bg-[#07190c] border border-emerald-800/70 rounded-xl px-4 py-3">
                  Couldn’t recognise this item. Try a clearer photo of just the item, or close this and type its name in the search box.
                </p>
              )}

              {status === 'model-error' && (
                <p className="text-sm text-rose-100 bg-rose-950/50 border border-rose-800/60 rounded-xl px-4 py-3 flex gap-2">
                  <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5 text-rose-300" />
                  <span>The recogniser couldn’t load. It needs an internet connection the first time. You can still type the item name in the search box.</span>
                </p>
              )}

              {(status === 'idle' || busy) && (
                <ul className="text-xs text-slate-400 space-y-1">
                  <li>• One item per photo, filling most of the picture</li>
                  <li>• Good light and a plain background work best</li>
                </ul>
              )}

              <p className="mt-4 text-[11px] text-slate-500 flex gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 flex-shrink-0 text-emerald-600" />
                Runs on your device. Photos are never uploaded. Recognises common household items; always check the result.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
