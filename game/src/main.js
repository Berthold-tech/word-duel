// WORD DUEL — boot and wiring. Owns the turn flow: your keystrokes, LEX's delayed
// reply, the buttons, and the ?shot= staging hook the screenshots use.
// All rules live in game.js; all painting in render.js.
import { DEFAULT_SEED, LEX_TURN_DELAY_MS, WORD_LEN } from './config.js';
import {
  SCREEN_MATCH_OVER,
  SCREEN_ROUND_OVER,
  awaitingYou,
  createMatch,
  newMatch,
  nextRound,
  playLex,
  startMatch,
  submitYou,
} from './game.js';
import { initDom, render } from './render.js';
import { handleKey, initInput } from './input.js';
import { sfx } from './audio.js';
import { stageShot } from './shots.js';

let match = createMatch(DEFAULT_SEED);
let accepting = false;

function paint(message, warn) {
  render(match, message === undefined ? {} : { message, warn });
}

/** Shake the row the player is typing on (invalid guess feedback). */
function shakeCurrentRow() {
  const grid = document.getElementById('grid-you');
  const row = grid.children[match.boards.you.length];
  if (!row) return;
  for (const tile of row.children) tile.classList.add('shake');
}

const handlers = {
  onLetter(letter) {
    if (!awaitingYou(match)) return;
    if (match.current.length >= WORD_LEN) return;
    match.current += letter;
    sfx.type();
    paint();
  },
  onBack() {
    if (!awaitingYou(match)) return;
    match.current = match.current.slice(0, -1);
    paint();
  },
  onEnter() {
    if (!awaitingYou(match)) return;
    if (match.current.length !== WORD_LEN) {
      paint(`A guess is ${WORD_LEN} letters — keep typing.`, true);
      sfx.bad();
      shakeCurrentRow();
      return;
    }
    const guess = match.current;
    const result = submitYou(match, guess);
    if (!result.ok) {
      paint(result.reason, true);
      sfx.bad();
      shakeCurrentRow();
      return;
    }
    paint();
    if (match.screen === SCREEN_ROUND_OVER) {
      if (match.roundWinner === 'you') sfx.win();
      else if (match.roundWinner === 'lex') sfx.lose();
      return;
    }
    if (match.turn === 'lex') scheduleLex();
  },
};

/** LEX answers after a short beat, so its move reads as a rival thinking. */
function scheduleLex() {
  accepting = false;
  window.setTimeout(() => {
    const played = playLex(match);
    if (played) {
      paint();
      if (match.screen === SCREEN_ROUND_OVER) {
        if (match.roundWinner === 'lex') sfx.lose();
        else if (match.roundWinner === 'you') sfx.win();
        return;
      }
      if (match.turn === 'you') accepting = true;
    }
  }, LEX_TURN_DELAY_MS);
}

function wireButtons() {
  document.getElementById('btn-start').addEventListener('click', () => {
    startMatch(match);
    accepting = true;
    sfx.good();
    paint();
  });
  document.getElementById('btn-next-round').addEventListener('click', () => {
    nextRound(match);
    accepting = match.screen === 'play';
    paint();
  });
  document.getElementById('btn-play-again').addEventListener('click', () => {
    match = newMatch((match.seed + 1 + Date.now()) % 100000);
    accepting = false;
    paint('A fresh match — same rival, new words.');
  });
}

function boot() {
  initDom((key) => {
    if (accepting) handleKey(key, handlers, match);
  });
  initInput(handlers, () => accepting);
  wireButtons();
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  const seed = Number(params.get('seed') ?? DEFAULT_SEED) || DEFAULT_SEED;
  if (shot) {
    document.body.classList.add('no-anim');
    match = createMatch(seed);
    stageShot(shot, match).then(() => {
      paint();
      window.__shotReady = true;
    });
    return;
  }
  paint('Welcome to Word Duel — press Start the duel when you are ready.');
  window.__shotReady = true;
}

boot();
