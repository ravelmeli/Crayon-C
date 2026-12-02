import {LINES, TOTAL} from '../lib';
import {wf} from '../scenes/Tpl';
import './BollTpl';

const S = (id: number) => LINES[id].startFrame;
const E = (id: number) => LINES[id].endFrame;
const C = (id: number) => (id === 0 ? 0 : Math.round((E(id - 1) + S(id)) / 2));

export const TITLE = [{t: 'ENERGIA', accent: false}, {t: '+32% IN UN ANNO', accent: true}, {t: 'PERCHÉ LA TUA BOLLETTA'}, {t: 'PESA COSÌ TANTO'}];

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
sc(0, 'casa', [a('MA', 880, {v: 'back', y: 160, s: 1.35})], {cam: [880, 400, 1.75], cam2: [880, 390, 1.9]}, 'watching the news (title)', {title: true});
let t = wf(1, 'prezzi') - 3;
add(t, 'paper', {mast: 'ISTAT · 30 NOV 2026', head: 'PREZZI AL CONSUMO'}, 'Istat publishes November prices', {stamp: '30 NOV 2026'});
t = wf(2, '5,5') - 10;
add(t, 'counter', {at: 10, to: 5.5, dec: 1, suf: '%', top: 'INFLAZIONE', label: 'IN UN ANNO', dur: 16}, 'inflation 5.5%');
card(3, 3, "Ma l'energia, in un anno, è salita del 32%.");
sc(C(4), 'casa', [a('SV', 960, {e: 'concerned'})], {st: {tv1: 'TARIFFE', tv2: 'REGOLATE'}, cam: [960, 440, 2.1], cam2: [960, 430, 2.3]}, 'and for regulated tariffs');
t = wf(4, '62') - 12;
add(t, 'counter', {at: rel(t, 4, '62'), to: 62, pre: '+', suf: '%', top: 'TARIFFE REGOLATE', label: 'IN UN ANNO', dur: 18, color: '#FF6B5E', bg: '#5A2626'}, 'regulated tariffs +62%');
add(C(5), 'vskit', {set: 'casa', st: {tv2: 'ENERGIA +32%'}, A: 'SV', B: 'MA', eA: 'concerned', eB: 'concerned', lines: [[5, 'A'], [6, 'B']]}, 'skit: "Quanto è salita?" "Parecchio."');
t = C(7);
add(t, 'bill', {at: rel(t, 8, 'terzo'), from: 100, to: 133}, '"Quanto parecchio?" "Un terzo in più." — the bill');

// ---------------- the strange part ----------------
sc(C(9), 'casa', [a('MA', 960, {e: 'thinking'})], {st: {tv1: 'ISTAT', tv2: '?'}, cam: [960, 440, 2.2], cam2: [960, 430, 2.4]}, 'here is the strange part');
sc(C(10), 'casa', [a('MA', 960, {e: 'thinking'})], {st: {tv1: 'SENZA ENERGIA', tv2: 'E CIBO FRESCO'}, cam: [960, 440, 2.1], cam2: [960, 430, 2.3]}, 'without energy and fresh food');
t = wf(10, 'inflazione') - 4;
add(t, 'counter', {at: rel(t, 10, '1,8'), from: 2.0, to: 1.8, dec: 1, suf: '%', top: 'SENZA ENERGIA E CIBO FRESCO', label: 'INFLAZIONE DI FONDO', dur: 14, bg: '#245A34'}, 'core inflation 1.8%');
t = C(11);
sc(t, 'casa', [a('MA', 960, {e: 'surprised', pose: 'pointing'})], {st: {tv1: 'IL PROBLEMA', tv2: 'ENERGIA'}, cam: [960, 430, 2.0], mv: 'punch', pAt: rel(t, 12, 'energia')}, 'one name: energy', {slam: "L'ENERGIA", slamAt: rel(t, 12, 'energia')});
sc(C(13), 'casa', [a('MA', 960, {e: 'thinking', pose: 'shrugging'})], {st: {tv1: 'ISTAT', tv2: 'PERCHÉ?'}, cam: [960, 430, 2.4]}, 'why?');

// ---------------- Hormuz ----------------
t = C(14);
add(t, 'hormuz', {iranAt: rel(t, 15, 'Iran'), gulfAt: rel(t, 15, 'Golfo'), straitAt: rel(t, 14, 'Stretto'), qatarAt: 999}, 'the Strait of Hormuz, between Iran and the Gulf');
t = C(16);
add(t, 'hormuz', {iranAt: 0, gulfAt: 0, straitAt: 0, qatarAt: rel(t, 16, 'Qatar'), ship: true, shipAt: 4}, "Qatar's LNG passes through it");
t = C(17);
add(t, 'hormuz', {iranAt: 0, gulfAt: 0, straitAt: 0, qatarAt: 0, ship: true, shipAt: -30, blockAt: rel(t, 17, 'blocca')}, 'the Iran crisis blocks the strait');
t = wf(17, 'Qatar') - 4;
add(t, 'hormuz', {iranAt: 0, gulfAt: 0, straitAt: 0, qatarAt: 0, ship: true, shipAt: -60, blockAt: -20}, 'Qatar suspends supplies until year end', {slam: 'FORNITURE SOSPESE', slamAt: rel(t, 17, 'sospende'), slamY: 300});
add(C(18), 'vskit', {set: 'casa', st: {tv1: 'GAS', tv2: 'QATAR'}, A: 'MA', B: 'SV', eA: 'thinking', eB: 'neutral', lines: [[18, 'A'], [19, 'B'], [20, 'A']]}, 'skit: "Compriamo dal Qatar?" "Poco." "E allora?"');
add(C(21), 'price', {flagsAt: rel(C(21), 22, 'tutti') - 4}, 'one price, for everyone');
t = C(23);
sc(t, 'gaschart', [a('PE', 960, {e: 'surprised', marks: ['sweat']})], {cam: [960, 450, 1.45], cam2: [960, 440, 1.6]}, 'world supply falls, price rises in all of Europe');
add(C(24), 'price', {flagsAt: 0}, 'even for those who buy elsewhere');
add(C(25), 'winter', {}, 'winter: heating on, demand grows');
sc(C(26), 'casa', [a('SV', 890, {e: 'concerned', s: 0.95}), a('MA', 1030, {e: 'sad', s: 0.95, marks: ['sweat']})], {st: {tv1: 'STIMA', tv2: 'SET - DIC'}, cam: [960, 450, 1.6], cam2: [960, 440, 1.75]}, 'an estimate from Facile.it');
t = wf(26, '270') - 12;
add(t, 'counter', {at: rel(t, 26, '270'), to: 270, pre: '+', suf: ' €', top: 'SET – DIC 2026', label: 'A FAMIGLIA (STIMA FACILE.IT)', dur: 20, color: '#FF6B5E', bg: '#5A2626'}, 'estimate: +€270 per family Sep–Dec');

// ---------------- you ----------------
sc(C(27), 'casa', [a('MA', 960, {e: 'neutral', pose: 'pointing'})], {st: {tv1: 'E TU?', tv2: 'BOLLETTA'}, cam: [960, 430, 2.3]}, 'and you?');
add(C(28), 'bill', {from: 133}, 'look at your bill');
t = C(29);
add(t, 'offers', {aAt: 4, bAt: 9999}, 'indexed: increases arrive at once');
add(C(30), 'offers', {aAt: -20, bAt: 4}, 'fixed price: protected until it expires');
card(31, 32, 'Il prezzo del gas si decide lontano. Ma lo paghi a casa tua.');

raw.sort((x, y) => x.at - y.at);
export type Beat = Raw & {id: number; to: number};
export const BEATS: Beat[] = raw.map((b, i) => ({...b, id: i + 1, to: i + 1 < raw.length ? raw[i + 1].at : TOTAL}));
