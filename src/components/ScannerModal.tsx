import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, ImageUp, X, Loader2, ScanLine, RefreshCw, ArrowRight, AlertTriangle, ShieldCheck } from 'lucide-react';
import { WasteItem, categoryLabel } from '../data/wasteData';
import { matchPredictions, ScanMatch } from '../utils/scanMapping';
import { classifyImage, loadScanner } from '../utils/wasteScanner';

interface ScannerModalProps {
  open: boolean;
  onClose: () => void;
  onSelectItem: (item: WasteItem) => void;
}

type Status = 'idle' | 'loading-model' | 'analysing' | 'done' | 'no-match' | 'model-error';

const BIN_STYLE: Record<string, string> = {
  Wet: 'bg-emerald-600 text-white',
  Dry: 'bg-blue-600 text-white',
  Recyclable: 'bg-yellow-400 text-slate-900',
  'E-Waste': 'bg-amber-500 text-slate-900',
  Hazardous: 'bg-red-600 text-white',
};

export const ScannerModal: React.FC<ScannerModalProps> = ({ open, onClose, onSelectItem }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [cameraOn, setCameraOn] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [snapshot, setSnapshot] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [matches, setMatches] = useState<ScanMatch[]>([]);

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setCameraOn(false);
  }, []);

  const startCamera = useCallback(async () => {
    setCameraError(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError('Live camera isn’t available here. Use “Upload photo” instead.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => undefined);
      }
      setCameraOn(true);
    } catch {
      setCameraError('Camera access was blocked or isn’t available. Use “Upload photo” instead.');
    }
  }, []);

  // Open: start camera + warm up the model. Close: stop everything.
  useEffect(() => {
    if (!open) return;
    setSnapshot(null);
    setMatches([]);
    setStatus('idle');
    startCamera();
    loadScanner().catch(() => undefined);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      stopCamera();
    };
  }, [open, startCamera, stopCamera, onClose]);

  const analyse = async (el: HTMLImageElement | HTMLCanvasElement) => {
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
      const preds = await classifyImage(el);
      const found = matchPredictions(preds);
      setMatches(found);
      setStatus(found.length > 0 ? 'done' : 'no-match');
    } catch {
      setStatus('model-error');
    }
  };

  const captureFrame = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || !video.videoWidth) return;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d')?.drawImage(video, 0, 0);
    setSnapshot(canvas.toDataURL('image/jpeg', 0.9));
    stopCamera();
    analyse(canvas);
  };

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    stopCamera();
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setSnapshot(url);
      analyse(img);
    };
    img.src = url;
  };

  const retake = () => {
    setSnapshot(null);
    setMatches([]);
    setStatus('idle');
    startCamera();
  };

  const choose = (item: WasteItem) => {
    stopCamera();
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
          aria-label="Scan a waste item"
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-lg max-h-[95vh] overflow-y-auto bg-[#0b2413] border border-emerald-700/60 rounded-t-3xl sm:rounded-3xl shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 pt-5 pb-3">
              <div>
                <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
                  <ScanLine className="w-5 h-5 text-lime-300" /> Waste Scanner
                </h2>
                <p className="text-xs text-slate-400">Point at one item. We’ll tell you which bin it goes in.</p>
              </div>
              <button type="button" onClick={onClose} aria-label="Close scanner" className="w-10 h-10 rounded-xl bg-emerald-950 hover:bg-emerald-900 flex items-center justify-center">
                <X className="w-5 h-5 text-slate-200" />
              </button>
            </div>

            {/* Viewfinder */}
            <div className="mx-5 relative aspect-[4/3] rounded-2xl overflow-hidden bg-black border border-emerald-800/70">
              {/* The video stays mounted so the camera can restart instantly after "Scan another" */}
              <video ref={videoRef} playsInline muted className={`w-full h-full object-cover ${cameraOn && !snapshot ? '' : 'hidden'}`} />
              {snapshot && <img src={snapshot} alt="Item being scanned" className="absolute inset-0 w-full h-full object-cover" />}
              {!snapshot && !cameraOn && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 gap-3">
                  <Camera className="w-10 h-10 text-emerald-500/70" />
                  <p className="text-sm text-slate-300">{cameraError ?? 'Starting camera…'}</p>
                </div>
              )}
              {/* Corner guides */}
              {!snapshot && cameraOn && (
                <div className="pointer-events-none absolute inset-6 border-2 border-lime-300/70 rounded-2xl">
                  <motion.div
                    className="absolute left-0 right-0 h-0.5 bg-lime-300 shadow-[0_0_12px_rgba(190,242,100,0.9)]"
                    animate={{ top: ['5%', '95%', '5%'] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </div>
              )}
              {busy && (
                <div className="absolute inset-0 bg-black/55 flex flex-col items-center justify-center gap-2 text-center px-6">
                  <Loader2 className="w-8 h-8 text-lime-300 animate-spin" />
                  <p className="text-sm font-semibold text-white">
                    {status === 'loading-model' ? 'Loading the scanner…' : 'Identifying item…'}
                  </p>
                  {status === 'loading-model' && <p className="text-xs text-slate-300">First scan downloads the recognition model once (about 14 MB).</p>}
                </div>
              )}
              <canvas ref={canvasRef} className="hidden" />
            </div>

            {/* Controls */}
            <div className="px-5 pt-4 flex gap-2">
              {snapshot ? (
                <button type="button" onClick={retake} disabled={busy} className="flex-1 inline-flex items-center justify-center gap-2 h-12 rounded-xl bg-emerald-950 border border-emerald-700/70 text-white font-bold hover:bg-emerald-900 disabled:opacity-50">
                  <RefreshCw className="w-4 h-4" /> Scan another
                </button>
              ) : (
                <button type="button" onClick={captureFrame} disabled={!cameraOn || busy} className="flex-1 inline-flex items-center justify-center gap-2 h-12 rounded-xl bg-lime-400 hover:bg-lime-300 text-[#06150a] font-extrabold disabled:opacity-40 disabled:cursor-not-allowed">
                  <ScanLine className="w-5 h-5" /> Scan
                </button>
              )}
              <button type="button" onClick={() => fileRef.current?.click()} disabled={busy} className="inline-flex items-center justify-center gap-2 h-12 px-4 rounded-xl bg-[#07190c] border border-emerald-700/70 text-slate-100 font-semibold hover:border-emerald-500 disabled:opacity-50">
                <ImageUp className="w-4 h-4" /> Upload photo
              </button>
              <input ref={fileRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={onFile} />
            </div>

            {/* Results */}
            <div className="px-5 pt-4 pb-5">
              {status === 'done' && best && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
                  {unsure && (
                    <p className="text-xs text-amber-200 bg-amber-950/50 border border-amber-800/60 rounded-xl px-3 py-2">
                      Not fully sure about this one. Check it’s right before you sort it.
                    </p>
                  )}
                  <div className="rounded-2xl bg-[#07190c] border border-lime-600/60 p-4">
                    <div className="flex items-center gap-3">
                      <span className="text-4xl">{best.item.icon}</span>
                      <div className="min-w-0 flex-1">
                        <p className="text-lg font-extrabold text-white leading-tight">{best.item.name}</p>
                        <p className="text-xs text-slate-400">Seen as “{best.seenAs}” · {Math.round(best.confidence * 100)}% match</p>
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
                  Couldn’t recognise this item. Try again closer, with one item on a plain background, or close this and type the name in the search box.
                </p>
              )}

              {status === 'model-error' && (
                <p className="text-sm text-rose-100 bg-rose-950/50 border border-rose-800/60 rounded-xl px-4 py-3 flex gap-2">
                  <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5 text-rose-300" />
                  <span>
                    The recognition model couldn’t load. It needs an internet connection the first time, and some embedded previews block the
                    download. Open the site in a normal browser tab, or type the item name in the search box.
                  </span>
                </p>
              )}

              {(status === 'idle' || busy) && (
                <ul className="text-xs text-slate-400 space-y-1">
                  <li>• One item at a time, filling most of the frame</li>
                  <li>• Good light, plain background works best</li>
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
