import {LINES, TOTAL} from '../lib';
import {wf} from '../scenes/Tpl';
import './TulTpl';

const S = (id: number) => LINES[id].startFrame;
const E = (id: number) => LINES[id].endFrame;
const C = (id: number) => (id === 0 ? 0 : Math.round((E(id - 1) + S(id)) / 2));

export const TITLE = [{t: 'TULIPOMANIA', accent: true}, {t: 'QUANDO UN BULBO'}, {t: 'COSTAVA COME UNA CASA'}];

export type Over = {stamp?: string; slam?: string; slamAt?: number; slamY?: number; slamColor?: string; tag?: string; tagSub?: string; tagAt?: number; title?: boolean};
type Raw = {at: number; tpl: string; p: any; d: string; o?: Over};
const raw: Raw[] = [];
const add = (at: number, tpl: string, p: any, d: string, o: Over = {}) => raw.push({at, tpl, p, d, o});
const a = (o: string, x: number, more: any = {}) => ({o, x, ...more});
const sc = (at: number, set: string, A: any[], more: any, d: string, o: Over = {}) => add(at, 'scene', {set, A, ...more}, d, o);
const rel = (at: number, id: number, sub: string) => wf(id, sub) - at;
const card = (from: number, to: number, text: string) => {
	const at = S(from) - 2;
	add(at, 'card', {text, typeStart: 0, typeEnd: E(to) - at}, `CARD: ${text}`);
};
const traders = (e: string, pose = 'idle') => [a('M2', 835, {e, pose, s: 0.95}), a('MR', 960, {e, pose}), a('AR', 1085, {e, pose, s: 0.95})];

// ---------------- hook ----------------
sc(0, 'field', [], {cam: [960, 520, 1.05], cam2: [960, 540, 1.15]}, 'tulip fields and a windmill (title)', {title: true});
let t = S(1) - 3;
add(t, 'counter', {at: rel(t, 1, 'dieci'), to: 10, pre: '> ', suf: ' ANNI', top: 'UN BULBO =', label: 'DI STIPENDIO DI UN ARTIGIANO', dur: 16, size: 190, bg: '#5A2E4A'}, 'a bulb = over 10 years of an artisan\'s wages', {stamp: 'OLANDA 1637'});
add(C(2), 'tulip', {mode: 'bulb'}, 'a flower not yet bloomed');
t = C(3);
add(t, 'tulip', {mode: 'bloom', label: 'SEMPER AUGUSTUS', labelAt: rel(t, 3, 'Semper')}, 'Semper Augustus: white with red flames');
t = C(4);
add(t, 'counter', {at: 8, to: 10000, top: 'PREZZO CHIESTO', label: 'FIORINI PER UN BULBO', dur: 18, size: 190, bg: '#5A2E4A'}, 'someone asks 10,000 guilders for one bulb');
add(C(5), 'vskit', {set: 'amsterdam', A: 'AR', B: 'MR', eA: 'surprised', eB: 'happy', lines: [[5, 'A'], [6, 'B']]}, 'skit: "Quanto costa?" "Diecimila fiorini."');
add(C(7), 'vskit', {set: 'amsterdam', A: 'AR', B: 'MR', eA: 'concerned', eB: 'deadpan', lines: [[7, 'A'], [8, 'B']]}, 'skit: "Per un fiore?" "Per una cipolla."');

// ---------------- the twist ----------------
sc(C(9), 'amsterdam', [a('MR', 960, {e: 'thinking'})], {cam: [960, 430, 2.2], cam2: [960, 425, 2.35]}, 'the strange part');
t = C(10);
add(t, 'tulip', {mode: 'virus', label: 'UN VIRUS', labelAt: rel(t, 10, 'virus'), labelColor: '#8FD23F'}, 'the red flames were a virus');
t = C(11);
add(t, 'tulip', {mode: 'sick', labelAt: -30}, 'the most expensive tulip was a sick flower', {slam: 'FIORE MALATO', slamAt: rel(t, 11, 'malato'), slamY: 300});

// ---------------- the trade ----------------
sc(C(12), 'tavern', traders('happy'), {cam: [960, 450, 1.55], cam2: [960, 440, 1.7]}, 'buying without seeing anything');
add(C(13), 'contract', {}, 'tavern contracts on bulbs still underground');
t = C(14);
add(t, 'contract', {passes: true, passAt: 6}, 'the same contract changes hands up to five times');
card(15, 16, 'Nessuno vuole il fiore. Tutti vogliono rivenderlo.');

// ---------------- the crash ----------------
t = C(17);
sc(t, 'auction', [a('AU', 960, {e: 'happy', pose: 'pointing'})], {cam: [960, 440, 1.9], cam2: [960, 430, 2.05]}, '3 February, Haarlem: an ordinary auction', {stamp: '3 FEB 1637', tag: 'HAARLEM', tagAt: rel(t, 17, 'Haarlem')});
t = C(19);
add(t, 'drop', {steps: [rel(t, 19, 'abbassa'), rel(t, 20, 'abbassa'), rel(t, 21, 'Nessuno')]}, 'the auctioneer lowers the price, again: nobody buys', {slam: 'NESSUNO COMPRA', slamAt: rel(t, 21, 'Nessuno'), slamY: 1480});
add(C(22), 'vskit', {set: 'auction', A: 'AU', B: 'MR', eA: 'concerned', eB: 'sad', lines: [[22, 'A'], [23, 'B'], [24, 'A'], [25, 'B']]}, 'skit: "Chi offre?" "Nessuno." "E domani?" "Ancora meno."');
sc(C(26), 'tulipchart', [a('MR', 960, {e: 'panic', marks: ['sweat']})], {cam: [960, 450, 1.45], cam2: [960, 440, 1.6]}, 'within days prices collapse');
t = C(27);
add(t, 'contract', {stampAt: rel(t, 27, 'valgono')}, 'promises worth nothing');

// ---------------- the legend ----------------
add(C(28), 'book', {}, 'two centuries later, a famous book tells of ruined families');
t = C(29);
sc(t, 'office', [a('HS', 960, {e: 'thinking', pose: 'pointing'})], {st: {board: ' '}, cam: [960, 440, 2.2]}, 'today many historians say the damage was smaller', {tag: 'GLI STORICI, OGGI', tagAt: rel(t, 29, 'storici'), slam: 'DANNO PIÙ PICCOLO', slamAt: rel(t, 29, 'piccolo'), slamColor: '#2E7D32'});
sc(C(30), 'field', [], {cam: [960, 600, 1.4], cam2: [960, 620, 1.55]}, 'but the name remains');
card(31, 32, 'Ogni bolla, da allora, ha il suo tulipano.');

raw.sort((x, y) => x.at - y.at);
export type Beat = Raw & {id: number; to: number};
export const BEATS: Beat[] = raw.map((b, i) => ({...b, id: i + 1, to: i + 1 < raw.length ? raw[i + 1].at : TOTAL}));
