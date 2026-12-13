import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Cam, camAt, Layer, Move, Scene} from '../camera/Camera';
import {CharacterProps} from '../rig/Character';
import * as OUT from '../rig/outfits';
import {INK, Outfit, PALETTE} from '../rig/outfits';
import {FourHooks, Painting, Trunk} from '../props/Gioconda';
import {CornerStrip, countValue, StampTag, TitleOverlay} from '../ui/Cards';
import {CAPS, HAND} from '../ui/Fonts';
import {clamp, easeIn, easeOut, lerp, LINES, rng} from '../lib';
import {OfficeBack} from '../sets/Sets';
import {AmboiseBack, ApollonBack, ArchiveBack, CourtBack, FLOOR, HotelBack, ModernRoomBack, ParisBack, RoomBack, SalonBack, ShopBack, TicketBack, UffiziBack, VillageBack, WorkshopBack} from '../sets/Sets3';
import {LightDisc, OUTLINE as O, Patterned, Sign} from '../sets/prims';
import {AtticBack, BankBack, BranchBack, Carton, DairyBack, DeliBack, Fax, FridgeInsert, StadiumBack, SuperBack, TrackBack} from '../sets/Sets5';
import {BeachBack, CinemaBack, GameBox, Hotel22Back, LivingBack, ProtestBack, StocksBack, StoreBack, StudioBack, TopDown} from '../sets/Sets4';
import {Actor, TEMPLATES, TP, Wrap} from './Tpl';

export const FEET = FLOOR + 70;
export const CAST: Record<string, Outfit> = {
	P: OUT.PERUGGIA,
	PS: OUT.PERUGGIA_SMOCK,
	G: OUT.GUARD,
	B: OUT.BEROUD,
	AP: OUT.APOLLINAIRE,
	PI: OUT.PICASSO,
	I: OUT.INSPECTOR,
	GE: OUT.GERI,
	PO: OUT.POGGI,
	J: OUT.JUDGE,
	L: OUT.LEONARDO,
	F: OUT.FRANCIS,
	V: OUT.VALFIERNO,
	T: OUT.THIEF,
	TO: OUT.TOURIST,
	D: OUT.DANA,
	R: OUT.RAY,
	M: OUT.MARCO,
	V1: OUT.EXTRAS[0],
	V2: OUT.EXTRAS[4],
	V3: OUT.EXTRAS[2],
	V4: OUT.EXTRAS[3],
	V5: OUT.EXTRAS[1],
	SH: OUT.SAM,
	DH: OUT.DAN,
	DV: OUT.DEV95,
	K: OUT.KURTAJ,
	JA: OUT.JASON,
	LU: OUT.LUCIA,
	CP: OUT.COP,
	UN: OUT.UNIONIST,
	EX: OUT.EXEC,
	GA: OUT.GAMER,
	SC: OUT.SCIENTIST,
	JU: OUT.JUDGE,
	TZ: OUT.TANZI,
	TY: OUT.TANZI_YOUNG,
	BO: OUT.BONDI,
	LA: OUT.LAUDA,
	SA: OUT.SALA,
	AU: OUT.AUDITOR,
	PE: OUT.PENSIONER,
	SV: OUT.SAVER,
	GF: OUT.GDF,
};

// ---------------- set picker ----------------
export const SETS: Record<string, {bg: string; g: string; C: React.FC<{f: number; st?: any}>}> = {
	salon: {bg: '#7A2E2E', g: 'sepia', C: ({f, st}) => <SalonBack f={f} state={st?.state ?? 'glass'} crowd={st?.crowd ?? 0} glow={st?.glow ?? 0} />},
	salonNight: {bg: '#3A2226', g: 'night', C: ({f, st}) => <SalonBack f={f} night state={st?.state ?? 'glass'} />},
	paris: {bg: '#C9D8E0', g: 'sepia', C: ({f}) => <ParisBack f={f} />},
	parisNight: {bg: '#1A2751', g: 'night', C: ({f}) => <ParisBack f={f} night />},
	room: {bg: '#B8A88A', g: 'sepia', C: ({f, st}) => <RoomBack f={f} trunkOpen={st?.open ?? 0} reveal={st?.reveal ?? 0} />},
	roomNight: {bg: '#4A4038', g: 'night', C: ({f, st}) => <RoomBack f={f} night trunkOpen={st?.open ?? 0} reveal={st?.reveal ?? 0} />},
	archive: {bg: '#5A5A4A', g: 'sepia', C: ({f}) => <ArchiveBack f={f} />},
	village: {bg: '#BFD8E8', g: 'day', C: ({f}) => <VillageBack f={f} />},
	workshop: {bg: '#9C8E78', g: 'sepia', C: ({f}) => <WorkshopBack f={f} />},
	hotel: {bg: '#C9A06A', g: 'sepia', C: ({f}) => <HotelBack f={f} />},
	shop: {bg: '#6E4726', g: 'sepia', C: ({f}) => <ShopBack f={f} />},
	uffizi: {bg: '#E8E1D3', g: 'sepia', C: ({f}) => <UffiziBack f={f} />},
	court: {bg: '#5A4A38', g: 'sepia', C: ({f}) => <CourtBack f={f} />},
	amboise: {bg: '#9C8E78', g: 'sepia', C: ({f}) => <AmboiseBack f={f} />},
	apollon: {bg: '#2A2218', g: 'night', C: ({f, st}) => <ApollonBack f={f} broken={st?.broken ?? 0} lift={st?.lift ?? 0} />},
	ticket: {bg: '#BFD8E8', g: 'day', C: ({f}) => <TicketBack f={f} />},
	modern: {bg: '#2C3E50', g: 'night', C: ({f, st}) => <ModernRoomBack f={f} crowd={st?.crowd ?? 1} />},
	office: {bg: '#C9C3AE', g: 'day', C: ({f, st}) => <OfficeBack f={f} board={<text x={980} y={480} textAnchor="middle" fontFamily={CAPS} fontSize={80} fill={PALETTE.accent}>{st?.board ?? '$3,79 MLD'}</text>} />},
	dairy: {bg: '#D8E0E4', g: 'day', C: ({f}) => <DairyBack f={f} />},
	deli: {bg: '#E8D8B8', g: 'sepia', C: ({f}) => <DeliBack f={f} />},
	track: {bg: '#BFD8E8', g: 'day', C: ({f}) => <TrackBack f={f} />},
	stadium: {bg: '#1A2751', g: 'night', C: ({f}) => <StadiumBack f={f} />},
	bank: {bg: '#D8D0C0', g: 'day', C: ({f, st}) => <BankBack f={f} paper={st?.paper ?? 0} />},
	branch: {bg: '#C9C3AE', g: 'day', C: ({f}) => <BranchBack f={f} />},
	attic: {bg: '#6E5A44', g: 'night', C: ({f}) => <AtticBack f={f} />},
	super: {bg: '#E8EEF0', g: 'none', C: ({f}) => <SuperBack f={f} />},
	collecchio: {bg: '#BFD8E8', g: 'sepia', C: ({f}) => <VillageBack f={f} town="COLLECCHIO" lake="VICINO A PARMA" />},
	living: {bg: '#2A3048', g: 'night', C: ({f, st}) => <LivingBack f={f} screen={st?.screen === 'loading' ? <g><rect x={-200} y={-220} width={400 * Math.min(1, (f % 200) / 160)} height={24} fill="#F2A13A" /><text x={0} y={-260} textAnchor="middle" fontFamily={CAPS} fontSize={44} fill="#fff">GTA VI</text></g> : <text x={0} y={-200} textAnchor="middle" fontFamily={CAPS} fontSize={64} fill="#fff">GTA VI</text>} />},
	cinema: {bg: '#2A1218', g: 'night', C: ({f, st}) => <CinemaBack f={f} marquee={st?.marquee} />},
	studio: {bg: '#7A7468', g: 'sepia', C: ({f}) => <StudioBack f={f} />},
	hotel22: {bg: '#5A5A6E', g: 'night', C: ({f}) => <Hotel22Back f={f} />},
	beach: {bg: '#F0B789', g: 'triumph', C: ({f}) => <BeachBack f={f} />},
	store: {bg: '#13192B', g: 'night', C: ({f}) => <StoreBack f={f} />},
	protest: {bg: '#B8C8D0', g: 'day', C: ({f}) => <ProtestBack f={f} />},
	stocks: {bg: '#1E2A38', g: 'night', C: ({f, st}) => <StocksBack f={f} up={st?.up ?? true} />},
	home: {bg: '#E8D8C0', g: 'none', C: ({f}) => <OfficeBack f={f} board={<text x={980} y={480} textAnchor="middle" fontFamily={CAPS} fontSize={80} fill={PALETTE.accent}>LATTE</text>} />},
};

// ---------------- props ----------------
const Prop: React.FC<{k: string; x: number; y: number; s?: number; f: number; p?: any}> = ({k, x, y, s = 1, f, p = {}}) => {
	switch (k) {
		case 'painting':
			return <Painting x={x} y={y} s={s} frame={p.frame ?? true} glass={p.glass} glow={p.glow ?? 0} />;
		case 'hooks':
			return <FourHooks x={x} y={y} s={s} glow={p.glow ?? 0} />;
		case 'trunk':
			return <Trunk x={x} y={y} s={s} open={p.open ?? 0} reveal={p.reveal ?? 0} />;
		case 'glass':
			return (
				<g transform={`translate(${x},${y}) scale(${s})`}>
					<rect x={-120} y={-160} width={240} height={320} fill="#CFE3EA" opacity={0.45} stroke={INK} strokeWidth={4} />
					<path d="M -90 -120 L -40 -160 M -60 -100 L -10 -150" stroke="#fff" strokeWidth={6} opacity={0.7} />
				</g>
			);
		case 'frameEmpty':
			return (
				<g transform={`translate(${x},${y}) scale(${s}) rotate(${p.rot ?? 0})`}>
					<rect x={-106} y={-142} width={212} height={284} fill="none" stroke="#A8822E" strokeWidth={26} />
					<rect x={-106} y={-142} width={212} height={284} fill="none" stroke={INK} strokeWidth={3} />
				</g>
			);
		case 'letter':
			return (
				<g transform={`translate(${x},${y}) scale(${s}) rotate(-4)`}>
					<rect x={-140} y={-100} width={280} height={200} fill="#F4ECD8" {...O} />
					{[0, 1, 2, 3].map((i) => (
						<path key={i} d={`M -110 ${-60 + i * 30} L 110 ${-60 + i * 30}`} stroke="#8A7A6A" strokeWidth={4} />
					))}
					<text x={60} y={80} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={36} fill="#3A2A20">
						Leonardo
					</text>
				</g>
			);
		case 'crown':
			return (
				<g transform={`translate(${x},${y}) scale(${s}) rotate(${p.rot ?? 0})`}>
					<path d="M -80 40 L -80 -30 L -40 0 L 0 -60 L 40 0 L 80 -30 L 80 40 Z" fill="#F2C744" {...O} />
					{[-50, 0, 50].map((cx) => (
						<circle key={cx} cx={cx} cy={20} r={10} fill={cx ? '#2E8B57' : PALETTE.red} stroke={INK} strokeWidth={2} />
					))}
					{p.broken && <path d="M -20 -20 L 0 10 L -10 40" stroke={INK} strokeWidth={4} fill="none" />}
				</g>
			);
		case 'sign':
			return <Sign x={x} y={y} text={p.text} w={p.w ?? 300} bg={p.bg ?? '#2C3E50'} fg={p.fg} size={p.size ?? 34} />;
		case 'carton':
			return <Carton x={x} y={y} s={s} rot={p.rot ?? 0} />;
		case 'fax':
			return <Fax x={x} y={y} s={s} paper={p.paper ?? 1} />;
		case 'box':
			return <GameBox x={x} y={y} s={s} rot={p.rot ?? 0} glow={p.glow ?? 0} />;
		case 'table':
			return (
				<g>
					<rect x={x - 220} y={y - 160} width={440} height={26} fill="#6E4726" {...O} />
					<path d={`M ${x - 190} ${y - 134} L ${x - 190} ${y} M ${x + 190} ${y - 134} L ${x + 190} ${y}`} stroke={INK} strokeWidth={10} />
				</g>
			);
	}
	return null;
};

// ---------------- generic scene ----------------
type ActorSpec = {o: string; x: number; y?: number; s?: number; v?: any; m?: boolean; e?: any; pose?: any; talk?: number; walk?: [number, number]; held?: string; marks?: any[]};
const heldEl = (h?: string) => (h === 'crate' ? <g transform="translate(0,30) scale(0.85)"><rect x={-50} y={-60} width={100} height={60} rx={6} fill="#C33631" stroke={INK} strokeWidth={4} />{[-30, -10, 10, 30].map((bx) => <rect key={bx} x={bx - 8} y={-95} width={16} height={36} rx={5} fill="#F4F8FC" stroke={INK} strokeWidth={2.5} />)}</g> : h === 'cash' ? <g>{[0, 1, 2].map((k) => <rect key={k} x={-36} y={-20 - k * 10} width={72} height={34} rx={4} fill="#8FBF6A" stroke={INK} strokeWidth={3} />)}</g> : h === 'papers' ? <g transform="rotate(-6)"><rect x={-40} y={-52} width={80} height={104} fill="#F4F1EA" stroke={INK} strokeWidth={3} />{[0, 1, 2, 3].map((k) => <rect key={k} x={-28} y={-36 + k * 18} width={56} height={6} fill="#B8B0A0" />)}</g> : h === 'painting' ? <Painting s={0.55} frame={false} /> : h === 'letter' ? <g transform="scale(0.5)"><Prop k="letter" x={0} y={0} f={0} /></g> : h === 'phone' ? <g><rect x={-26} y={-44} width={52} height={84} rx={8} fill="#222" stroke={INK} strokeWidth={3} /><rect x={-20} y={-36} width={40} height={64} fill="#9FD3F0" /></g> : undefined);

export const ActorFromSpec: React.FC<{a: ActorSpec & {tw?: [number, number]; talks?: number[]; listen?: number[]; enter?: 'l' | 'r'; chg?: {at: number; pose?: any; e?: any; marks?: any[]; v?: any}}; f: number; len: number; abs: number}> = ({a, f, len, abs}) => {
	const line = a.talk !== undefined ? LINES[a.talk] : null;
	// entrance: walk in from off-frame during the first 20 frames
	const ent = a.enter ? clamp(f / 20) : 1;
	const entering = a.enter && ent < 1;
	const enterFrom = a.enter === 'l' ? a.x - 700 : a.x + 700;
	let x = a.walk ? lerp(a.walk[0], a.walk[1], clamp(f / len)) : entering ? lerp(enterFrom, a.x, easeOut(ent)) : a.x;
	const ch = a.chg && f >= a.chg.at ? a.chg : null;
	const pose = ch?.pose ?? a.pose;
	const talkR: any = a.talks ? a.talks.map((k) => [LINES[k].startFrame, LINES[k].endFrame]) : a.tw ?? (line ? [line.startFrame, line.endFrame] : undefined);
	const listenR = a.listen ? a.listen.map((k) => [LINES[k].startFrame, LINES[k].endFrame] as [number, number]) : undefined;
	const walking = !!a.walk || !!entering;
	// v7 squash & stretch: landing after a walk-in, and a small anticipation on pose changes
	let sy = 1;
	if (a.enter && f >= 20 && f < 34) sy = 1 - 0.07 * Math.sin(((f - 20) / 14) * Math.PI) * Math.exp(-(f - 20) / 10);
	if (a.chg && f >= a.chg.at - 4 && f < a.chg.at + 10) {
		const u = f - (a.chg.at - 4);
		sy = u < 4 ? 1 - 0.05 * (u / 4) : 1 + 0.06 * Math.sin(((u - 4) / 10) * Math.PI) * Math.exp(-(u - 4) / 6);
	}
	const fy = (a.y ?? 0) + FEET;
	return (
		<g transform={sy !== 1 ? `translate(${x},${fy}) scale(${2 - sy},${sy}) translate(${-x},${-fy})` : undefined}>
		<Actor
			abs={abs}
			outfit={CAST[a.o]}
			x={x}
			y={(a.y ?? 0) + FEET}
			scale={a.s ?? 1}
			view={walking ? 'side' : ch?.v ?? a.v}
			mirror={a.walk ? a.walk[1] < a.walk[0] : entering ? a.enter === 'r' : a.m}
			expression={ch?.e ?? a.e ?? 'neutral'}
			pose={walking ? 'walking' : pose}
			walkPhase={abs / 3.2}
			held={heldEl(a.held)}
			marks={ch?.marks ?? a.marks}
			talk={talkR}
			listen={listenR}
		/>
		</g>
	);
};

const T2: Record<string, React.FC<TP>> = {};

T2.scene = ({f, len, abs, p}) => {
	const S = SETS[p.set];
	const c0: Cam = {x: p.cam?.[0] ?? 960, y: p.cam?.[1] ?? 540, zoom: p.cam?.[2] ?? 1.2};
	const c1: Cam = p.cam2 ? {x: p.cam2[0], y: p.cam2[1], zoom: p.cam2[2]} : {...c0, zoom: c0.zoom * 1.1};
	const mv: Move = p.mv === 'settle' ? {kind: 'settle'} : p.mv === 'still' ? {kind: 'still'} : p.mv === 'punch' ? {kind: 'punch', at: p.pAt ?? len - 10} : {kind: 'creep'};
	const c = camAt(f, len, c0, c1, mv);
	return (
		<Wrap g={p.g ?? S.g}>
			<Scene cam={c} bg={S.bg}>
				<S.C f={abs} st={p.st} />
				<Layer>
					{(p.props ?? []).map((pr: any, i: number) => (
						<Prop key={i} k={pr.k} x={pr.x} y={pr.y} s={pr.s} f={f} p={pr} />
					))}
					{(p.A ?? []).map((a: ActorSpec, i: number) => (
						<ActorFromSpec key={i} a={a} f={f} len={len} abs={abs} />
					))}
				</Layer>
			</Scene>
			{p.stamp && <StampTag f={f - 3} text={p.stamp} x={p.stampX ?? 1660} />}
			{p.strip && <CornerStrip f={f - 10} text={p.strip} hold={p.stripHold ?? 60} corner={p.corner ?? 'tl'} />}
			{p.slam && (
				<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
					<Slam f={f} at={p.slamAt ?? 6} x={p.slamX ?? 960} y={p.slamY ?? 200} text={p.slam} rot={-5} size={p.slamSize ?? 70} color={p.slamColor ?? PALETTE.red} />
				</svg>
			)}
			{p.title && <TitleOverlay f={f} lines={p.titleLines ?? [{t: "L'ITALIANO CHE"}, {t: 'RUBÒ LA GIOCONDA', accent: true}, {t: 'DAL LOUVRE'}]} />}
		</Wrap>
	);
};

// Skit in any set: A asks, B answers. frame: otsA | otsB | two | closeA | closeB
T2.skit = ({f, len, abs, p}) => {
	const S = SETS[p.set];
	let c: Cam;
	let a: any;
	let b: any;
	switch (p.frame) {
		case 'otsA':
			c = {x: 1060, y: 470, zoom: 1.55};
			b = {v: 'back', x: 700, y: 220, s: 1.55};
			a = {v: '3q', m: true, x: 1220, y: 0};
			break;
		case 'otsB':
			c = {x: 860, y: 470, zoom: 1.55};
			a = {v: 'back', x: 1230, y: 220, s: 1.55};
			b = {v: '3q', x: 700, y: 0};
			break;
		case 'two':
			c = {x: 960, y: 500, zoom: 1.45};
			a = {v: 'side', m: true, x: 1150, y: 0};
			b = {v: 'side', x: 770, y: 0};
			break;
		case 'closeA':
			c = {x: 1160, y: 410, zoom: 2.7};
			a = {v: '3q', m: true, x: 1160, y: 0};
			b = {v: 'side', x: 520, y: 0};
			break;
		default:
			c = {x: 760, y: 410, zoom: 2.7};
			b = {v: '3q', x: 760, y: 0};
			a = {v: 'side', m: true, x: 1400, y: 0};
	}
	let cc = camAt(f, len, c, c, {kind: 'still'});
	if (p.talks) {
		// one long shot, camera slides/pushes toward whoever speaks (no cut)
		const posOf = (w: 'A' | 'B') => (w === 'A' ? a.x : b.x);
		const absNow = abs;
		let tx = c.x;
		let tz = c.zoom;
		for (const t of p.talks as {who: 'A' | 'B'; line: number}[]) {
			const st = LINES[t.line].startFrame - 6;
			const k = easeOut(clamp((absNow - st) / 16));
			tx = lerp(tx, c.x + (posOf(t.who) - c.x) * 0.45, k);
			tz = lerp(tz, c.zoom * (t.line % 2 ? 1.12 : 1.04) * (1 + 0.04 * p.talks.indexOf(t) / p.talks.length), k);
		}
		cc = {x: tx, y: c.y, zoom: tz};
	}
	const tl = (id?: number) => (id !== undefined ? id : undefined);
	const specA: any = {o: p.A, ...a, tw: p.twA, e: p.eA ?? 'concerned', talk: tl(p.who === 'A' ? p.line : p.also?.who === 'A' ? p.also.line : undefined), marks: p.mA, held: p.hA, ...(p.talks ? {talks: p.talks.filter((t: any) => t.who === 'A').map((t: any) => t.line), listen: p.talks.filter((t: any) => t.who === 'B').map((t: any) => t.line)} : {})};
	const specB: any = {o: p.B, ...b, tw: p.twB, e: p.eB ?? 'deadpan', talk: tl(p.who === 'B' ? p.line : p.also?.who === 'B' ? p.also.line : undefined), marks: p.mB, held: p.hB, ...(p.talks ? {talks: p.talks.filter((t: any) => t.who === 'B').map((t: any) => t.line), listen: p.talks.filter((t: any) => t.who === 'A').map((t: any) => t.line)} : {})};
	const els = [<ActorFromSpec key="a" a={specA} f={f} len={len} abs={abs} />, <ActorFromSpec key="b" a={specB} f={f} len={len} abs={abs} />];
	return (
		<Wrap g={p.g ?? S.g}>
			<Scene cam={cc} bg={S.bg}>
				{(p.frame === 'closeA' || p.frame === 'closeB') && !p.talks ? (
					<g style={{filter: 'blur(5px)'}}>
						<S.C f={abs} st={p.st} />
					</g>
				) : (
					<S.C f={abs} st={p.st} />
				)}
				<Layer>{p.frame === 'otsA' ? els : [els[1], els[0]]}</Layer>
			</Scene>
		</Wrap>
	);
};

// ---------------- inserts ----------------
const mixHex = (a: string, b: string, t: number) => {
	const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
	const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
	return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, '0')).join('');
};
const Panel2: React.FC<{children: React.ReactNode; bg?: string; pattern?: any; g?: string; cam?: Cam; cam2?: Cam; f: number; len: number}> = ({children, bg: bg0 = '#2C3E50', pattern = 'panels', g = 'none', cam, cam2, f, len}) => {
	const bg = mixHex(bg0, '#F3E3C0', 0.3);
	const c0 = cam ?? {x: 960, y: 540, zoom: 1.0};
	const c = camAt(f, len, c0, cam2 ?? {...c0, zoom: c0.zoom * 1.1}, {kind: 'creep'});
	return (
		<Wrap g={g}>
			<Scene cam={c} bg={bg}>
				<Layer p={0.8}>
					<Patterned x={-400} y={-400} w={2800} h={1900} fill={bg} pattern={pattern} cell={90} />
					<LightDisc cx={960} cy={500} r={620} o={0.3} />
				</Layer>
				<Layer>{children}</Layer>
			</Scene>
		</Wrap>
	);
};
const Slam: React.FC<{f: number; at: number; x: number; y: number; text: string; rot?: number; size?: number; color?: string}> = ({f, at, x, y, text, rot = -7, size = 90, color = PALETTE.red}) => {
	const st = f - at;
	if (st < 0) return null;
	const w = text.length * size * 0.62 + 60;
	return (
		<g transform={`translate(${x},${y}) rotate(${rot}) scale(${st < 6 ? lerp(1.7, 1, easeOut(st / 6)) : 1})`}>
			<rect x={-w / 2} y={-size * 0.7} width={w} height={size * 1.3} rx={10} fill="rgba(244,241,234,0.85)" stroke={color} strokeWidth={10} />
			<text x={0} y={size * 0.33} textAnchor="middle" fontFamily={CAPS} fontSize={size} fill={color}>
				{text}
			</text>
		</g>
	);
};
const Counter: React.FC<{x: number; y: number; v: string; label?: string; w?: number}> = ({x, y, v, label, w = 520}) => (
	<g transform={`translate(${x},${y})`}>
		<rect x={-w / 2} y={-70} width={w} height={130} rx={12} fill="#1B222B" {...O} />
		<text x={0} y={30} textAnchor="middle" fontFamily={CAPS} fontSize={84} fill={PALETTE.accent}>
			{v}
		</text>
		{label && (
			<text x={0} y={110} textAnchor="middle" fontFamily={CAPS} fontSize={40} fill="#3A2A1A">
				{label}
			</text>
		)}
	</g>
);
const fmt = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// one or two big counters (data as objects on a wall)
T2.counters = ({f, len, p}) => {
	const items: any[] = p.items;
	return (
		<Panel2 f={f} len={len} bg={p.bg ?? '#2C3E50'} pattern={p.pattern ?? 'panels'} g={p.g ?? 'none'}>
			{items.map((it, i) => {
				const v = f < it.at ? 0 : countValue(f - it.at, it.dur ?? 30, it.from ?? 0, it.to);
				const x = items.length === 1 ? 960 : 560 + i * 800;
				return <Counter key={i} x={x} y={480} v={(it.pre ?? '') + (it.dec ? v.toFixed(it.dec).replace('.', ',') : fmt(v)) + (it.suf ?? '')} label={it.label} w={it.w ?? 600} />;
			})}
			{p.slam && <Slam f={f} at={p.slamAt} x={960} y={820} text={p.slam} rot={-4} size={70} color={p.slamColor ?? PALETTE.red} />}
		</Panel2>
	);
};

// threat letter 1910 / Peruggia's letter
T2.letter = ({f, len, p}) => {
	const n = Math.floor(clamp((f - 14) / 20) * (p.sign?.length ?? 0));
	return (
		<Panel2 f={f} len={len} bg="#6E4726" pattern="wood" g="sepia">
			<g transform="translate(960,520) rotate(-3)">
				<rect x={-420} y={-320} width={840} height={620} fill="#F4ECD8" {...O} />
				{p.lines?.map((t: string, i: number) => (
					<text key={i} x={-360} y={-220 + i * 80} fontFamily={HAND} fontWeight={700} fontSize={56} fill="#3A2A20">
						{t.slice(0, Math.max(0, Math.floor(clamp((f - 4 - i * 10) / 14) * t.length)))}
					</text>
				))}
				{p.sign && (
					<text x={200} y={240} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={70} fill="#3A2A20">
						{p.sign.slice(0, n)}
					</text>
				)}
			</g>
			{p.slam && <Slam f={f} at={p.slamAt} x={1380} y={860} text={p.slam} rot={-8} size={70} color={p.slamColor ?? PALETTE.red} />}
		</Panel2>
	);
};

// fingerprint on the glass, magnifier sweeps
T2.print = ({f, len, p}) => {
	const reveal = clamp(f / 30);
	const mx = 860 + Math.sin(f / 12) * 140;
	return (
		<Panel2 f={f} len={len} bg="#1E2A30" pattern="tiles" g="night">
			<rect x={560} y={140} width={800} height={800} fill="#CFE3EA" opacity={0.3} stroke="#E8F4F8" strokeWidth={8} />
			<g transform="translate(960,540)" opacity={reveal}>
				{Array.from({length: 11}).map((_, i) => (
					<ellipse key={i} cx={0} cy={i * 4} rx={30 + i * 22} ry={44 + i * 26} fill="none" stroke="#E8D8B0" strokeWidth={7} strokeDasharray={i % 3 ? '60 14' : '30 10'} />
				))}
			</g>
			{p.label && <Sign x={960} y={1000} text={p.label} w={460} bg="#C9A94A" fg={INK} size={36} />}
			<g transform={`translate(${mx},500)`}>
				<circle r={130} fill="#CFE3EA" opacity={0.25} stroke="#6E4726" strokeWidth={16} />
				<path d="M 90 90 L 220 220" stroke="#6E4726" strokeWidth={34} strokeLinecap="round" />
			</g>
			{p.slam && <Slam f={f} at={p.slamAt} x={1350} y={300} text={p.slam} rot={6} size={64} />}
		</Panel2>
	);
};

// phone book sorted by height (the analogy)
T2.phonebook = ({f, len, p}) => {
	const rows = ['1,58 m  ....  ?', '1,59 m  ....  ?', '1,60 m  ....  ?', '1,61 m  ....  ?', '1,62 m  ....  ?', '1,63 m  ....  ?', '1,64 m  ....  ?'];
	const scroll = f * 3;
	return (
		<Panel2 f={f} len={len} bg="#4A6B6E" pattern="stripes" g="none">
			<rect x={420} y={120} width={1080} height={840} rx={20} fill="#C33631" {...O} />
			<rect x={460} y={150} width={500} height={780} fill="#F4F1EA" {...O} strokeWidth={3} />
			<rect x={960} y={150} width={500} height={780} fill="#EFEAE0" {...O} strokeWidth={3} />
			<text x={710} y={220} textAnchor="middle" fontFamily={CAPS} fontSize={44} fill={INK}>
				ELENCO
			</text>
			<text x={1210} y={220} textAnchor="middle" fontFamily={CAPS} fontSize={36} fill={INK}>
				PER ALTEZZA
			</text>
			<svg x={460} y={260} width={1000} height={640} viewBox={`0 ${scroll % 120} 1000 640`} overflow="hidden">
				{Array.from({length: 24}).map((_, i) => (
					<text key={i} x={i % 2 ? 540 : 40} y={60 + Math.floor(i / 2) * 60} fontFamily={HAND} fontWeight={700} fontSize={46} fill="#3A2A20">
						{rows[Math.floor(i / 2) % rows.length]}
					</text>
				))}
			</svg>
			{p.slam && <Slam f={f} at={p.slamAt} x={960} y={540} text={p.slam} rot={-6} size={80} />}
		</Panel2>
	);
};

// map with route points (light style)
T2.map = ({f, len, p}) => {
	const pts: [number, number, string][] = p.pts;
	const segs = pts.length - 1;
	const t = clamp((f - 6) / (p.dur ?? 40)) * segs;
	const done = Math.floor(t);
	const cur = t - done;
	const path: string[] = [];
	for (let i = 0; i <= Math.min(done, segs - 1); i++) {
		const [x0, y0] = pts[i];
		const [x1, y1] = pts[i + 1];
		const k = i < done ? 1 : cur;
		const N = 20;
		for (let j = 0; j <= N; j++) {
			const u = (j / N) * k;
			path.push(`${lerp(x0, x1, u)},${lerp(y0, y1, u) - Math.sin(Math.PI * u) * 80}`);
		}
	}
	const head = done < segs ? [lerp(pts[done][0], pts[done + 1][0], cur), lerp(pts[done][1], pts[done + 1][1], cur)] : [pts[segs][0], pts[segs][1]];
	const c = camAt(f, len, {x: head[0] * 0.3 + 960 * 0.7, y: head[1] * 0.3 + 540 * 0.7, zoom: 1.15}, {x: head[0] * 0.3 + 960 * 0.7, y: head[1] * 0.3 + 540 * 0.7, zoom: 1.15}, {kind: 'still'});
	return (
		<Wrap g="none">
			<Scene cam={c} bg="#BFD8E8">
				<Layer>
					<rect x={-400} y={-400} width={2800} height={1900} fill="#BFD8E8" />
					{/* France + Italy (stylised) */}
					<path d="M 300 120 L 760 60 L 980 220 L 940 520 L 800 760 L 420 780 L 260 560 L 220 300 Z" fill="#E8DCC0" {...O} />
					<path d="M 980 260 L 1160 240 L 1240 330 L 1300 470 L 1420 600 L 1560 700 L 1600 760 L 1540 800 L 1480 760 L 1430 820 L 1380 790 L 1400 720 L 1320 640 L 1220 560 L 1120 470 L 1030 380 Z" fill="#2E8B57" {...O} />
					<text x={560} y={420} textAnchor="middle" fontFamily={CAPS} fontSize={48} fill={INK}>
						FRANCIA
					</text>
					<text x={1300} y={420} textAnchor="middle" fontFamily={CAPS} fontSize={44} fill="#F4F1EA">
						ITALIA
					</text>
					{path.length > 1 && <polyline points={path.join(' ')} fill="none" stroke="#fff" strokeWidth={9} strokeDasharray="20 12" strokeLinecap="round" />}
					{pts.map(([x, y, name], i) => {
						const shown = i <= done + (cur > 0.95 ? 1 : 0);
						return shown ? (
							<g key={i}>
								<circle cx={x} cy={y} r={14} fill={PALETTE.red} {...O} strokeWidth={3} />
								<text x={x + 24} y={y - 18} fontFamily={CAPS} fontSize={34} fill={INK}>
									{name}
								</text>
							</g>
						) : null;
					})}
					{p.icon === 'train' && (
						<g transform={`translate(${head[0]},${head[1] - 40})`}>
							<rect x={-50} y={-30} width={100} height={50} rx={8} fill="#2C3E50" {...O} strokeWidth={3} />
							<circle cx={-24} cy={24} r={12} fill="#111" />
							<circle cx={24} cy={24} r={12} fill="#111" />
						</g>
					)}
					{p.icon === 'painting' && (
						<g transform={`translate(${head[0]},${head[1] - 70})`}>
							<Painting s={0.3} />
						</g>
					)}
				</Layer>
			</Scene>
			{p.stamp && <StampTag f={f - 3} text={p.stamp} x={1660} />}
		</Wrap>
	);
};

// six identical copies slide in (the legend)
T2.copies = ({f, len, p}) => (
	<Panel2 f={f} len={len} bg="#3A3448" pattern="dots" g="night">
		{Array.from({length: 6}).map((_, i) => {
			const at = [0, 6, 10, 13, 15, 17][i];
			if (f < at) return null;
			const d = easeOut((f - at) / 6);
			return (
				<g key={i} transform={`translate(${lerp(2400, 210 + i * 300, d)},470)`}>
					<Painting s={1.15} />
				</g>
			);
		})}
		{p.slam && <Slam f={f} at={p.slamAt} x={960} y={860} text={p.slam} rot={-6} size={80} />}
	</Panel2>
);

// balance scale: hero vs thief
T2.scale = ({f, len, p}) => {
	const tilt = p.side === 'L' ? -8 : p.side === 'R' ? 8 : 0;
	const a = easeOut(clamp(f / 20)) * tilt;
	const items: string[] = p.items ?? [];
	return (
		<Panel2 f={f} len={len} bg="#5A4A38" pattern="stone" g="sepia">
			<rect x={940} y={360} width={40} height={560} fill="#B8922E" {...O} />
			<rect x={800} y={900} width={320} height={40} fill="#8A6A2A" {...O} />
			<g transform={`rotate(${a},960,360)`}>
				<rect x={460} y={350} width={1000} height={24} fill="#C9A94A" {...O} />
				{[520, 1400].map((x, i) => (
					<g key={x}>
						<path d={`M ${x} 374 L ${x - 120} 640 M ${x} 374 L ${x + 120} 640`} stroke={INK} strokeWidth={4} />
						<path d={`M ${x - 160} 640 Q ${x} 720 ${x + 160} 640 Z`} fill="#C9A94A" {...O} />
						<text x={x} y={600} textAnchor="middle" fontFamily={CAPS} fontSize={40} fill="#F4F1EA">
							{i === 0 ? p.left : p.right}
						</text>
					</g>
				))}
			</g>
			{items.map((t, i) => {
				const at = (p.ats ?? [])[i] ?? i * 12;
				if (f < at) return null;
				const d = at < 0 ? 1 : easeIn(clamp((f - at) / 7));
				const x = p.side === 'L' ? 520 : 1400;
				return (
					<g key={i} transform={`translate(${x + (i - 1) * 40},${lerp(-100, 560 - i * 50, d)})`}>
						<rect x={-130} y={-24} width={260} height={48} rx={6} fill="#F4F1EA" {...O} strokeWidth={3} />
						<text x={0} y={12} textAnchor="middle" fontFamily={CAPS} fontSize={28} fill={INK}>
							{t}
						</text>
					</g>
				);
			})}
		</Panel2>
	);
};

// long queue of tourists outside the pyramid
T2.queue = ({f, len, abs}) => {
	const c = camAt(f, len, {x: 600, y: 540, zoom: 1.05}, {x: 1300, y: 540, zoom: 1.05}, {kind: 'creep'});
	const outs = [CAST.TO, CAST.M, CAST.D, CAST.R, CAST.V2, CAST.TO, CAST.V4];
	return (
		<Wrap g="day">
			<Scene cam={c} bg="#BFD8E8">
				<TicketBack f={abs} />
				<Layer>
					{Array.from({length: 22}).map((_, i) => (
						<Actor key={i} abs={abs + i * 5} outfit={outs[i % outs.length]} view="side" mirror x={-300 + i * 130} y={FEET + (i % 2) * 30} scale={0.62} expression={i % 3 ? 'neutral' : 'happy'} pose={i % 4 === 0 ? 'holding' : 'idle'} held={heldEl('phone')} shadow={0.3} />
					))}
				</Layer>
			</Scene>
		</Wrap>
	);
};

// top-down 1997-style city insert
T2.topdown = ({f, len}) => {
	const c = camAt(f, len, {x: 960, y: 540, zoom: 1.0}, {x: 1060, y: 540, zoom: 1.12}, {kind: 'creep'});
	return (
		<Wrap g="none">
			<Scene cam={c} bg="#4A4A4A">
				<Layer>
					<TopDown f={f} />
				</Layer>
			</Scene>
		</Wrap>
	);
};

// video player with a views counter
T2.views = ({f, len, p}) => {
	const v = f < (p.at ?? 6) ? 0 : countValue(f - (p.at ?? 6), p.dur ?? 34, 0, p.to);
	return (
		<Panel2 f={f} len={len} bg="#1A1A22" pattern="panels" g="none">
			<rect x={360} y={140} width={1200} height={680} rx={16} fill="#0E0E12" {...O} strokeWidth={6} />
			<rect x={380} y={160} width={1160} height={560} fill="#2A2040" />
			<path d="M 880 360 L 880 520 L 1020 440 Z" fill="#F4F1EA" />
			<rect x={380} y={740} width={1160 * clamp(f / len)} height={14} fill={PALETTE.red} />
			<g transform="translate(960,930)">
				<rect x={-380} y={-56} width={760} height={110} rx={12} fill="#1B222B" {...O} />
				<text x={0} y={22} textAnchor="middle" fontFamily={CAPS} fontSize={62} fill={PALETTE.accent}>
					{fmt(v)} {p.label ?? 'VISUALIZZAZIONI'}
				</text>
			</g>
		</Panel2>
	);
};

// three release dates crossed out one after another
T2.delays = ({f, len, p}) => {
	const dates: [string, number][] = p.dates;
	return (
		<Panel2 f={f} len={len} bg="#2C3E50" pattern="panels" g="none">
			{dates.map(([d, at], i) => {
				const shown = f >= at;
				const crossed = i < dates.length - 1 && f >= (dates[i + 1]?.[1] ?? 9999) - 4;
				if (!shown) return null;
				const x = 420 + i * 540;
				return (
					<g key={i} transform={`translate(${x},500) scale(${f - at < 6 ? lerp(1.4, 1, easeOut((f - at) / 6)) : 1})`}>
						<rect x={-220} y={-150} width={440} height={300} rx={14} fill="#F4F1EA" {...O} />
						<rect x={-220} y={-150} width={440} height={70} fill={i === dates.length - 1 ? PALETTE.accentBody : PALETTE.red} {...O} />
						<text x={0} y={50} textAnchor="middle" fontFamily={CAPS} fontSize={64} fill={INK}>
							{d}
						</text>
						{crossed && <path d="M -200 -120 L 200 130 M 200 -120 L -200 130" stroke={PALETTE.red} strokeWidth={16} strokeLinecap="round" />}
					</g>
				);
			})}
		</Panel2>
	);
};

// pizza split: who takes a slice of the price
T2.pizzaSplit = ({f, len, p}) => {
	const parts: [string, string, number][] = p.parts ?? [
		['SONY', '#2C4A7A', 10],
		['MICROSOFT', '#3E8A4A', 22],
		['NEGOZI', '#C9A94A', 34],
		['ROCKSTAR', PALETTE.accentBody, 46],
	];
	const n = parts.length;
	return (
		<Panel2 f={f} len={len} bg="#7A4E2E" pattern="checker" g="none">
			<g transform="translate(960,560)">
				<circle r={360} fill="#E8C070" {...O} />
				{parts.map(([lab, c, at], i) => {
					const a0 = (i / n) * Math.PI * 2 - Math.PI / 2;
					const a1 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2;
					const out = f >= at ? easeOut((f - at) / 8) * 60 : 0;
					const am = (a0 + a1) / 2;
					const dx = Math.cos(am) * out;
					const dy = Math.sin(am) * out;
					return (
						<g key={i} transform={`translate(${dx},${dy})`}>
							<path d={`M 0 0 L ${Math.cos(a0) * 320} ${Math.sin(a0) * 320} A 320 320 0 0 1 ${Math.cos(a1) * 320} ${Math.sin(a1) * 320} Z`} fill={f >= at ? c : '#D84A2A'} {...O} />
							{f >= at && (
								<text x={Math.cos(am) * 190} y={Math.sin(am) * 190 + 12} textAnchor="middle" fontFamily={CAPS} fontSize={34} fill="#F4F1EA">
									{lab}
								</text>
							)}
						</g>
					);
				})}
			</g>
			{p.slam && <Slam f={f} at={p.slamAt} x={1560} y={160} text={p.slam} rot={6} size={56} />}
		</Panel2>
	);
};

T2.fridge = ({f, len, p}) => {
	const c = camAt(f, len, {x: 960, y: 540, zoom: 1.0}, {x: 960, y: 540, zoom: 1.1}, {kind: 'creep'});
	const open = p.openAt !== undefined ? easeOut(clamp((f - p.openAt) / 10)) : 0;
	return (
		<Wrap g="none">
			<Scene cam={c} bg="#E8D8C0">
				<Layer>
					<FridgeInsert f={f} open={open} painted={!!p.painted} />
				</Layer>
			</Scene>
		</Wrap>
	);
};

export const TEMPLATES2: Record<string, React.FC<TP>> = {...TEMPLATES, ...T2};
