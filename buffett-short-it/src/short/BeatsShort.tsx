import {LINES, TOTAL} from '../lib';
import {wf} from '../scenes/Tpl';
import './BufTpl';

const S = (id: number) => LINES[id].startFrame;
const E = (id: number) => LINES[id].endFrame;
const C = (id: number) => (id === 0 ? 0 : Math.round((E(id - 1) + S(id)) / 2));

export const TITLE = [{t: 'VIVEVA NELLA STESSA'}, {t: 'CASA DA 60 ANNI', accent: true}, {t: 'ERA TRA I PIÙ RICCHI'}, {t: 'DEL MONDO'}];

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

// ---------------- hook ----------------
sc(0, 'omahaNight', [a('BF', 960, {e: 'happy', y: 40})], {cam: [960, 460, 1.45], cam2: [960, 450, 1.6]}, 'the Omaha house at night (title)', {title: true});
let t = wf(1, 'Warren') - 4;
sc(t, 'office', [a('BF', 960, {e: 'neutral'})], {st: {board: ' '}, cam: [960, 440, 2.3], cam2: [960, 435, 2.45]}, 'Warren Buffett dies at 96', {stamp: '1 DIC 2026', tag: 'WARREN BUFFETT', tagSub: '1930 – 2026', tagAt: 14});
t = C(2);
add(t, 'counter', {at: rel(t, 2, '160'), to: 160, pre: '$', suf: ' MLD', top: 'PATRIMONIO', label: 'CIRCA (STIMA CNBC)', dur: 18, bg: '#245A34'}, 'about $160 billion');

// ---------------- the house ----------------
t = C(3);
sc(t, 'omaha', [a('BF', 960, {e: 'happy', y: 40})], {cam: [960, 430, 1.35], cam2: [960, 420, 1.5]}, 'yet he still lived in the same house');
t = wf(4, 'Omaha') - 4;
sc(t, 'omaha', [a('BF', 960, {e: 'happy', y: 40, pose: 'pointing'})], {cam: [960, 360, 1.9], cam2: [960, 350, 2.05]}, 'Omaha, Nebraska', {tag: 'OMAHA', tagSub: 'NEBRASKA', tagAt: 2});
t = C(6);
add(t, 'counter', {at: rel(t, 6, '31'), to: 31500, pre: '$', top: 'COMPRATA NEL 1958', label: 'LA STESSA CASA, PER SEMPRE', dur: 20, size: 180, bg: '#3A4A6E'}, 'bought in 1958 for $31,500');
add(C(7), 'vskit', {set: 'omaha', A: 'V2', B: 'BF', eA: 'thinking', eB: 'happy', lines: [[7, 'A'], [8, 'B'], [9, 'A'], [10, 'B']]}, 'skit: "Una casa più grande?" "No." "Una villa al mare?" "No."');
add(C(11), 'vskit', {set: 'omaha', A: 'V2', B: 'BF', eA: 'surprised', eB: 'happy', mB: ['sparkles'], lines: [[11, 'A'], [12, 'B']]}, 'skit: "Perché?" "Perché questa funziona."');
t = C(13);
add(t, 'rank', {houseAt: rel(t, 13, 'terzo'), ringsAt: rel(t, 14, 'fedi')}, 'third best investment, after his two wedding rings');

// ---------------- the story ----------------
t = C(15);
sc(t, 'stocks', [a('BK', 960, {e: 'happy', s: 0.8, pose: 'cheering'})], {st: {up: true}, cam: [960, 470, 1.6], cam2: [960, 460, 1.75]}, 'at 11 he buys his first share', {slam: 'PRIMA AZIONE', slamAt: rel(t, 15, 'azione'), slamColor: '#2E7D32'});
t = C(16);
sc(t, 'mill', [a('B6', 960, {e: 'thinking'})], {cam: [960, 450, 1.55], cam2: [960, 440, 1.7]}, '1965: control of an old textile mill in trouble', {stamp: '1965'});
t = wf(16, 'Berkshire') - 4;
sc(t, 'mill', [a('B6', 960, {e: 'happy', pose: 'pointing'})], {cam: [960, 330, 1.25], cam2: [960, 320, 1.35]}, 'it is called Berkshire Hathaway');
sc(C(17), 'stocks', [], {st: {up: true}, cam: [960, 400, 1.2], cam2: [960, 390, 1.35]}, 'the day he died', {stamp: '1 DIC 2026'});
t = wf(17, 'Berkshire') - 4;
add(t, 'counter', {at: rel(t, 17, '1.200'), to: 1200, pre: '$', suf: ' MLD', top: 'BERKSHIRE HATHAWAY', label: 'VALORE AL 1 DIC 2026', dur: 22, size: 170, bg: '#245A34'}, 'Berkshire worth about $1,200 billion');

// ---------------- the method ----------------
sc(C(18), 'office', [a('BF', 960, {e: 'deadpan'})], {st: {board: ' '}, cam: [960, 440, 2.3]}, 'his method was almost boring');
t = C(19);
add(t, 'method', {at: [rel(t, 19, 'comprare'), rel(t, 19, 'pagarle'), rel(t, 19, 'aspettare')]}, 'buy what you understand, pay a fair price, wait');
t = C(20);
add(t, 'counter', {at: 2, from: 1965, to: 2026, plain: true, top: 'ASPETTARE', label: 'A VOLTE PER DECENNI', dur: 26, size: 200, bg: '#1E3A2E'}, 'sometimes for decades');
t = C(21);
add(t, 'vskit', {set: 'stocks', st: {up: false}, A: 'V4', B: 'BF', eA: 'concerned', eB: 'happy', lines: [[21, 'A'], [22, 'B'], [23, 'A'], [24, 'B']]}, 'skit: "Quando vendi?" "Quasi mai." "E se la Borsa crolla?" "Compro."', {slam: 'COMPRO', slamAt: rel(t, 24, 'Compro'), slamColor: '#2E7D32'});

// ---------------- the end ----------------
sc(C(25), 'office', [a('BF', 960, {e: 'happy', pose: 'shrugging'})], {st: {board: ' '}, cam: [960, 440, 2.3]}, 'and the money?');
t = S(26) - 3;
add(t, 'counter', {at: rel(t, 26, '76'), to: 76, pre: '> $', suf: ' MLD', top: 'DONATI IN AZIONI', label: 'SOPRATTUTTO IN BENEFICENZA', dur: 18, size: 180, bg: '#5A3A6E'}, 'over $76 billion donated');
t = C(28);
sc(t, 'office', [a('BF', 875, {v: '3q', e: 'happy'}), a('GA', 1045, {v: '3q', m: true, e: 'happy'})], {st: {board: ' '}, cam: [960, 460, 1.85]}, 'early 2026: he hands Berkshire to Greg Abel', {tag: 'GREG ABEL', tagSub: 'CEO DA GENNAIO 2026', tagAt: rel(t, 28, 'Greg')});
sc(C(29), 'omahaNight', [], {cam: [960, 400, 1.25], cam2: [960, 390, 1.4]}, 'but the Omaha house he never left');
card(31, 31, 'Diventò ricchissimo senza mai avere fretta.');

raw.sort((x, y) => x.at - y.at);
export type Beat = Raw & {id: number; to: number};
export const BEATS: Beat[] = raw.map((b, i) => ({...b, id: i + 1, to: i + 1 < raw.length ? raw[i + 1].at : TOTAL}));
