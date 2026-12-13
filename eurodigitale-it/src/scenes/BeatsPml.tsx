import {LINES, TOTAL} from '../lib';
import timings from '../timings.json';
import {wf} from './Tpl';
import '../v2/EurParts';
import '../v2/V3Parts';
import '../v2/V4Parts';
import '../v2/V5Parts';
import '../v2/V6Parts';

const S = (id: number) => LINES[id].startFrame;
const E = (id: number) => LINES[id].endFrame;
const C = (id: number) => (id === 0 ? 0 : Math.round((E(id - 1) + S(id)) / 2));
const L = (at: number, id: number, sub: string) => wf(id, sub) - at;
const GAPS: {label: string; at: number; len: number}[] = (timings as any).gaps;
const gap = (label: string) => {
	const g = GAPS.find((x) => x.label === label)!;
	return {from: Math.round(g.at * 30) + 2, to: Math.round((g.at + g.len) * 30)};
};
const split = (id: number, sub: string): [[number, number], [number, number]] => {
	const k = wf(id, sub);
	return [[S(id), k - 3], [k, E(id)]];
};

type Raw = [number, string, any, string];
const raw: Raw[] = [];
const add = (at: number, tpl: string, p: any, d: string) => raw.push([at, tpl, p, d]);
const a = (o: string, x: number, more: any = {}) => ({o, x, ...more});
const sc = (at: number, set: string, A: any[], more: any, d: string) => add(at, 'scene', {set, A, ...more}, d);
const card = (from: number, to: number, text: string) => {
	const at = S(from) - 2;
	add(at, 'card', {text, typeStart: 0, typeEnd: E(to) - at}, `CARD: ${text}`);
};
const chapter = (label: string, text: string) => add(gap(label).from + (label === 'TITLE+CH1' ? 66 : 0), 'chapter', {text}, `chapter: ${text}`);
const sk = (id: number, set: string, A: string, B: string, frame: string, who: 'A' | 'B', more: any = {}) =>
	add(C(id), 'skit', {set, A, B, frame, who, line: id, ...more}, `skit (${set}): "${LINES[id].text}"`);
const pair = (id: number, set: string, A: string, B: string, frame: string, more: any = {}, first: 'A' | 'B' = 'A') =>
	add(C(id), 'skit', {set, A, B, frame, who: first, line: id, also: {who: first === 'A' ? 'B' : 'A', line: id + 1}, ...more}, `skit pair (${set}): "${LINES[id].text}" / "${LINES[id + 1].text}"`);
const cnt = (at: number, items: any[], d: string, more: any = {}) => add(at, 'counters', {items, bg: '#1E2A38', pattern: 'panels', g: 'none', ...more}, d);

// ===================== COLD OPEN (v6 pacing: moving camera inside shots, conversations as one shot) =====================
const TK = (who: 'A' | 'B', line: number) => ({who, line});
const talk = (id: number, set: string, A: string, B: string, who: ('A' | 'B')[], more: any = {}) =>
	add(C(id), 'skit', {set, A, B, frame: 'two', talks: who.map((w, k) => TK(w, id + k)), ...more}, `one-shot conversation (${set}): "${who.map((_, k) => LINES[id + k].text).join(' / ')}"`);
const T0 = '€ 1,20';
sc(0, 'bar', [a('BA', 520, {v: '3q', e: 'happy'}), a('M', 1250, {v: '3q', m: true, e: 'neutral', enter: 'r'})], {rays: 1300, cam: [900, 460, 1.1], cam2: [1000, 440, 1.25], stamp: 'ROMA · ORE 8', storyTag: T0}, 'Rome, a bar, 8 am: the customer walks in, steam on the espresso machine');
add(C(4), 'coffee', {cutAt: 9999, storyTag: T0}, 'the €1,20 espresso with its price tag');
sc(C(5), 'bar', [a('M', 1250, {v: '3q', m: true, e: 'neutral', pose: 'holding', held: 'phone'})], {cam: [1150, 420, 2.0], cam2: [1150, 410, 2.4], st: {pos: '€ 1,20'}, storyTag: T0}, 'paying by card: close on the card terminal');
sc(C(6), 'bar', [], {cam: [1150, 400, 2.8], mv: 'still', st: {ok: 1}, storyTag: T0}, 'beep: OK on the terminal');
add(C(7), 'route', {timer: true, hubLabel: 'circuito', storyTag: T0}, 'world map: in half a second the payment flies Rome → US card network → Rome');
add(C(8), 'letter', {lines: ['CIRCUITI DI PAGAMENTO', 'Visa · USA', 'Mastercard · USA'], slam: 'AMERICANI', slamAt: L(C(8), 9, 'mastercard') + 6, storyTag: T0}, 'Visa or Mastercard: American networks');
cnt(C(10), [{at: L(C(10), 10, 'due'), to: 2, suf: ' SU 3', label: 'PAGAMENTI CON CARTA: SOCIETÀ NON EUROPEE (BCE)', dur: 16}], 'almost 2 card payments out of 3 in the euro area go through non-European companies', {bg: '#1F3A8A', storyTag: T0});
sc(C(11), 'eu', [a('EX', 620, {e: 'thinking', v: '3q'}), a('AU', 1000, {e: 'concerned', v: '3q', m: true}), a('V4', 1380, {e: 'neutral', v: '3q', m: true})], {mood: 'night', g: 'none', lights: [[960, 480, 760]], st: {clock: 15}, cam: [960, 470, 1.05], cam2: [960, 440, 1.25], stamp: '10 DIC 2026', strip: 'BRUXELLES', storyTag: T0}, 'Brussels, night of 9–10 December: negotiators around the table');
sc(C(12), 'eu', [], {mood: 'night', g: 'none', lights: [[960, 230, 500]], st: {clock: 15}, cam: [960, 260, 2.0], cam2: [960, 240, 2.3], storyTag: T0}, 'close on the EU flag: Europe decides to build its alternative');
sc(C(13), 'ecb', [], {cam: [960, 300, 1.0], cam2: [960, 260, 1.2], strip: 'BCE · FRANCOFORTE', storyTag: T0}, 'a new currency… that is still the euro: the ECB tower');
talk(14, 'bar', 'M', 'BA', ['A', 'B', 'A', 'B', 'A', 'B'], {eA: 'surprised', eB: 'smug', fg: [[1760, 0.9]], storyTag: T0});
sc(C(20), 'bar', [a('BA', 960, {v: '3q', e: 'smug'})], {cam: [960, 300, 2.3], cam2: [960, 290, 2.5], storyTag: T0}, 'and here the fun begins');
add(C(21), 'wallet', {label: 'saldo', bal: 120, sub: 'emesso dalla BCE', tags: [{t: 'non della tua banca', x: 420, y: 380, at: L(C(21), 21, 'banca'), rot: -6}, {t: 'della Banca centrale', x: 1500, y: 700, at: L(C(21), 21, 'centrale'), rot: 5}], storyTag: T0}, 'digital euro wallet on a phone: money of the central bank, like banknotes');
add(C(22), 'board16', {panFrom: 30, panTo: -30, zFrom: 1.0, zTo: 1.07, hostE: 'thinking', items: [
	{id: 'title', kind: 'title', x: 1060, y: 140, w: 640, h: 120, rot: -2, at: 0, text: "L'EURO DIGITALE"},
	{id: 'photo', kind: 'photo', x: 1060, y: 520, w: 330, h: 400, rot: 2, at: 4, who: 'CI', sub: 'Piero Cipollone (BCE)'},
	{id: 'deal', kind: 'text', x: 1520, y: 330, w: 300, h: 140, rot: 6, at: 12, text: '10 DIC 2026', sub: "l'accordo Ue", color: '#F4F1EA'},
	{id: 'cards', kind: 'text', x: 1540, y: 720, w: 320, h: 140, rot: -5, at: 20, text: 'VISA · MASTERCARD', sub: '2 pagamenti su 3', color: '#F8C8C8'},
	{id: 'fear', kind: 'text', x: 620, y: 760, w: 330, h: 140, rot: -4, at: L(C(22), 23, 'paura'), text: 'CHI HA PAURA?', sub: 'banche · privacy', color: '#F2E3B8'},
]}, "investigation board: what is the digital euro, and who is afraid of it?");
add(gap('TITLE+CH1').from, 'coin3d', {title: true, titleLines: [{t: "L'EURO CHE"}, {t: 'NON PUOI', accent: true}, {t: 'TOCCARE'}]}, '3D: toon euro coin spinning over an espresso (title)');
chapter('TITLE+CH1', 'Il viaggio di un caffè');

// ===================== CH1: Il viaggio di un caffè =====================
sc(S(24) - 4, 'bar', [a('BA', 620, {v: '3q', e: 'neutral'}), a('M', 1200, {v: '3q', m: true, e: 'neutral', pose: 'holding', held: 'phone'})], {rays: 1300, cam: [960, 470, 1.15], cam2: [1050, 450, 1.3], storyTag: T0}, 'back at the bar: money does not move like a coin on the counter');
add(C(26), 'route', {hubLabel: 'circuito', storyTag: T0}, 'your bank talks to the barista’s bank; in the middle, a card network');
add(C(28), 'coffee', {cutAt: L(C(28), 28, 'commissione'), storyTag: T0}, 'the network takes a small fee: a slice cut from the €1,20 pie');
talk(30, 'bar', 'M', 'BA', ['A', 'B', 'B', 'A', 'B', 'A'], {eA: 'neutral', eB: 'concerned', storyTag: '€ 1,20 - ?'});
sc(C(36), 'branch', [a('PE', 760, {v: '3q', e: 'happy', pose: 'holding', held: 'cash'}), a('V2', 1250, {v: '3q', m: true, e: 'happy'})], {cam: [960, 460, 1.15], cam2: [1000, 450, 1.3], strip: 'BANCOMAT', trans: 'pan', storyTag: '€ 1,20 - ?'}, 'Italy has its own network: Bancomat, it works well');
sc(C(40), 'lisbon', [a('GI', 960, {e: 'concerned', pose: 'holding', held: 'phone'})], {cam: [960, 430, 1.4], cam2: [960, 410, 1.6], slam: 'NON BASTA', slamAt: 24, slamColor: '#C33631', storyTag: '€ 1,20 - ?'}, 'abroad and online, it often is not enough');
add(C(41), 'route', {hubLabel: 'circuiti internazionali', storyTag: '€ 1,20 - ?'}, 'so payments go through the big international networks');
sc(C(42), 'bar', [a('BA', 960, {v: '3q', e: 'concerned', pose: 'holding', held: 'papers'})], {cam: [960, 400, 1.7], cam2: [960, 390, 1.9], storyTag: '€ 1,20 - ?'}, 'the barista reads the fees statement');
cnt(C(43), [{at: 4, to: 0.27, dec: 2, suf: ' %', label: 'COMMISSIONI (DATI CITATI DALLA STAMPA)', dur: 12}, {at: L(C(43), 43, '44'), from: 0.27, to: 0.44, dec: 2, suf: ' %', label: 'QUASI RADDOPPIATE', dur: 14}], 'some merchant fees almost doubled: 0,27% → 0,44%', {bg: '#5A1A22', storyTag: '€ 1,20 - ?'});
card(44, 45, 'Piccole percentuali. Su miliardi di caffè.');
chapter('CH2', 'Contante, ma nel telefono');

// ===================== CH2: Contante, ma nel telefono =====================
sc(S(46) - 4, 'ecb', [], {cam: [960, 360, 1.0], cam2: [960, 300, 1.15], stamp: 'FRANCOFORTE', storyTag: '€ 1,20 - ?'}, 'the ECB idea, simple to say');
add(C(48), 'wallet', {label: 'euro digitale', bal: 50, sub: 'emesso dalla BCE', tags: [{t: 'sul telefono', x: 420, y: 360, at: L(C(48), 49, 'telefono'), rot: -6}, {t: 'o su una carta', x: 1500, y: 360, at: L(C(48), 49, 'carta'), rot: 5}, {t: "in tutta l'area euro", x: 1480, y: 760, at: L(C(48), 50, 'area'), rot: -3}], storyTag: '€ 1,20 - ?'}, 'a wallet on the phone or on a card, usable in all the euro area');
add(C(50), 'route', {mode: 'eu', hubLabel: "tutta l'area euro", storyTag: '€ 1,20 - ?'}, 'usable in shops, online, between friends, across the euro area');
sc(C(53), 'ecb', [a('CI', 960, {e: 'happy', pose: 'talking', enter: 'l'})], {cam: [960, 470, 1.25], cam2: [960, 440, 1.45], strip: 'PIERO CIPOLLONE · BCE', stripHold: 90, storyTag: '€ 1,20 - ?'}, 'an Italian leads the project: Piero Cipollone, ECB executive board');
sc(C(56), 'bar', [a('M', 960, {e: 'surprised', pose: 'holding', held: 'phone', marks: ['sparkles']})], {cam: [960, 420, 1.5], cam2: [960, 400, 1.75], strip: 'OFFLINE', storyTag: '€ 1,20 - ?'}, 'the sci-fi part: it must work offline');
add(C(59), 'wallet', {offline: true, storyTag: '€ 1,20 - ?'}, 'two phones close together, no network: the coin hops across');
talk(60, 'bar', 'M', 'BA', ['A', 'B', 'A', 'B', 'A', 'B'], {eA: 'thinking', eB: 'happy', storyTag: '€ 1,20 - ?'});
add(C(66), 'lens', {
	base: {tpl: 'scene', p: {set: 'bar', A: [a('AN', 700, {v: '3q', e: 'happy', pose: 'holding', held: 'cash'}), a('M', 1300, {v: '3q', m: true, e: 'neutral', pose: 'holding', held: 'phone'})], cam: [960, 470, 1.15]}},
	inner: {tpl: 'wallet', p: {label: 'chi vede?', bal: 1.2, bg: '#2C3E50'}},
	from: [1500, 900], at: [1300, 420], r: 290, trans: 'iris', storyTag: '€ 1,20 - ?',
}, 'magnifying glass: cash leaves no trace, the online digital payment does');
sc(C(67), 'bar', [a('AN', 760, {v: '3q', e: 'happy', pose: 'holding', held: 'cash'}), a('BA', 1200, {v: '3q', m: true, e: 'happy'})], {rays: 1300, cam: [960, 450, 1.3], cam2: [980, 430, 1.45], storyTag: '€ 1,20 - ?'}, 'offline: only payer and payee know, like cash');
card(69, 70, 'Chi guarda i miei pagamenti?');
chapter('CH3', "L'accordo di dicembre");

// ===================== CH3: L'accordo di dicembre =====================
sc(S(71) - 4, 'eu', [a('EX', 620, {e: 'happy', v: '3q', pose: 'cheering'}), a('AU', 1000, {e: 'happy', v: '3q', m: true}), a('V4', 1380, {e: 'happy', v: '3q', m: true})], {mood: 'night', g: 'none', lights: [[960, 480, 760]], st: {clock: 20}, cam: [960, 470, 1.1], cam2: [960, 440, 1.3], stamp: '10 DIC 2026', strip: 'ACCORDO POLITICO', storyTag: '€ 1,20 - ?'}, '10 December: Parliament and Council reach a political agreement');
add(C(73), 'wallet', {label: 'servizi di base', bal: 'GRATIS', tags: [{t: 'tenere ✓', x: 420, y: 330, at: 10, rot: -5}, {t: 'inviare ✓', x: 420, y: 560, at: L(C(73), 74, 'inviarli'), rot: 4}, {t: 'ricevere ✓', x: 420, y: 790, at: L(C(73), 74, 'riceverli'), rot: -3}, {t: 'anche tra persone', x: 1500, y: 560, at: L(C(73), 75, 'persone'), rot: 5}], bg: '#2E5A3A', storyTag: '€ 1,20'}, 'first: basic services are free');
add(C(76), 'coffee', {cutAt: 4, free: true, freeAt: L(C(76), 77, 'negozio'), feeLabel: 'commissioni', freeLabel: 'fino a 10 €: zero commissioni', bg: '#B8C9A0', storyTag: '€ 1,20'}, 'second: up to €10 no merchant fee — the coffee arrives whole to the barista');
sc(C(79), 'bar', [a('AN', 760, {v: '3q', e: 'happy', pose: 'holding', held: 'cash'}), a('BA', 1200, {v: '3q', m: true, e: 'happy'})], {cam: [960, 460, 1.2], slam: 'IL CONTANTE RESTA', slamAt: L(C(79), 79, 'contante') + 6, slamColor: '#2E5A3A', storyTag: '€ 1,20'}, 'third: cash stays, banknotes must still be accepted');
sc(C(81), 'eu', [a('AU', 960, {e: 'deadpan', v: '3q', pose: 'pointing'})], {cam: [960, 440, 1.5], slam: 'QUARTO: UN TETTO', slamAt: L(C(81), 82, 'tetto'), slamColor: '#2C3E50', storyTag: '€ 1,20'}, 'fourth: a cap');
add(C(83), 'capJar', {cap: 0.72, capLabel: 'tetto: lo fissa la BCE', storyTag: '€ 1,20'}, 'you cannot hold as much as you want');
sc(C(85), 'ecb', [a('LG', 960, {e: 'neutral', pose: 'talking', v: '3q'})], {cam: [960, 450, 1.35], cam2: [960, 430, 1.5], strip: 'CHRISTINE LAGARDE · BCE', stripHold: 70, storyTag: '€ 1,20'}, 'Christine Lagarde, ECB president');
cnt(C(86), [{at: L(C(86), 86, '3'), to: 3000, pre: '~ € ', label: 'A PERSONA (INDICAZIONE, NON LEGGE)', dur: 18}], 'around €3,000 per person (indication)', {bg: '#1F3A8A', storyTag: '€ 1,20'});
add(C(87), 'letter', {lines: ['EURO DIGITALE', 'Limite a persona:', '€ ........'], slam: 'DA DEFINIRE', slamAt: L(C(87), 87, 'legge') + 4, slamColor: '#2C3E50', storyTag: '€ 1,20'}, 'by law, the number is not there yet');
talk(88, 'bar', 'M', 'BA', ['B', 'A', 'B'], {eA: 'surprised', eB: 'deadpan', storyTag: '€ 1,20'});
card(91, 91, 'Se tutti spostano i risparmi sul telefono, i conti in banca si svuotano.');
chapter('CH4', 'La paura delle banche');

// ===================== CH4: La paura delle banche =====================
sc(S(92) - 4, 'branch', [a('V4', 1300, {v: '3q', m: true, e: 'happy', pose: 'holding', held: 'papers'}), a('PE', 700, {v: '3q', e: 'happy'})], {cam: [960, 460, 1.15], cam2: [1060, 450, 1.3], strip: 'DEPOSITI → PRESTITI, MUTUI', stripHold: 90, storyTag: '€ 1,20'}, 'banks live on our deposits: loans, mortgages');
sc(C(93), 'markets', [a('EX', 1400, {e: 'panic', v: '3q', m: true, marks: ['sweat']})], {cam: [960, 460, 1.15], slam: 'PANICO', slamAt: 30, storyTag: '€ 1,20'}, 'imagine a day of panic: bad news about a bank');
add(C(95), 'run', {storyTag: '€ 1,20'}, 'millions move everything to digital euros in minutes (phones, euros flying out)');
add(C(96), 'capJar', {cap: 0.6, capLabel: 'tetto', storyTag: '€ 1,20'}, 'that is why the cap: above it, money flows automatically to the normal account');
add(C(98), 'capJar', {cap: 0.02, capLabel: 'imprese: limite anche zero', jarLabel: 'impresa', bg: '#D8E0E4', storyTag: '€ 1,20'}, 'businesses: a different limit, even zero');
sc(C(100), 'ecb', [a('CI', 960, {e: 'happy', pose: 'pointing', v: '3q'})], {cam: [960, 440, 1.4], cam2: [960, 420, 1.55], strip: 'PIERO CIPOLLONE', storyTag: '€ 1,20'}, 'Cipollone: it will help European banks');
add(C(102), 'route', {mode: 'eu', hubLabel: 'circuito europeo', storyTag: '€ 1,20'}, 'a common European network instead of paying American ones');
card(103, 103, 'Per la BCE non è un concorrente delle banche. È un concorrente di Visa e Mastercard.');
chapter('CH5', "Chi ha paura dell'euro digitale");

// ===================== CH5: le critiche =====================
add(S(104) - 4, 'triptych', {panels: [
	{who: 'AN', label: 'PRIVACY', at: 6, bg: '#DDE8EE'},
	{who: 'BA', label: 'COSTI', at: 22, bg: '#F2E2C0'},
	{who: 'GI', label: 'A COSA SERVE?', at: 38, bg: '#F4D8C8'},
], storyTag: '€ 1,20'}, 'not everyone is convinced: three criticisms');
add(C(107), 'letter', {lines: ['PRIVACY', 'Moneta pubblica, digitale:', 'chi la controlla?'], slam: 'CHI CONTROLLA?', slamAt: 40, slamColor: '#C33631', storyTag: '€ 1,20'}, 'privacy: in theory it could be controlled — answer: rules, and cash stays');
sc(C(108), 'eu', [a('EX', 960, {e: 'happy', v: '3q', pose: 'talking'})], {g: 'none', st: {night: false}, cam: [960, 440, 1.35], slam: 'REGOLE + CONTANTE', slamAt: L(C(108), 108, 'regole'), slamColor: '#2E5A3A', slamSize: 56, storyTag: '€ 1,20'}, "Europe's answer: privacy rules, and cash stays");
sc(C(109), 'bar', [a('BA', 960, {e: 'concerned', v: '3q', marks: ['sweat']})], {cam: [1080, 420, 1.6], cam2: [1100, 410, 1.8], storyTag: '€ 1,20'}, 'costs: shops must upgrade their tills, 18 months from launch');
cnt(C(111), [{at: L(C(111), 111, '18'), to: 18, suf: ' MESI', label: 'AI NEGOZI, DAL LANCIO, PER ACCETTARLO', dur: 14}], 'shops get 18 months from launch', {bg: '#5A4A38', storyTag: '€ 1,20'});
sc(C(112), 'home', [a('GI', 960, {e: 'thinking', pose: 'holding', held: 'phone'})], {cam: [960, 430, 1.4], storyTag: '€ 1,20'}, 'what is it for, if we already pay with the phone?');
talk(113, 'bar', 'GI', 'BA', ['A', 'B', 'A', 'B', 'A', 'B', 'B'], {eA: 'neutral', eB: 'smug', storyTag: '€ 1,20'});
sc(C(120), 'eu', [a('EX', 960, {e: 'thinking', v: '3q'})], {mood: 'night', g: 'none', lights: [[960, 480, 700]], cam: [960, 400, 1.0], cam2: [960, 380, 1.2], storyTag: '€ 1,20'}, 'the political point: payment systems are infrastructure');
sc(C(121), 'ecbNight', [], {cam: [960, 300, 1.0], cam2: [1000, 260, 1.15], strip: 'INFRASTRUTTURE', storyTag: '€ 1,20'}, 'payment systems are infrastructure, like roads or electricity');
card(122, 122, 'Chi controlla i pagamenti, controlla un pezzo di economia.');
chapter('CH6', 'Tre persone, tre caffè');

// ===================== CH6: tre persone =====================
add(S(123) - 4, 'triptych', {panels: [
	{who: 'AN', label: 'ANNA, 78', at: 6, bg: '#DDE8EE'},
	{who: 'BA', label: 'MARCO, BARISTA', at: 18, bg: '#F2E2C0'},
	{who: 'GI', label: 'GIULIA, 22', at: 30, bg: '#F4D8C8'},
], storyTag: '€ 1,20'}, 'three people, same bar, same coffee');
sc(C(125), 'bar', [a('AN', 900, {v: '3q', e: 'happy', pose: 'holding', held: 'cash', enter: 'l'})], {rays: 1300, cam: [900, 450, 1.3], cam2: [920, 430, 1.45], strip: 'ANNA, 78 ANNI', storyTag: '€ 1,20'}, 'Anna, 78, always pays cash');
sc(C(126), 'bar', [a('AN', 760, {v: '3q', e: 'happy', pose: 'holding', held: 'cash'}), a('BA', 1200, {v: '3q', m: true, e: 'happy'})], {cam: [960, 460, 1.2], cam2: [980, 440, 1.35], storyTag: '€ 1,20'}, 'cash stays and must be accepted; nobody will force her');
add(C(129), 'wallet', {label: 'anche su carta', bal: 20, tags: [{t: 'senza app', x: 420, y: 420, at: L(C(129), 130, 'app'), rot: -5}, {t: 'senza internet', x: 1500, y: 640, at: L(C(129), 130, 'internet'), rot: 5}], bg: '#7A4A8A', storyTag: '€ 1,20'}, 'the digital euro can also live on a card');
talk(131, 'bar', 'AN', 'BA', ['A', 'B', 'A', 'B', 'A'], {eA: 'surprised', eB: 'happy', storyTag: '€ 1,20'});
sc(C(136), 'bar', [a('BA', 760, {v: '3q', e: 'happy', pose: 'cheering'}), a('M', 1250, {v: '3q', m: true, e: 'happy', pose: 'holding', held: 'phone'})], {cam: [900, 450, 1.25], cam2: [960, 430, 1.4], strip: 'MARCO, BARISTA', storyTag: '€ 1,20'}, 'Marco, the barista: hundreds of coffees a day, almost all by card');
add(C(139), 'coffee', {cutAt: 4, free: true, freeAt: L(C(139), 140, 'sparisce'), freeLabel: 'sotto 10 €: la commissione sparisce', storyTag: '€ 1,20'}, 'each payment leaves a bit less than €1,20 — with the digital euro the fee disappears');
sc(C(141), 'bar', [a('BA', 960, {v: '3q', e: 'thinking'})], {cam: [1100, 420, 1.9], cam2: [1120, 410, 2.1], slam: '18 MESI', slamAt: L(C(141), 142, '18'), slamColor: '#2C3E50', storyTag: '€ 1,20'}, 'he will have to upgrade the till: 18 months');
talk(143, 'bar', 'BA', 'M', ['A', 'B', 'A', 'B'], {eA: 'thinking', eB: 'deadpan', storyTag: '€ 1,20'});
sc(C(147), 'lisbon', [a('GI', 0, {walk: [300, 1100], e: 'happy'})], {cam: [800, 470, 1.15], cam2: [1000, 460, 1.3], strip: 'GIULIA, 22 ANNI · ERASMUS', stripHold: 90, storyTag: '€ 1,20'}, 'Giulia, 22, Erasmus in Lisbon, weekends in Berlin');
sc(C(150), 'lisbon', [a('GI', 960, {e: 'concerned', pose: 'holding', held: 'phone'})], {cam: [960, 430, 1.45], slam: 'BANCOMAT? NON BASTA', slamAt: L(C(150), 151, 'Bancomat') + 10, slamSize: 54, storyTag: '€ 1,20'}, 'abroad or online, Bancomat often is not enough');
add(C(152), 'route', {mode: 'eu', hubLabel: "tutta l'area euro", storyTag: '€ 1,20'}, 'same wallet across the euro area: from Rome to Lisbon');
add(C(154), 'wallet', {offline: true, names: ['Giulia', 'Amica'], a0: 60, a1: 50, b0: 5, b1: 15, storyTag: '€ 1,20'}, '€10 back to a friend, phone to phone, free');
card(157, 159, 'Tre persone, tre caffè. Lo stesso euro.');
chapter('CH7', 'Quando arriva');

// ===================== CH7: quando arriva =====================
sc(S(160) - 4, 'bar', [a('M', 960, {e: 'thinking', v: '3q'})], {cam: [960, 430, 1.4], cam2: [960, 410, 1.55], storyTag: '€ 1,20'}, 'the practical part: not tomorrow');
add(C(162), 'letter', {lines: ['ACCORDO PROVVISORIO', 'Parlamento: ...', 'Consiglio: ...'], slam: 'DA APPROVARE', slamAt: 40, slamColor: '#2C3E50', storyTag: '€ 1,20'}, 'the text must still be formally approved');
add(C(163), 'timeline', {steps: [{y: '2026', t: 'accordo politico', at: 0}, {y: '2027', t: 'pilota di 12 mesi', at: L(C(163), 163, '2027')}, {y: '2029', t: 'prima emissione', at: 99999, q: true}], storyTag: '€ 1,20'}, 'timeline: 2026 deal → 2027 12-month pilot (second half)');
sc(C(165), 'ecbNight', [], {cam: [960, 200, 1.2], cam2: [960, 160, 1.4], strip: 'DECIDE LA BCE', storyTag: '€ 1,20'}, 'the first issuance: the ECB decides');
add(C(166), 'timeline', {steps: [{y: '2026', t: 'accordo politico', at: -99}, {y: '2027', t: 'pilota di 12 mesi', at: -60}, {y: '2029', t: 'prima emissione', at: L(C(166), 166, '2029'), q: true}], storyTag: '€ 1,20'}, 'target: 2029');
talk(167, 'bar', 'M', 'BA', ['A', 'B', 'A', 'B', 'A', 'B'], {eA: 'thinking', eB: 'happy', storyTag: '€ 1,20'});
chapter('CH8', 'Il caffè, fra tre anni');

// ===================== CH8: il caffè fra tre anni =====================
sc(S(173) - 4, 'bar', [a('BA', 620, {v: '3q', e: 'happy'}), a('M', 1250, {v: '3q', m: true, e: 'happy'})], {rays: 1300, cam: [960, 470, 1.1], cam2: [960, 450, 1.25], storyTag: '€ 1,20'}, 'back to our bar: in a few years, three ways to pay');
add(C(175), 'triptych', {check: true, panels: [
	{who: 'AN', label: 'MONETE', at: L(C(175), 175, 'monete'), bg: '#F2E2C0'},
	{who: 'M', label: 'CARTA', at: L(C(175), 176, 'carta'), bg: '#DDE8EE'},
	{who: 'GI', label: 'EURO DIGITALE', at: L(C(175), 177, 'digitale'), bg: '#C9D8F0'},
], storyTag: '€ 1,20'}, 'coins, card, or digital euro');
add(C(178), 'coffee', {cutAt: 2, free: true, freeAt: 30, restLabel: 'tutto al barista', freeLabel: 'nessun circuito straniero', bg: '#B8C9A0', storyTag: '€ 1,20'}, 'free for you, no fee for the barista, no foreign network in the middle');
sc(C(181), 'ecbNight', [], {cam: [960, 300, 1.0], cam2: [960, 260, 1.15], storyTag: '€ 1,20'}, 'whether it works depends on one thing: if we use it (ECB tower at night)');
sc(C(183), 'bar', [a('M', 1200, {v: '3q', m: true, e: 'happy', pose: 'holding', held: 'phone'}), a('BA', 640, {v: '3q', e: 'happy'})], {rays: 1300, cam: [960, 450, 1.2], cam2: [960, 430, 1.35], storyTag: '€ 1,20'}, 'a currency is worth as long as people believe in it');
card(184, 185, 'Il caffè costa sempre un euro e venti. La differenza è chi incassa il resto.');
sc(S(186) - 2, 'bar', [a('BA', 760, {e: 'happy', pose: 'cheering'}), a('M', 1200, {e: 'happy', v: '3q', m: true})], {cam: [960, 470, 1.15], mv: 'still'}, 'end: Matita Nera call to action');

raw.sort((x, y) => x[0] - y[0]);
for (let pass = 0; pass < 3; pass++) {
	const extra: Raw[] = [];
	raw.forEach((r, i) => {
		const to = i + 1 < raw.length ? raw[i + 1][0] : TOTAL;
		if (r[1] !== 'scene' || r[2].title || to - r[0] < 270) return; // v6 pacing: only split very long shots
		let mid = LINES.map((l, k) => (k > 0 ? C(k) : -1)).filter((c) => c > r[0] + 36 && c < to - 36);
		if (!mid.length && to - r[0] >= 130) mid = LINES.flatMap((l) => l.words.map((w) => Math.round(w.s * 30) - 2)).filter((c) => c > r[0] + 45 && c < to - 45);
		if (!mid.length) return;
		const cut = mid.reduce((best, c) => (Math.abs(c - (r[0] + to) / 2) < Math.abs(best - (r[0] + to) / 2) ? c : best), mid[0]);
		let p = r[2];
		if ((p.A ?? []).some((x: any) => x.walk)) {
			// keep walkers continuous across the sub-cut: first shot walks to the split point, second continues from there
			const fr = (cut - r[0]) / (to - r[0]);
			const part = (x: any, k: 0 | 1) => {
				if (!x.walk) return x;
				const m = x.walk[0] + (x.walk[1] - x.walk[0]) * fr;
				return {...x, walk: k === 0 ? [x.walk[0], m] : [m, x.walk[1]]};
			};
			r[2] = {...p, A: p.A.map((x: any) => part(x, 0))};
			p = {...p, A: p.A.map((x: any) => part(x, 1))};
		}
		const c0 = p.cam ?? [960, 540, 1.2];
		const tighter = (pass + i) % 2 === 0;
		const nc = tighter ? [c0[0], c0[1] - 20, c0[2] * 1.35] : [c0[0] + (i % 2 ? 120 : -120), c0[1], Math.max(1.0, c0[2] * 0.85)];
		extra.push([cut, 'scene', {...p, cam: nc, cam2: [nc[0], nc[1], nc[2] * 1.05], mv: 'creep', stamp: undefined, strip: undefined, slam: p.slam && p.slamAt > cut - r[0] ? p.slam : undefined, slamAt: p.slamAt !== undefined ? p.slamAt - (cut - r[0]) : undefined}, r[3].replace(/ \((punch-in|reframe)\)/g, '') + (tighter ? ' (punch-in)' : ' (reframe)')]);
	});
	raw.push(...extra);
	raw.sort((x, y) => x[0] - y[0]);
}
export const BEATS_PML = raw.map((r, i) => ({id: i + 1, at: r[0], to: i + 1 < raw.length ? raw[i + 1][0] : TOTAL, tpl: r[1], p: r[2], d: r[3]}));
