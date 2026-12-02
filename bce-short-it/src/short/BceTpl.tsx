import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Layer} from '../camera/Camera';
import {INK, PALETTE} from '../rig/outfits';
import {CAPS, HAND} from '../ui/Fonts';
import {clamp, easeOut, lerp} from '../lib';
import {countValue} from '../ui/Cards';
import {OUTLINE as O, Patterned, Sign} from '../sets/prims';
import {FLOOR} from '../sets/Sets';
import {SETS} from '../scenes/Tpl2';
import {StocksBack} from '../sets/Sets4';
import {VTPL} from './ShortTpl';

// ---------------- ECB tower, Frankfurt ----------------
const EcbBack: React.FC<{f: number; st?: any}> = ({st}) => {
	const night = st?.night;
	const glass = night ? '#2A3A5A' : '#9FC3DA';
	return (
		<>
			<Layer p={0.5}>
				<rect x={-800} y={-1200} width={3500} height={2000} fill={night ? '#141C30' : '#C9DCEA'} />
			</Layer>
			<Layer p={0.65}>
				{/* twin towers */}
				<path d={`M 760 -420 L 940 -460 L 960 ${FLOOR - 20} L 760 ${FLOOR - 20} Z`} fill={glass} {...O} strokeWidth={7} />
				<path d={`M 980 -380 L 1170 -330 L 1170 ${FLOOR - 20} L 990 ${FLOOR - 20} Z`} fill={night ? '#22324E' : '#8AB2CC'} {...O} strokeWidth={7} />
				{Array.from({length: 26}).map((_, i) => (
					<g key={i}>
						<line x1={765} y1={-400 + i * 40} x2={952} y2={-440 + i * 40 + i * 1.5} stroke="#5A7A9A" strokeWidth={3} />
						<line x1={985} y1={-360 + i * 40} x2={1168} y2={-312 + i * 40} stroke="#5A7A9A" strokeWidth={3} />
					</g>
				))}
				{night && Array.from({length: 30}).map((_, i) => <rect key={i} x={790 + (i * 53) % 340} y={-300 + ((i * 97) % 900)} width={22} height={14} fill="#F2C744" opacity={0.8} />)}
				<rect x={600} y={FLOOR - 120} width={720} height={100} fill="#D8D8D8" {...O} />
				<Sign x={960} y={FLOOR - 70} text={st?.sign ?? 'BCE · FRANCOFORTE'} w={460} bg="#1F3A8A" fg="#F2C744" size={36} />
			</Layer>
			<Layer p={0.85}>
				<Patterned x={-800} y={FLOOR} w={3500} h={700} fill="#8A8A86" pattern="tiles" cell={110} />
			</Layer>
		</>
	);
};
SETS.ecb = {bg: '#C9DCEA', g: 'day', C: EcbBack};
SETS.ecbNight = {bg: '#141C30', g: 'night', C: ({f}) => <EcbBack f={f} st={{night: true}} />};
SETS.euribor = {bg: '#1E2A38', g: 'night', C: ({f}) => <StocksBack f={f} up label="EURIBOR" />};

// ---------------- native inserts ----------------
type P = {f: number; len: number; abs: number; p: any};
const Bg: React.FC<{c: string}> = ({c}) => <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, ${c} 0%, ${c} 35%, #0B0F16 100%)`}} />;

// car = prices, brake = ECB
const CarV: React.FC<P> = ({f, p}) => {
	const brake = p.brakeAt !== undefined && f >= p.brakeAt ? easeOut((f - p.brakeAt) / 30) : 0;
	const speed = lerp(1, 0.25, brake);
	const off = (f * 22 * speed) % 240;
	const needle = lerp(70, -50, brake);
	return (
		<AbsoluteFill style={{background: '#BFD8E8'}}>
			<svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
				<rect x={0} y={960} width={1080} height={300} fill="#4A4A50" />
				{Array.from({length: 7}).map((_, i) => (
					<rect key={i} x={i * 240 - off} y={1150} width={130} height={16} fill="#F4F1EA" />
				))}
				{Array.from({length: 6}).map((_, i) => (
					<path key={i} d={`M ${-100 + ((i * 230 - f * 14 * speed) % 1300 + 1300) % 1300} ${700 + (i % 2) * 60} l 0 200`} stroke="#6E9A4A" strokeWidth={30} />
				))}
				<g transform={`translate(540,${980 + Math.sin(f / 2) * 3 * speed}) scale(1.55) rotate(${brake > 0 && brake < 1 ? 2 * (1 - brake) : 0})`}>
					<path d="M -260 0 L -230 -90 L -120 -110 L -60 -190 L 120 -190 L 190 -110 L 270 -90 L 280 0 Z" fill={PALETTE.red} stroke={INK} strokeWidth={8} />
					<path d="M -40 -175 L 100 -175 L 150 -115 L -90 -115 Z" fill="#CFE8F4" stroke={INK} strokeWidth={6} />
					<text x={10} y={-30} textAnchor="middle" fontFamily={CAPS} fontSize={64} fill="#fff">PREZZI</text>
					{[-160, 170].map((x) => (
						<g key={x} transform={`translate(${x},10)`}>
							<circle r={58} fill={INK} />
							<circle r={26} fill="#B8B8B8" />
							<path d={`M 0 0 L ${26 * Math.cos(f * 0.6 * speed)} ${26 * Math.sin(f * 0.6 * speed)}`} stroke={INK} strokeWidth={6} />
						</g>
					))}
					{speed > 0.6 && [0, 1, 2].map((k) => <path key={k} d={`M -300 ${-80 + k * 40} l -120 0`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.8} />)}
				</g>
				{/* speedometer */}
				<g transform="translate(540,520) scale(1.5)">
					<path d="M -220 0 A 220 220 0 0 1 220 0" fill="#F4F1EA" stroke={INK} strokeWidth={10} />
					<path d="M 110 -190 A 220 220 0 0 1 220 0" fill="none" stroke={PALETTE.red} strokeWidth={26} />
					<g transform={`rotate(${needle})`}>
						<path d="M -8 0 L 0 -190 L 8 0 Z" fill={INK} />
					</g>
					<circle r={22} fill={INK} />
					<text x={0} y={70} textAnchor="middle" fontFamily={CAPS} fontSize={50} fill="#1E2A38">INFLAZIONE</text>
				</g>
				{brake > 0 && (
					<g transform={`translate(540,1380) scale(${lerp(1.4, 1, Math.min(1, brake * 3))})`}>
						<rect x={-260} y={-80} width={520} height={160} rx={24} fill="#1F3A8A" stroke={INK} strokeWidth={8} />
						<text x={0} y={30} textAnchor="middle" fontFamily={CAPS} fontSize={80} fill="#F2C744">FRENO: BCE</text>
					</g>
				)}
			</svg>
		</AbsoluteFill>
	);
};

// chain: loans cost more -> spending falls -> prices slow
const ChainV: React.FC<P> = ({f, p}) => {
	const items: [string, string, string, number][] = [
		['PRESTITI', '▲', PALETTE.red, p.a ?? 0],
		['SPESA', '▼', '#2E7D32', p.b ?? 20],
		['PREZZI', '▼', '#2E7D32', p.c ?? 40],
	];
	return (
		<AbsoluteFill>
			<Bg c="#2C3E50" />
			{items.map(([t, arrow, c, t0], i) => {
				const s = easeOut((f - t0) / 8);
				if (f < t0) return null;
				return (
					<div key={t} style={{position: 'absolute', left: 140, top: 230 + i * 300, width: 800, display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#F4F1EA', border: `6px solid ${INK}`, borderRadius: 26, padding: '26px 44px', boxSizing: 'border-box', opacity: s, transform: `scale(${lerp(1.25, 1, s)})`, boxShadow: '0 12px 0 rgba(0,0,0,0.35)'}}>
						<span style={{fontFamily: CAPS, fontSize: 90, color: INK}}>{t}</span>
						<span style={{fontFamily: CAPS, fontSize: 110, color: c}}>{arrow}</span>
					</div>
				);
			})}
			{[0, 1].map((i) =>
				f >= items[i + 1][3] ? (
					<div key={i} style={{position: 'absolute', left: 520, top: 410 + i * 300, fontFamily: CAPS, fontSize: 80, color: '#F2C744'}}>↓</div>
				) : null,
			)}
		</AbsoluteFill>
	);
};

// mortgage instalment going up
const RateV: React.FC<P> = ({f, len, p}) => {
	const v = f < (p.at ?? 999) ? p.from ?? 600 : countValue(f - p.at, 18, p.from ?? 600, p.to ?? 615);
	const hot = f >= (p.at ?? 999);
	const d = easeOut(f / 9);
	return (
		<AbsoluteFill>
			<Bg c="#3A2A2A" />
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: 320}}>
				<div style={{width: 780, background: '#F4F1EA', border: `6px solid ${INK}`, padding: '40px 46px', transform: `rotate(-2deg) translateY(${(1 - d) * 600}px) scale(${lerp(1, 1.05, f / len)})`, boxShadow: '0 16px 0 rgba(0,0,0,0.35)'}}>
					<div style={{fontFamily: CAPS, fontSize: 66, color: INK, borderBottom: `5px solid ${INK}`, paddingBottom: 12}}>RATA MUTUO VARIABILE</div>
					{['Capitale', 'Interessi (Euribor + spread)', 'Scadenza'].map((t, i) => (
						<div key={i} style={{display: 'flex', justifyContent: 'space-between', fontFamily: HAND, fontWeight: 700, fontSize: 42, color: '#5A4A40', margin: '18px 0'}}>
							<span>{t}</span>
							<span style={{width: 120, height: 14, background: '#B8B0A0', marginTop: 18}} />
						</div>
					))}
					<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderTop: `5px solid ${INK}`, paddingTop: 16}}>
						<span style={{fontFamily: CAPS, fontSize: 56, color: INK}}>AL MESE</span>
						<span style={{fontFamily: CAPS, fontSize: 110, color: hot ? PALETTE.red : INK}}>€ {Math.round(v)}</span>
					</div>
				</div>
				{hot && <div style={{fontFamily: CAPS, fontSize: 62, color: '#fff', background: PALETTE.red, border: `6px solid ${INK}`, borderRadius: 16, padding: '10px 24px', marginTop: 40, transform: `rotate(4deg) scale(${lerp(1.5, 1, easeOut((f - p.at) / 6))})`}}>{p.badge ?? '+15 € AL MESE (STIMA)'}</div>}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

Object.assign(VTPL, {car: CarV, chain: ChainV, rate: RateV});
export const _u = {clamp};
