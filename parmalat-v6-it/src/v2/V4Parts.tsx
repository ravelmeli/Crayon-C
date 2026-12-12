import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Cam, camAt, Layer, Scene} from '../camera/Camera';
import {INK, PALETTE} from '../rig/outfits';
import {CAPS, HAND} from '../ui/Fonts';
import {clamp, easeOut, lerp} from '../lib';
import {Calendar, Frame, Lamp, LightDisc, OUTLINE as O, Patterned, Plant, Sign} from '../sets/prims';
import {FLOOR, StageBack} from '../sets/Sets';
import {Carton} from '../sets/Sets5';
import {ActorFromSpec, SETS, TEMPLATES2} from '../scenes/Tpl2';
import {Wrap} from '../scenes/Tpl';
import {countValue} from '../ui/Cards';

type TP = {f: number; len: number; abs: number; p: any};
const fmt = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// =====================================================================
// small props
// =====================================================================
export const Crate: React.FC<{x: number; y: number; s?: number; c?: string; label?: string; eyes?: 'open' | 'sleep'; f?: number}> = ({x, y, s = 1, c = '#C33631', label = 'LATTE', eyes, f = 0}) => (
	<g transform={`translate(${x},${y}) scale(${s})`}>
		{[-36, -12, 12, 36].map((bx) => (
			<g key={bx}>
				<rect x={bx - 9} y={-92} width={18} height={40} rx={5} fill="#F4F8FC" stroke={INK} strokeWidth={2.5} />
				<rect x={bx - 6} y={-100} width={12} height={10} fill="#2C5AA8" stroke={INK} strokeWidth={2} />
			</g>
		))}
		<rect x={-55} y={-62} width={110} height={62} rx={6} fill={c} {...O} />
		<rect x={-40} y={-48} width={80} height={22} rx={3} fill="#F4F1EA" stroke={INK} strokeWidth={2} />
		<text x={0} y={-31} textAnchor="middle" fontFamily={CAPS} fontSize={16} fill={INK}>{label}</text>
		{eyes === 'open' && [-14, 14].map((ex) => <circle key={ex} cx={ex} cy={-12} r={5} fill={INK} />)}
		{eyes === 'sleep' && (
			<g>
				{[-14, 14].map((ex) => <path key={ex} d={`M ${ex - 6} -12 Q ${ex} -8 ${ex + 6} -12`} stroke={INK} strokeWidth={3} fill="none" />)}
				<text x={50 + Math.sin(f / 10) * 4} y={-80 - ((f / 2) % 20)} fontFamily={CAPS} fontSize={22} fill={INK} opacity={0.8}>z</text>
				<text x={66 + Math.sin(f / 12) * 4} y={-104 - ((f / 2) % 20)} fontFamily={CAPS} fontSize={28} fill={INK} opacity={0.6}>Z</text>
			</g>
		)}
	</g>
);
const Bunting: React.FC<{x1: number; x2: number; y: number}> = ({x1, x2, y}) => {
	const n = Math.floor((x2 - x1) / 60);
	const cols = ['#C33631', '#F2C744', '#2E8B57', '#2C5AA8', '#E04A8A'];
	return (
		<g>
			<path d={`M ${x1} ${y} Q ${(x1 + x2) / 2} ${y + 50} ${x2} ${y}`} stroke={INK} strokeWidth={3} fill="none" />
			{Array.from({length: n}).map((_, i) => {
				const t = (i + 0.5) / n;
				const px = lerp(x1, x2, t);
				const py = y + 50 * 4 * t * (1 - t) * 0.5 * 2;
				return <path key={i} d={`M ${px - 22} ${py} L ${px + 22} ${py} L ${px} ${py + 40} Z`} fill={cols[i % 5]} stroke={INK} strokeWidth={2.5} />;
			})}
		</g>
	);
};
const Cabinet: React.FC<{x: number; label: string; face?: boolean}> = ({x, label, face}) => (
	<g transform={`translate(${x},${FLOOR})`}>
		<rect x={-70} y={-300} width={140} height={300} fill="#C9B48A" {...O} />
		{[0, 1, 2].map((k) => (
			<g key={k}>
				<rect x={-58} y={-288 + k * 96} width={116} height={84} fill="#D8C49A" stroke={INK} strokeWidth={3} />
				<rect x={-18} y={-250 + k * 96} width={36} height={10} rx={4} fill="#8A7A5A" />
			</g>
		))}
		<rect x={-55} y={-330} width={110} height={30} fill="#F4F1EA" stroke={INK} strokeWidth={3} />
		<text x={0} y={-308} textAnchor="middle" fontFamily={CAPS} fontSize={18} fill={INK}>{label}</text>
		{face && [-18, 18].map((ex) => <circle key={ex} cx={ex} cy={-262} r={6} fill={INK} />)}
	</g>
);
const Poster: React.FC<{x: number; y: number; w: number; h: number; bg: string; title: string; sub?: string; fg?: string}> = ({x, y, w, h, bg, title, sub, fg = '#fff'}) => (
	<g transform={`translate(${x},${y}) rotate(-2)`}>
		<rect x={-w / 2 + 6} y={-h / 2 + 8} width={w} height={h} fill="rgba(0,0,0,0.2)" />
		<rect x={-w / 2} y={-h / 2} width={w} height={h} fill={bg} {...O} />
		<text x={0} y={-h / 2 + 52} textAnchor="middle" fontFamily={CAPS} fontSize={40} fill={fg}>{title}</text>
		{sub && <text x={0} y={-h / 2 + 92} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={28} fill={fg}>{sub}</text>}
		<g transform={`translate(0,${h / 2 - 70}) scale(0.9)`}>
			<Carton x={0} y={0} s={0.55} />
		</g>
	</g>
);

// =====================================================================
// set dressing: wrap existing sets with prop-dense, labelled extra layers
// =====================================================================
const DRESS: Record<string, (f: number) => React.ReactNode> = {
	bank: (f) => (
		<>
			<Calendar x={330} y={110} top="DIC" big="2003" w={150} />
			<Cabinet x={1640} label="REVISORI" />
			<Plant x={250} y={FLOOR} s={1.1} sway={Math.sin(f / 30) * 2} />
			<Frame x={1420} y={120} w={170} h={130} art="chart" c="#E8E2D4" />
		</>
	),
	dairy: (f) => (
		<>
			<Poster x={480} y={250} w={260} h={330} bg="#2C5AA8" title="PARMALAT" sub="latte fresco" />
			<Frame x={1430} y={110} w={150} h={180} art="chart" c="#E8E2D4" />
			<Lamp x={700} y={150} floor={FLOOR + 20} />
			<Lamp x={1260} y={150} floor={FLOOR + 20} />
			{[0, 1, 2].map((k) => <Crate key={k} x={1560 + (k % 2) * 30} y={FLOOR - k * 64} c={['#C33631', '#2E8B57', '#F2A13A'][k]} eyes={k === 2 ? 'sleep' : undefined} f={f} />)}
			<Crate x={380} y={FLOOR} c="#2E8B57" />
		</>
	),
	office: (f) => (
		<>
			<Plant x={300} y={FLOOR} s={1.1} sway={Math.sin(f / 30) * 2} />
			<Cabinet x={1660} label="BILANCI" face />
			<Frame x={330} y={150} w={150} h={180} art="portrait" c="#C9B48A" />
		</>
	),
	branch: (f) => (
		<>
			<Poster x={1600} y={230} w={250} h={320} bg="#2E5A3A" title="OBBLIGAZIONI" sub="sicure come il latte" />
			<Plant x={260} y={FLOOR} s={1.1} sway={Math.sin(f / 30) * 2} />
			<Calendar x={360} y={110} top="NOV" big="2003" w={130} />
		</>
	),
	collecchio: () => (
		<>
			<Bunting x1={-100} x2={820} y={330} />
			<Bunting x1={1100} x2={2000} y={330} />
		</>
	),
	deli: () => (
		<>
			{[380, 1540].map((x) => (
				<g key={x}>
					<ellipse cx={x} cy={FLOOR - 60} rx={70} ry={30} fill="#F2C744" {...O} />
					<rect x={x - 70} y={FLOOR - 60} width={140} height={50} fill="#E8B830" {...O} />
					<ellipse cx={x} cy={FLOOR - 10} rx={70} ry={30} fill="#E8B830" {...O} />
				</g>
			))}
			<Sign x={1540} y={FLOOR - 140} text="PARMIGIANO" w={200} bg="#7A2E3A" size={22} />
		</>
	),
};
for (const k of Object.keys(DRESS)) {
	const S = SETS[k];
	if (!S) continue;
	const Orig = S.C;
	SETS[k] = {...S, C: ({f, st}) => (
		<>
			<Orig f={f} st={st} />
			<Layer p={0.8}>{DRESS[k](f)}</Layer>
		</>
	)};
}
SETS.stageP = {bg: '#0A0C18', g: 'night', C: ({f}) => <StageBack f={f} screen={<text x={960} y={340} textAnchor="middle" fontFamily={CAPS} fontSize={110} fill="#FFFFFF">PARMALAT</text>} />};

// =====================================================================
// in-world numbers
// =====================================================================
// hanging price tag on a string (in world)
export const HangTag: React.FC<{x: number; y: number; text: string; sub?: string; swing?: number; c?: string}> = ({x, y, text, sub, swing = 0, c = '#F4F1EA'}) => (
	<g transform={`translate(${x},${y}) rotate(${swing})`}>
		<path d="M 0 -120 L 0 0" stroke={INK} strokeWidth={3} />
		<g transform="translate(0,0)">
			<path d="M -150 20 L 110 20 L 160 70 L 110 120 L -150 120 Z" fill={c} {...O} strokeWidth={5} />
			<circle cx={120} cy={70} r={10} fill="#fff" stroke={INK} strokeWidth={3} />
			<text x={-20} y={88} textAnchor="middle" fontFamily={CAPS} fontSize={58} fill={PALETTE.red}>{text}</text>
			{sub && <text x={-20} y={150} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={32} fill="#fff" stroke="#000" strokeWidth={0.8}>{sub}</text>}
		</g>
	</g>
);

// cracked carton on a supermarket shelf with a swinging price tag that counts up
const TagCarton: React.FC<TP> = ({f, len, p}) => {
	const c0: Cam = {x: 960, y: 480, zoom: 1.15};
	const c = camAt(f, len, c0, {x: 960, y: 470, zoom: 1.28}, {kind: 'creep'});
	const v = f < p.at ? 0 : countValue(f - p.at, p.dur ?? 24, 0, p.to);
	const swing = 10 * Math.exp(-Math.max(0, f - p.at) / 16) * Math.cos(Math.max(0, f - p.at) / 3);
	return (
		<Wrap g="none">
			<Scene cam={c} bg="#1E3A6E">
				<Layer p={0.7}>
					<rect x={-400} y={-400} width={2800} height={1500} fill="#1E3A6E" />
					{[200, 470].map((y) => (
						<g key={y}>
							<rect x={-400} y={y} width={2800} height={24} fill="#C9CFD6" {...O} />
							{Array.from({length: 22}).map((_, i) => <Carton key={i} x={-300 + i * 130} y={y - 6} s={0.45} />)}
						</g>
					))}
				</Layer>
				<Layer>
					<rect x={-400} y={FLOOR} width={2800} height={600} fill="#2A2F3A" />
					<LightDisc cx={960} cy={520} r={420} color="#FFE8B0" o={0.4} />
					<Carton x={960} y={FLOOR} s={2.3} />
					<path d="M 960 220 L 930 330 L 985 410 L 935 520 L 975 610 L 950 690" stroke={INK} strokeWidth={10} fill="none" strokeLinejoin="round" />
					{Array.from({length: 8}).map((_, i) => {
						const ph = ((f / 40 + i / 8) % 1);
						return <rect key={i} x={950 + Math.sin(i * 2.1) * 60 + ph * 40} y={560 + ph * 140} width={54} height={26} rx={3} fill="#8FBF6A" stroke={INK} strokeWidth={2.5} transform={`rotate(${i * 40 + f * 3},${975},${573 + ph * 140})`} opacity={1 - ph} />;
					})}
					<HangTag x={1360} y={300} text={(p.pre ?? '€') + fmt(v) + (p.suf ?? ' MLD')} sub={p.label} swing={swing} />
				</Layer>
			</Scene>
		</Wrap>
	);
};

// crowd queue at the bank branch, with a sign that counts
const Queue: React.FC<TP> = ({f, len, abs, p}) => {
	const c = p.close ? camAt(f, len, {x: 1600, y: 330, zoom: 2.0}, {x: 1640, y: 320, zoom: 2.25}, {kind: 'creep'}) : camAt(f, len, {x: 900, y: 460, zoom: 1.08}, {x: 1040, y: 450, zoom: 1.18}, {kind: 'creep'});
	const S = SETS.branch;
	const who = ['PE', 'SV', 'M', 'V1', 'V2', 'V3', 'V4', 'V5', 'PE', 'SV', 'M'];
	const v = p.to ? (f < p.at ? p.from ?? 0 : countValue(f - p.at, p.dur ?? 22, p.from ?? 0, p.to)) : 0;
	return (
		<Wrap g="day">
			<Scene cam={c} bg={S.bg}>
				<S.C f={abs} />
				<Layer>
					{who.map((o, i) => (
						<ActorFromSpec key={i} a={{o, x: 330 + i * 125, v: 'side', e: p.e ?? (i % 3 ? 'neutral' : 'happy'), s: 0.95, y: (i % 2) * 8}} f={f} len={len} abs={abs + i * 7} />
					))}
					<g transform="translate(1720,0)">
						<rect x={-6} y={300} width={12} height={FLOOR - 300} fill="#5A5A5A" />
						<rect x={-200} y={180} width={400} height={150} rx={10} fill="#F4F1EA" {...O} strokeWidth={5} />
						<text x={0} y={262} textAnchor="middle" fontFamily={CAPS} fontSize={64} fill={PALETTE.red}>{p.to ? (p.pre ?? '') + fmt(v) : '?'}</text>
						<text x={0} y={310} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={30} fill={INK}>{p.label}</text>
					</g>
				</Layer>
			</Scene>
		</Wrap>
	);
};

// stylised map of northern Italy with Collecchio and milk-truck routes
const ITALY = 'M 520 120 L 760 90 L 980 110 L 1150 160 L 1180 230 L 1080 270 L 1010 330 L 1060 420 L 1150 520 L 1260 610 L 1380 700 L 1460 760 L 1420 800 L 1330 760 L 1290 820 L 1230 900 L 1180 860 L 1200 780 L 1120 700 L 1000 620 L 900 520 L 820 420 L 760 330 L 650 300 L 560 250 Z';
const CITIES: Record<string, [number, number]> = {Collecchio: [905, 300], Milano: [780, 210], Torino: [600, 250], Venezia: [1060, 200], Roma: [1080, 600], Napoli: [1250, 720], Bologna: [980, 330]};
const MapItaly: React.FC<TP> = ({f, len, p}) => {
	const c = camAt(f, len, {x: p.cx ?? 905, y: p.cy ?? 330, zoom: p.z0 ?? 2.0}, {x: p.cx2 ?? p.cx ?? 905, y: p.cy2 ?? p.cy ?? 330, zoom: p.z1 ?? 2.3}, {kind: 'creep'});
	const pin = easeOut(clamp((f - (p.pinAt ?? 6)) / 8));
	const routes: string[] = p.routes ?? [];
	return (
		<Wrap g="none">
			<Scene cam={c} bg="#7FB4D8">
				<Layer>
					<rect x={-800} y={-600} width={3500} height={2300} fill="#7FB4D8" />
					{Array.from({length: 18}).map((_, i) => <path key={i} d={`M ${-400 + i * 180} ${900 + (i % 3) * 40} q 30 -14 60 0 t 60 0`} stroke="#A8D0EA" strokeWidth={5} fill="none" />)}
					<path d={ITALY} fill="#F2E3B8" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
					<path d="M 560 130 L 1150 165" stroke="#C9B48A" strokeWidth={30} strokeLinecap="round" opacity={0.5} />
					{routes.map((r, i) => {
						const [x0, y0] = CITIES.Collecchio;
						const [x1, y1] = CITIES[r];
						const t = clamp((f - (p.routeAt ?? 10) - i * 8) / 30);
						const tx = lerp(x0, x1, t);
						const ty = lerp(y0, y1, t);
						return (
							<g key={r}>
								<path d={`M ${x0} ${y0} L ${tx} ${ty}`} stroke={PALETTE.red} strokeWidth={5} strokeDasharray="14 10" />
								{t > 0 && (
									<g transform={`translate(${tx},${ty}) scale(0.5)`}>
										<rect x={-40} y={-30} width={60} height={40} fill="#F4F8FC" stroke={INK} strokeWidth={4} />
										<rect x={20} y={-20} width={26} height={30} fill="#2C5AA8" stroke={INK} strokeWidth={4} />
										<circle cx={-24} cy={14} r={9} fill={INK} />
										<circle cx={30} cy={14} r={9} fill={INK} />
									</g>
								)}
								{t >= 1 && <text x={x1} y={y1 - 22} textAnchor="middle" fontFamily={CAPS} fontSize={26} fill={INK}>{r.toUpperCase()}</text>}
							</g>
						);
					})}
					<g transform={`translate(${CITIES.Collecchio[0]},${CITIES.Collecchio[1]}) scale(${pin})`}>
						<path d="M 0 0 C -24 -30 -24 -60 0 -64 C 24 -60 24 -30 0 0 Z" fill={PALETTE.red} stroke={INK} strokeWidth={4} />
						<circle cx={0} cy={-42} r={9} fill="#fff" />
					</g>
					<text x={CITIES.Collecchio[0] + 30} y={CITIES.Collecchio[1] + 8} fontFamily={CAPS} fontSize={30} fill={INK} opacity={pin}>COLLECCHIO</text>
					<text x={CITIES.Collecchio[0] + 30} y={CITIES.Collecchio[1] + 38} fontFamily={HAND} fontWeight={700} fontSize={24} fill="#5A4A3A" opacity={pin}>vicino a Parma</text>
				</Layer>
			</Scene>
		</Wrap>
	);
};

// top-down desk: a fax page slides in next to coffee, pen and folders
const TopDesk: React.FC<TP> = ({f, len, p}) => {
	const c = camAt(f, len, {x: 960, y: 540, zoom: 1.0}, {x: 980, y: 520, zoom: 1.12}, {kind: 'creep'});
	const slide = easeOut(clamp((f - 6) / 22));
	return (
		<Wrap g="none">
			<Scene cam={c} bg="#7A4A2A">
				<Layer>
					<Patterned x={-400} y={-400} w={2800} h={1900} fill="#9A6236" pattern="wood" cell={90} />
					<g transform="translate(330,250) rotate(-8)">
						<rect x={-150} y={-110} width={300} height={220} fill="#E8C060" {...O} />
						<rect x={-150} y={-110} width={120} height={30} fill="#E8C060" {...O} />
						<text x={0} y={20} textAnchor="middle" fontFamily={CAPS} fontSize={34} fill={INK}>PARMALAT</text>
						<text x={0} y={60} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={26} fill={INK}>bilancio 2002</text>
					</g>
					<g transform="translate(1600,260)">
						<circle r={90} fill="#F4F1EA" {...O} />
						<circle r={66} fill="#5A3A22" />
						<path d="M 90 -10 q 50 0 40 40 q -10 30 -40 20" stroke={INK} strokeWidth={8} fill="none" />
					</g>
					<rect x={1450} y={760} width={300} height={22} rx={10} fill="#2C5AA8" stroke={INK} strokeWidth={3} transform="rotate(-20,1600,770)" />
					<g transform={`translate(${lerp(1300, 960, slide)},${lerp(-300, 560, slide)}) rotate(${lerp(-30, 4, slide)})`}>
						<rect x={-300} y={-380} width={600} height={760} fill="#F8F6EE" {...O} strokeWidth={5} />
						<text x={-250} y={-300} fontFamily={CAPS} fontSize={38} fill={INK}>FAX</text>
						<text x={-250} y={-240} fontFamily={HAND} fontWeight={700} fontSize={34} fill={INK}>{p.from ?? 'Bank of America, New York'}</text>
						<text x={-250} y={-190} fontFamily={HAND} fontWeight={700} fontSize={34} fill={INK}>{p.to ?? 'Ai revisori di Parmalat'}</text>
						{[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={-250} y={-120 + k * 50} width={k === 5 ? 260 : 500} height={14} fill="#B8B0A0" />)}
						<text x={-250} y={230} fontFamily={HAND} fontWeight={700} fontSize={40} fill={PALETTE.red}>{f > (p.redAt ?? 999) ? p.red : ''}</text>
					</g>
				</Layer>
			</Scene>
		</Wrap>
	);
};

// brand as a star: carton on a pedestal under a spotlight on stage
const StageCarton: React.FC<TP> = ({f, len, abs, p}) => {
	const c = camAt(f, len, {x: 960, y: 500, zoom: 1.15}, {x: 960, y: 480, zoom: 1.3}, {kind: 'creep'});
	const S = SETS.stageP;
	return (
		<Wrap g="night">
			<Scene cam={c} bg={S.bg}>
				<S.C f={abs} />
				<Layer>
					<path d="M 900 -100 L 760 700 L 1160 700 L 1020 -100 Z" fill="#FFF2C8" opacity={0.22} />
					<LightDisc cx={960} cy={560} r={300} color="#FFE8B0" o={0.45} />
					<rect x={880} y={560} width={160} height={130} fill="#C9A94A" {...O} />
					<Carton x={960} y={560} s={1.4} />
					{[0, 1, 2, 3, 4, 5].map((k) => {
						const a = f / 10 + k;
						return <path key={k} d={`M ${960 + Math.cos(a) * 200} ${380 + Math.sin(a) * 120} l 8 18 l 18 8 l -18 8 l -8 18 l -8 -18 l -18 -8 l 18 -8 Z`} fill="#F2C744" opacity={0.8} />;
					})}
					<ActorFromSpec a={{o: p.who ?? 'TZ', x: 1350, e: 'happy', pose: 'pointing', v: '3q', m: true}} f={f} len={len} abs={abs} />
				</Layer>
			</Scene>
		</Wrap>
	);
};

Object.assign(TEMPLATES2, {tagCarton: TagCarton, queue: Queue, mapItaly: MapItaly, topDesk: TopDesk, stageCarton: StageCarton});

// =====================================================================
// HUD: swinging story tag (top-left), like the reference's wealth tag
// =====================================================================
export const StoryTag: React.FC<{text: string; label: string; since: number; opacity: number}> = ({text, label, since, opacity}) => {
	const swing = 9 * Math.exp(-since / 18) * Math.cos(since / 3.2);
	return (
		<svg width={420} height={240} style={{position: 'absolute', left: 30, top: 0, opacity}}>
			<g transform={`translate(110,0) rotate(${swing})`}>
				<path d="M 0 0 L 0 60" stroke={INK} strokeWidth={3} />
				<g transform="translate(-90,60)">
					<path d="M 0 10 L 200 10 L 240 50 L 200 90 L 0 90 Z" fill="#F4F1EA" {...O} strokeWidth={4} />
					<circle cx={212} cy={50} r={8} fill="#fff" stroke={INK} strokeWidth={3} />
					<text x={100} y={44} textAnchor="middle" fontFamily={CAPS} fontSize={22} fill="#5A4A3A">{label}</text>
					<text x={100} y={80} textAnchor="middle" fontFamily={CAPS} fontSize={38} fill={PALETTE.red}>{text}</text>
				</g>
			</g>
		</svg>
	);
};

// neon title for the 3D aisle
export const NeonTitle: React.FC<{f: number; lines: {t: string; accent?: boolean}[]}> = ({f, lines}) => (
	<AbsoluteFill style={{justifyContent: 'center', paddingLeft: 120, flexDirection: 'column'}}>
		{lines.map((l, i) => {
			const t = easeOut(clamp((f - i * 9) / 6));
			const flicker = f - i * 9 < 10 && Math.floor((f - i * 9) / 2) % 2 === 0 ? 0.35 : 1;
			const col = l.accent ? '#FF5A7A' : '#9FF0FF';
			return (
				<div key={i} style={{fontFamily: CAPS, fontSize: l.accent ? 150 : 96, lineHeight: 1.05, color: '#FFFFFF', opacity: t * flicker, textShadow: `0 0 8px ${col}, 0 0 22px ${col}, 0 0 48px ${col}, 0 6px 0 rgba(0,0,0,0.5)`}}>{l.t}</div>
			);
		})}
	</AbsoluteFill>
);
