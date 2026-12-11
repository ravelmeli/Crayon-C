import {LINES, TOTAL} from '../lib';
import {wf} from '../scenes/Tpl';
import './BufTpl';
import '../v2/V2Parts';
import type {BoardItem} from '../v2/V2Parts';

const S = (id: number) => LINES[id].startFrame;
const E = (id: number) => LINES[id].endFrame;
const C = (id: number) => (id === 0 ? 0 : Math.round((E(id - 1) + S(id)) / 2));

export const TITLE = [{t: 'VIVEVA NELLA STESSA'}, {t: 'CASA DA QUASI 70 ANNI', accent: true}, {t: 'ERA TRA I PIÙ RICCHI'}, {t: 'DEL MONDO'}];
export const END_CTA = 'ISCRIVITI PER ALTRE STORIE';

export type Over = {stamp?: string; slam?: string; slamAt?: number; slamY?: number; slamColor?: string; tag?: string; tagSub?: string; tagAt?: number; title?: boolean; year?: number; yearRoll?: [number, number]; cta?: boolean};
type Raw = {at: number; tpl: string; p: any; d: string; o?: Over};
const raw: Raw[] = [];
const add = (at: number, tpl: string, p: any, d: string, o: Over = {}) => raw.push({at, tpl, p, d, o});
const a = (o: string, x: number, more: any = {}) => ({o, x, ...more});
const sc = (at: number, set: string, A: any[], more: any, d: string, o: Over = {}) => add(at, 'scene', {set, A, ...more}, d, o);
const rel = (at: number, id: number, sub: string) => wf(id, sub) - at;
const card = (from: number, to: number, text: string, o: Over = {}) => {
	const at = S(from) - 2;
	add(at, 'card', {text, typeStart: 4, typeEnd: E(to) - at}, `CARD: ${text}`, o);
};

// ---------------- board items (accumulate across visits) ----------------
const BOARD1: BoardItem[] = [
	{id: 'title', kind: 'title', x: 700, y: 300, w: 760, h: 140, rot: -2, at: 0, text: 'IL CASO BUFFETT'},
	{id: 'photo', kind: 'photo', x: 700, y: 760, w: 380, h: 470, rot: 2, at: 4, text: 'BF', sub: '1930 – 2026'},
	{id: 'date', kind: 'text', x: 1060, y: 560, w: 300, h: 150, rot: 6, at: 18, text: '1 DIC 2026', sub: 'muore a 96 anni', color: '#F4F1EA'},
	{id: 'fort', kind: 'text', x: 1050, y: 1060, w: 300, h: 160, rot: -5, at: 30, text: '$160 MLD', sub: 'patrimonio (stima)'},
];
const BOARD2: BoardItem[] = [
	...BOARD1.map((i) => ({...i, at: -40})),
	{id: 'house', kind: 'house', x: 330, y: 560, w: 280, h: 240, rot: -6, at: 6, sub: 'Omaha, 1958'},
	{id: 'rings', kind: 'rings', x: 340, y: 1060, w: 260, h: 200, rot: 5, at: 14, sub: '1° e 2° posto'},
	{id: 'brk', kind: 'text', x: 720, y: 1290, w: 360, h: 150, rot: 3, at: 22, text: 'BERKSHIRE', sub: '1965 → $1.200 MLD', color: '#CFE8B8'},
	{id: 'q', kind: 'text', x: 1060, y: 1330, w: 260, h: 150, rot: -8, at: 34, text: 'IL METODO?', color: '#F8C8C8'},
];

// ---------------- hook ----------------
let t = wf(1, 'Warren') - 4;
add(0, 'house3d', {night: true, a0: -1.1, a1: -0.2, r0: 16, r1: 11, y0: 10, y1: 3.6}, '3D: the Omaha house at night, crane down (title)', {title: true, year: 2026});
add(t, 'board', {items: BOARD1, panFrom: 30, panTo: -20, zFrom: 1.0, zTo: 1.08, hostE: 'concerned'}, 'investigation board: Warren Buffett dies at 96', {stamp: '1 DIC 2026', year: 2026});
t = C(2);
add(t, 'counter', {at: rel(t, 2, '160'), to: 160, pre: '$', suf: ' MLD', top: 'PATRIMONIO', label: 'CIRCA (STIMA CNBC)', dur: 18, bg: '#245A34'}, 'about $160 billion', {year: 2026});

// ---------------- the house ----------------
t = C(3);
add(t, 'house3d', {night: false, a0: 0.9, a1: 0.2, r0: 12, r1: 9, y0: 4, y1: 2.6}, '3D: same house, daytime orbit', {year: 1958});
t = wf(4, 'Omaha') - 4;
sc(t, 'omaha', [a('BF', 960, {e: 'happy', y: 40, pose: 'pointing'})], {cam: [960, 360, 1.9], cam2: [960, 350, 2.05]}, 'Omaha, Nebraska', {tag: 'OMAHA', tagSub: 'NEBRASKA', tagAt: 2, year: 1958});
t = C(6);
add(t, 'counter', {at: rel(t, 6, '31'), to: 31500, pre: '$', top: 'COMPRATA NEL 1958', label: 'LA STESSA CASA, PER SEMPRE', dur: 20, size: 180, bg: '#3A4A6E'}, 'bought in 1958 for $31,500', {year: 1958});
add(C(7), 'vskit', {set: 'omaha', A: 'V2', B: 'BF', eA: 'thinking', eB: 'happy', lines: [[7, 'A'], [8, 'B'], [9, 'A'], [10, 'B']]}, 'skit: "Una casa più grande?" "No." "Una villa al mare?" "No."', {year: 1958});
add(C(11), 'vskit', {set: 'omaha', A: 'V2', B: 'BF', eA: 'surprised', eB: 'happy', mB: ['sparkles'], lines: [[11, 'A'], [12, 'B']]}, 'skit: "Perché?" "Perché questa funziona."', {year: 1958});
t = C(13);
add(t, 'rank', {houseAt: rel(t, 13, 'terzo'), ringsAt: rel(t, 14, 'fedi')}, 'third best investment, after his two wedding rings', {year: 1958});

// ---------------- the story ----------------
t = C(15);
sc(t, 'stocks', [a('BK', 960, {e: 'happy', s: 0.8, pose: 'cheering'})], {st: {up: true}, cam: [960, 470, 1.6], cam2: [960, 460, 1.75]}, 'at 11 he buys his first share', {slam: 'PRIMA AZIONE', slamAt: rel(t, 15, 'azione'), slamColor: '#2E7D32', year: 1942});
t = C(16);
sc(t, 'mill', [a('B6', 960, {e: 'thinking'})], {cam: [960, 450, 1.55], cam2: [960, 440, 1.7]}, '1965: control of an old textile mill in trouble', {year: 1965});
t = wf(16, 'Berkshire') - 4;
sc(t, 'mill', [a('B6', 960, {e: 'happy', pose: 'pointing'})], {cam: [960, 330, 1.25], cam2: [960, 320, 1.35]}, 'it is called Berkshire Hathaway', {year: 1965});
sc(C(17), 'stocks', [], {st: {up: true}, cam: [960, 400, 1.2], cam2: [960, 390, 1.35]}, 'the day he died', {year: 2026});
t = wf(17, 'Berkshire') - 4;
add(t, 'counter', {at: rel(t, 17, '1.200'), to: 1200, pre: '$', suf: ' MLD', top: 'BERKSHIRE HATHAWAY', label: 'VALORE AL 1 DIC 2026', dur: 22, size: 170, bg: '#245A34'}, 'Berkshire worth about $1,200 billion', {year: 2026});

// ---------------- the method ----------------
add(C(18), 'board', {items: BOARD2, panFrom: -40, panTo: 40, zFrom: 1.02, zTo: 1.1, hostE: 'happy'}, 'back to the board: his method was almost boring', {year: 2026});
t = C(19);
add(t, 'method', {at: [rel(t, 19, 'comprare'), rel(t, 19, 'pagarle'), rel(t, 19, 'aspettare')]}, 'buy what you understand, pay a fair price, wait', {year: 2026});
t = wf(19, 'anni') - 6;
add(t, 'snowball', {y0: 1965, y1: 2026}, 'metaphor: the snowball, sometimes for decades', {yearRoll: [1965, 2026]});
t = C(21);
add(t, 'vskit', {set: 'stocks', st: {up: false}, A: 'V4', B: 'BF', eA: 'concerned', eB: 'happy', lines: [[21, 'A'], [22, 'B'], [23, 'A'], [24, 'B']]}, 'skit: "Quando vendi?" "Quasi mai." "E se la Borsa crolla?" "Compro."', {slam: 'COMPRO', slamAt: rel(t, 24, 'Compro'), slamColor: '#2E7D32', year: 2026});

// ---------------- the end ----------------
sc(C(25), 'office', [a('BF', 960, {e: 'happy', pose: 'shrugging'})], {st: {board: ' '}, cam: [960, 440, 2.3]}, 'and the money?', {year: 2026});
t = S(26) - 3;
add(t, 'counter', {at: rel(t, 26, '76'), to: 76, pre: '> $', suf: ' MLD', top: 'DONATI IN AZIONI', label: 'SOPRATTUTTO IN BENEFICENZA', dur: 18, size: 180, bg: '#5A3A6E'}, 'over $76 billion donated', {year: 2026});
t = C(28);
sc(t, 'office', [a('BF', 875, {v: '3q', e: 'happy'}), a('GA', 1045, {v: '3q', m: true, e: 'happy'})], {st: {board: ' '}, cam: [960, 460, 1.85]}, 'early 2026: he hands Berkshire to Greg Abel', {tag: 'GREG ABEL', tagSub: 'CEO DA GENNAIO 2026', tagAt: rel(t, 28, 'Greg'), year: 2026});
add(C(29), 'house3d', {night: true, a0: 0.3, a1: -0.5, r0: 8.5, r1: 15, y0: 2.4, y1: 9}, '3D: the Omaha house he never left, crane up', {year: 2026});
card(31, 31, 'Diventò ricchissimo senza mai avere fretta.', {cta: true});

raw.sort((x, y) => x.at - y.at);
export type Beat = Raw & {id: number; to: number};
export const BEATS: Beat[] = raw.map((b, i) => ({...b, id: i + 1, to: i + 1 < raw.length ? raw[i + 1].at : TOTAL}));
export const POP_AT = C(13) - 90;
