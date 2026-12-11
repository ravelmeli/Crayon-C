import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Layer} from '../camera/Camera';
import {INK, Outfit, PALETTE} from '../rig/outfits';
import {CAPS, HAND} from '../ui/Fonts';
import {clamp, easeOut, lerp} from '../lib';
import {OUTLINE as O, Patterned, Sign, Window} from '../sets/prims';
import {FLOOR} from '../sets/Sets';
import {CAST, SETS} from '../scenes/Tpl2';
import {VTPL} from './ShortTpl';

// ---------------- cast ----------------
const BUFFETT: Outfit = {name: 'Warren Buffett', skin: '#F0CDAD', skinShade: '#CFA685', hair: 'sidepart', hairColor: '#E8E4DE', hairHighlight: '#fff', glasses: 'square', body: '#4A4A54', bodyShade: '#36363E', hem: '#22222A', inner: '#F4F1EA', collar: 'lapel', tie: '#C33631', buttons: true, legs: '#36363E', shoes: '#111'};
const BUFFETT_65: Outfit = {...BUFFETT, name: 'Buffett, 1965', hairColor: '#4A3A2E', hairHighlight: '#6A5A4A', tie: '#2C3E50', body: '#5A5A64'};
const BUFFETT_KID: Outfit = {name: 'Buffett, age 11', skin: '#F0CDAD', skinShade: '#CFA685', hair: 'short', hairColor: '#8A5A3A', hairHighlight: '#AA7A5A', glasses: 'round', body: '#5A7AA8', bodyShade: '#45608A', hem: '#2E445E', inner: '#F4F1EA', collar: 'shirt', legs: '#4A4A54', shoes: '#3A2418'};
const ABEL: Outfit = {name: 'Greg Abel', skin: '#EBC4A0', skinShade: '#C99E79', hair: 'short', hairColor: '#5A5A5A', hairHighlight: '#8A8A8A', body: '#1E2B38', bodyShade: '#141D26', hem: '#0E141A', inner: '#F4F1EA', collar: 'lapel', tie: '#2C5AA8', buttons: true, legs: '#1E2B38', shoes: '#111'};
Object.assign(CAST, {BF: BUFFETT, B6: BUFFETT_65, BK: BUFFETT_KID, GA: ABEL});

// ---------------- sets ----------------
const OmahaBack: React.FC<{f: number; st?: any}> = ({st}) => {
	const night = st?.night;
	return (
		<>
			<Layer p={0.55}>
				<rect x={-800} y={-400} width={3500} height={1200} fill={night ? '#1A2440' : '#BFD8E8'} />
				{[-200, 300, 1600, 2100].map((x, i) => (
					<g key={i} transform={`translate(${x},${FLOOR - 40})`}>
						<rect x={-10} y={-180} width={20} height={180} fill="#5A4030" />
						<circle cx={0} cy={-230} r={90} fill={night ? '#22402A' : '#4E7A3A'} stroke={INK} strokeWidth={3} />
					</g>
				))}
			</Layer>
			<Layer p={0.75}>
				<g transform="translate(960,0)">
					<rect x={-380} y={250} width={760} height={FLOOR - 250} fill="#E8DCC0" {...O} />
					<path d="M -440 260 L 0 60 L 440 260 Z" fill="#6E5A44" {...O} />
					<rect x={240} y={90} width={60} height={110} fill="#8A5A44" {...O} />
					{[-260, 160].map((x) => (
						<g key={x}>
							<rect x={x} y={340} width={130} height={130} fill={night ? '#F2C744' : '#C9D8E0'} stroke={INK} strokeWidth={4} />
							<path d={`M ${x + 65} 340 L ${x + 65} 470 M ${x} 405 L ${x + 130} 405`} stroke={INK} strokeWidth={3} />
						</g>
					))}
					<rect x={-55} y={420} width={110} height={FLOOR - 420} fill="#6E4726" {...O} />
					<circle cx={35} cy={560} r={7} fill="#F2C744" stroke={INK} strokeWidth={2} />
				</g>
				{st?.sign && <Sign x={960} y={220} text={st.sign} w={260} bg="#2C3E50" size={32} />}
			</Layer>
			<Layer p={0.85}>
				<Patterned x={-800} y={FLOOR} w={3500} h={700} fill={night ? '#2E4A2A' : '#6E9A4A'} pattern="dots" cell={90} />
				<rect x={900} y={FLOOR} width={120} height={700} fill="#B8B0A0" />
			</Layer>
		</>
	);
};
SETS.omaha = {bg: '#BFD8E8', g: 'day', C: OmahaBack};
SETS.omahaNight = {bg: '#1A2440', g: 'night', C: ({f}) => <OmahaBack f={f} st={{night: true}} />};

const MillBack: React.FC<{f: number}> = ({f}) => (
	<>
		<Layer p={0.55}>
			<rect x={-800} y={-400} width={3500} height={1200} fill="#C9C3B0" />
			<g transform="translate(1450,0)">
				<rect x={-40} y={-200} width={80} height={460} fill="#8A4A34" {...O} />
				{[0, 1, 2].map((k) => {
					const ph = ((f + k * 25) % 75) / 75;
					return <circle key={k} cx={ph * 60} cy={-220 - ph * 200} r={30 + ph * 40} fill="#9A9A9A" opacity={0.7 - ph * 0.7} />;
				})}
			</g>
		</Layer>
		<Layer p={0.75}>
			<Patterned x={300} y={150} w={1320} h={FLOOR - 150} fill="#9A5A44" pattern="brick" cell={60} />
			<rect x={300} y={150} width={1320} height={FLOOR - 150} fill="none" {...O} />
			{Array.from({length: 2}).map((_, r) =>
				Array.from({length: 6}).map((_, c) => <Window key={`${r}${c}`} x={360 + c * 210} y={300 + r * 190} w={120} h={140} sky="#5A646E" bands={false} />),
			)}
			<Sign x={960} y={220} text="BERKSHIRE HATHAWAY" w={620} bg="#2C2C34" fg="#F2C744" size={40} />
		</Layer>
		<Layer p={0.85}>
			<Patterned x={-800} y={FLOOR} w={3500} h={700} fill="#7A7A76" pattern="tiles" cell={110} />
		</Layer>
	</>
);
SETS.mill = {bg: '#C9C3B0', g: 'sepia', C: MillBack};

// ---------------- native inserts ----------------
type P = {f: number; len: number; abs: number; p: any};
const Bg: React.FC<{c: string}> = ({c}) => (
	<AbsoluteFill>
		<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 38%, #FBF1DA 0%, #EBD9B2 50%, #C9AA7E 100%)'}} />
		<AbsoluteFill style={{background: c, opacity: 0.16, mixBlendMode: 'multiply'}} />
		<AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(120,90,50,0.10) 1.5px, transparent 1.6px)', backgroundSize: '22px 22px'}} />
	</AbsoluteFill>
);

const Ring: React.FC<{s?: number}> = ({s = 1}) => (
	<svg width={150 * s} height={150 * s} viewBox="0 0 150 150">
		<circle cx={75} cy={88} r={46} fill="none" stroke={INK} strokeWidth={22} />
		<circle cx={75} cy={88} r={46} fill="none" stroke="#F2C744" strokeWidth={14} />
		<path d="M 58 40 L 75 18 L 92 40 L 75 52 Z" fill="#CFE8F4" stroke={INK} strokeWidth={4} />
	</svg>
);
const HouseIcon = () => (
	<svg width={150} height={150} viewBox="0 0 150 150">
		<path d="M 15 70 L 75 20 L 135 70 Z" fill="#6E5A44" stroke={INK} strokeWidth={5} />
		<rect x={30} y={70} width={90} height={65} fill="#E8DCC0" stroke={INK} strokeWidth={5} />
		<rect x={64} y={95} width={24} height={40} fill="#6E4726" stroke={INK} strokeWidth={4} />
	</svg>
);
// "third best investment, after my two wedding rings"
const RankV: React.FC<P> = ({f, p}) => {
	const row = (t0: number, n: string, icon: React.ReactNode, label: string, y: number) => {
		const t = easeOut((f - t0) / 8);
		if (f < t0) return null;
		return (
			<div style={{position: 'absolute', left: 90, top: y, width: 900, display: 'flex', alignItems: 'center', gap: 30, background: '#F4F1EA', border: `6px solid ${INK}`, borderRadius: 26, padding: '18px 30px', boxSizing: 'border-box', opacity: t, transform: `translateX(${(1 - t) * -260}px)`, boxShadow: '0 12px 0 rgba(0,0,0,0.35)'}}>
				<div style={{fontFamily: CAPS, fontSize: 110, color: PALETTE.red, width: 120}}>{n}</div>
				{icon}
				<div style={{fontFamily: CAPS, fontSize: 62, color: INK}}>{label}</div>
			</div>
		);
	};
	return (
		<AbsoluteFill>
			<Bg c="#3A2E4A" />
			<div style={{position: 'absolute', top: 160, width: 1080, textAlign: 'center', fontFamily: CAPS, fontSize: 64, color: '#7A2E3A'}}>I SUOI MIGLIORI INVESTIMENTI</div>
			{row(p.ringsAt ?? 999, '1°', <Ring />, 'FEDE', 300)}
			{row((p.ringsAt ?? 999) + 6, '2°', <Ring />, 'FEDE', 520)}
			{row(p.houseAt ?? 0, '3°', <HouseIcon />, 'LA CASA', 740)}
		</AbsoluteFill>
	);
};

const STEPS = ['COMPRA CIÒ CHE CAPISCI', 'PAGALO IL GIUSTO', 'ASPETTA'];
const MethodV: React.FC<P> = ({f, p}) => {
	const at: number[] = p.at ?? [0, 20, 40];
	return (
		<AbsoluteFill>
			<Bg c="#1E3A2E" />
			<div style={{position: 'absolute', top: 170, width: 1080, textAlign: 'center', fontFamily: CAPS, fontSize: 66, color: '#7A2E3A'}}>IL METODO BUFFETT</div>
			{STEPS.map((s, i) => {
				const t = easeOut((f - at[i]) / 8);
				if (f < at[i]) return null;
				return (
					<div key={i} style={{position: 'absolute', left: 90, top: 300 + i * 230, width: 900, display: 'flex', alignItems: 'center', gap: 28, opacity: t, transform: `scale(${lerp(1.3, 1, t)})`}}>
						<div style={{width: 130, height: 130, borderRadius: 65, background: PALETTE.accent, border: `6px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: CAPS, fontSize: 80, color: INK, flexShrink: 0}}>{i + 1}</div>
						<div style={{fontFamily: CAPS, fontSize: i === 2 ? 96 : 66, color: '#2A1E14', lineHeight: 1.05}}>{s}</div>
					</div>
				);
			})}
		</AbsoluteFill>
	);
};

Object.assign(VTPL, {rank: RankV, method: MethodV});
export const _unused = {HAND, clamp};
