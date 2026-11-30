import {LINES, TOTAL} from '../lib';
import {wf} from '../scenes/Tpl';

const S = (id: number) => LINES[id].startFrame;
const E = (id: number) => LINES[id].endFrame;
const C = (id: number) => (id === 0 ? 0 : Math.round((E(id - 1) + S(id)) / 2));

export type Over = {stamp?: string; slam?: string; slamAt?: number; slamY?: number; slamColor?: string; tag?: string; tagSub?: string; tagAt?: number; title?: boolean};
type Raw = {at: number; tpl: string; p: any; d: string; o?: Over};
const raw: Raw[] = [];
const add = (at: number, tpl: string, p: any, d: string, o: Over = {}) => raw.push({at, tpl, p, d, o});
const a = (o: string, x: number, more: any = {}) => ({o, x, ...more});
const sc = (at: number, set: string, A: any[], more: any, d: string, o: Over = {}) => add(at, 'scene', {set, A, ...more}, d, o);
// slam timing relative to the beat start
const rel = (at: number, id: number, sub: string) => wf(id, sub) - at;
const card = (from: number, to: number, text: string) => {
	const at = S(from) - 2;
	add(at, 'card', {text, typeStart: 0, typeEnd: E(to) - at}, `CARD: ${text}`);
};
const board3 = (pose: string, e: string) => [a('V1', 845, {pose, e, s: 0.95}), a('HJ', 960, {pose, e}), a('V3', 1075, {pose, e, s: 0.95})];

// ---------------- hook ----------------
add(0, 'stage', {zoom: 1.95, y: 520, expr: 'happy'}, 'Jensen on stage (title)', {title: true});
let t = wf(0, 'dimette') - 4;
sc(t, 'stage', [a('JH', 0, {walk: [930, 1230], e: 'sad'})], {st: {dim: true}, cam: [930, 500, 1.85], cam2: [1180, 500, 1.85]}, 'he resigns, walks off the stage', {stamp: '12 NOV 2026'});
t = wf(0, 'dopo') - 3;
add(t, 'counter', {at: rel(t, 0, '33'), to: 33, label: 'ANNI ALLA GUIDA', top: 'DOPO', dur: 18}, '33 years');
t = C(1);
add(t, 'paper', {head: 'SCANDALO NVIDIA', mast: 'IL QUOTIDIANO'}, 'at the centre of a scandal', {slam: 'SCANDALO', slamAt: rel(t, 1, 'scandalo'), slamY: 1560});
card(2, 3, 'Undici giorni dopo, è di nuovo il capo.');

// ---------------- reinstated ----------------
t = C(4);
sc(t, 'boardroom', board3('idle', 'deadpan'), {props: [{k: 'table', x: 960, y: 900}], cam: [960, 470, 1.65], cam2: [960, 460, 1.8]}, '23 Nov: the board reinstates him', {stamp: '23 NOV 2026'});
t = wf(4, 'unanim') - 6;
sc(t, 'boardroom', board3('cheering', 'happy'), {props: [{k: 'table', x: 960, y: 900}], cam: [960, 460, 1.9], mv: 'settle'}, 'unanimous vote', {slam: "ALL'UNANIMITÀ", slamAt: 6, slamColor: '#2E7D32'});
t = C(5);
sc(t, 'office', [a('HJ', 960, {e: 'neutral'})], {st: {board: ' '}, cam: [960, 470, 1.9], cam2: [960, 460, 2.05]}, 'days earlier, the board chair');
t = wf(5, 'Harvey') - 4;
sc(t, 'office', [a('HJ', 960, {e: 'neutral', pose: 'talking'})], {st: {board: ' '}, cam: [960, 430, 2.5], cam2: [960, 425, 2.65]}, 'Harvey Jones told investors', {tag: 'HARVEY JONES', tagSub: 'PRESIDENTE DEL CDA'});
t = C(6);
sc(t, 'office', [a('HJ', 960, {e: 'deadpan', talk: 6})], {st: {board: ' '}, cam: [960, 440, 2.3], mv: 'punch', pAt: rel(t, 6, 'riprenderlo')}, '"we do not intend to bring him back"', {slam: 'NON TORNA', slamAt: rel(t, 6, 'riprenderlo')});
add(C(7), 'vskit', {set: 'office', st: {board: ' '}, A: 'V4', B: 'HJ', eA: 'thinking', eB: 'deadpan', lines: [[7, 'A'], [8, 'B'], [9, 'A'], [10, 'B']]}, 'skit: "Torna?" "No." "Sicuri?" "Sicurissimi."');
t = C(11);
add(t, 'vskit', {set: 'office', st: {board: ' '}, A: 'V4', B: 'HJ', eA: 'surprised', eB: 'concerned', mB: ['sweat'], lines: [[11, 'A'], [12, 'B']]}, 'skit: "E adesso?" "È tornato."', {slam: 'È TORNATO', slamAt: rel(t, 12, 'tornato'), slamColor: '#2E7D32'});

// ---------------- why ----------------
sc(C(13), 'office', [a('V4', 960, {e: 'thinking'})], {st: {board: ' '}, cam: [960, 460, 2.0], cam2: [960, 450, 2.2]}, 'what changed?');
t = C(14);
add(t, 'post', {who: 'PRESIDENTE TRUMP', sub: 'post sui social', text: '“Il Paese ha bisogno della leadership di Jensen a NVIDIA.”', note: '(traduzione)', typeEnd: E(14) - t - 6}, 'Trump: America needs Huang');
t = C(15);
sc(t, 'boardroom', [a('V1', 845, {e: 'surprised', s: 0.95}), a('HJ', 960, {pose: 'holding', held: 'phone', e: 'surprised'}), a('V3', 1075, {e: 'surprised', s: 0.95})], {props: [{k: 'table', x: 960, y: 900}], cam: [960, 460, 1.85], cam2: [960, 450, 2.0]}, 'he says he spoke directly with the board');
t = C(16);
add(t, 'capitol', {z: 1.15, y: 450}, 'Nvidia heard the top of the US government');
t = wf(16, 'suo') - 4;
add(t, 'capitol', {z: 1.6, y: 560, A: [a('JH', 960, {e: 'happy'})]}, 'no national-security risk', {slam: 'NESSUN RISCHIO', slamAt: rel(t, 16, 'rischio'), slamColor: '#2E7D32'});

// ---------------- the stock ----------------
t = C(17);
sc(t, 'stocks', [a('V4', 960, {e: 'thinking', y: 0})], {st: {up: true}, cam: [960, 470, 1.25], cam2: [960, 470, 1.35]}, 'and the stock market?');
t = S(18) - 3;
sc(t, 'stocks', [a('V4', 960, {e: 'surprised', marks: ['sparkles']})], {st: {up: true}, cam: [960, 430, 1.7], mv: 'punch', pAt: rel(t, 18, 'sale')}, 'that Monday the stock rises');
t = wf(18, '30') - 14;
add(t, 'counter', {at: 14, to: 30, pre: '+', suf: '%', label: 'IN UN GIORNO', dur: 16, bg: '#245A34'}, '+30% in one day');
t = wf(18, 'quasi') - 3;
add(t, 'counter', {at: rel(t, 18, 'mille'), to: 1000, pre: '$', suf: ' MLD', top: 'QUASI', label: 'DI VALORE IN PIÙ', dur: 24, size: 170, bg: '#245A34'}, 'almost $1,000 billion added');
t = C(19);
sc(t, 'stocks', [a('V2', 890, {pose: 'cheering', e: 'happy', s: 0.95}), a('V4', 1030, {pose: 'cheering', e: 'happy', s: 0.95})], {st: {up: true}, cam: [960, 470, 1.55], cam2: [960, 460, 1.7]}, 'best day since 2003', {slam: 'MAI COSÌ DAL 2003', slamAt: rel(t, 19, '2003'), slamColor: '#2E7D32'});
t = C(20);
add(t, 'vskit', {set: 'stocks', st: {up: true}, A: 'V2', B: 'V4', eA: 'thinking', eB: 'happy', lines: [[20, 'A'], [21, 'B'], [22, 'A'], [23, 'B']]}, 'skit: how much is a boss worth? 1,000 billion', {slam: '$1.000 MLD', slamAt: rel(t, 23, 'mille'), slamColor: '#2E7D32'});

// ---------------- not over ----------------
t = C(24);
sc(t, 'office', [a('V4', 960, {e: 'deadpan', pose: 'shrugging'})], {st: {board: ' '}, cam: [960, 450, 2.0]}, 'the story is not over', {slam: 'NON È CHIUSA', slamAt: rel(t, 24, 'chiusa')});
t = C(25);
sc(t, 'office', [a('AU', 960, {e: 'thinking', pose: 'pointing'})], {st: {board: ' '}, cam: [960, 450, 1.95], cam2: [960, 440, 2.1]}, 'the internal investigation continues', {slam: 'IN CORSO', slamAt: rel(t, 25, 'continua'), slamColor: '#2C3E50'});
t = C(26);
sc(t, 'boardroom', board3('idle', 'thinking'), {props: [{k: 'table', x: 960, y: 900}], cam: [960, 450, 1.75], cam2: [960, 440, 1.9]}, 'a committee for national security and export', {tag: 'NUOVO COMITATO', tagSub: 'SICUREZZA NAZIONALE ED EXPORT', tagAt: 8});
t = C(27);
add(t, 'capitol', {z: 1.5, y: 540, A: [a('JH', 0, {walk: [820, 960], e: 'concerned'})]}, '1 Dec: Huang answers to Congress', {stamp: '1 DIC 2026', tag: 'CONGRESSO USA', tagAt: 20});
add(C(28), 'china', {x: 1150, y: 450, z: 1.1, stopAt: 99999}, 'the questions are about China');
add(C(29), 'chip', {}, 'and the chips');

// ---------------- the jacket ----------------
add(C(30), 'stageJacket', {z0: 2.2, z1: 2.4, y0: 600, y1: 590}, 'remember the leather jacket?');
add(C(31), 'stageJacket', {z0: 1.45, z1: 1.6, y0: 540, y1: 530}, 'it was left empty on the stage');
add(C(32), 'stage', {zoom: 1.95, y: 520, expr: 'happy'}, 'now he is back inside it');
card(33, 34, 'Ma il conto, forse, deve ancora arrivare.');

raw.sort((x, y) => x.at - y.at);
export type Beat = Raw & {id: number; to: number};
export const BEATS: Beat[] = raw.map((b, i) => ({...b, id: i + 1, to: i + 1 < raw.length ? raw[i + 1].at : TOTAL}));
