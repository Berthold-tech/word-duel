// Wordle-style feedback for one guess against the hidden word, with correct handling
// of repeated letters: a letter is only marked present as many times as it still occurs
// in the target once exact hits are taken out.
export const HIT = 'hit';
export const PRESENT = 'present';
export const MISS = 'miss';

/**
 * Returns an array of WORD_LEN marks ('hit' | 'present' | 'miss'), one per letter
 * of `guess`, judged against `target`. Both words are lowercase 5-letter strings.
 */
export function feedbackFor(guess, target) {
  const marks = new Array(guess.length).fill(MISS);
  const remaining = new Map();
  for (let i = 0; i < target.length; i += 1) {
    if (guess[i] === target[i]) {
      marks[i] = HIT;
    } else {
      remaining.set(target[i], (remaining.get(target[i]) ?? 0) + 1);
    }
  }
  for (let i = 0; i < guess.length; i += 1) {
    if (marks[i] === HIT) continue;
    const left = remaining.get(guess[i]) ?? 0;
    if (left > 0) {
      marks[i] = PRESENT;
      remaining.set(guess[i], left - 1);
    }
  }
  return marks;
}

/** True when every mark is a hit — the guess cracked the word. */
export function isSolved(marks) {
  return marks.every((mark) => mark === HIT);
}

/** Counts of each mark in a feedback array. */
export function countMarks(marks) {
  const counts = { hit: 0, present: 0, miss: 0 };
  for (const mark of marks) counts[mark] += 1;
  return counts;
}
