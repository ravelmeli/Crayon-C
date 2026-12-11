import React, {useMemo} from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {Character} from '../rig/Character';
import {INK, Outfit, PALETTE} from '../rig/outfits';
import {CAPS, HAND} from '../ui/Fonts';
import {clamp, easeOut, isBlinking, lerp} from '../lib';
import {CAST, TEMPLATES2} from '../scenes/Tpl2';

export const HOST: Outfit = {name: 'Host', skin: '#F0CDAD', skinShade: '#CFA685', hair: 'sidepart', hairColor: '#6A4632', hairHighlight: '#8A6450', glasses: 'round', body: '#7A5A3A', bodyShade: '#5E4430', hem: '#3E2C1E', inner: '#F4F1EA', collar: 'lapel', tie: '#C33631', buttons: true, legs: '#3A3026', shoes: '#111'};
Object.assign(CAST, {HO: HOST});

type TP = {f: number; len: number; abs: number; p: any};

// ---------------- investigation board, 16:9, 2.5D ----------------
export type BoardItem = {id: string; x: number; y: number; w: number; h: number; rot: number; at: number; kind: 'photo' | 'text' | 'title' | 'carton'; text?: string; sub?: string; color?: string; who?: string};
const Pin: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g>
		<ellipse cx={x + 6} cy={y + 8} rx={11} ry={5} fill="rgba(0,0,0,0.25)" />
		<circle cx={x} cy={y} r={12} fill={PALETTE.red} stroke={INK} strokeWidth={3} />
		<circle cx={x - 4} cy={y - 4} r={3.5} fill="#fff" opacity={0.7} />
	</g>
);
const MiniCarton: React.FC<{crack?: boolean}> = ({crack}) => (
	<g>
		<path d="M -40 -40 L 0 -70 L 40 -40 Z" fill="#E8EEF2" stroke={INK} strokeWidth={4} />
		<rect x={-40} y={-40} width={80} height={110} fill="#F4F8FC" stroke={INK} strokeWidth={4} />
		<rect x={-40} y={0} width={80} height={24} fill="#2C5AA8" />
		{crack && <path d="M 0 -40 L -8 -10 L 6 8 L -6 30 L 4 70" stroke={INK} strokeWidth={4} fill="none" />}
	</g>
);
const Board16: React.FC<TP> = ({f, len, abs, p}) => {
	const items: BoardItem[] = p.items;
	const center = items.find((i) => i.kind === 'photo')!;
	const pan = lerp(p.panFrom ?? 0, p.panTo ?? 0, easeOut(f / len));
	const z = lerp(p.zFrom ?? 1, p.zTo ?? 1.08, f / len);
	return (
		<AbsoluteFill style={{background: '#2A1E14', overflow: 'hidden'}}>
			<div style={{position: 'absolute', inset: 0, perspective: 1600}}>
				<div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateX(${pan}px) scale(${z}) rotateY(${p.rotY ?? -6}deg) rotateX(2deg)`, transformOrigin: '55% 45%'}}>
					<svg width={1920} height={1080}>
						<defs>
							<pattern id="cork16" width="26" height="26" patternUnits="userSpaceOnUse">
								<rect width="26" height="26" fill="#C9935A" />
								<circle cx="5" cy="7" r="2.2" fill="#A87440" />
								<circle cx="17" cy="15" r="1.8" fill="#B5814B" />
								<circle cx="11" cy="22" r="1.5" fill="#9C6A38" />
							</pattern>
							<radialGradient id="lamp16" cx="0.3" cy="0.15" r="0.9">
								<stop offset="0" stopColor="#FFF2C8" stopOpacity="0.5" />
								<stop offset="1" stopColor="#000" stopOpacity="0.35" />
							</radialGradient>
						</defs>
						<rect x={180} y={40} width={1700} height={1000} fill="#6E4726" stroke={INK} strokeWidth={8} />
						<rect x={210} y={70} width={1640} height={940} fill="url(#cork16)" />
						{items
							.filter((i) => i.kind !== 'photo' && i.kind !== 'title')
							.map((i) => {
								const t = clamp((f - i.at - 4) / 10);
								if (t <= 0) return null;
								const a = [center.x, center.y - center.h / 2 + 14];
								const b = [i.x, i.y - i.h / 2 + 14];
								return <path key={'s' + i.id} d={`M ${a[0]} ${a[1]} Q ${(a[0] + b[0]) / 2} ${Math.max(a[1], b[1]) + 60} ${lerp(a[0], b[0], easeOut(t))} ${lerp(a[1], b[1], easeOut(t))}`} stroke="#B3221E" strokeWidth={5} fill="none" />;
							})}
						{items.map((i) => {
							const t = clamp((f - i.at) / 8);
							if (t <= 0) return null;
							const s = easeOut(t);
							const bg = i.kind === 'text' ? i.color ?? '#F7E58A' : '#F4F1EA';
							return (
								<g key={i.id} transform={`translate(${i.x},${i.y}) rotate(${i.rot}) scale(${lerp(1.25, 1, s)})`} opacity={s}>
									<rect x={-i.w / 2 + 10} y={-i.h / 2 + 14} width={i.w} height={i.h} fill="rgba(0,0,0,0.28)" />
									<rect x={-i.w / 2} y={-i.h / 2} width={i.w} height={i.h} fill={bg} stroke="#8A7A5A" strokeWidth={2} />
									{i.kind === 'title' && <text x={0} y={22} textAnchor="middle" fontFamily={CAPS} fontSize={64} fill={INK}>{i.text}</text>}
									{i.kind === 'photo' && (
										<g>
											<rect x={-i.w / 2 + 18} y={-i.h / 2 + 18} width={i.w - 36} height={i.h - 80} fill="#9FB4C8" />
											<clipPath id={'cp16' + i.id}>
												<rect x={-i.w / 2 + 18} y={-i.h / 2 + 18} width={i.w - 36} height={i.h - 80} />
											</clipPath>
											<g clipPath={`url(#cp16${i.id})`}>
												<g transform={`translate(0,${i.h / 2 - 60}) scale(0.95)`}>
													<Character outfit={CAST[i.who ?? 'TZ']} expression="smug" x={0} y={150} blink={isBlinking(abs, 7)} shadow={0} />
												</g>
											</g>
											<text x={0} y={i.h / 2 - 22} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={36} fill={INK}>{i.sub}</text>
										</g>
									)}
									{i.kind === 'carton' && (
										<g>
											<g transform="translate(0,-6)">
												<MiniCarton crack />
											</g>
											<text x={0} y={i.h / 2 - 16} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={30} fill={INK}>{i.sub}</text>
										</g>
									)}
									{i.kind === 'text' && (
										<g>
											<text x={0} y={6} textAnchor="middle" fontFamily={CAPS} fontSize={i.text && i.text.length > 11 ? 38 : 50} fill={INK}>{i.text}</text>
											{i.sub && <text x={0} y={46} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={28} fill="#5A4A3A">{i.sub}</text>}
										</g>
									)}
									<Pin x={0} y={-i.h / 2 + 14} />
								</g>
							);
						})}
						<rect x={180} y={40} width={1700} height={1000} fill="url(#lamp16)" />
					</svg>
				</div>
			</div>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				<g transform={`translate(${lerp(-220, 0, easeOut(f / 10))},0)`}>
					<Character outfit={HOST} x={190} y={1230} scale={1.45} view="3q" expression={p.hostE ?? 'thinking'} pose="pointing" blink={isBlinking(abs, 3)} shadow={0} />
				</g>
			</svg>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at 55% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.3) 100%)'}} />
		</AbsoluteFill>
	);
};

// ---------------- 3D cracked milk carton (recurring motif), toon-shaded ----------------
const gradient = (() => {
	const t = new THREE.DataTexture(new Uint8Array([100, 180, 255]), 3, 1, THREE.RedFormat);
	t.minFilter = THREE.NearestFilter;
	t.magFilter = THREE.NearestFilter;
	t.needsUpdate = true;
	return t;
})();
const cartonTexture = (crack: number) => {
	const c = document.createElement('canvas');
	c.width = 512;
	c.height = 640;
	const g = c.getContext('2d')!;
	g.fillStyle = '#F4F8FC';
	g.fillRect(0, 0, 512, 640);
	g.fillStyle = '#2C5AA8';
	g.fillRect(0, 330, 512, 120);
	g.fillStyle = '#FFFFFF';
	g.font = 'bold 92px sans-serif';
	g.textAlign = 'center';
	g.fillText('LATTE', 256, 420);
	g.fillStyle = '#2C5AA8';
	g.font = 'bold 54px sans-serif';
	g.fillText('LUNGA CONSERVAZIONE', 256, 540);
	if (crack > 0) {
		g.strokeStyle = '#111';
		g.lineWidth = 14;
		g.lineJoin = 'round';
		g.beginPath();
		const pts = [[256, 0], [236, 90], [282, 170], [228, 270], [270, 360], [232, 460], [262, 560], [246, 640]];
		const n = Math.max(2, Math.round(pts.length * crack));
		g.moveTo(pts[0][0], pts[0][1]);
		for (let i = 1; i < n; i++) g.lineTo(pts[i][0], pts[i][1]);
		g.stroke();
	}
	const t = new THREE.CanvasTexture(c);
	t.colorSpace = THREE.SRGBColorSpace;
	return t;
};
const Outlined: React.FC<{children: React.ReactNode; geo: React.ReactNode; s?: number}> = ({children, geo, s = 1.035}) => (
	<group>
		<mesh>
			{geo}
			{children}
		</mesh>
		<mesh scale={s}>
			{geo}
			<meshBasicMaterial color="#111111" side={THREE.BackSide} />
		</mesh>
	</group>
);
const CamRig: React.FC<{pos: [number, number, number]; look: [number, number, number]}> = ({pos, look}) => {
	const {camera} = useThree();
	React.useLayoutEffect(() => {
		camera.position.set(...pos);
		camera.lookAt(...look);
		camera.updateProjectionMatrix();
	}, [pos, look, camera]);
	return null;
};
export const Carton3D: React.FC<{crack?: number}> = ({crack = 1}) => {
	const f = useCurrentFrame();
	const {width, height, durationInFrames} = useVideoConfig();
	const t = interpolate(f, [0, durationInFrames], [0, 1], {easing: Easing.inOut(Easing.cubic)});
	const tex = useMemo(() => cartonTexture(crack), [crack]);
	const ang = lerp(-0.5, 0.3, t);
	const r = lerp(7.5, 5.6, t);
	const bills = Array.from({length: 14}).map((_, i) => {
		const ph = ((f / 60 + i / 14) % 1);
		return {x: Math.sin(i * 2.3) * 0.8, y: 1.6 - ph * 3.4, z: 1.3 + Math.cos(i) * 0.4, rot: f * 0.05 + i};
	});
	return (
		<ThreeCanvas width={width} height={height} style={{background: 'linear-gradient(180deg,#0E1430 0%,#2A1E4A 70%,#4A2A5A 100%)'}}>
			<CamRig pos={[Math.sin(ang) * r - 3.2, lerp(2.8, 1.7, t), Math.cos(ang) * r]} look={[-3.2, 1.4, 0]} />
			<ambientLight intensity={0.85} />
			<directionalLight position={[4, 8, 6]} intensity={1.5} color="#FFF0D0" />
			<spotLight position={[0, 7, 3]} angle={0.5} intensity={60} penumbra={0.6} color="#FFE8B8" />
			<mesh position={[0, -0.6, 0]}>
				<cylinderGeometry args={[3.2, 3.2, 0.2, 48]} />
				<meshToonMaterial color="#8A6A4A" gradientMap={gradient} />
			</mesh>
			<group position={[0, 1, 0]}>
				<Outlined geo={<boxGeometry args={[2, 3, 1.6]} />}>
					<meshToonMaterial map={tex} gradientMap={gradient} />
				</Outlined>
				<group position={[0, 1.95, 0]} rotation={[0, Math.PI / 4, 0]} scale={[1.42, 1, 1.13]}>
					<Outlined geo={<coneGeometry args={[1.0, 0.9, 4]} />} s={1.05}>
						<meshToonMaterial color="#E8EEF2" gradientMap={gradient} />
					</Outlined>
				</group>
			</group>
			{[-1, 1].map((side) => (
				<group key={side} position={[side * 4.2 - 3.2, 0, -1.5]}>
					{[0, 1, 2, 3].map((row) =>
						Array.from({length: 7}).map((_, k) => (
							<mesh key={`${row}-${k}`} position={[0, -0.2 + row * 1.1, -4 + k * 1.3]}>
								<boxGeometry args={[0.7, 0.9, 1.0]} />
								<meshToonMaterial color={['#F4F8FC', '#E8C060', '#C33631', '#2C5AA8'][(row + k) % 4]} gradientMap={gradient} />
							</mesh>
						)),
					)}
					<mesh position={[0, 4.6, 0]}>
						<boxGeometry args={[0.15, 0.15, 9]} />
						<meshBasicMaterial color={side > 0 ? '#FF5A7A' : '#9FF0FF'} />
					</mesh>
				</group>
			))}
			<pointLight position={[-3.2, 4, 2]} intensity={25} distance={12} color="#FF8AB0" />
			{bills.map((b, i) => (
				<mesh key={i} position={[b.x, b.y, b.z]} rotation={[b.rot, b.rot * 0.7, 0.3]}>
					<planeGeometry args={[0.55, 0.26]} />
					<meshToonMaterial color="#8FBF6A" gradientMap={gradient} side={THREE.DoubleSide} />
				</mesh>
			))}
		</ThreeCanvas>
	);
};

Object.assign(TEMPLATES2, {board16: Board16, carton3d: ({p}: TP) => <Carton3D {...p} />});

// ---------------- overlays ----------------
const Digit: React.FC<{v: number}> = ({v}) => {
	const base = Math.floor(v);
	const frac = v - base;
	return (
		<div style={{position: 'relative', width: 38, height: 54, overflow: 'hidden', background: 'linear-gradient(180deg,#111 0%,#2A2A2A 50%,#111 100%)', margin: '0 2px', borderRadius: 5, boxShadow: 'inset 0 5px 7px rgba(0,0,0,0.7), inset 0 -5px 7px rgba(0,0,0,0.7)'}}>
			{[0, 1].map((k) => (
				<div key={k} style={{position: 'absolute', left: 0, width: 38, height: 54, top: (k - frac) * 54, textAlign: 'center', fontFamily: CAPS, fontSize: 42, lineHeight: '54px', color: '#F4F1EA'}}>
					{(base + k) % 10}
				</div>
			))}
		</div>
	);
};
export const YearTicker16: React.FC<{year: number; opacity: number}> = ({year, opacity}) => {
	const d = String(Math.floor(year)).padStart(4, '0').split('');
	const frac = year - Math.floor(year);
	return (
		<div style={{position: 'absolute', top: 36, right: 40, display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', background: 'linear-gradient(180deg,#F2D27A,#B8902E)', border: `4px solid ${INK}`, borderRadius: 12, boxShadow: '0 8px 0 rgba(0,0,0,0.3)', opacity}}>
			<div style={{fontFamily: CAPS, fontSize: 24, color: INK, writingMode: 'vertical-rl', transform: 'rotate(180deg)'}}>ANNO</div>
			<div style={{display: 'flex'}}>
				{d.map((x, i) => (
					<Digit key={i} v={i === 3 ? Number(x) + frac : Number(x)} />
				))}
			</div>
		</div>
	);
};
export const SubscribePop16: React.FC<{f: number; len: number}> = ({f, len}) => {
	if (f < 0 || f > len) return null;
	const inT = easeOut(f / 8);
	const outT = f > len - 8 ? (len - f) / 8 : 1;
	const clicked = f > 28;
	return (
		<div style={{position: 'absolute', bottom: 60, right: 60, opacity: Math.min(inT, outT), transform: `translateY(${(1 - inT) * 60}px)`}}>
			<div style={{display: 'flex', alignItems: 'center', gap: 16, background: '#fff', border: `5px solid ${INK}`, borderRadius: 60, padding: '12px 22px 12px 14px', boxShadow: '0 10px 0 rgba(0,0,0,0.3)'}}>
				<div style={{width: 66, height: 66, borderRadius: 33, background: '#1A1A1A', border: `4px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
					<svg width={38} height={38} viewBox="0 0 44 44">
						<path d="M 8 36 L 30 8 L 37 14 L 15 42 L 6 42 Z" fill="#F4F1EA" />
					</svg>
				</div>
				<div style={{fontFamily: CAPS, fontSize: 40, color: INK}}>Matita Nera</div>
				<div style={{fontFamily: CAPS, fontSize: 34, color: '#fff', background: clicked ? '#6A6A6A' : '#C33631', borderRadius: 40, padding: '8px 22px', transform: `scale(${f > 24 && f < 30 ? 0.9 : 1})`}}>{clicked ? 'ISCRITTO ✓' : 'ISCRIVITI'}</div>
			</div>
		</div>
	);
};
export const EndCTA: React.FC<{f: number}> = ({f}) => {
	if (f < 0) return null;
	const t = easeOut(f / 12);
	return (
		<AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 110, background: `rgba(0,0,0,${0.35 * t})`}}>
			<div style={{fontFamily: HAND, fontWeight: 700, fontSize: 56, color: '#fff', opacity: t, textShadow: '0 3px 8px rgba(0,0,0,0.7)', marginBottom: 20}}>Continua nel video completo…</div>
			<div style={{fontFamily: CAPS, fontSize: 52, color: '#fff', background: '#C33631', borderRadius: 40, padding: '12px 36px', opacity: t, transform: `scale(${lerp(1.3, 1, t)})`}}>ISCRIVITI A MATITA NERA</div>
		</AbsoluteFill>
	);
};
