// WORD DUEL — the match state machine. Pure logic, no DOM: node can play whole
// matches headlessly. One match is ROUNDS rounds; each round hides one 5-letter
// word; you and LEX alternate guesses (you first) until one of you cracks it or
// both run out of guesses. Every guess is scored against the shared secret word,
// and both players learn from every guess on either board.
import {
  DRAW_POINTS,
  MAX_GUESSES,
  ROUNDS,
  WIN_BASE_POINTS,
  WIN_PER_REMAINING,
  WORD_LEN,
} from './config.js';
import { feedbackFor, isSolved } from './feedback.js';
import { makeRng } from './random.js';
import { createRival } from './rival.js';
import { isWord, pickTargets } from './words.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_ROUND_OVER = 'round-over';
export const SCREEN_MATCH_OVER = 'match-over';

/** A fresh match: targets drawn from the seeded rng, rival reset, scores zeroed. */
export function createMatch(seed) {
  const rng = makeRng(seed);
  return {
    seed,
    rng,
    targets: pickTargets(rng, ROUNDS),
    rival: createRival(),
    screen: SCREEN_TITLE,
    roundIndex: 0,
    turn: 'you',
    current: '',
    boards: { you: [], lex: [] },
    scores: { you: 0, lex: 0 },
    roundsWon: { you: 0, lex: 0 },
    roundWinner: null,
    roundPoints: { you: 0, lex: 0 },
    message: '',
    bestWord: null,
    bestGuesses: Infinity,
  };
}

/** The hidden word of the current round. */
export function targetOf(match) {
  return match.targets[match.roundIndex];
}

/** Guesses left for a player in this round. */
export function guessesLeft(match, who) {
  return MAX_GUESSES - match.boards[who].length;
}

/** True when the match is waiting for the player's next letter. */
export function awaitingYou(match) {
  return match.screen === SCREEN_PLAY && match.turn === 'you';
}

function finishRound(match, winner) {
  match.roundWinner = winner;
  if (winner === 'draw') {
    match.roundPoints = { you: DRAW_POINTS, lex: DRAW_POINTS };
    match.message = 'Nobody cracked it — a draw, 10 points each.';
  } else {
    const used = match.boards[winner].length;
    const points = WIN_BASE_POINTS + WIN_PER_REMAINING * (MAX_GUESSES - used);
    match.roundPoints = winner === 'you' ? { you: points, lex: 0 } : { you: 0, lex: points };
    match.roundsWon[winner] += 1;
    if (used < match.bestGuesses && winner === 'you') {
      match.bestGuesses = used;
      match.bestWord = targetOf(match);
    }
    match.message =
      winner === 'you'
        ? `You cracked "${targetOf(match).toUpperCase()}" in ${used} ${used === 1 ? 'guess' : 'guesses'}! +${points} points.`
        : `LEX cracked "${targetOf(match).toUpperCase()}" in ${used} ${used === 1 ? 'guess' : 'guesses'}.`;
  }
  match.scores.you += match.roundPoints.you;
  match.scores.lex += match.roundPoints.lex;
  match.screen = SCREEN_ROUND_OVER;
  match.current = '';
}

/** After a guess lands, decide whether the round ends or whose turn is next. */
function afterGuess(match, who, marks) {
  if (isSolved(marks)) {
    finishRound(match, who);
    return;
  }
  if (match.boards.you.length >= MAX_GUESSES && match.boards.lex.length >= MAX_GUESSES) {
    finishRound(match, 'draw');
    return;
  }
  match.turn = who === 'you' ? 'lex' : 'you';
}

/**
 * The player submits a guess. Returns { ok, reason? }. An invalid guess (not 5
 * letters, or not in the word book) is rejected and consumes no turn.
 */
export function submitYou(match, word) {
  if (!awaitingYou(match)) return { ok: false, reason: 'not your turn' };
  const guess = word.toLowerCase();
  if (guess.length !== WORD_LEN) return { ok: false, reason: `A guess is ${WORD_LEN} letters.` };
  if (!isWord(guess)) return { ok: false, reason: `"${word.toUpperCase()}" is not in the word book.` };
  const marks = feedbackFor(guess, targetOf(match));
  match.boards.you.push({ guess, marks });
  match.rival.observe(guess, marks);
  match.current = '';
  afterGuess(match, 'you', marks);
  return { ok: true, marks };
}

/** LEX takes its turn. Returns the guess it played (null when it cannot move). */
export function playLex(match) {
  if (match.screen !== SCREEN_PLAY || match.turn !== 'lex') return null;
  const guess = match.rival.pick();
  const marks = feedbackFor(guess, targetOf(match));
  match.boards.lex.push({ guess, marks });
  match.rival.observe(guess, marks);
  afterGuess(match, 'lex', marks);
  return { guess, marks };
}

/** Start the match from the title screen. */
export function startMatch(match) {
  match.screen = SCREEN_PLAY;
  match.turn = 'you';
  match.message = `Round 1 of ${ROUNDS} — crack the ${WORD_LEN}-letter word before LEX does.`;
}

/** Move to the next round, or to the match-over screen after the last one. */
export function nextRound(match) {
  if (match.screen !== SCREEN_ROUND_OVER) return;
  if (match.roundIndex + 1 >= ROUNDS) {
    match.screen = SCREEN_MATCH_OVER;
    match.message =
      match.scores.you > match.scores.lex
        ? 'You take the match — LEX bows out.'
        : match.scores.you < match.scores.lex
          ? 'LEX takes the match this time.'
          : 'A dead-even match.';
    return;
  }
  match.roundIndex += 1;
  match.boards = { you: [], lex: [] };
  match.turn = 'you';
  match.current = '';
  match.roundWinner = null;
  match.roundPoints = { you: 0, lex: 0 };
  match.rival.reset();
  match.screen = SCREEN_PLAY;
  match.message = `Round ${match.roundIndex + 1} of ${ROUNDS} — a fresh word, a fresh race.`;
}

/** Start a brand-new match with a new seed (the Play again button). */
export function newMatch(seed) {
  return createMatch(seed);
}

/** One-line summary of the match, for the end screens. */
export function matchSummary(match) {
  return {
    you: match.scores.you,
    lex: match.scores.lex,
    roundsYou: match.roundsWon.you,
    roundsLex: match.roundsWon.lex,
    bestWord: match.bestWord,
    bestGuesses: match.bestGuesses === Infinity ? null : match.bestGuesses,
  };
}
