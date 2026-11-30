import {LINES, TOTAL} from '../lib';
import {wf} from '../scenes/Tpl';
import './PonziTpl';

const S = (id: number) => LINES[id].startFrame;
const E = (id: number) => LINES[id].endFrame;
const C = (id: number) => (id === 0 ? 0 : Math.round((E(id - 1) + S(id)) / 2));

export const TITLE = [{t: "L'ITALIANO CHE"}, {t: 'HA DATO IL NOME'}, {t: 'ALLA TRUFFA', accent: true}, {t: 'PIÙ FAMOSA'}];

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
const queue = (e: string) => [a('LD', 780, {v: 'side', e}), a('MB', 880, {v: 'side', e}), a('WK', 980, {v: 'side', e}), a('E1', 1080, {v: 'side', e}), a('E2', 1180, {v: 'side', e})];

// ---------------- hook ----------------
sc(0, 'boston', [a('PZ', 960, {e: 'happy'})], {cam: [960, 470, 2.0], cam2: [960, 460, 2.15]}, 'Ponzi in Boston (title)', {title: true});
let t = S(1) - 3;
sc(t, 'boston', [a('PZ', 960, {e: 'happy', pose: 'pointing'})], {cam: [960, 430, 1.55], cam2: [960, 420, 1.7]}, 'an Italian promises something incredible', {stamp: 'BOSTON 1920'});
t = wf(2, '50') - 12;
add(t, 'counter', {at: 12, to: 50, pre: '+', suf: '%', top: 'GUADAGNO', label: 'IN 45 GIORNI', dur: 18, bg: '#245A34'}, '+50% in 45 days');
card(3, 3, 'Oggi il suo nome è sinonimo di truffa.');

// ---------------- who ----------------
sc(C(4), 'boston', [a('PZ', 960, {e: 'happy'})], {cam: [960, 440, 2.4], cam2: [960, 435, 2.55]}, 'Carlo Ponzi', {tag: 'CARLO PONZI', tagSub: '1882 – 1949'});
sc(C(5), 'lugo', [a('PY', 960, {e: 'happy'})], {cam: [960, 470, 1.6], cam2: [960, 480, 1.75]}, 'born in Lugo, Romagna, 1882', {stamp: '1882', tag: 'LUGO', tagSub: 'ROMAGNA', tagAt: 14});
sc(C(6), 'boston', [a('PY', 0, {walk: [800, 980], e: 'concerned'})], {st: {sign: 'BOSTON'}, cam: [880, 470, 1.8], cam2: [980, 470, 1.8]}, 'arrives in America with a few coins');

// ---------------- the trick ----------------
sc(C(7), 'boston', [a('PZ', 960, {e: 'thinking', marks: ['sparkles']})], {cam: [960, 440, 2.2], cam2: [960, 435, 2.4]}, 'his trick starts from something real');
add(wf(7, 'buono') - 4, 'coupon', {}, 'international reply coupon');
t = C(8);
add(t, 'arb', {itAt: rel(t, 8, 'Italia'), usAt: rel(t, 8, 'Stati'), arrowAt: rel(t, 9, 'Compri')}, 'cheap in Italy, worth more in the US: buy here, swap there');
add(C(11), 'vskit', {set: 'boston', A: 'RP', B: 'PZ', eA: 'thinking', eB: 'happy', lines: [[11, 'A'], [12, 'B']]}, 'skit: "Quanti buoni?" "Abbastanza."');
add(C(13), 'vskit', {set: 'boston', A: 'RP', B: 'PZ', eA: 'concerned', eB: 'concerned', mB: ['sweat'], lines: [[13, 'A'], [14, 'B']]}, 'skit: "Quanti?" "Pochissimi."');
add(C(15), 'pyramid', {rowAt: 8}, 'returns come from new clients');
add(C(16), 'pyramid', {rowAt: 0, labels: true, coins: true, coinAt: 4}, "today's money pays yesterday's clients");
t = C(17);
sc(t, 'boston', queue('happy'), {cam: [820, 470, 1.65], cam2: [1100, 470, 1.65]}, 'tens of thousands of investors line up');
t = wf(17, '15') - 12;
add(t, 'counter', {at: 12, to: 15, pre: '$', suf: ' MILIONI', top: 'CIRCA', label: 'IN POCHI MESI (STIME)', dur: 16, size: 150, bg: '#245A34'}, '~$15 million in a few months');
sc(wf(17, 'decine') - 4, 'boston', queue('happy').map((x: any) => ({...x, v: 'front'})), {cam: [960, 470, 1.35], cam2: [960, 460, 1.5]}, 'from tens of thousands of people');
card(18, 19, 'Funziona. Finché qualcuno continua a entrare.');

// ---------------- collapse ----------------
add(C(20), 'paper', {mast: 'BOSTON POST', head: 'I CONTI DI PONZI NON TORNANO'}, 'the Boston Post does the maths');
t = C(21);
add(t, 'bars', {bAt: rel(t, 21, 'esistono') - 4}, 'far more coupons needed than exist', {slam: 'NON BASTANO', slamAt: rel(t, 21, 'esistono') + 6, slamY: 330});
t = C(22);
sc(t, 'boston', [a('CO', 875, {v: '3q', e: 'angry'}), a('PZ', 1045, {v: '3q', m: true, e: 'concerned', marks: ['sweat']})], {cam: [960, 470, 1.85], mv: 'punch', pAt: rel(t, 22, 'arrestato')}, '12 August: Ponzi is arrested', {stamp: '12 AGO 1920', slam: 'ARRESTATO', slamAt: rel(t, 22, 'arrestato')});
add(C(23), 'vskit', {set: 'boston', A: 'RP', B: 'CO', eA: 'surprised', eB: 'deadpan', lines: [[23, 'A'], [24, 'B'], [25, 'A'], [26, 'B']]}, 'skit: "E i soldi?" "Finiti." "E i clienti?" "In fila."');
sc(C(27), 'boston', queue('sad'), {cam: [1100, 470, 1.65], cam2: [840, 470, 1.65]}, '"Per cosa?" "Per riaverli." — the queue');

// ---------------- after ----------------
add(C(29), 'ship', {}, '1934: deported to Italy', {stamp: '1934'});
sc(C(30), 'rio', [a('PO', 960, {e: 'sad'})], {cam: [960, 470, 1.9], cam2: [960, 460, 2.05]}, 'dies poor in Rio de Janeiro, 1949', {stamp: 'RIO 1949'});
sc(C(31), 'boston', [a('PZ', 960, {e: 'happy', pose: 'cheering'})], {cam: [960, 450, 2.1], cam2: [960, 440, 2.25]}, 'but his name survives');
t = C(32);
add(t, 'pyramid', {rowAt: 0, coins: true, coinAt: 0, collapseAt: rel(t, 32, 'schema') + 14}, 'new money pays the old: a Ponzi scheme', {slam: 'SCHEMA PONZI', slamAt: rel(t, 32, 'schema'), slamY: 1420});
card(33, 34, 'Se il guadagno è troppo bello, chiediti chi lo sta pagando.');

raw.sort((x, y) => x.at - y.at);
export type Beat = Raw & {id: number; to: number};
export const BEATS: Beat[] = raw.map((b, i) => ({...b, id: i + 1, to: i + 1 < raw.length ? raw[i + 1].at : TOTAL}));
