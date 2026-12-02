import {LINES, TOTAL} from '../lib';
import {wf} from '../scenes/Tpl';
import './BollTpl';
import './BceTpl';

const S = (id: number) => LINES[id].startFrame;
const E = (id: number) => LINES[id].endFrame;
const C = (id: number) => (id === 0 ? 0 : Math.round((E(id - 1) + S(id)) / 2));

export const TITLE = [{t: 'LA BCE STA PER'}, {t: 'ALZARE I TASSI', accent: true}, {t: 'QUANTO SALE'}, {t: 'IL TUO MUTUO?'}];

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
sc(0, 'ecb', [], {cam: [960, 200, 0.95], cam2: [960, 230, 1.05]}, 'ECB tower, Frankfurt (title)', {title: true});
let t = wf(1, 'Banca') - 4;
sc(t, 'ecbNight', [], {cam: [960, 300, 1.15], cam2: [960, 320, 1.25]}, 'the ECB meets on 17 December', {stamp: '17 DIC 2026', tag: 'BANCA CENTRALE EUROPEA', tagAt: 8});
sc(C(2), 'casa', [a('MA', 880, {v: 'back', y: 160, s: 1.35})], {st: {tv1: 'BCE', tv2: 'TASSI?'}, cam: [880, 400, 1.75], cam2: [880, 390, 1.9]}, 'markets expect one thing');
card(3, 3, 'Un nuovo rialzo dei tassi.');
t = C(4);
add(t, 'counter', {at: 6, to: 2.5, dec: 2, suf: '%', top: 'OGGI', label: 'TASSO SUI DEPOSITI', dur: 14, bg: '#1F3A6E'}, 'deposit rate today: 2.50%');
t = C(5);
add(t, 'counter', {at: rel(t, 5, '2,75'), from: 2.5, to: 2.75, dec: 2, suf: '%', top: 'SECONDO LE ATTESE', label: 'DOPO IL 17 DICEMBRE?', dur: 14, color: '#FF6B5E', bg: '#5A2626'}, 'expected: 2.75%');
sc(C(6), 'casa', [a('MA', 960, {e: 'thinking', pose: 'shrugging'})], {st: {tv1: 'BCE', tv2: 'PERCHÉ?'}, cam: [960, 430, 2.3]}, 'why? inflation');
t = C(8);
add(t, 'counter', {at: 6, to: 5.5, dec: 1, suf: '%', top: 'INFLAZIONE ITALIA', label: 'NOVEMBRE 2026 (ISTAT)', dur: 14, color: '#FF6B5E', bg: '#5A2626'}, 'Italian inflation 5.5%');
sc(C(9), 'casa', [a('MA', 960, {e: 'concerned', marks: ['sweat']})], {st: {tv1: 'ISTAT', tv2: 'ENERGIA +32%'}, cam: [960, 430, 2.2], cam2: [960, 425, 2.35]}, 'driven mainly by energy');

// ---------------- the brake ----------------
add(C(10), 'car', {}, 'rates are like a car brake');
t = C(11);
add(t, 'car', {brakeAt: rel(t, 11, 'frena')}, 'prices too fast: the ECB brakes');
t = C(12);
add(t, 'chain', {a: 4, b: rel(t, 13, 'spende'), c: rel(t, 13, 'prezzi')}, 'borrowing costs more, spending falls, prices slow');
add(C(14), 'vskit', {set: 'casa', st: {tv1: 'BCE', tv2: 'FRENO'}, A: 'SV', B: 'MA', eA: 'thinking', eB: 'concerned', lines: [[14, 'A'], [15, 'B'], [16, 'A'], [17, 'B']]}, 'skit: "Chi frena?" "La BCE." "Chi sente la frenata?" "Chi ha un mutuo."');

// ---------------- the mortgage ----------------
t = C(18);
sc(t, 'branch', [a('MA', 960, {e: 'surprised', v: 'back', y: 120, s: 1.3})], {cam: [960, 420, 1.7], cam2: [960, 410, 1.85]}, 'careful: variable mortgages do not follow the ECB directly', {slam: 'ATTENZIONE', slamAt: rel(t, 18, 'attenzione'), slamColor: '#C9A94A'});
t = C(20);
sc(t, 'euribor', [a('PE', 960, {e: 'surprised'})], {cam: [960, 450, 1.45], cam2: [960, 440, 1.6]}, 'they follow Euribor', {tag: 'EURIBOR', tagAt: rel(t, 20, 'Euribor')});
t = wf(20, 'muove') - 4;
sc(t, 'euribor', [a('PE', 960, {e: 'surprised', marks: ['sweat']})], {cam: [960, 420, 2.1], cam2: [960, 410, 2.25]}, 'Euribor moves first, as soon as markets expect the hike', {slam: 'SI MUOVE PRIMA', slamAt: rel(t, 20, 'prima'), slamColor: '#C9A94A'});
t = C(21);
add(t, 'rate', {at: rel(t, 21, '15'), from: 600, to: 615}, 'estimate: about €15 more a month on an average mortgage');
t = C(22);
add(t, 'vskit', {set: 'casa', st: {tv1: 'MUTUO', tv2: '+15 €'}, A: 'MA', B: 'SV', eA: 'surprised', eB: 'deadpan', lines: [[22, 'A'], [23, 'B'], [24, 'A'], [25, 'B']]}, 'skit: "15 euro?" "Al mese." "E in un anno?" "Quasi 200."', {slam: '≈ 200 € L\'ANNO', slamAt: rel(t, 25, '200'), slamY: 330});

// ---------------- fixed & savers ----------------
t = C(26);
add(t, 'offers', {bT: 'TASSO FISSO', bB: 'la rata non cambia', bAt: rel(t, 27, 'rata'), aAt: 9999}, 'fixed rate: the instalment does not change');
t = C(28);
add(t, 'offers', {bT: 'TASSO FISSO', bB: 'la rata non cambia', bAt: -30, aT: 'CHI RISPARMIA', aB: 'conti deposito e titoli di Stato possono rendere di più', aC: '#2E7D32', aAt: rel(t, 29, 'conti')}, 'savers: deposits and government bonds may yield more');
card(30, 31, 'Il freno lo tira Francoforte. Ma la frenata la senti a casa tua.');

raw.sort((x, y) => x.at - y.at);
export type Beat = Raw & {id: number; to: number};
export const BEATS: Beat[] = raw.map((b, i) => ({...b, id: i + 1, to: i + 1 < raw.length ? raw[i + 1].at : TOTAL}));
