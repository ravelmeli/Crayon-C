import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Layer} from '../camera/Camera';
import {INK, Outfit, PALETTE} from '../rig/outfits';
import * as OUT from '../rig/outfits';
import {CAPS, HAND} from '../ui/Fonts';
import {clamp, easeOut, lerp} from '../lib';
import {OUTLINE as O, Patterned, Sign} from '../sets/prims';
import {FLOOR} from '../sets/Sets';
import {CAST, SETS} from '../scenes/Tpl2';
import {VTPL} from './ShortTpl';

// ---------------- cast ----------------
const LUSTIG: Outfit = {name: 'Victor Lustig', skin: '#EFCBA8', skinShade: '#CDA07C', hair: 'sidepart', hairColor: '#141010', hairHighlight: '#3A3030', body: '#1E1E28', bodyShade: '#121218', hem: '#08080C', inner: '#F4F1EA', collar: 'lapel', tie: '#C33631', buttons: true, legs: '#121218', shoes: '#111'};
const LUSTIG_OLD: Outfit = {...LUSTIG, name: 'Lustig, prison', hairColor: '#8A8A8A', hairHighlight: '#B8B8B8', body: '#C9B98A', bodyShade: '#A8986A', hem: '#8A7A4E', tie: undefined, collar: 'shirt', buttons: false, legs: '#A8986A'};
const POISSON: Outfit = {name: 'André Poisson', skin: '#EBC4A0', skinShade: '#C99E79', hair: 'bald', hairColor: '#6A5A4A', hairHighlight: '#8A7A6A', facial: 'mustache', facialColor: '#4A3A2E', hat: 'bowler', hatColor: '#3A2A20', body: '#6E5A3A', bodyShade: '#55452C', hem: '#3A2E1C', inner: '#F4F1EA', collar: 'lapel', tie: '#2E5A3A', buttons: true, legs: '#55452C', shoes: '#111'};
const DEALER1: Outfit = {name: 'Scrap dealer 1', skin: '#E4BC94', skinShade: '#C1946C', hair: 'short', hairColor: '#2A2018', hairHighlight: '#5A4A3A', facial: 'mustache', facialColor: '#2A2018', hat: 'bowler', hatColor: '#2A2A2A', body: '#4A4A54', bodyShade: '#36363E', hem: '#22222A', inner: '#F4F1EA', collar: 'lapel', tie: '#7A2E3A', buttons: true, legs: '#2A2A30', shoes: '#111'};
const DEALER2: Outfit = {name: 'Scrap dealer 2', skin: '#D9A77F', skinShade: '#B5825C', hair: 'short', hairColor: '#1A1410', hairHighlight: '#4A3A30', hat: 'flatcap', hatColor: '#6E5A3A', body: '#8A6A4A', bodyShade: '#6E5236', hem: '#4E3A26', inner: '#E8E1D3', collar: 'shirt', legs: '#3A3A44', shoes: '#111'};
const DEALER3: Outfit = {name: 'Scrap dealer 3', skin: '#F0CDAD', skinShade: '#CFA685', hair: 'sidepart', hairColor: '#8A6A4A', hairHighlight: '#AA8A6A', facial: 'beard', facialColor: '#8A6A4A', body: '#3A4A5A', bodyShade: '#2C3A48', hem: '#1C2630', inner: '#F4F1EA', collar: 'lapel', buttons: true, legs: '#2C3A48', shoes: '#111'};
Object.assign(CAST, {LU: LUSTIG, LO: LUSTIG_OLD, PS: POISSON, D1: DEALER1, D2: DEALER2, D3: DEALER3, GD: OUT.GUARD});

// ---------------- sets ----------------
const Tower: React.FC<{x: number; base: number; h: number}> = ({x, base, h}) => {
	const w = h * 0.42;
	const lv1 = base - h * 0.2;
	const lv2 = base - h * 0.42;
	const top = base - h;
	const half = (y: number) => {
		const t = (base - y) / h;
		return (w / 2) * Math.pow(1 - t, 1.6) + 6;
	};
	const lines = [];
	for (let y = base; y > top + 20; y -= 34) {
		lines.push(<path key={y} d={`M ${x - half(y)} ${y} L ${x + half(y - 34)} ${y - 34} M ${x + half(y)} ${y} L ${x - half(y - 34)} ${y - 34}`} stroke="#4A3A2A" strokeWidth={3} opacity={0.6} />);
	}
	const edge = (s: number) => {
		const pts = [];
		for (let y = base; y >= top; y -= 10) pts.push(`${x + s * half(y)},${y}`);
		return pts.join(' ');
	};
	return (
		<g>
			{lines}
			<polyline points={edge(-1)} fill="none" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
			<polyline points={edge(1)} fill="none" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
			<path d={`M ${x - half(base) * 0.62} ${base} Q ${x} ${base - h * 0.17} ${x + half(base) * 0.62} ${base}`} fill="none" stroke={INK} strokeWidth={8} />
			{[lv1, lv2].map((y) => (
				<rect key={y} x={x - half(y) - 18} y={y - 14} width={2 * half(y) + 36} height={22} fill="#7A5A3A" stroke={INK} strokeWidth={5} />
			))}
			<rect x={x - 14} y={top - 40} width={28} height={50} fill="#7A5A3A" stroke={INK} strokeWidth={4} />
		</g>
	);
};
const EiffelBack: React.FC<{f: number; st?: any}> = ({st}) => (
	<>
		<Layer p={0.5}>
			<rect x={-800} y={-1200} width={3500} height={2000} fill="#E8C9A0" />
			<circle cx={1400} cy={120} r={90} fill="#F4E0B0" opacity={0.8} />
		</Layer>
		<Layer p={0.65}>
			<Tower x={960} base={FLOOR - 20} h={st?.h ?? 1150} />
			{st?.sale && <Sign x={960} y={FLOOR - 300} text="VENDESI" w={300} bg={PALETTE.red} size={48} />}
		</Layer>
		<Layer p={0.8}>
			{[-200, 120, 1650, 1980].map((x, i) => (
				<g key={i} transform={`translate(${x},${FLOOR - 10})`}>
					<rect x={-80} y={-220} width={160} height={220} fill="#D8C8A8" stroke={INK} strokeWidth={4} />
					<path d="M -95 -220 L 0 -280 L 95 -220 Z" fill="#5A6A7A" stroke={INK} strokeWidth={4} />
				</g>
			))}
		</Layer>
		<Layer p={0.85}>
			<Patterned x={-800} y={FLOOR} w={3500} h={700} fill="#B8A888" pattern="tiles" cell={110} />
		</Layer>
	</>
);
SETS.eiffel = {bg: '#E8C9A0', g: 'sepia', C: EiffelBack};
SETS.eiffelSale = {bg: '#E8C9A0', g: 'sepia', C: ({f}) => <EiffelBack f={f} st={{sale: true}} />};

const CrillonBack: React.FC<{f: number}> = () => (
	<>
		<Layer p={0.7}>
			<Patterned x={-800} y={-400} w={3500} h={FLOOR + 400} fill="#C9A86A" pattern="stripes" cell={80} />
			{[460, 1460].map((x) => (
				<g key={x}>
					<rect x={x - 90} y={150} width={180} height={230} fill="#3A4A5A" stroke="#A8822E" strokeWidth={16} />
					<path d={`M ${x - 60} 330 L ${x - 10} 240 L ${x + 30} 300 L ${x + 60} 260 L ${x + 70} 330 Z`} fill="#6E8A6E" />
				</g>
			))}
			<Sign x={960} y={160} text="HÔTEL DE CRILLON" w={520} bg="#7A2E3A" fg="#F2C744" size={38} />
			<g transform="translate(960,0)">
				<path d="M 0 0 L 0 230" stroke={INK} strokeWidth={4} />
				<path d="M -110 260 Q 0 320 110 260 L 80 230 L -80 230 Z" fill="#F2C744" stroke={INK} strokeWidth={4} />
				{[-90, -45, 0, 45, 90].map((x) => (
					<circle key={x} cx={x} cy={290} r={10} fill="#FFF6D8" stroke={INK} strokeWidth={2} />
				))}
			</g>
		</Layer>
		<Layer p={0.85}>
			<Patterned x={-800} y={FLOOR} w={3500} h={700} fill="#7A2E3A" pattern="checker" cell={110} />
		</Layer>
	</>
);
SETS.crillon = {bg: '#C9A86A', g: 'sepia', C: CrillonBack};

const CellBack: React.FC<{f: number}> = () => (
	<>
		<Layer p={0.7}>
			<Patterned x={-800} y={-400} w={3500} h={FLOOR + 400} fill="#6E7076" pattern="brick" cell={70} />
			<rect x={860} y={150} width={200} height={140} fill="#9AB0C0" stroke={INK} strokeWidth={6} />
			{[900, 940, 980, 1020].map((x) => (
				<rect key={x} x={x - 5} y={150} width={10} height={140} fill="#3A3A40" />
			))}
			<Sign x={960} y={90} text="ALCATRAZ" w={300} bg="#2C2C34" size={36} />
		</Layer>
		<Layer p={0.85}>
			<Patterned x={-800} y={FLOOR} w={3500} h={700} fill="#5A5C62" pattern="tiles" cell={110} />
		</Layer>
	</>
);
SETS.cell = {bg: '#6E7076', g: 'night', C: CellBack};

// ---------------- native inserts ----------------
type P = {f: number; len: number; abs: number; p: any};
const Bg: React.FC<{c: string}> = ({c}) => <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, ${c} 0%, ${c} 35%, #0B0F16 100%)`}} />;

// forged government letter
const DocV: React.FC<P> = ({f, len, p}) => {
	const lines: string[] = p.lines ?? [];
	const d = easeOut(f / 9);
	const st = p.stampAt !== undefined && f >= p.stampAt ? easeOut((f - p.stampAt) / 6) : 0;
	return (
		<AbsoluteFill>
			<Bg c="#5A4A3A" />
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: 300}}>
				<div style={{position: 'relative', width: 800, background: '#F4ECD8', border: `6px solid ${INK}`, padding: '44px 50px', transform: `rotate(-3deg) translateY(${(1 - d) * -600}px) scale(${lerp(1, 1.05, f / len)})`, boxShadow: '0 16px 0 rgba(0,0,0,0.35)'}}>
					<div style={{fontFamily: CAPS, fontSize: 40, color: '#1F3A8A', textAlign: 'center', letterSpacing: 3}}>RÉPUBLIQUE FRANÇAISE</div>
					<div style={{height: 6, background: 'linear-gradient(90deg,#1F3A8A 33%,#F4F1EA 33% 66%,#C33631 66%)', margin: '14px 0 26px', border: `2px solid ${INK}`}} />
					{lines.map((t, i) => (
						<div key={i} style={{fontFamily: HAND, fontWeight: 700, fontSize: i === 0 ? 62 : 50, color: '#3A2A20', margin: '10px 0'}}>
							{t.slice(0, Math.max(0, Math.floor(clamp((f - 6 - i * 10) / 12) * t.length)))}
						</div>
					))}
					{st > 0 && (
						<div style={{position: 'absolute', right: 40, bottom: 30, fontFamily: CAPS, fontSize: 64, color: PALETTE.red, border: `8px solid ${PALETTE.red}`, borderRadius: 12, padding: '4px 18px', transform: `rotate(-12deg) scale(${lerp(1.8, 1, st)})`}}>{p.stamp ?? 'RISERVATO'}</div>
					)}
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// banknotes sliding across a table
const CashV: React.FC<P> = ({f, p}) => (
	<AbsoluteFill>
		<Bg c={p.bg ?? '#3A4A2A'} />
		<svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
			<rect x={-20} y={760} width={1120} height={400} fill="#6E4726" stroke={INK} strokeWidth={6} />
			{Array.from({length: 9}).map((_, i) => {
				const t = easeOut(clamp((f - i * 3) / 14));
				const x = lerp(-300, 330 + (i % 3) * 40, t);
				const y = 880 - i * 18;
				return (
					<g key={i} transform={`translate(${x},${y}) rotate(${-6 + (i % 4) * 3})`}>
						<rect x={0} y={0} width={420} height={190} rx={10} fill={p.fake ? '#C9D8B0' : '#B8D0A0'} stroke={INK} strokeWidth={5} />
						<circle cx={210} cy={95} r={52} fill="none" stroke="#5A7A4A" strokeWidth={6} />
						<text x={210} y={113} textAnchor="middle" fontFamily={CAPS} fontSize={50} fill="#3A5A2A">{p.cur ?? 'F'}</text>
					</g>
				);
			})}
		</svg>
	</AbsoluteFill>
);

// escape route on a minimal map
const RouteV: React.FC<P> = ({f, len, p}) => {
	const [x0, y0] = p.from ?? [300, 900];
	const [x1, y1] = p.to ?? [800, 700];
	const t = easeOut(clamp((f - 6) / Math.max(20, len - 16)));
	const cx = (x0 + x1) / 2;
	const cy = Math.min(y0, y1) - 220;
	const pt = (u: number) => [(1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * cx + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * cy + u * u * y1];
	const [px, py] = pt(t);
	const dash = Array.from({length: 40}).map((_, i) => i / 40).filter((u) => u <= t);
	return (
		<AbsoluteFill style={{background: p.sea ? '#2C5A7A' : '#C9D8C0'}}>
			<svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
				{p.sea && <path d="M -50 300 L 260 320 L 300 1300 L -50 1300 Z M 800 300 L 1130 300 L 1130 1300 L 760 1300 Z" fill="#C9D8C0" stroke={INK} strokeWidth={6} />}
				{dash.map((u, i) => {
					const [x, y] = pt(u);
					return <circle key={i} cx={x} cy={y} r={7} fill={PALETTE.red} />;
				})}
				<circle cx={x0} cy={y0} r={18} fill={INK} />
				<circle cx={x1} cy={y1} r={18} fill={INK} />
				<text x={x0} y={y0 + 70} textAnchor="middle" fontFamily={CAPS} fontSize={58} fill="#1E2A38">{p.a ?? 'PARIGI'}</text>
				<text x={x1} y={y1 + 70} textAnchor="middle" fontFamily={CAPS} fontSize={58} fill="#1E2A38" opacity={clamp((t - 0.6) / 0.3)}>{p.b ?? 'AUSTRIA'}</text>
				<g transform={`translate(${px},${py})`}>
					{p.sea ? (
						<g>
							<path d="M -70 0 L 70 0 L 52 30 L -56 30 Z" fill="#2B2B2B" stroke={INK} strokeWidth={4} />
							<rect x={-30} y={-40} width={60} height={40} fill="#F4F1EA" stroke={INK} strokeWidth={4} />
						</g>
					) : (
						<g>
							<rect x={-60} y={-40} width={120} height={60} rx={10} fill="#7A2E3A" stroke={INK} strokeWidth={5} />
							<circle cx={-30} cy={26} r={14} fill={INK} />
							<circle cx={30} cy={26} r={14} fill={INK} />
						</g>
					)}
				</g>
			</svg>
		</AbsoluteFill>
	);
};

Object.assign(VTPL, {doc: DocV, cash: CashV, route: RouteV});
