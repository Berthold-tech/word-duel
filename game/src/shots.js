// WORD DUEL — screenshot scenes behind ?shot=start|play|battle|finish. Each scene
// plays the real rules forward from a fresh match for a fixed script, steered by
// a simple autopilot (the player narrows its candidates from every clue, like
// LEX does, and picks the first one left), so the frame is what a real game
// looks like and the same seed always gives the same frame. No DOM here: the
// caller renders after staging.
import { MAX_GUESSES, ROUNDS } from './config.js';
import { feedbackFor, isSolved } from './feedback.js';
import {
  nextRound,
  playLex,
  startMatch,
  submitYou,
  targetOf,
} from './game.js';
import { WORDS } from './words.js';

/** The autopilot's brain: the words still consistent with every clue so far. */
function makeAutopilot() {
  let candidates = WORDS.slice();
  let first = true;
  return {
    observe(guess, marks) {
      candidates = candidates.filter(
        (word) => JSON.stringify(feedbackFor(guess, word)) === JSON.stringify(marks),
      );
    },
    pick() {
      if (first) {
        first = false;
        return 'raise';
      }
      return candidates[0] ?? 'raise';
    },
    reset() {
      candidates = WORDS.slice();
      first = true;
    },
  };
}

/** One full turn for the autopilot player, then LEX answers (unless the round ended). */
function playTurnPair(match, player) {
  const guess = player.pick();
  const result = submitYou(match, guess);
  if (!result.ok) return false;
  player.observe(guess, result.marks);
  if (match.screen !== 'play') return false;
  const played = playLex(match);
  if (played) player.observe(played.guess, played.marks);
  return match.screen === 'play';
}

/** Play a whole round to its end (autopilot vs LEX), then advance. */
function playRound(match, player) {
  let guard = 0;
  while (match.screen === 'play' && guard < MAX_GUESSES * 2 + 2) {
    guard += 1;
    if (!playTurnPair(match, player)) break;
  }
  if (match.screen === 'round-over') nextRound(match);
}

/**
 * Set `match` to the named scene (start, play, battle or finish; any other name
 * is start). Returns a promise that resolves when the scene is staged.
 */
export async function stageShot(name, match) {
  const player = makeAutopilot();
  if (name === 'play') {
    startMatch(match);
    playTurnPair(match, player);
    if (match.screen === 'play') playTurnPair(match, player);
    if (match.screen !== 'play') return; // a fast round: the seed must keep it open
    // Leave the player mid-thought: three letters of the next guess typed.
    const next = player.pick();
    match.current = next.slice(0, 3);
    match.message = 'Your turn — LEX has shown you two of its clues. Use them.';
    return;
  }
  if (name === 'battle') {
    startMatch(match);
    playRound(match, player);
    player.reset();
    playTurnPair(match, player);
    playTurnPair(match, player);
    playTurnPair(match, player);
    const next = player.pick();
    match.current = next.slice(0, 2);
    match.message = 'Round 2 — LEX is one letter away. Crack it first.';
    return;
  }
  if (name === 'finish') {
    startMatch(match);
    for (let round = 0; round < ROUNDS - 1; round += 1) {
      playRound(match, player);
      player.reset();
    }
    // Final round: two honest autopilot turns, then the player cracks the word.
    playTurnPair(match, player);
    playTurnPair(match, player);
    if (match.screen === 'play' && match.turn === 'you') {
      const target = targetOf(match);
      const result = submitYou(match, target);
      if (result.ok) player.observe(target, result.marks);
    }
    if (match.screen === 'round-over') nextRound(match);
    return;
  }
  // start (and any unknown name): the title screen with the how-to-play panel.
  match.message = 'Welcome to Word Duel — press Start the duel when you are ready.';
}
