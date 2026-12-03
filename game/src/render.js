// WORD DUEL — DOM rendering. Builds the two 6x5 boards and the on-screen keyboard
// once, then repaints them from the match state after every move. Pure presentation:
// all rules live in game.js.
import { MAX_GUESSES, WORD_LEN, ROUNDS } from './config.js';
import { HIT, PRESENT, MISS } from './feedback.js';

const KB_ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];

const CONFETTI = [
  [4, 0], [12, 120], [20, 240], [28, 60], [36, 180], [44, 300], [52, 90], [60, 210],
  [68, 30], [76, 150], [84, 270], [92, 110], [8, 200], [16, 40], [24, 160], [32, 280],
  [40, 80], [48, 220], [56, 10], [64, 190], [72, 250], [80, 70], [88, 130], [96, 260],
];

function el(id) {
  return document.getElementById(id);
}

/** Build one empty board grid (6 rows x 5 tiles) inside `container`. */
function buildGrid(container) {
  container.innerHTML = '';
  for (let r = 0; r < MAX_GUESSES; r += 1) {
    const row = document.createElement('div');
    row.className = 'row';
    for (let c = 0; c < WORD_LEN; c += 1) {
      const tile = document.createElement('div');
      tile.className = 'tile';
      row.appendChild(tile);
    }
    container.appendChild(row);
  }
}

/** Build the on-screen keyboard; clicks call `onKey(letter | 'enter' | 'back')`. */
function buildKeyboard(onKey) {
  const kb = el('keyboard');
  kb.innerHTML = '';
  for (const rowLetters of KB_ROWS) {
    const row = document.createElement('div');
    row.className = 'kb-row';
    if (rowLetters === 'zxcvbnm') {
      const enter = document.createElement('button');
      enter.className = 'key wide';
      enter.type = 'button';
      enter.textContent = 'Enter';
      enter.dataset.key = 'enter';
      enter.addEventListener('click', () => onKey('enter'));
      row.appendChild(enter);
    }
    for (const letter of rowLetters) {
      const key = document.createElement('button');
      key.className = 'key';
      key.type = 'button';
      key.textContent = letter;
      key.dataset.key = letter;
      key.addEventListener('click', () => onKey(letter));
      row.appendChild(key);
    }
    if (rowLetters === 'zxcvbnm') {
      const back = document.createElement('button');
      back.className = 'key wide';
      back.type = 'button';
      back.textContent = '⌫';
      back.dataset.key = 'back';
      back.addEventListener('click', () => onKey('back'));
      row.appendChild(back);
    }
    kb.appendChild(row);
  }
}

/** Paint one board: submitted guesses with their marks, plus the live typing row. */
function paintBoard(gridId, guesses, current, active) {
  const grid = el(gridId);
  const rows = grid.children;
  for (let r = 0; r < MAX_GUESSES; r += 1) {
    const row = rows[r];
    const tiles = row.children;
    const entry = guesses[r];
    for (let c = 0; c < WORD_LEN; c += 1) {
      const tile = tiles[c];
      tile.classList.remove('hit', 'present', 'miss', 'filled', 'current', 'flip', 'shake');
      if (entry) {
        tile.textContent = entry.guess[c].toUpperCase();
        tile.classList.add(entry.marks[c]);
        if (r === guesses.length - 1) {
          tile.classList.add('flip');
          tile.style.animationDelay = `${c * 0.07}s`;
        }
      } else if (active && r === guesses.length && current[c]) {
        tile.textContent = current[c].toUpperCase();
        tile.classList.add('filled');
        if (c === current.length - 1) tile.classList.add('current');
      } else {
        tile.textContent = '';
        tile.style.animationDelay = '';
      }
    }
  }
}

/** Best mark per letter across the player's guesses (hit > present > miss). */
function keyStates(guesses) {
  const rank = { [HIT]: 3, [PRESENT]: 2, [MISS]: 1 };
  const states = new Map();
  for (const { guess, marks } of guesses) {
    for (let i = 0; i < guess.length; i += 1) {
      const letter = guess[i];
      if ((rank[marks[i]] ?? 0) > (rank[states.get(letter)] ?? 0)) states.set(letter, marks[i]);
    }
  }
  return states;
}

function paintKeyboard(guesses, enabled) {
  const states = keyStates(guesses);
  for (const key of document.querySelectorAll('#keyboard .key')) {
    const letter = key.dataset.key;
    key.classList.remove('hit', 'present', 'miss');
    if (letter.length === 1 && states.has(letter)) key.classList.add(states.get(letter));
    key.disabled = !enabled;
  }
}

function paintScore(match) {
  el('score-you').textContent = match.scores.you;
  el('score-lex').textContent = match.scores.lex;
  el('round-label').textContent =
    match.screen === 'match-over'
      ? `Match over — ${ROUNDS} rounds`
      : `Round ${match.roundIndex + 1} of ${ROUNDS}`;
}

function paintTurn(match) {
  const indicator = el('turn-indicator');
  const rivalNote = el('rival-note');
  if (match.screen === 'play') {
    if (match.turn === 'you') {
      indicator.textContent = 'Your turn — type a guess';
      indicator.classList.remove('thinking');
      rivalNote.textContent = `LEX has ${match.rival.remaining()} words left to try.`;
    } else {
      indicator.textContent = 'LEX is thinking…';
      indicator.classList.add('thinking');
      rivalNote.textContent = 'LEX is narrowing it down…';
    }
  } else if (match.screen === 'round-over') {
    indicator.textContent = 'Round over';
    indicator.classList.remove('thinking');
    rivalNote.textContent = match.roundWinner === 'you' ? 'You cracked it first.' : match.roundWinner === 'lex' ? 'LEX got there first.' : 'Nobody cracked it.';
  } else if (match.screen === 'match-over') {
    indicator.textContent = 'Match over';
    indicator.classList.remove('thinking');
    rivalNote.textContent = 'Rematch? LEX is always ready.';
  } else {
    indicator.textContent = 'Ready when you are';
    indicator.classList.remove('thinking');
    rivalNote.textContent = 'LEX watches your board.';
  }
}

function paintOverlays(match) {
  el('overlay-title').classList.toggle('hidden', match.screen !== 'title');
  const roundOverlay = el('overlay-round');
  roundOverlay.classList.toggle('hidden', match.screen !== 'round-over');
  if (match.screen === 'round-over') {
    el('round-title').textContent =
      match.roundWinner === 'you' ? 'You cracked it!' : match.roundWinner === 'lex' ? 'LEX cracked it' : 'A draw';
    el('round-text').textContent = match.message;
    el('round-points').textContent =
      match.roundWinner === 'draw'
        ? '10 points each'
        : `+${match.roundPoints.you} points for you · +${match.roundPoints.lex} for LEX`;
    el('btn-next-round').textContent =
      match.roundIndex + 1 >= ROUNDS ? 'See the final score' : 'Next round';
  }
  const matchOverlay = el('overlay-match');
  matchOverlay.classList.toggle('hidden', match.screen !== 'match-over');
  if (match.screen === 'match-over') {
    const youWon = match.scores.you > match.scores.lex;
    el('match-title').textContent = youWon ? 'You win the match!' : match.scores.you < match.scores.lex ? 'LEX wins the match' : 'A dead-even match';
    el('match-text').textContent = match.message;
    el('match-score').textContent =
      `Final score — YOU ${match.scores.you} · LEX ${match.scores.lex} ` +
      `(rounds ${match.roundsWon.you}–${match.roundsWon.lex})`;
    el('match-best').textContent =
      match.bestWord
        ? `Your sharpest crack: "${match.bestWord.toUpperCase()}" in ${match.bestGuesses} ${match.bestGuesses === 1 ? 'guess' : 'guesses'}.`
        : 'You never cracked a word first this match — LEX is beatable, try again.';
    if (youWon) burstConfetti(matchOverlay.querySelector('.panel'));
  }
}

/** A small deterministic confetti burst inside the match panel (you won). */
function burstConfetti(panel) {
  panel.querySelectorAll('.confetti-piece').forEach((piece) => piece.remove());
  for (const [left, delay] of CONFETTI) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${left}%`;
    piece.style.animationDelay = `${delay}ms`;
    piece.style.background = ['#2a9d8f', '#e9c46a', '#e76f51', '#f4ead8'][left % 4];
    panel.appendChild(piece);
  }
}

/**
 * Repaint everything from the match state. `options.message` overrides the
 * message bar for one paint (e.g. an invalid-guess warning); `options.warn`
 * colours it amber.
 */
export function render(match, options = {}) {
  paintScore(match);
  paintBoard('grid-you', match.boards.you, match.current, match.screen === 'play' && match.turn === 'you');
  paintBoard('grid-lex', match.boards.lex, '', false);
  paintKeyboard(match.boards.you, match.screen === 'play' && match.turn === 'you');
  paintTurn(match);
  const message = el('message');
  message.textContent = options.message ?? match.message;
  message.classList.toggle('warn', options.warn === true);
  paintOverlays(match);
  el('status').textContent = message.textContent;
}

/** First paint: build the boards and keyboard, then render. Call once at boot. */
export function initDom(onKey) {
  buildGrid(el('grid-you'));
  buildGrid(el('grid-lex'));
  buildKeyboard(onKey);
}
