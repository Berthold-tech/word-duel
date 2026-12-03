# Word Duel

[![Word Duel](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Berthold-tech/word-duel/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Berthold-tech/word-duel/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

One hidden 5-letter word. Two players. One race to crack it. You and the rival
LEX take turns guessing the same secret word — and every clue on either board
teaches you both. Crack the word before LEX does to win the round; five rounds
make a match.

## The twist

Wordle-style feedback (green: right letter, right spot; amber: right letter,
wrong spot; grey: not in the word) is shared. LEX reads your board and narrows
its candidates from your guesses; you read its board and do the same. A good
guess helps you — and hands your rival a clue. That shared-information race is
the whole game: play too cleverly and LEX learns faster than you do.

## How to play

- **Guess:** type on your keyboard or tap the on-screen keys. Enter submits,
  Backspace deletes. A guess must be a word in the game's word book (633 common
  5-letter words) — anything else is rejected and costs no turn.
- **Turns:** you go first, then LEX answers. Six guesses each per round.
- **Scoring:** a round win is 100 points plus 25 for each guess you had left.
  If nobody cracks the word in 6 guesses each, the round is a draw (10 each).
- **Match:** 5 rounds. The end screen shows the final score, rounds won, and
  your sharpest crack of the match.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

No build step, no network requests, no audio files: all sound is synthesised
with WebAudio and every word comes from the built-in word book.

Screenshots in `screenshots/` are staged deterministically: open
`game/index.html` with `?shot=start|play|battle|finish&seed=N` to reproduce
each one exactly. `shots.json` lists the four shots in order (cover first).
