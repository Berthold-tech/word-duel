// WORD DUEL — input. Physical keyboard plus the on-screen keyboard (wired in
// render.js) both feed the same three callbacks: letter, enter, backspace.
import { WORD_LEN } from './config.js';

/**
 * Wire the physical keyboard. `handlers` is { onLetter, onEnter, onBack }.
 * Returns a function that reports whether input is currently accepted.
 */
export function initInput(handlers, isEnabled) {
  document.addEventListener('keydown', (event) => {
    if (!isEnabled()) return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const key = event.key.toLowerCase();
    if (key === 'enter') {
      event.preventDefault();
      handlers.onEnter();
    } else if (key === 'backspace') {
      event.preventDefault();
      handlers.onBack();
    } else if (/^[a-z]$/.test(key)) {
      handlers.onLetter(key);
    }
  });
}

/** The on-screen keyboard calls this with 'enter', 'back', or a letter. */
export function handleKey(key, handlers, match) {
  if (match.current.length >= WORD_LEN && key !== 'enter' && key !== 'back') return;
  if (key === 'enter') handlers.onEnter();
  else if (key === 'back') handlers.onBack();
  else handlers.onLetter(key);
}
