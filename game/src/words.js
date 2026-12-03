// WORD DUEL — the word book. Every target word and every legal guess comes from
// this list of common 5-letter English words. Keep it common words only: a player
// should rarely type a real word the book does not know.
export const WORDS = [
  'about', 'above', 'abuse', 'actor', 'acute', 'admit', 'adopt', 'adult', 'after', 'again',
  'agent', 'agree', 'ahead', 'alarm', 'album', 'alert', 'alike', 'alive', 'allow', 'alone',
  'along', 'aloud', 'alpha', 'altar', 'alter', 'among', 'anger', 'angle', 'angry', 'apart',
  'apple', 'apply', 'arena', 'argue', 'arise', 'armor', 'aroma', 'arrow', 'aside', 'asset',
  'atlas', 'attic', 'audio', 'audit', 'avoid', 'awake', 'award', 'aware', 'awful', 'bacon',
  'badge', 'badly', 'baker', 'basic', 'basil', 'basin', 'basis', 'beach', 'beard', 'beast',
  'begin', 'being', 'belly', 'below', 'bench', 'berry', 'birth', 'black', 'blade', 'blame',
  'blank', 'blast', 'blaze', 'blend', 'bless', 'blind', 'block', 'blood', 'bloom', 'blown',
  'blues', 'board', 'boast', 'bonus', 'boost', 'booth', 'borne', 'bound', 'brain', 'brand',
  'brave', 'bread', 'break', 'brick', 'bride', 'brief', 'bring', 'broad', 'broke', 'brook',
  'broom', 'brown', 'brush', 'build', 'built', 'bunch', 'burst', 'buyer', 'cable', 'cabin',
  'caper', 'cargo', 'cedar', 'camel', 'canal', 'candy', 'canoe', 'carry', 'catch', 'cause',
  'cease', 'chain', 'chair', 'chalk', 'chaos', 'chart', 'chase', 'cheap', 'check', 'chest',
  'chief', 'child', 'chill', 'civil', 'claim', 'class', 'clean', 'clear', 'clerk', 'click',
  'climb', 'clock', 'close', 'cloth', 'cloud', 'coach', 'coast', 'color', 'comic', 'couch',
  'could', 'count', 'court', 'cover', 'crack', 'craft', 'crash', 'crazy', 'cream', 'crime',
  'cross', 'crowd', 'cruel', 'crush', 'curve', 'cycle', 'daily', 'dairy', 'dance', 'dandy',
  'daisy', 'dated', 'datum', 'dates', 'dealt', 'deals', 'debit', 'debut', 'death', 'deeds',
  'deems', 'defer', 'deity', 'delta', 'delve', 'demon', 'denim', 'depot', 'derby', 'detox',
  'delay', 'deuce', 'dense', 'devil', 'digit', 'diner', 'depth', 'dingo', 'disco', 'ditch',
  'ditto', 'diver', 'dodge', 'doing', 'dolls', 'donor', 'dolly', 'diary', 'donut', 'dirty',
  'doubt', 'dozen', 'draft', 'drain', 'drama', 'dream', 'dress', 'drift', 'drill', 'drink',
  'drive', 'drown', 'dwell', 'eager', 'eagle', 'early', 'earth', 'eight', 'elbow', 'elder',
  'elect', 'elite', 'email', 'empty', 'enemy', 'enjoy', 'enter', 'entry', 'equal', 'error',
  'essay', 'event', 'every', 'exact', 'exist', 'extra', 'faith', 'false', 'fancy', 'fatal',
  'fault', 'favor', 'fence', 'fever', 'fiber', 'field', 'fifth', 'fifty', 'fight', 'final',
  'first', 'flame', 'flash', 'fleet', 'flesh', 'float', 'flood', 'floor', 'flour', 'fluid',
  'focus', 'force', 'forth', 'found', 'frame', 'fresh', 'front', 'frost', 'fruit', 'funny',
  'ghost', 'giant', 'glass', 'glory', 'glove', 'goods', 'grace', 'grade', 'grain', 'grand',
  'grant', 'grape', 'graph', 'grasp', 'grass', 'grave', 'great', 'green', 'greet', 'grief',
  'group', 'guard', 'guess', 'guest', 'guide', 'habit', 'happy', 'heart', 'heavy', 'hello',
  'hobby', 'honor', 'horse', 'hotel', 'house', 'human', 'humor', 'hurry', 'ideal', 'image',
  'imply', 'index', 'inner', 'input', 'issue', 'jeans', 'jewel', 'joint', 'judge', 'juice',
  'knife', 'knock', 'label', 'labor', 'large', 'laser', 'laugh', 'layer', 'learn', 'lease',
  'least', 'leave', 'legal', 'lemon', 'level', 'light', 'limit', 'local', 'logic', 'loose',
  'lunch', 'magic', 'major', 'march', 'marry', 'match', 'maybe', 'mayor', 'meals', 'media',
  'mercy', 'merry', 'metal', 'meter', 'might', 'minor', 'model', 'money', 'month', 'moral',
  'motor', 'mount', 'mouse', 'mouth', 'movie', 'music', 'never', 'night', 'noble', 'noise',
  'north', 'novel', 'nurse', 'ocean', 'offer', 'often', 'onion', 'opera', 'order', 'organ',
  'other', 'ought', 'outer', 'owner', 'paint', 'panel', 'panic', 'paper', 'party', 'pause',
  'peace', 'peach', 'phase', 'phone', 'photo', 'piano', 'piece', 'pilot', 'pitch', 'pizza',
  'place', 'plain', 'plane', 'plant', 'plate', 'plaza', 'point', 'pound', 'power', 'press',
  'price', 'pride', 'prime', 'print', 'prior', 'prize', 'proof', 'proud', 'prove', 'pulse',
  'punch', 'pupil', 'queen', 'quick', 'quiet', 'quite', 'quote', 'radio', 'raise', 'range',
  'rapid', 'reach', 'react', 'ready', 'realm', 'refer', 'relax', 'reply', 'right', 'river',
  'roast', 'rough', 'round', 'route', 'royal', 'rural', 'salad', 'scale', 'scene', 'scope',
  'score', 'scout', 'sense', 'serve', 'seven', 'shade', 'shake', 'shall', 'shame', 'shape',
  'share', 'sharp', 'sheep', 'sheet', 'shelf', 'shell', 'shift', 'shine', 'shirt', 'shock',
  'shoot', 'shore', 'short', 'shout', 'sight', 'silly', 'since', 'skill', 'skirt', 'sleep',
  'slice', 'slide', 'slope', 'small', 'smart', 'smell', 'smile', 'smoke', 'snack', 'snake',
  'solar', 'solid', 'solve', 'sorry', 'sound', 'south', 'space', 'spare', 'speak', 'speed',
  'spell', 'spend', 'spill', 'split', 'spoke', 'spoon', 'sport', 'spray', 'staff', 'stage',
  'stain', 'stair', 'stake', 'stand', 'start', 'state', 'steak', 'steal', 'steam', 'steel',
  'steep', 'stick', 'still', 'sting', 'stock', 'stone', 'stood', 'store', 'storm', 'story',
  'stove', 'strip', 'study', 'stuff', 'style', 'sugar', 'super', 'sweep', 'sweet', 'swing',
  'table', 'taste', 'teach', 'thank', 'their', 'theme', 'there', 'these', 'thick', 'thing',
  'think', 'third', 'those', 'three', 'throw', 'thumb', 'tight', 'title', 'toast', 'today',
  'token', 'tooth', 'topic', 'total', 'touch', 'tough', 'towel', 'tower', 'toxic', 'trace',
  'track', 'trade', 'trail', 'train', 'trait', 'treat', 'trend', 'trial', 'tribe', 'trick',
  'troop', 'truck', 'trust', 'truth', 'twice', 'uncle', 'under', 'union', 'until', 'upper',
  'upset', 'urban', 'usual', 'value', 'video', 'virus', 'visit', 'voice', 'waste', 'watch',
  'water', 'weave', 'weigh', 'whale', 'wheat', 'wheel', 'where', 'which', 'while', 'white',
  'whole', 'whose', 'woman', 'world', 'worry', 'worth', 'wound', 'wrist', 'write', 'wrong',
  'yield', 'young', 'youth',
];

const WORD_SET = new Set(WORDS);

/** True when `word` is a legal guess: 5 letters and in the book. */
export function isWord(word) {
  return typeof word === 'string' && word.length === 5 && WORD_SET.has(word.toLowerCase());
}

/** A target word for a round, drawn from the seeded rng (no repeats in one match). */
export function pickTargets(rng, count) {
  const pool = WORDS.slice();
  const targets = [];
  for (let i = 0; i < count; i += 1) {
    const at = Math.floor(rng() * pool.length);
    targets.push(pool.splice(at, 1)[0]);
  }
  return targets;
}
