// WORD DUEL — LEX, the rival. LEX never cheats: it only knows what the boards show.
// After every guess (its own and yours — it watches your board) it narrows its
// candidate set to the words still consistent with all feedback so far, then plays
// the candidate whose letters best split the remaining candidates.
import { WORDS } from './words.js';
import { feedbackFor } from './feedback.js';

/** LEX opens with a word rich in common letters, to learn fast. */
const OPENER = 'raise';

/** True when `candidate`, as the hidden word, would give `feedback` for `guess`. */
function consistent(candidate, guess, feedback) {
  const marks = feedbackFor(guess, candidate);
  for (let i = 0; i < marks.length; i += 1) {
    if (marks[i] !== feedback[i]) return false;
  }
  return true;
}

export function createRival() {
  let candidates = WORDS.slice();
  let guessesMade = 0;

  return {
    /** Learn from one observed guess and its feedback (either player's). */
    observe(guess, feedback) {
      candidates = candidates.filter((word) => consistent(word, guess, feedback));
    },

    /** Pick the next guess: the opener first, then the most informative candidate. */
    pick() {
      if (guessesMade === 0) {
        guessesMade += 1;
        return OPENER;
      }
      guessesMade += 1;
      if (candidates.length === 0) return OPENER;
      if (candidates.length === 1) return candidates[0];
      // Score each candidate by how many distinct letters it shares with the
      // candidate pool, weighted by letter frequency — the guess that splits the
      // pool best. Ties go to the earliest candidate, so the choice is stable.
      const freq = new Map();
      for (const word of candidates) {
        for (const letter of new Set(word)) freq.set(letter, (freq.get(letter) ?? 0) + 1);
      }
      let best = candidates[0];
      let bestScore = -1;
      for (const word of candidates) {
        let score = 0;
        for (const letter of new Set(word)) score += freq.get(letter) ?? 0;
        if (score > bestScore) {
          bestScore = score;
          best = word;
        }
      }
      return best;
    },

    /** How many words are still possible — shown as LEX "narrowing it down". */
    remaining() {
      return candidates.length;
    },

    /** A fresh rival for a new round (same rng stream position as the match). */
    reset() {
      candidates = WORDS.slice();
      guessesMade = 0;
    },
  };
}

/** A helper for tests: the number of candidates left after observing feedback. */
export function candidatesAfter(guess, feedback) {
  return WORDS.filter((word) => consistent(word, guess, feedback)).length;
}
