import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Layer} from '../camera/Camera';
import {INK, Outfit, PALETTE} from '../rig/outfits';
import {CAPS, HAND} from '../ui/Fonts';
import {clamp, easeOut, lerp} from '../lib';
import {OUTLINE as O, Patterned, Sign} from '../sets/prims';
import {FLOOR} from '../sets/Sets';
import {CAST, SETS} from '../scenes/Tpl2';
import {StocksBack} from '../sets/Sets4';
import {VTPL} from './ShortTpl';

// ---------------- cast (1637) ----------------
const MERCHANT: Outfit = {name: 'Dutch merchant', skin: '#F0CDAD', skinShade: '#CFA685', hair: 'long', hairColor: '#5A3A22', hairHighlight: '#8A5A3A', facial: 'beard', facialColor: '#5A3A22', hat: 'top', hatColor: '#141414', body: '#1A1A1E', bodyShade: '#0E0E12', hem: '#050508', inner: '#F4F1EA', collar: 'shirt', buttons: true, legs: '#1A1A1E', shoes: '#111'};
const MERCHANT2: Outfit = {...MERCHANT, name: 'Dutch merchant 2', hairColor: '#C9A86A', hairHighlight: '#E8CF94', facial: 'mustache', facialColor: '#C9A86A', body: '#3A2A4A', bodyShade: '#2A1E36', hem: '#1A1222', legs: '#2A1E36'};
const ARTISAN: Outfit = {name: 'Artisan', skin: '#E4BC94', skinShade: '#C1946C', hair: 'short', hairColor: '#6A4632', hairHighlight: '#8A6450', hat: 'flatcap', hatColor: '#6E5A3A', body: '#8A6A4A', bodyShade: '#6E5236', hem: '#4E3A26', inner: '#E8E1D3', collar: 'crew', accessory: 'apron', legs: '#4A3A2E', shoes: '#3A2418'};
const AUCTIONEER: Outfit = {name: 'Auctioneer', skin: '#EBC9A6', skinShade: '#C9A37E', hair: 'short', hairColor: '#8A8A8A', hairHighlight: '#B8B8B8', facial: 'beard', facialColor: '#8A8A8A', hat: 'beret', hatColor: '#2C2C3A', body: '#5A2E2E', bodyShade: '#44201F', hem: '#2E1414', inner: '#F4F1EA', collar: 'shirt', buttons: true, legs: '#2A2A30', shoes: '#111'};
const HISTORIAN: Outfit = {name: 'Historian (generic)', skin: '#F0CDAD', skinShade: '#CFA685', hair: 'bun', hairColor: '#8A5A3A', hairHighlight: '#AA7A5A', glasses: 'round', body: '#4A6A8A', bodyShade: '#36506E', hem: '#22364A', inner: '#F4F1EA', collar: 'lapel', legs: '#2C2C34', shoes: '#111'};
Object.assign(CAST, {MR: MERCHANT, M2: MERCHANT2, AR: ARTISAN, AU: AUCTIONEER, HS: HISTORIAN});

// ---------------- tulip drawing ----------------
export const Tulip: React.FC<{x: number; y: number; s?: number; flames?: boolean; c?: string; open?: number}> = ({x, y, s = 1, flames = true, c = '#F4F1EA', open = 1}) => (
	<g transform={`translate(${x},${y}) scale(${s})`}>
		<path d="M 0 0 Q 6 -120 0 -220" stroke="#2E6B3A" strokeWidth={12} fill="none" />
		<path d="M 0 -40 Q -70 -90 -60 -170 Q -20 -110 0 -70 Z" fill="#3A8A4A" stroke={INK} strokeWidth={4} />
		<path d="M 0 -60 Q 70 -110 56 -180 Q 18 -120 0 -90 Z" fill="#3A8A4A" stroke={INK} strokeWidth={4} />
		<g transform={`translate(0,-220) scale(${lerp(0.6, 1, open)})`}>
			<path d="M -60 0 Q -70 -80 -40 -120 L -20 -80 L 0 -130 L 20 -80 L 40 -120 Q 70 -80 60 0 Q 0 30 -60 0 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
			{flames && (
				<g fill={PALETTE.red} opacity={0.9}>
					<path d="M -40 -6 Q -50 -50 -34 -96 Q -28 -50 -24 -10 Z" />
					<path d="M -8 4 Q -14 -60 0 -112 Q 10 -60 8 4 Z" />
					<path d="M 26 -8 Q 30 -56 40 -100 Q 46 -50 40 -6 Z" />
				</g>
			)}
		</g>
	</g>
);

// ---------------- sets ----------------
const FieldBack: React.FC<{f: number}> = ({f}) => (
	<>
		<Layer p={0.5}>
			<rect x={-800} y={-1200} width={3500} height={2000} fill="#BFD8E8" />
		</Layer>
		<Layer p={0.6}>
			<g transform={`translate(1250,${FLOOR - 120})`}>
				<path d="M -70 0 L -40 -330 L 40 -330 L 70 0 Z" fill="#8A6A4A" {...O} />
				<g transform={`translate(0,-300) rotate(${f * 1.5})`}>
					{[0, 90, 180, 270].map((a) => (
						<rect key={a} x={-14} y={-230} width={28} height={220} fill="#E8DCC0" stroke={INK} strokeWidth={4} transform={`rotate(${a})`} />
					))}
				</g>
				<circle cx={0} cy={-300} r={18} fill={INK} />
			</g>
		</Layer>
		<Layer p={0.75}>
			{Array.from({length: 7}).map((_, r) => (
				<rect key={r} x={-800} y={FLOOR - 120 + r * 30} width={3500} height={30} fill={['#C33631', '#F2C744', '#E04A8A', '#F4F1EA', '#C33631', '#F2C744', '#E04A8A'][r]} opacity={0.9} />
			))}
		</Layer>
		<Layer p={0.85}>
			<Patterned x={-800} y={FLOOR + 90} w={3500} h={700} fill="#5A8A3A" pattern="dots" cell={90} />
			{Array.from({length: 14}).map((_, i) => (
				<Tulip key={i} x={-200 + i * 180} y={FLOOR + 120} s={0.7} flames={i % 3 === 0} c={['#F4F1EA', '#F2C744', '#E04A8A'][i % 3]} />
			))}
		</Layer>
	</>
);
SETS.field = {bg: '#BFD8E8', g: 'day', C: FieldBack};

const AmsterdamBack: React.FC<{f: number}> = () => (
	<>
		<Layer p={0.6}>
			<rect x={-800} y={-400} width={3500} height={1200} fill="#C9D8E0" />
		</Layer>
		<Layer p={0.72}>
			{Array.from({length: 9}).map((_, i) => {
				const x = 180 + i * 190;
				const c = ['#7A3A2A', '#5A4A3A', '#8A5A3A', '#3A3A44'][i % 4];
				return (
					<g key={i}>
						<path d={`M ${x} ${FLOOR - 60} L ${x} 140 L ${x + 30} 140 L ${x + 30} 100 L ${x + 60} 100 L ${x + 60} 60 L ${x + 120} 60 L ${x + 120} 100 L ${x + 150} 100 L ${x + 150} 140 L ${x + 180} 140 L ${x + 180} ${FLOOR - 60} Z`} fill={c} {...O} />
						{[0, 1, 2].map((r) => [0, 1].map((k) => <rect key={`${r}${k}`} x={x + 30 + k * 80} y={180 + r * 120} width={40} height={70} fill="#E8DCC0" stroke={INK} strokeWidth={3} />))}
					</g>
				);
			})}
		</Layer>
		<Layer p={0.85}>
			<rect x={-800} y={FLOOR - 60} width={3500} height={60} fill="#9A9A90" stroke={INK} strokeWidth={4} />
			<Patterned x={-800} y={FLOOR} w={3500} h={700} fill="#3A6A8A" pattern="stripes" cell={70} />
		</Layer>
	</>
);
SETS.amsterdam = {bg: '#C9D8E0', g: 'sepia', C: AmsterdamBack};

const TavernBack: React.FC<{f: number; st?: any}> = ({st}) => (
	<>
		<Layer p={0.7}>
			<Patterned x={-800} y={-400} w={3500} h={FLOOR + 400} fill="#6E4A2E" pattern="planks" cell={70} />
			{[-200, 200, 600, 1000, 1400, 1800].map((x) => (
				<rect key={x} x={x} y={-400} width={40} height={FLOOR + 400} fill="#4A2E1A" />
			))}
			<Sign x={960} y={180} text={st?.sign ?? 'TAVERNA'} w={420} bg="#2E1A0E" fg="#F2C744" size={40} />
			{[600, 1320].map((x) => (
				<g key={x} transform={`translate(${x},300)`}>
					<rect x={-50} y={0} width={100} height={60} rx={10} fill="#C9A86A" stroke={INK} strokeWidth={4} />
					<circle cx={0} cy={30} r={14} fill="#F2C744" opacity={0.9} />
				</g>
			))}
		</Layer>
		<Layer p={0.85}>
			<Patterned x={-800} y={FLOOR} w={3500} h={700} fill="#4A3020" pattern="planks" cell={110} />
		</Layer>
	</>
);
SETS.tavern = {bg: '#6E4A2E', g: 'sepia', C: TavernBack};
SETS.auction = {bg: '#6E4A2E', g: 'sepia', C: ({f}) => <TavernBack f={f} st={{sign: 'ASTA · HAARLEM'}} />};
SETS.tulipchart = {bg: '#1E2A38', g: 'night', C: ({f}) => <StocksBack f={f} up={false} label="PREZZO TULIPANI" />};

// ---------------- native inserts ----------------
type P = {f: number; len: number; abs: number; p: any};
const Bg: React.FC<{c: string}> = ({c}) => <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, ${c} 0%, ${c} 35%, #0B0F16 100%)`}} />;

const TulipV: React.FC<P> = ({f, len, p}) => {
	const mode = p.mode ?? 'bloom';
	const z = lerp(1, 1.06, f / len);
	const lab = p.labelAt !== undefined ? clamp((f - p.labelAt) / 6) : 0;
	return (
		<AbsoluteFill>
			<Bg c={mode === 'bulb' ? '#4A3020' : mode === 'virus' || mode === 'sick' ? '#2A3A2A' : '#2C3E5A'} />
			<svg width={1080} height={1920} style={{position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: '50% 40%'}}>
				{mode === 'bulb' ? (
					<g>
						<rect x={0} y={760} width={1080} height={700} fill="#5A3A22" />
						<path d="M 0 760 L 1080 760" stroke={INK} strokeWidth={6} />
						<g transform="translate(540,1000)">
							<path d="M -120 40 Q -140 -80 0 -160 Q 140 -80 120 40 Q 0 100 -120 40 Z" fill="#C9A06A" stroke={INK} strokeWidth={7} />
							<path d="M 0 -160 L 0 -220" stroke="#3A8A4A" strokeWidth={14} />
							{[-60, -20, 20, 60].map((x) => (
								<path key={x} d={`M ${x} 60 q 10 50 ${x / 3} 90`} stroke="#E8DCC0" strokeWidth={5} fill="none" />
							))}
						</g>
						<text x={540} y={620} textAnchor="middle" fontFamily={CAPS} fontSize={64} fill="#F4F1EA" opacity={clamp((f - 8) / 6)}>NON ANCORA SBOCCIATO</text>
					</g>
				) : (
					<g>
						<Tulip x={540} y={1420} s={3.3} flames open={mode === 'bloom' ? easeOut(f / 12) : 1} c={mode === 'sick' ? '#E8E2C8' : '#F4F1EA'} />
						{(mode === 'virus' || mode === 'sick') && (
							<g>
								{Array.from({length: 12}).map((_, i) => {
									const a = i * 0.52 + f * 0.05;
									return (
										<g key={i} transform={`translate(${540 + Math.cos(a) * (240 + (i % 3) * 40)},${430 + Math.sin(a) * (180 + (i % 2) * 40)})`} opacity={lab}>
											<circle r={16} fill="#8FD23F" stroke={INK} strokeWidth={3} />
											{[0, 60, 120, 180, 240, 300].map((d) => (
												<path key={d} d="M 0 -16 L 0 -26" stroke={INK} strokeWidth={3} transform={`rotate(${d})`} />
											))}
										</g>
									);
								})}
								<g transform={`translate(${lerp(300, 560, clamp(f / 30))},${lerp(640, 430, clamp(f / 30))}) scale(1.3)`}>
									<circle r={130} fill="rgba(200,230,255,0.25)" stroke={INK} strokeWidth={14} />
									<path d="M 92 92 L 200 200" stroke={INK} strokeWidth={30} strokeLinecap="round" />
								</g>
							</g>
						)}
					</g>
				)}
			</svg>
			{p.label && (
				<div style={{position: 'absolute', top: 210, width: 1080, textAlign: 'center', fontFamily: CAPS, fontSize: 96, color: p.labelColor ?? '#F2C744', WebkitTextStroke: '10px #000', paintOrder: 'stroke fill', opacity: lab, transform: `scale(${lerp(1.4, 1, lab)})`}}>{p.label}</div>
			)}
		</AbsoluteFill>
	);
};

// contract passing hands
const ContractV: React.FC<P> = ({f, p}) => {
	const passes = p.passes ? Math.min(5, 1 + Math.floor(Math.max(0, f - (p.passAt ?? 0)) / 12)) : 0;
	const x = p.passes ? lerp(-60, 60, ((f - (p.passAt ?? 0)) % 12) / 12) : 0;
	const st = p.stampAt !== undefined && f >= p.stampAt ? easeOut((f - p.stampAt) / 6) : 0;
	return (
		<AbsoluteFill>
			<Bg c="#5A4A3A" />
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: 320}}>
				<div style={{position: 'relative', width: 760, background: '#F4ECD8', border: `6px solid ${INK}`, padding: '40px 46px', transform: `rotate(${-3 + x / 30}deg) translateX(${x * 3}px)`, boxShadow: '0 16px 0 rgba(0,0,0,0.35)'}}>
					<div style={{fontFamily: CAPS, fontSize: 64, color: INK, textAlign: 'center', borderBottom: `5px solid ${INK}`, paddingBottom: 12}}>CONTRATTO</div>
					<div style={{fontFamily: HAND, fontWeight: 700, fontSize: 52, color: '#3A2A20', margin: '22px 0'}}>1 bulbo · consegna in primavera</div>
					<div style={{fontFamily: HAND, fontWeight: 700, fontSize: 46, color: '#3A2A20'}}>Firme:</div>
					{Array.from({length: Math.max(1, passes)}).map((_, i) => (
						<div key={i} style={{fontFamily: HAND, fontSize: 44, color: '#1F3A8A', marginLeft: 40 + i * 30, transform: `rotate(${-4 + i * 2}deg)`}}>~ {['Jan', 'Pieter', 'Willem', 'Hendrick', 'Cornelis'][i]} ~</div>
					))}
					{st > 0 && <div style={{position: 'absolute', right: 30, top: 160, fontFamily: CAPS, fontSize: 70, color: PALETTE.red, border: `8px solid ${PALETTE.red}`, borderRadius: 12, padding: '4px 18px', transform: `rotate(-14deg) scale(${lerp(1.8, 1, st)})`}}>{p.stamp ?? 'CARTA STRACCIA'}</div>}
				</div>
				{p.passes && <div style={{fontFamily: CAPS, fontSize: 90, color: '#F2C744', marginTop: 40}}>{passes}× DI MANO</div>}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// auction price board dropping
const DropV: React.FC<P> = ({f, p}) => {
	const steps: number[] = p.steps ?? [0, 20];
	const prices = [3000, 2000, 1000, 500];
	let k = 0;
	steps.forEach((s, i) => {
		if (f >= s) k = i + 1;
	});
	const v = prices[Math.min(k, prices.length - 1)];
	return (
		<AbsoluteFill>
			<Bg c="#4A2E2E" />
			<AbsoluteFill style={{alignItems: 'center', paddingTop: 300, flexDirection: 'column'}}>
				<div style={{fontFamily: CAPS, fontSize: 64, color: '#F4F1EA'}}>ASTA · 1 BULBO</div>
				<div style={{marginTop: 30, background: '#1B222B', border: `6px solid ${INK}`, borderRadius: 24, padding: '30px 50px 10px'}}>
					<div style={{fontFamily: CAPS, fontSize: 190, color: k ? '#FF6B5E' : PALETTE.accent, lineHeight: 1}}>{v}</div>
				</div>
				<div style={{fontFamily: CAPS, fontSize: 60, color: '#F4F1EA', marginTop: 20}}>FIORINI</div>
				{k > 0 && <div style={{fontFamily: CAPS, fontSize: 160, color: '#FF6B5E', marginTop: 10}}>▼</div>}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

const BookV: React.FC<P> = ({f, len}) => {
	const d = easeOut(f / 10);
	return (
		<AbsoluteFill>
			<Bg c="#3A2A4A" />
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: 320}}>
				<div style={{width: 560, height: 760, background: '#7A2E3A', border: `8px solid ${INK}`, borderRadius: 14, boxShadow: '18px 18px 0 rgba(0,0,0,0.35)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 30, transform: `rotate(-4deg) scale(${lerp(0.6, 1, d) * lerp(1, 1.05, f / len)})`}}>
					<div style={{width: 420, height: 6, background: '#F2C744'}} />
					<div style={{fontFamily: CAPS, fontSize: 64, color: '#F2C744', textAlign: 'center', lineHeight: 1.1}}>STRAORDINARIE<br />FOLLIE<br />POPOLARI</div>
					<div style={{width: 420, height: 6, background: '#F2C744'}} />
					<div style={{fontFamily: CAPS, fontSize: 80, color: '#F4F1EA'}}>1841</div>
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

Object.assign(VTPL, {tulip: TulipV, contract: ContractV, drop: DropV, book: BookV});
