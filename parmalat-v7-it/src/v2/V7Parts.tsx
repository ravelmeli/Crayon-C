import React from 'react';
import {Cam, camAt, Layer, Scene} from '../camera/Camera';
import {INK, PALETTE} from '../rig/outfits';
import {clamp, easeInOut, easeOut, lerp} from '../lib';
import {FLOOR, OfficeBack} from '../sets/Sets';
import {OUTLINE as O, Patterned, Window} from '../sets/prims';
import {CAPS, HAND} from '../ui/Fonts';
import {countValue} from '../ui/Cards';
import {CAST, SETS, TEMPLATES2} from '../scenes/Tpl2';
import {Wrap} from '../scenes/Tpl';
import {Character} from '../rig/Character';

type TP = {f: number; len: number; abs: number; p: any};
const fmt = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// =====================================================================
// 1) built nights: night window, banker lamps with light pools (instead of a flat blue filter)
// =====================================================================
export const BankerLamp: React.FC<{x: number; y: number; s?: number; glow?: number}> = ({x, y, s = 1, glow = 1}) => (
	<g>
		<circle cx={x} cy={y + 30} r={420 * s} fill="url(#v7-pool)" opacity={glow} style={{mixBlendMode: 'screen'}} />
		<g transform={`translate(${x},${y}) scale(${s})`}>
			<ellipse cx={0} cy={-4} rx={46} ry={10} fill="#8A6A2A" {...O} strokeWidth={3} />
			<path d="M -4 -6 L -4 -70 M 4 -6 L 4 -70" stroke="#B8902E" strokeWidth={5} />
			<path d="M -70 -70 Q 0 -120 70 -70 L 64 -58 L -64 -58 Z" fill="#1F7A4A" {...O} strokeWidth={4} />
			<path d="M -50 -84 Q 0 -108 40 -88" stroke="#7FD0A0" strokeWidth={5} fill="none" opacity={0.7} strokeLinecap="round" />
			<ellipse cx={0} cy={-58} rx={60} ry={8} fill="#FFE9A8" />
		</g>
	</g>
);
const FloorLamp: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g>
		<circle cx={x} cy={y - 360} r={300} fill="url(#v7-pool)" style={{mixBlendMode: 'screen'}} />
		<path d={`M ${x} ${y} L ${x} ${y - 330}`} stroke="#3A2A1A" strokeWidth={8} />
		<ellipse cx={x} cy={y} rx={50} ry={10} fill="#3A2A1A" />
		<path d={`M ${x - 70} ${y - 330} L ${x + 70} ${y - 330} L ${x + 44} ${y - 420} L ${x - 44} ${y - 420} Z`} fill="#F4D58A" {...O} strokeWidth={4} />
	</g>
);
const PoolDefs = () => (
	<defs>
		<radialGradient id="v7-pool">
			<stop offset="0" stopColor="#FFDD90" stopOpacity="1" />
			<stop offset="0.35" stopColor="#FFC870" stopOpacity="0.5" />
			<stop offset="1" stopColor="#FFC870" stopOpacity="0" />
		</radialGradient>
	</defs>
);
// brass name plate on the wall
const Plate: React.FC<{x: number; y: number; name: string; role?: string}> = ({x, y, name, role}) => (
	<g transform={`translate(${x},${y})`}>
		<rect x={-170} y={-46} width={340} height={92} rx={8} fill="#C9A24A" {...O} strokeWidth={4} />
		<rect x={-158} y={-36} width={316} height={72} rx={5} fill="none" stroke="#8A6A24" strokeWidth={2} />
		<text x={0} y={6} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={34} fill="#3A2A10" letterSpacing={2}>{name}</text>
		{role && <text x={0} y={30} textAnchor="middle" fontFamily="Georgia, serif" fontSize={17} fill="#3A2A10" letterSpacing={3}>{role}</text>}
	</g>
);

{
	const Bank = SETS.bank.C;
	SETS.bank = {
		...SETS.bank,
		C: ({f, st}) => (
			<>
				<PoolDefs />
				<Bank f={f} st={st} />
				{st?.night && (
					<>
						<rect x={-3000} y={-3000} width={8000} height={8000} fill="#141C3A" opacity={0.5} />
						<Layer p={0.75}>
							<Window x={760} y={180} w={400} h={260} night bands={false} />
							<BankerLamp x={790} y={500} />
							<BankerLamp x={1140} y={500} />
						</Layer>
					</>
				)}
			</>
		),
	};
	const Office = SETS.office;
	SETS.office = {
		...Office,
		C: ({f, st}) => (
			<>
				<PoolDefs />
				{st?.night ? <OfficeBack f={f} night board={<text x={980} y={480} textAnchor="middle" fontFamily={CAPS} fontSize={80} fill={PALETTE.accent}>{st?.board ?? ''}</text>} /> : <Office.C f={f} st={st} />}
				{st?.night && (
					<Layer p={0.75}>
						<BankerLamp x={1450} y={430} s={0.9} />
						<FloorLamp x={560} y={FLOOR} />
					</Layer>
				)}
				{st?.plate && (
					<Layer p={0.75}>
						<Plate x={st.plateX ?? 270} y={560} name={st.plate} role={st.role} />
					</Layer>
				)}
			</>
		),
	};
}

// =====================================================================
// 2) recurring device: the ledger — VERO / FINTO stamps
// =====================================================================
export const Stamp: React.FC<{f: number; at: number; x: number; y: number; text: string; color: string; rot?: number; size?: number}> = ({f, at, x, y, text, color, rot = -10, size = 62}) => {
	const st = f - at;
	if (st < 0) return null;
	const k = st < 5 ? lerp(1.9, 1, easeOut(st / 5)) : 1 + 0.03 * Math.exp(-(st - 5) / 3) * Math.sin(st);
	const w = text.length * size * 0.68 + 50;
	return (
		<g transform={`translate(${x},${y}) rotate(${rot}) scale(${k})`} opacity={st < 2 ? 0.5 : 0.92}>
			<rect x={-w / 2} y={-size * 0.72} width={w} height={size * 1.4} rx={12} fill="none" stroke={color} strokeWidth={8} />
			<rect x={-w / 2 + 10} y={-size * 0.72 + 10} width={w - 20} height={size * 1.4 - 20} rx={6} fill="none" stroke={color} strokeWidth={2.5} />
			<text x={0} y={size * 0.36} textAnchor="middle" fontFamily={CAPS} fontSize={size} fill={color} letterSpacing={4}>{text}</text>
			{/* ink speckle */}
			{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={-w / 2 + 30 + ((i * 97) % (w - 60))} cy={((i * 37) % 40) - 20} r={3 + (i % 3)} fill="#F4ECD8" opacity={0.7} />)}
		</g>
	);
};
type Row = {t: string; v?: string; at: number; stamp?: 'VERO' | 'FINTO' | '?'; sAt?: number};
const Ledger: React.FC<TP> = ({f, len, abs, p}) => {
	const rows: Row[] = p.rows ?? [];
	const c0: Cam = {x: p.cam?.[0] ?? 960, y: p.cam?.[1] ?? 540, zoom: p.cam?.[2] ?? 1.08};
	const c1: Cam = p.cam2 ? {x: p.cam2[0], y: p.cam2[1], zoom: p.cam2[2]} : {...c0, zoom: c0.zoom * 1.12};
	const c = camAt(f, len, c0, c1, {kind: 'creep'});
	const night = !!p.night;
	// pen follows the row being written
	const cur = rows.reduce((k, r, i) => (f >= r.at ? i : k), 0);
	const wr = clamp((f - (rows[cur]?.at ?? 0)) / 16);
	const penX = lerp(400, 400 + (rows[cur]?.t.length ?? 8) * 26, easeInOut(wr));
	const lift = easeInOut(clamp((f - (rows[cur]?.at ?? 0) - 18) / 12));
	const penY = 360 + cur * 120 + Math.sin(f * 1.7) * 4 * (wr < 1 ? 1 : 0);
	return (
		<Wrap g="none">
			<Scene cam={c} bg={night ? '#2A1E16' : '#6E4A30'}>
				<PoolDefs />
				<Layer p={0.9}>
					<Patterned x={-600} y={-400} w={3200} h={1900} fill={night ? '#3A2618' : '#7A5236'} pattern="planks" cell={120} />
					<circle cx={960} cy={520} r={900} fill="url(#v7-pool)" opacity={night ? 1 : 0.55} style={{mixBlendMode: 'screen'}} />
				</Layer>
				<Layer>
					{/* book cover + pages */}
					<rect x={290} y={150} width={1340} height={800} rx={20} fill="#1F4A36" {...O} strokeWidth={6} />
					<path d="M 330 180 L 950 196 L 950 920 L 330 904 Z" fill="#F4ECD4" {...O} strokeWidth={4} />
					<path d="M 970 196 L 1590 180 L 1590 904 L 970 920 Z" fill="#F1E6C8" {...O} strokeWidth={4} />
					<rect x={930} y={190} width={60} height={735} fill="#000" opacity={0.12} />
					{Array.from({length: 13}).map((_, i) => (
						<g key={i}>
							<path d={`M 360 ${300 + i * 52} L 930 ${304 + i * 52}`} stroke="#9FB8CF" strokeWidth={2} />
							<path d={`M 990 ${304 + i * 52} L 1560 ${300 + i * 52}`} stroke="#9FB8CF" strokeWidth={2} />
						</g>
					))}
					<path d="M 1240 250 L 1240 900" stroke="#D08A8A" strokeWidth={2.5} />
					<text x={640} y={262} textAnchor="middle" fontFamily={CAPS} fontSize={44} fill="#2A2A2A">{p.title ?? 'PARMALAT S.p.A.'}</text>
					<text x={1280} y={262} textAnchor="middle" fontFamily={CAPS} fontSize={40} fill="#2A2A2A">{p.sub ?? 'REGISTRO'}</text>
					{rows.map((r, i) => {
						const y = 360 + i * 120;
						const w = clamp((f - r.at) / 16);
						if (f < r.at) return null;
						return (
							<g key={i}>
								<defs>
									<clipPath id={`v7-row-${i}`}>
										<rect x={360} y={y - 60} width={1240 * easeOut(w)} height={100} />
									</clipPath>
								</defs>
								<g clipPath={`url(#v7-row-${i})`}>
									<text x={380} y={y} fontFamily={HAND} fontWeight={700} fontSize={52} fill="#1E2A5A">{r.t}</text>
									{r.v && <text x={1010} y={y} fontFamily={HAND} fontWeight={700} fontSize={52} fill="#1E2A5A">{r.v}</text>}
								</g>
								{r.stamp && <Stamp f={f} at={r.sAt ?? r.at + 18} x={r.v ? 1270 : 1420} y={r.v ? y + 70 : y - 18} text={r.stamp} color={r.stamp === 'VERO' ? '#1F7A3A' : r.stamp === 'FINTO' ? '#C33631' : '#2C3E50'} rot={i % 2 ? 6 : -9} />}
							</g>
						);
					})}
					{/* fountain pen */}
					{rows.length > 0 && (
						<g transform={`translate(${penX + lift * 120},${penY + lift * 260}) rotate(${-35 + lift * 20})`}>
							<path d="M 0 0 L 16 -30 L 30 -24 Z" fill="#C9A24A" {...O} strokeWidth={2.5} />
							<rect x={14} y={-260} width={34} height={236} rx={14} fill="#1A1A1A" {...O} strokeWidth={3} transform="rotate(12,30,-24)" />
						</g>
					)}
				</Layer>
			</Scene>
		</Wrap>
	);
};

// =====================================================================
// 3) crowd scale: pull back from one placard to a whole piazza of savers
// =====================================================================
const COATS = ['#2C3E50', '#7A2E3A', '#4A6B6E', '#C9A24A', '#5A4A38', '#3A5A8A', '#8E8676', '#6E4726', '#2E5A3A', '#B85A3A'];
const SKINS = ['#EBC4A0', '#E4BC94', '#D8A880', '#F0D0B0', '#C99E79'];
const Crowd: React.FC<TP> = ({f, len, abs, p}) => {
	const k = easeInOut(clamp((f - 6) / Math.max(30, len - 20)));
	const c: Cam = {x: lerp(960, 960, k), y: lerp(560, 540, k), zoom: lerp(2.7, 1.0, k)};
	const v = f < p.at ? p.from ?? 0 : countValue(f - p.at, p.dur ?? 22, p.from ?? 0, p.to);
	const rows: React.ReactNode[] = [];
	for (let r = 0; r < 12; r++) {
		const s = 0.26 + r * 0.075;
		const y = 480 + Math.pow(r / 11, 1.6) * 510;
		const step = 78 * s;
		const n = Math.ceil(2100 / step);
		for (let i = 0; i < n; i++) {
			const x = -90 + i * step + ((r * 37) % 3) * step * 0.33;
			if (r === 11 && Math.abs(x - 960) < 90) continue; // placard holder slot
			const h = (r * 131 + i * 71) % 97;
			const bob = Math.sin(abs / 11 + i * 1.3 + r) * 3 * s;
			rows.push(
				<g key={`${r}-${i}`} transform={`translate(${x},${y + bob}) scale(${s})`}>
					<path d="M -38 0 Q -40 -70 0 -76 Q 40 -70 38 0 Z" fill={COATS[h % COATS.length]} stroke={INK} strokeWidth={4} />
					<circle cx={0} cy={-110} r={34} fill={SKINS[h % SKINS.length]} stroke={INK} strokeWidth={4} />
					{h % 3 === 0 && <path d="M -34 -118 Q 0 -160 34 -118 Z" fill={h % 2 ? '#3A2A20' : '#8A8A8A'} />}
					<circle cx={-11} cy={-112} r={3.5} fill={INK} />
					<circle cx={11} cy={-112} r={3.5} fill={INK} />
				</g>,
			);
		}
	}
	return (
		<Wrap g="day">
			<Scene cam={c} bg="#BFD8E8">
				<Layer p={0.6}>
					<rect x={-1000} y={-800} width={4000} height={1400} fill="#BFD8E8" />
					{Array.from({length: 14}).map((_, i) => (
						<g key={i}>
							<rect x={-700 + i * 260} y={150 + (i % 3) * 30} width={250} height={420} fill={['#E8C9A0', '#D9B48A', '#F0DCC0', '#C9A07A'][i % 4]} {...O} strokeWidth={4} />
							{[0, 1, 2].map((w) => <rect key={w} x={-670 + i * 260 + w * 70} y={210 + (i % 3) * 30} width={44} height={70} fill="#5A7A9A" {...O} strokeWidth={2.5} />)}
						</g>
					))}
				</Layer>
				<Layer>
					<rect x={-1000} y={440} width={4000} height={1600} fill="#D9CBB0" />
					{rows}
					{/* the placard */}
					<g transform="translate(960,0)">
						<Character outfit={CAST.PE} x={0} y={1010} scale={1.0} view="back" pose="cheering" shadow={0} expression="neutral" />
						<rect x={-6} y={560} width={12} height={300} fill="#6E4726" />
						<rect x={-230} y={420} width={460} height={170} rx={10} fill="#F4F1EA" {...O} strokeWidth={6} />
						<text x={0} y={518} textAnchor="middle" fontFamily={CAPS} fontSize={86} fill={PALETTE.red}>{(p.pre ?? '') + fmt(v)}</text>
						<text x={0} y={568} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={32} fill={INK}>{p.label}</text>
					</g>
				</Layer>
			</Scene>
		</Wrap>
	);
};

Object.assign(TEMPLATES2, {ledger: Ledger, crowd: Crowd});
