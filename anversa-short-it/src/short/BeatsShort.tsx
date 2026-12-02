import {LINES, TOTAL} from '../lib';
import {wf} from '../scenes/Tpl';
import './AnvTpl';

const S = (id: number) => LINES[id].startFrame;
const E = (id: number) => LINES[id].endFrame;
const C = (id: number) => (id === 0 ? 0 : Math.round((E(id - 1) + S(id)) / 2));

export const TITLE = [{t: 'IL COLPO DEL SECOLO'}, {t: 'AD ANVERSA', accent: true}, {t: '…ROVINATO'}, {t: 'DA UN PANINO'}];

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
sc(0, 'antwerpNight', [], {cam: [960, 420, 1.15], cam2: [960, 430, 1.3]}, 'Antwerp Diamond Centre at night (title)', {title: true});
let t = S(2) - 3;
sc(t, 'vault', [], {cam: [700, 360, 1.25], cam2: [760, 360, 1.4]}, 'the vault', {stamp: 'FEB 2003', tag: 'ANVERSA', tagSub: 'BELGIO', tagAt: 2});
add(C(3), 'security', {shows: [0, 0, 0, 0]}, 'ten layers of security');
card(4, 4, 'In un weekend, qualcuno lo svuota.');
sc(C(5), 'vaultOpen', [], {cam: [900, 340, 1.6], cam2: [1000, 340, 1.75]}, 'the loot, according to Guinness');
t = wf(5, '100') - 12;
add(t, 'counter', {at: rel(t, 5, '100'), to: 100, pre: '> $', suf: ' MLN', top: 'IL BOTTINO', label: 'SECONDO IL GUINNESS', dur: 18, size: 170, bg: '#2A2440'}, 'loot: over $100 million (Guinness)');
t = C(6);
add(t, 'diamonds', {a: rel(t, 6, 'Diamanti'), b: rel(t, 7, 'oro'), c: rel(t, 8, 'gioielli')}, 'diamonds, gold, jewels');
t = C(9);
sc(t, 'vaultOpen', [], {cam: [960, 360, 1.5], cam2: [960, 350, 1.65]}, 'never recovered', {slam: 'MAI RITROVATI', slamAt: rel(t, 9, 'ritrovati')});

// ---------------- the man ----------------
t = C(10);
sc(t, 'office', [a('NB', 960, {e: 'happy'})], {st: {board: ' '}, cam: [960, 440, 2.2], cam2: [960, 430, 2.4]}, 'an Italian leads the job', {tag: 'LEONARDO NOTARBARTOLO', tagAt: rel(t, 11, 'Leonardo')});
sc(C(12), 'antwerp', [a('NB', 0, {walk: [800, 960], e: 'happy'})], {cam: [880, 470, 1.6], cam2: [960, 470, 1.6]}, 'for two years he rents an office in the building', {tag: 'UFFICIO NEL PALAZZO', tagAt: 30});
sc(C(13), 'office', [a('NB', 960, {e: 'happy', pose: 'pointing'})], {st: {board: ' '}, cam: [960, 440, 2.0]}, 'he poses as a diamond dealer', {slam: 'COMMERCIANTE?', slamAt: rel(C(13), 13, 'commerciante'), slamColor: '#2C3E50'});
add(C(14), 'vskit', {set: 'office', st: {board: ' '}, A: 'V4', B: 'NB', eA: 'thinking', eB: 'happy', lines: [[14, 'A'], [15, 'B']]}, 'skit: "Che lavoro fai?" "Diamanti."');
add(C(16), 'vskit', {set: 'office', st: {board: ' '}, A: 'V4', B: 'NB', eA: 'concerned', eB: 'happy', mB: ['sparkles'], lines: [[16, 'A'], [17, 'B']]}, 'skit: "Compri o vendi?" "Diciamo che... prendo."');

// ---------------- the heist ----------------
t = C(18);
add(t, 'security', {head: 'LA SICUREZZA', shows: [rel(t, 18, 'Telecamere'), rel(t, 18, 'sensori'), rel(t, 18, 'radar'), rel(t, 18, 'serratura')]}, 'cameras, sensors, radar, a 100-million-combination lock');
t = C(19);
add(t, 'security', {head: 'LA SICUREZZA', shows: [-30, -30, -30, -30], xs: [4, 12, 20, 28]}, 'the crew beats them one by one');
t = C(20);
sc(t, 'vaultOpen', [], {cam: [1000, 330, 1.35], cam2: [800, 330, 1.35]}, 'Monday morning: boxes open and empty', {stamp: 'LUNEDÌ'});
card(21, 22, 'Il colpo perfetto. Quasi.');

// ---------------- the bag ----------------
sc(C(23), 'antwerpNight', [a('CR', 0, {walk: [800, 1000], e: 'concerned'})], {cam: [880, 470, 1.7], cam2: [1000, 470, 1.7]}, 'after the job: get rid of the evidence');
t = C(24);
sc(t, 'forest', [a('CR', 0, {walk: [860, 1000], e: 'happy'})], {st: {bag: 'closed', bagX: 1060}, cam: [960, 470, 1.35], cam2: [1040, 460, 1.5]}, 'a bag of trash in the woods near the Brussels motorway');
sc(C(25), 'forestBag', [a('OW', 900, {e: 'surprised', marks: ['sparkles']})], {cam: [960, 470, 1.75], cam2: [960, 460, 1.9]}, 'the woodland owner finds it');
t = C(26);
add(t, 'bag', {env: rel(t, 26, 'buste')}, 'Diamond Centre envelopes inside');
add(C(27), 'sandwich', {}, 'and a half-eaten salami sandwich');
add(C(28), 'vskit', {set: 'forestBag', A: 'PO', B: 'OW', eA: 'thinking', eB: 'neutral', lines: [[28, 'A'], [29, 'B'], [30, 'A'], [31, 'B']]}, 'skit: "Cosa c\'è nel sacco?" "Buste." "E poi?" "Ricevute."');
t = C(32);
add(t, 'bag', {env: -40, rec: -30, sand: rel(t, 33, 'panino')}, '"E poi?" "Un panino."', {slam: 'UN PANINO', slamAt: rel(t, 33, 'panino') + 4, slamY: 300});

// ---------------- caught ----------------
t = C(34);
sc(t, 'office', [a('NB', 960, {e: 'concerned', marks: ['sweat']})], {st: {board: ' '}, cam: [960, 440, 2.3], mv: 'punch', pAt: rel(t, 34, 'Notarbartolo')}, 'the traces lead to Notarbartolo');
t = C(35);
sc(t, 'antwerp', [a('PO', 875, {v: '3q', e: 'angry'}), a('NB', 1045, {v: '3q', m: true, e: 'sad'})], {cam: [960, 470, 1.85]}, 'arrested a few days later', {slam: 'ARRESTATO', slamAt: rel(t, 35, 'arrestato')});
t = C(36);
sc(t, 'court', [a('JU', 960, {e: 'deadpan'})], {cam: [960, 450, 1.8], cam2: [960, 440, 1.95]}, '2005: ten years', {stamp: '2005', slam: '10 ANNI', slamAt: rel(t, 36, '10')});
sc(C(37), 'vaultOpen', [], {cam: [760, 330, 1.45], cam2: [1100, 330, 1.45]}, 'the diamonds never came back');
card(38, 39, 'Hanno battuto dieci livelli di sicurezza. Non un sacco della spazzatura.');

raw.sort((x, y) => x.at - y.at);
export type Beat = Raw & {id: number; to: number};
export const BEATS: Beat[] = raw.map((b, i) => ({...b, id: i + 1, to: i + 1 < raw.length ? raw[i + 1].at : TOTAL}));
