import type React from 'react';

/** Go back to the top of the home page and clear any #section from the address bar. */
export function goHome(e?: React.MouseEvent) {
  e?.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  try {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  } catch {
    // Some embedded viewers block history changes; scrolling is enough.
  }
}
