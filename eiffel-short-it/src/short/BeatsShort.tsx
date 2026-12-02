import {LINES, TOTAL} from '../lib';
import {wf} from '../scenes/Tpl';
import './EifTpl';

const S = (id: number) => LINES[id].startFrame;
const E = (id: number) => LINES[id].endFrame;
const C = (id: number) => (id === 0 ? 0 : Math.round((E(id - 1) + S(id)) / 2));

export const TITLE = [{t: "L'UOMO CHE"}, {t: 'VENDETTE', accent: true}, {t: 'LA TORRE EIFFEL'}];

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
const dealers = (e: string, pose = 'idle') => [a('D1', 835, {e, pose, s: 0.95}), a('PS', 960, {e, pose}), a('D2', 1085, {e, pose, s: 0.95})];

// ---------------- hook ----------------
sc(0, 'eiffel', [], {cam: [960, 300, 0.95], cam2: [960, 260, 1.05]}, 'the Eiffel Tower (title)', {title: true});
let t = S(2) - 3;
add(t, 'paper', {mast: 'LE JOURNAL · 1925', head: 'LA TORRE EIFFEL COSTA TROPPO'}, 'a newspaper article', {stamp: 'PARIGI 1925'});
t = C(3);
sc(t, 'eiffel', [], {cam: [960, 200, 1.6], cam2: [960, 230, 1.75]}, 'the tower costs too much to maintain', {slam: 'TROPPO CARA', slamAt: rel(t, 3, 'troppo'), slamY: 1450});
t = C(4);
sc(t, 'eiffel', [a('LU', 960, {e: 'thinking', marks: ['sparkles']})], {cam: [960, 470, 1.8], cam2: [960, 460, 1.95]}, 'and he gets an idea');
t = wf(5, 'Venderla') - 4;
sc(t, 'eiffelSale', [a('LU', 960, {e: 'happy', pose: 'pointing'})], {cam: [960, 380, 1.3], mv: 'punch', pAt: 4}, 'sell it', {slam: 'VENDERLA!', slamAt: 4});
t = C(6);
sc(t, 'crillon', [a('LU', 960, {e: 'happy'})], {cam: [960, 440, 2.3], cam2: [960, 435, 2.45]}, 'Victor Lustig, con man', {tag: 'VICTOR LUSTIG', tagSub: 'TRUFFATORE', tagAt: rel(t, 6, 'Victor')});
t = C(8);
add(t, 'doc', {lines: ['Ministero', 'Alto funzionario', 'Torre Eiffel: vendita'], stamp: 'FALSO', stampAt: rel(t, 8, 'governo')}, 'he poses as a senior government official');
t = C(9);
sc(t, 'crillon', dealers('neutral'), {cam: [960, 450, 1.55], cam2: [960, 440, 1.7]}, 'scrap dealers invited to the Hôtel de Crillon', {tag: 'HÔTEL DE CRILLON', tagAt: rel(t, 9, 'Hôtel')});
t = C(10);
sc(t, 'crillon', [a('LU', 960, {e: 'neutral', pose: 'talking', talk: 10})], {cam: [960, 440, 2.2]}, 'and he explains');
t = S(11) - 3;
sc(t, 'eiffel', [], {cam: [960, 360, 1.15], cam2: [960, 340, 1.25]}, 'too expensive to repair, the government will dismantle it');
t = wf(11, 'venderà') - 4;
sc(t, 'eiffelSale', [], {cam: [960, 420, 1.35], cam2: [960, 410, 1.45]}, 'and sell the iron to the highest bidder', {slam: 'AL MIGLIOR OFFERENTE', slamAt: rel(t, 11, 'offerente'), slamY: 330});
t = C(12);
add(t, 'counter', {at: rel(t, 12, '7'), to: 7000, top: 'TONNELLATE', label: 'DI FERRO (PIÙ O MENO)', dur: 18, bg: '#5A4A3A'}, '"7,000 tonnes of iron?" "More or less."');
add(C(14), 'vskit', {set: 'crillon', A: 'D1', B: 'LU', eA: 'thinking', eB: 'deadpan', lines: [[14, 'A'], [15, 'B']]}, 'skit: "Perché in segreto?" "I parigini non devono saperlo."');

// ---------------- the victim ----------------
t = C(16);
sc(t, 'crillon', [a('PS', 960, {e: 'happy'})], {cam: [960, 430, 2.2], cam2: [960, 425, 2.35]}, 'the perfect victim: André Poisson', {tag: 'ANDRÉ POISSON', tagSub: 'COMMERCIANTE DI ROTTAMI', tagAt: rel(t, 17, 'André')});
sc(C(18), 'eiffel', [a('PS', 960, {e: 'happy', pose: 'cheering', marks: ['sparkles']})], {cam: [960, 460, 1.8], cam2: [960, 450, 1.95]}, 'a newcomer who wants to make a name');
add(C(19), 'cash', {cur: 'F'}, 'Poisson pays');
add(C(20), 'route', {a: 'PARIGI', b: 'AUSTRIA', from: [260, 1000], to: [820, 760]}, 'Lustig takes the money and flees to Austria');
card(21, 22, 'Poisson non lo denuncia. Si vergogna troppo.');

// ---------------- second try ----------------
sc(C(23), 'eiffel', [a('LU', 0, {walk: [820, 960], e: 'happy'})], {cam: [880, 470, 1.75], cam2: [960, 470, 1.75]}, 'and so Lustig comes back');
sc(C(24), 'crillon', [a('D3', 835, {e: 'neutral', s: 0.95}), a('D2', 960, {e: 'thinking'}), a('D1', 1085, {e: 'neutral', s: 0.95})], {cam: [960, 450, 1.55], cam2: [960, 440, 1.7]}, 'a few months later, new dealers');
t = C(25);
sc(t, 'crillon', [a('GD', 875, {v: '3q', e: 'angry'}), a('LU', 1045, {v: '3q', m: true, e: 'panic', marks: ['sweat']})], {cam: [960, 460, 1.85], mv: 'punch', pAt: rel(t, 25, 'polizia')}, 'someone calls the police', {slam: 'POLIZIA!', slamAt: rel(t, 25, 'polizia')});
add(C(26), 'route', {a: 'FRANCIA', b: 'USA', from: [180, 900], to: [900, 900], sea: true}, 'Lustig flees again, to the United States');
add(C(28), 'vskit', {set: 'eiffel', A: 'V2', B: 'V4', eA: 'thinking', eB: 'deadpan', lines: [[28, 'A'], [29, 'B'], [30, 'A'], [31, 'B']]}, 'skit: "E la Torre?" "Ancora lì." "E Poisson?" "Zitto."');

// ---------------- the end ----------------
t = C(32);
add(t, 'cash', {cur: '$', fake: true, bg: '#3A3A4A'}, 'years later, arrested for counterfeit money', {slam: 'SOLDI FALSI', slamAt: rel(t, 32, 'falsi'), slamY: 330});
t = wf(32, 'finisce') - 4;
sc(t, 'cell', [a('LO', 960, {e: 'sad'})], {cam: [960, 430, 1.9], cam2: [960, 420, 2.05]}, 'prison, Alcatraz too', {tag: 'ALCATRAZ', tagAt: rel(t, 32, 'Alcatraz')});
sc(C(33), 'cell', [a('LO', 960, {e: 'sad'})], {cam: [960, 400, 1.4], cam2: [960, 390, 1.55]}, 'dies in 1947', {stamp: '1947'});
card(34, 35, 'Non vendeva la Torre. Vendeva la vergogna di chi ci cascava.');

raw.sort((x, y) => x.at - y.at);
export type Beat = Raw & {id: number; to: number};
export const BEATS: Beat[] = raw.map((b, i) => ({...b, id: i + 1, to: i + 1 < raw.length ? raw[i + 1].at : TOTAL}));
