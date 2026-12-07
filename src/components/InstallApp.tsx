import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, X, Share, PlusSquare, MoreVertical, CheckCircle2 } from 'lucide-react';

/** Chrome / Edge / Samsung Internet fire this when the site can be installed. */
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

let deferredPrompt: BeforeInstallPromptEvent | null = null;
const listeners = new Set<() => void>();
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e as BeforeInstallPromptEvent;
    listeners.forEach((l) => l());
  });
  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    listeners.forEach((l) => l());
  });
}

function isStandalone(): boolean {
  return (
    window.matchMedia?.('(display-mode: standalone)').matches ||
    // iOS Safari
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function platform(): 'ios' | 'android' | 'desktop' {
  const ua = navigator.userAgent;
  const iPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  if (/iphone|ipad|ipod/i.test(ua) || iPadOS) return 'ios';
  if (/android/i.test(ua)) return 'android';
  return 'desktop';
}

export function useInstallApp() {
  const [, force] = useState(0);
  const [installed, setInstalled] = useState(false);
  useEffect(() => {
    setInstalled(isStandalone());
    const l = () => {
      setInstalled(isStandalone());
      force((n) => n + 1);
    };
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  }, []);
  return { canPrompt: !!deferredPrompt, installed };
}

/** Button that installs the app, or shows how to install it on this device. */
export const InstallAppButton: React.FC<{ compact?: boolean; className?: string }> = ({ compact, className = '' }) => {
  const { canPrompt, installed } = useInstallApp();
  const [help, setHelp] = useState(false);

  if (installed) return null;

  const onClick = async () => {
    if (canPrompt && deferredPrompt) {
      const p = deferredPrompt;
      await p.prompt();
      await p.userChoice.catch(() => undefined);
      deferredPrompt = null;
      listeners.forEach((l) => l());
    } else {
      setHelp(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={onClick}
        className={
          compact
            ? `inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold border bg-lime-400 text-[#06150a] border-lime-300 hover:bg-lime-300 ${className}`
            : `inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold border border-lime-500/60 text-lime-200 hover:bg-lime-500/10 transition-colors ${className}`
        }
      >
        <Download className={compact ? 'w-3.5 h-3.5' : 'w-4 h-4'} /> {compact ? 'Install app' : 'Install app'}
      </button>
      <InstallHelp open={help} onClose={() => setHelp(false)} />
    </>
  );
};

const InstallHelp: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const os = typeof navigator !== 'undefined' ? platform() : 'desktop';
  const steps =
    os === 'ios'
      ? [
          { icon: <Share className="w-5 h-5" />, text: 'Open this page in Safari and tap the Share button.' },
          { icon: <PlusSquare className="w-5 h-5" />, text: 'Scroll down and tap “Add to Home Screen”.' },
          { icon: <CheckCircle2 className="w-5 h-5" />, text: 'Tap “Add”. EcoSort appears on your home screen like an app.' },
        ]
      : os === 'android'
        ? [
            { icon: <MoreVertical className="w-5 h-5" />, text: 'Open this page in Chrome and tap the ⋮ menu (top right).' },
            { icon: <Download className="w-5 h-5" />, text: 'Tap “Install app” or “Add to Home screen”.' },
            { icon: <CheckCircle2 className="w-5 h-5" />, text: 'Confirm. EcoSort opens full-screen from your home screen.' },
          ]
        : [
            { icon: <Download className="w-5 h-5" />, text: 'In Chrome or Edge, click the install icon at the right end of the address bar.' },
            { icon: <MoreVertical className="w-5 h-5" />, text: 'No icon? Open the ⋮ menu → “Cast, save and share” → “Install page as app”.' },
            { icon: <CheckCircle2 className="w-5 h-5" />, text: 'EcoSort opens in its own window and appears in your Start menu / Applications.' },
          ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-0 sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Install EcoSort"
        >
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-md bg-[#0b2413] border border-emerald-700/60 rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold text-white">Install EcoSort</h2>
                <p className="text-sm text-slate-300 mt-0.5">Free, no app store needed. Works offline once installed.</p>
              </div>
              <button type="button" onClick={onClose} aria-label="Close" className="w-10 h-10 rounded-xl bg-emerald-950 hover:bg-emerald-900 flex items-center justify-center flex-shrink-0">
                <X className="w-5 h-5 text-slate-200" />
              </button>
            </div>
            <ol className="mt-5 space-y-3">
              {steps.map((s, i) => (
                <li key={i} className="flex items-start gap-3 rounded-2xl bg-[#07190c] border border-emerald-800/60 p-3.5">
                  <span className="w-9 h-9 rounded-xl bg-lime-400 text-[#06150a] flex items-center justify-center flex-shrink-0">{s.icon}</span>
                  <span className="text-sm text-slate-100 pt-1.5">{s.text}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-xs text-slate-400">
              Works on Android, iPhone/iPad, Windows, Mac and Chromebook. Installing needs the hosted website (https), not a downloaded file.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
