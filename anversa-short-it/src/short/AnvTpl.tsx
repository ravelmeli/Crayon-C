import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Layer} from '../camera/Camera';
import {INK, Outfit, PALETTE} from '../rig/outfits';
import * as OUT from '../rig/outfits';
import {CAPS, HAND} from '../ui/Fonts';
import {clamp, easeOut, lerp} from '../lib';
import {OUTLINE as O, Patterned, Sign, Window} from '../sets/prims';
import {FLOOR} from '../sets/Sets';
import {CAST, SETS} from '../scenes/Tpl2';
import {VTPL} from './ShortTpl';

// ---------------- cast ----------------
const NOTAR: Outfit = {name: 'Leonardo Notarbartolo', skin: '#E8C29E', skinShade: '#C59A76', hair: 'sidepart', hairColor: '#9A9A9A', hairHighlight: '#C8C8C8', body: '#3A3A44', bodyShade: '#2A2A32', hem: '#1C1C22', inner: '#E8E1D3', collar: 'lapel', buttons: true, glasses: 'square', legs: '#2A2A32', shoes: '#111'};
const CREW: Outfit = {name: 'Crew member', skin: '#E4BC94', skinShade: '#C1946C', hair: 'short', hairColor: '#1A1410', hairHighlight: '#3A2A20', hat: 'flatcap', hatColor: '#1A1A1A', body: '#1E1E24', bodyShade: '#121216', hem: '#0A0A0E', inner: '#1E1E24', collar: 'zip', legs: '#1A1A1E', shoes: '#111'};
const OWNER: Outfit = {name: 'Woodland owner', skin: '#EBC9A6', skinShade: '#C9A37E', hair: 'bald', hairColor: '#E8E4DE', hairHighlight: '#fff', facial: 'mustache', facialColor: '#D8D4CE', hat: 'flatcap', hatColor: '#5A6A3A', body: '#4E6A3A', bodyShade: '#3A5228', hem: '#26381A', inner: '#E8E1D3', collar: 'zip', pockets: true, legs: '#4A3A2E', shoes: '#3A2418'};
const POLICE: Outfit = {name: 'Belgian police', skin: '#E6C09C', skinShade: '#C39874', hair: 'short', hairColor: '#3A2A20', hairHighlight: '#5A4A40', hat: 'kepi', hatColor: '#1E2A44', body: '#2C3E5A', bodyShade: '#1E2B40', hem: '#141D2C', inner: '#9FB4D0', collar: 'shirt', badge: '#C9A94A', buttons: true, legs: '#1E2A44', shoes: '#111'};
const JUDGE2: Outfit = {name: 'Judge (Antwerp)', skin: '#E8C29E', skinShade: '#C59A76', hair: 'sidepart', hairColor: '#B8B4AE', hairHighlight: '#D8D4CE', glasses: 'round', body: '#141414', bodyShade: '#050505', hem: '#000', inner: '#F4F1EA', collar: 'lapel', legs: '#141414', shoes: '#111'};
Object.assign(CAST, {NB: NOTAR, CR: CREW, OW: OWNER, PO: POLICE, JU: JUDGE2});

// ---------------- sets ----------------
const AntwerpBack: React.FC<{f: number; st?: any}> = ({st}) => {
	const night = st?.night;
	return (
		<>
			<Layer p={0.6}>
				<rect x={-800} y={-400} width={3500} height={1200} fill={night ? '#141C30' : '#BFD8E8'} />
			</Layer>
			<Layer p={0.75}>
				<rect x={380} y={-40} width={1160} height={FLOOR + 40} fill={night ? '#3A4250' : '#8A939E'} {...O} />
				{Array.from({length: 4}).map((_, r) =>
					Array.from({length: 6}).map((_, c) => <rect key={`${r}${c}`} x={430 + c * 180} y={20 + r * 120} width={120} height={80} fill={night ? (r * c) % 3 ? '#1E2636' : '#F2C744' : '#C9D8E0'} stroke={INK} strokeWidth={3} />),
				)}
				<rect x={840} y={520} width={240} height={FLOOR - 520} fill="#2A2F3A" {...O} />
				<Sign x={960} y={490} text={st?.sign ?? 'DIAMOND CENTRE'} w={420} bg="#1E2A3A" fg="#9FD3F0" size={34} />
				<rect x={1580} y={420} width={20} height={FLOOR - 420} fill="#2A2A2A" />
				<circle cx={1590} cy={410} r={22} fill={night ? '#F2C744' : '#D8D8D8'} {...O} />
			</Layer>
			<Layer p={0.85}>
				<Patterned x={-800} y={FLOOR} w={3500} h={700} fill="#7A7A76" pattern="tiles" cell={110} />
			</Layer>
		</>
	);
};
SETS.antwerp = {bg: '#BFD8E8', g: 'day', C: AntwerpBack};
SETS.antwerpNight = {bg: '#141C30', g: 'night', C: ({f}) => <AntwerpBack f={f} st={{night: true}} />};

const VaultBack: React.FC<{f: number; st?: any}> = ({st}) => {
	const open = st?.open ?? 0; // 0 closed boxes, 1 open & empty
	const door = st?.door ?? 0; // vault door open amount
	return (
		<>
			<Layer p={0.7}>
				<Patterned x={-800} y={-400} w={3500} h={FLOOR + 400} fill="#3A4048" pattern="panels" cell={90} />
				{/* wall of safe-deposit boxes */}
				{Array.from({length: 6}).map((_, r) =>
					Array.from({length: 14}).map((_, c) => {
						const x = 300 + c * 95;
						const y = 60 + r * 95;
						const isOpen = open > 0 && (r * 7 + c * 3) % 5 !== 0;
						return (
							<g key={`${r}-${c}`}>
								<rect x={x} y={y} width={86} height={86} fill={isOpen ? '#111' : '#9AA3AC'} stroke={INK} strokeWidth={3} />
								{!isOpen && <circle cx={x + 43} cy={y + 43} r={9} fill="#5A646E" stroke={INK} strokeWidth={2} />}
								{isOpen && <rect x={x - 4} y={y + 6} width={14} height={74} fill="#C8CED4" stroke={INK} strokeWidth={2} transform={`rotate(-20,${x},${y})`} />}
							</g>
						);
					}),
				)}
			</Layer>
			<Layer p={0.8}>
				{/* round vault door on the left */}
				<g transform="translate(140,380)">
					<circle r={230} fill="#6E7680" {...O} strokeWidth={8} />
					<circle r={170} fill="#8A929C" {...O} />
					<g transform={`rotate(${door * 120})`}>
						{[0, 60, 120, 180, 240, 300].map((a) => (
							<rect key={a} x={-8} y={-150} width={16} height={110} fill="#C8CED4" stroke={INK} strokeWidth={3} transform={`rotate(${a})`} />
						))}
					</g>
					<circle r={40} fill="#C8CED4" {...O} />
				</g>
			</Layer>
			<Layer p={0.85}>
				<Patterned x={-800} y={FLOOR} w={3500} h={700} fill="#4A5058" pattern="checker" cell={110} />
				{open > 0 && [400, 700, 1100, 1500].map((x, i) => <path key={i} d={`M ${x} ${FLOOR + 40 + i * 12} l 40 -10 l 30 14 l -50 10 Z`} fill="#F4F1EA" stroke={INK} strokeWidth={2} />)}
			</Layer>
		</>
	);
};
SETS.vault = {bg: '#3A4048', g: 'night', C: VaultBack};
SETS.vaultOpen = {bg: '#3A4048', g: 'night', C: ({f}) => <VaultBack f={f} st={{open: 1, door: 1}} />};

const ForestBack: React.FC<{f: number; st?: any}> = ({st}) => (
	<>
		<Layer p={0.55}>
			<rect x={-800} y={-400} width={3500} height={1200} fill="#C9D8C0" />
			{Array.from({length: 18}).map((_, i) => (
				<g key={i} transform={`translate(${-300 + i * 160},${FLOOR - 40})`}>
					<rect x={-12} y={-200} width={24} height={200} fill="#5A4030" />
					<circle cx={0} cy={-240} r={90} fill={i % 2 ? '#3A6A3A' : '#2E5A30'} stroke={INK} strokeWidth={3} />
				</g>
			))}
		</Layer>
		<Layer p={0.7}>
			<rect x={-800} y={FLOOR - 80} width={3500} height={50} fill="#5A5A5A" />
			<path d={`M -800 ${FLOOR - 55} L 2700 ${FLOOR - 55}`} stroke="#F4F1EA" strokeWidth={5} strokeDasharray="40 30" />
			<g transform="translate(1250,250)">
				<rect x={-8} y={0} width={16} height={340} fill="#7A7A7A" />
				<rect x={-150} y={-90} width={300} height={110} rx={8} fill="#2E6B3A" stroke="#fff" strokeWidth={6} />
				<text x={0} y={-45} textAnchor="middle" fontFamily={CAPS} fontSize={40} fill="#fff">E19</text>
				<text x={0} y={2} textAnchor="middle" fontFamily={CAPS} fontSize={34} fill="#fff">BRUXELLES</text>
			</g>
		</Layer>
		<Layer p={0.85}>
			<Patterned x={-800} y={FLOOR} w={3500} h={700} fill="#5A6E3A" pattern="dots" cell={90} />
		</Layer>
		{st?.bag && (
			<Layer>
				<g transform={`translate(${st.bagX ?? 1000},${FLOOR + 60})`}>
					<path d="M -70 0 Q -90 -110 -20 -130 L 0 -150 L 20 -130 Q 90 -110 70 0 Z" fill="#1E1E22" {...O} />
					<path d="M -10 -150 L 0 -175 L 10 -150" stroke={INK} strokeWidth={5} fill="#1E1E22" />
					{st.bag === 'open' && <rect x={30} y={-60} width={70} height={46} fill="#F4F1EA" stroke={INK} strokeWidth={3} transform="rotate(20)" />}
				</g>
			</Layer>
		)}
	</>
);
SETS.forest = {bg: '#C9D8C0', g: 'day', C: ForestBack};
SETS.forestBag = {bg: '#C9D8C0', g: 'day', C: ({f}) => <ForestBack f={f} st={{bag: 'open', bagX: 1040}} />};

// ---------------- native inserts ----------------
type P = {f: number; len: number; abs: number; p: any};
const Bg: React.FC<{c: string}> = ({c}) => <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, ${c} 0%, ${c} 35%, #0B0F16 100%)`}} />;

// security checklist: items appear, then get crossed out
const ITEMS = ['TELECAMERE', 'SENSORI', 'RADAR', 'SERRATURA DA 100 MLN DI COMBINAZIONI'];
const SecurityV: React.FC<P> = ({f, p}) => {
	const shows: number[] = p.shows ?? [0, 0, 0, 0];
	const xs: number[] = p.xs ?? [];
	return (
		<AbsoluteFill>
			<Bg c="#1E2A38" />
			<AbsoluteFill style={{alignItems: 'center', paddingTop: 240, flexDirection: 'column'}}>
				<div style={{fontFamily: CAPS, fontSize: 70, color: '#F2C744', marginBottom: 36, opacity: easeOut(f / 6)}}>{p.head ?? '10 LIVELLI DI SICUREZZA'}</div>
				{ITEMS.map((t, i) => {
					const s = clamp((f - shows[i]) / 6);
					if (s <= 0) return null;
					const x = xs[i] !== undefined ? clamp((f - xs[i]) / 6) : 0;
					return (
						<div key={i} style={{position: 'relative', width: 900, display: 'flex', alignItems: 'center', gap: 26, background: '#F4F1EA', border: `5px solid ${INK}`, borderRadius: 18, padding: '18px 26px', margin: '12px 0', opacity: s, transform: `translateX(${(1 - easeOut(s)) * -200}px)`, boxSizing: 'border-box'}}>
							<div style={{width: 64, height: 64, borderRadius: 14, border: `5px solid ${INK}`, background: x > 0 ? PALETTE.red : '#2E7D32', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: CAPS, fontSize: 46, flexShrink: 0}}>{x > 0 ? '✕' : '✓'}</div>
							<div style={{fontFamily: CAPS, fontSize: i === 3 ? 46 : 64, color: INK, lineHeight: 1.05}}>{t}</div>
							{x > 0 && <div style={{position: 'absolute', left: 110, top: '50%', height: 10, width: `${x * 740}px`, background: PALETTE.red, borderRadius: 5}} />}
						</div>
					);
				})}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// gems raining + words
const Gem: React.FC<{x: number; y: number; s: number; c: string; r: number}> = ({x, y, s, c, r}) => (
	<g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
		<path d="M -40 -14 L -22 -36 L 22 -36 L 40 -14 L 0 40 Z" fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
		<path d="M -40 -14 L 40 -14 M -22 -36 L -10 -14 L 0 40 L 10 -14 L 22 -36" stroke={INK} strokeWidth={2.5} fill="none" />
	</g>
);
const DiamondsV: React.FC<P> = ({f, p}) => {
	const words: [string, number, string][] = [
		['DIAMANTI', p.a ?? 0, '#9FD3F0'],
		['ORO', p.b ?? 12, '#F2C744'],
		['GIOIELLI', p.c ?? 24, '#E8A0C8'],
	];
	return (
		<AbsoluteFill>
			<Bg c="#2A2440" />
			<svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
				{Array.from({length: 26}).map((_, i) => {
					const y = ((i * 173 + f * (8 + (i % 4) * 2)) % 1500) - 150;
					return <Gem key={i} x={(i * 97) % 1080} y={y} s={0.7 + (i % 3) * 0.3} c={['#CFE8F4', '#9FD3F0', '#F4F1EA'][i % 3]} r={(f * 2 + i * 30) % 360} />;
				})}
			</svg>
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', paddingBottom: 380}}>
				{words.map(([w, t0, c]) => {
					const s = easeOut((f - t0) / 6);
					return f < t0 ? null : (
						<div key={w} style={{fontFamily: CAPS, fontSize: 130, color: c, WebkitTextStroke: '10px #000', paintOrder: 'stroke fill', transform: `scale(${lerp(1.6, 1, s)})`, lineHeight: 1.1}}>
							{w}
						</div>
					);
				})}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// trash bag: items pop out at given times
const Envelope = () => (
	<svg width={260} height={180}>
		<rect x={6} y={6} width={248} height={168} fill="#E8D8B0" stroke={INK} strokeWidth={6} />
		<path d="M 6 6 L 130 100 L 254 6" stroke={INK} strokeWidth={6} fill="none" />
		<text x={130} y={160} textAnchor="middle" fontFamily={CAPS} fontSize={22} fill="#3A2A20">DIAMOND CENTRE</text>
	</svg>
);
const Receipt = () => (
	<svg width={170} height={240}>
		<path d="M 10 6 L 160 6 L 160 220 L 140 234 L 120 220 L 100 234 L 80 220 L 60 234 L 40 220 L 20 234 L 10 220 Z" fill="#F4F1EA" stroke={INK} strokeWidth={6} />
		{[40, 70, 100, 130, 160].map((y) => (
			<line key={y} x1={30} y1={y} x2={140} y2={y} stroke="#8A7A6A" strokeWidth={6} />
		))}
	</svg>
);
export const Sandwich: React.FC<{w?: number}> = ({w = 300}) => (
	<svg width={w} height={w * 0.66} viewBox="0 0 300 200">
		<path d="M 20 80 Q 20 30 150 30 Q 230 30 250 60 Q 230 70 240 90 Q 220 100 238 120 L 20 120 Z" fill="#E0B070" stroke={INK} strokeWidth={6} />
		<rect x={20} y={112} width={220} height={18} fill="#C33631" stroke={INK} strokeWidth={5} />
		{[50, 100, 150].map((x) => (
			<circle key={x} cx={x} cy={121} r={6} fill="#F4D0C8" />
		))}
		<path d="M 20 130 L 240 130 Q 235 150 240 170 L 20 170 Q 14 150 20 130 Z" fill="#E0B070" stroke={INK} strokeWidth={6} />
		<path d="M 240 60 Q 220 70 232 90 Q 214 100 234 120 L 240 170" stroke={INK} strokeWidth={6} fill="none" />
	</svg>
);
const BagV: React.FC<P> = ({f, p}) => {
	const items: [React.ReactNode, number, number, number, number][] = [
		[<Envelope key="e" />, p.env ?? 6, 180, 330, -10],
		[<Receipt key="r" />, p.rec ?? 9999, 720, 300, 12],
		[<Sandwich key="s" w={360} />, p.sand ?? 9999, 360, 640, -6],
	];
	return (
		<AbsoluteFill>
			<Bg c="#3A4A2A" />
			<svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
				<g transform="translate(540,1080)">
					<path d="M -230 0 Q -280 -320 -80 -380 L 0 -420 L 80 -380 Q 280 -320 230 0 Z" fill="#1E1E22" stroke={INK} strokeWidth={8} />
					<ellipse cx={0} cy={-380} rx={110} ry={30} fill="#0A0A0E" stroke={INK} strokeWidth={6} />
				</g>
			</svg>
			{items.map(([el, t0, x, y, r], i) => {
				const s = easeOut((f - t0) / 8);
				if (f < t0) return null;
				return (
					<div key={i} style={{position: 'absolute', left: x, top: lerp(800, y, s), transform: `rotate(${r}deg) scale(${lerp(0.4, 1, s)})`, transformOrigin: 'center'}}>
						{el}
					</div>
				);
			})}
		</AbsoluteFill>
	);
};

const SandwichV: React.FC<P> = ({f, len}) => {
	const s = easeOut(f / 8);
	return (
		<AbsoluteFill>
			<Bg c="#5A3A2A" />
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: 380}}>
				<div style={{transform: `scale(${lerp(0.5, 1, s) * lerp(1, 1.1, f / len)}) rotate(-6deg)`}}>
					<Sandwich w={820} />
				</div>
				<div style={{fontFamily: HAND, fontWeight: 700, fontSize: 64, color: '#F4F1EA', marginTop: 30, opacity: clamp((f - 10) / 6)}}>salame · mangiato a metà</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

Object.assign(VTPL, {security: SecurityV, diamonds: DiamondsV, bag: BagV, sandwich: SandwichV});
export {Window};
