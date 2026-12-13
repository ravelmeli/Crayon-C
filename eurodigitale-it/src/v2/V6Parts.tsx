import React, {useMemo} from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {Layer} from '../camera/Camera';
import {Character} from '../rig/Character';
import {INK} from '../rig/outfits';
import {isBlinking, lerp} from '../lib';
import {FLOOR} from '../sets/Sets';
import {CAST, SETS, TEMPLATES2} from '../scenes/Tpl2';

type TP = {f: number; len: number; abs: number; p: any};
const FEET = FLOOR + 70;

// =====================================================================
// 1) background life: extras walking behind the action (indoors), birds + clouds + far walker (outdoors)
// =====================================================================
const INDOOR: Record<string, string[]> = {bank: ['V1', 'AU'], branch: ['V4', 'PE'], office: ['V1', 'AU'], dairy: ['V4', 'V1'], deli: ['V5', 'SV'], super: ['V1', 'V5'], bar: ['V1', 'V5']};
const OUTDOOR = new Set(['collecchio', 'track', 'village']);

const Walker: React.FC<{o: string; f: number; speed: number; off: number; dir: 1 | -1; s: number; y: number}> = ({o, f, speed, off, dir, s, y}) => {
	const span = 2900;
	const u = ((f * speed + off) % span + span) % span;
	const x = dir > 0 ? u - 500 : 2400 - u;
	return <Character outfit={CAST[o]} x={x} y={y} scale={s} view="side" mirror={dir < 0} pose="walking" walkPhase={f / 3.4} blink={isBlinking(f, off)} shadow={0.25} expression="neutral" />;
};
const Birds: React.FC<{f: number}> = ({f}) => (
	<g>
		{[0, 1, 2, 3].map((i) => {
			const x = ((f * (2.2 + i * 0.3) + i * 520) % 2600) - 300;
			const y = 120 + i * 38 + Math.sin(f / 9 + i) * 8;
			const flap = Math.sin(f / 3 + i * 2) * 10;
			return <path key={i} d={`M ${x - 18} ${y - flap} Q ${x - 8} ${y - 4} ${x} ${y} Q ${x + 8} ${y - 4} ${x + 18} ${y - flap}`} stroke={INK} strokeWidth={3.5} fill="none" strokeLinecap="round" />;
		})}
	</g>
);
const Clouds: React.FC<{f: number}> = ({f}) => (
	<g opacity={0.85}>
		{[0, 1, 2].map((i) => {
			const x = ((f * 0.5 + i * 900) % 3200) - 600;
			const y = 70 + i * 60;
			return (
				<g key={i} transform={`translate(${x},${y})`}>
					<ellipse cx={0} cy={0} rx={110} ry={34} fill="#FFFFFF" />
					<ellipse cx={-60} cy={6} rx={60} ry={26} fill="#FFFFFF" />
					<ellipse cx={70} cy={8} rx={70} ry={24} fill="#FFFFFF" />
				</g>
			);
		})}
	</g>
);

for (const k of Object.keys(SETS)) {
	const S = SETS[k];
	const Orig = S.C;
	const extras = INDOOR[k];
	const outdoor = OUTDOOR.has(k);
	if (!extras && !outdoor) continue;
	SETS[k] = {
		...S,
		C: ({f, st}) => (
			<>
				{outdoor && (
					<Layer p={0.35}>
						<Clouds f={f} />
						<Birds f={f} />
					</Layer>
				)}
				<Orig f={f} st={st} />
				<Layer p={0.9}>
					<g style={{filter: 'blur(1.2px)'}} opacity={0.92}>
						{extras ? (
							<>
								<Walker o={extras[0]} f={f} speed={3.1} off={300} dir={1} s={0.7} y={FEET - 75} />
								<Walker o={extras[1]} f={f} speed={2.6} off={1700} dir={-1} s={0.66} y={FEET - 82} />
							</>
						) : k === 'track' ? null : (
							<Walker o="V5" f={f} speed={1.8} off={900} dir={1} s={0.5} y={FEET - 120} />
						)}
					</g>
				</Layer>
			</>
		),
	};
}

// =====================================================================
// 2) 3D toon factory: the small Collecchio milk plant (1961), a truck drives out
// =====================================================================
const gradient = (() => {
	const t = new THREE.DataTexture(new Uint8Array([110, 185, 255]), 3, 1, THREE.RedFormat);
	t.minFilter = THREE.NearestFilter;
	t.magFilter = THREE.NearestFilter;
	t.needsUpdate = true;
	return t;
})();
const signTex = (text: string, bg: string, fg: string, w = 1024, h = 256) => {
	const c = document.createElement('canvas');
	c.width = w;
	c.height = h;
	const g = c.getContext('2d')!;
	g.fillStyle = bg;
	g.fillRect(0, 0, w, h);
	g.strokeStyle = '#111';
	g.lineWidth = 16;
	g.strokeRect(8, 8, w - 16, h - 16);
	g.fillStyle = fg;
	g.font = `bold ${Math.round(h * 0.52)}px sans-serif`;
	g.textAlign = 'center';
	g.textBaseline = 'middle';
	g.fillText(text, w / 2, h / 2 + 6);
	const t = new THREE.CanvasTexture(c);
	t.colorSpace = THREE.SRGBColorSpace;
	return t;
};
const Ol: React.FC<{children: React.ReactNode; geo: React.ReactNode; s?: number; position?: [number, number, number]; rotation?: [number, number, number]}> = ({children, geo, s = 1.03, position, rotation}) => (
	<group position={position} rotation={rotation}>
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
const Rig: React.FC<{pos: [number, number, number]; look: [number, number, number]}> = ({pos, look}) => {
	const {camera} = useThree();
	React.useLayoutEffect(() => {
		camera.position.set(...pos);
		camera.lookAt(...look);
		camera.updateProjectionMatrix();
	}, [pos, look, camera]);
	return null;
};
const Toon: React.FC<{c: string; map?: THREE.Texture}> = ({c, map}) => <meshToonMaterial color={map ? '#ffffff' : c} map={map} gradientMap={gradient} />;

export const Factory3D: React.FC<{len: number}> = ({len}) => {
	const f = useCurrentFrame();
	const {width, height} = useVideoConfig();
	const t = interpolate(f, [0, len], [0, 1], {easing: Easing.inOut(Easing.cubic), extrapolateRight: 'clamp'});
	const sign = useMemo(() => signTex('PARMALAT', '#2C5AA8', '#FFFFFF'), []);
	const ang = lerp(0.75, 0.2, t);
	const r = lerp(17, 13, t);
	const truckZ = lerp(1.5, 9, interpolate(f, [len * 0.25, len], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
	const smoke = Array.from({length: 6}).map((_, i) => {
		const ph = (f / 45 + i / 6) % 1;
		return {y: 7.4 + ph * 4, x: 3.6 + ph * 1.6, s: 0.4 + ph * 0.9, o: 1 - ph};
	});
	return (
		<ThreeCanvas width={width} height={height} style={{background: 'linear-gradient(180deg,#8EC5E8 0%,#CFE6F2 60%,#F4E6C8 100%)'}}>
			<Rig pos={[Math.sin(ang) * r, lerp(7.5, 5.2, t), Math.cos(ang) * r]} look={[0, 2, 0]} />
			<ambientLight intensity={1.0} />
			<directionalLight position={[8, 12, 6]} intensity={1.6} color="#FFF0D0" />
			{/* ground + road */}
			<mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
				<planeGeometry args={[80, 80]} />
				<Toon c="#8DBA5A" />
			</mesh>
			<mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.5, 0.01, 8]}>
				<planeGeometry args={[3, 16]} />
				<Toon c="#B8B0A0" />
			</mesh>
			{/* main building */}
			<Ol geo={<boxGeometry args={[7, 3.6, 4.5]} />} position={[0, 1.8, -1]}>
				<Toon c="#F4F1EA" />
			</Ol>
			<Ol geo={<boxGeometry args={[7.4, 0.5, 4.9]} />} position={[0, 3.85, -1]}>
				<Toon c="#C33631" />
			</Ol>
			{/* sign */}
			<mesh position={[0, 2.9, 1.27]}>
				<planeGeometry args={[4.2, 1.05]} />
				<meshBasicMaterial map={sign} />
			</mesh>
			{/* windows + door */}
			{[-2.6, -1.6, 1.6, 2.6].map((x) => (
				<Ol key={x} geo={<boxGeometry args={[0.7, 0.8, 0.1]} />} position={[x, 1.6, 1.26]}>
					<Toon c="#9FD3F0" />
				</Ol>
			))}
			<Ol geo={<boxGeometry args={[1.6, 2.0, 0.1]} />} position={[0, 1.0, 1.26]}>
				<Toon c="#6E4726" />
			</Ol>
			{/* silos */}
			{[-5.2, -6.8].map((x, i) => (
				<group key={x}>
					<Ol geo={<cylinderGeometry args={[0.8, 0.8, 5.2 - i * 0.6, 24]} />} position={[x, (5.2 - i * 0.6) / 2, -1.5]}>
						<Toon c="#DCE4EA" />
					</Ol>
					<Ol geo={<coneGeometry args={[0.85, 0.7, 24]} />} position={[x, 5.2 - i * 0.6 + 0.35, -1.5]}>
						<Toon c="#AAB4BC" />
					</Ol>
				</group>
			))}
			{/* chimney + smoke */}
			<Ol geo={<cylinderGeometry args={[0.35, 0.45, 7, 16]} />} position={[3.6, 3.5, -2.6]}>
				<Toon c="#B5543A" />
			</Ol>
			{smoke.map((s, i) => (
				<mesh key={i} position={[s.x, s.y, -2.6]} scale={s.s}>
					<sphereGeometry args={[0.7, 14, 10]} />
					<meshToonMaterial color="#FFFFFF" gradientMap={gradient} transparent opacity={s.o * 0.9} />
				</mesh>
			))}
			{/* trees */}
			{[[-9, -5], [8, -4], [9.5, 2], [-9.5, 3], [6.5, 5]].map(([x, z], i) => (
				<group key={i} position={[x, 0, z]}>
					<Ol geo={<cylinderGeometry args={[0.15, 0.2, 1.2, 8]} />} position={[0, 0.6, 0]}>
						<Toon c="#6E4726" />
					</Ol>
					<Ol geo={<coneGeometry args={[0.9, 2.4, 10]} />} position={[0, 2.2, 0]}>
						<Toon c="#4E8A3A" />
					</Ol>
				</group>
			))}
			{/* truck driving out */}
			<group position={[-0.5, 0, truckZ]}>
				<Ol geo={<boxGeometry args={[1.5, 1.4, 2.4]} />} position={[0, 1.05, -0.6]}>
					<Toon c="#F4F8FC" />
				</Ol>
				<Ol geo={<boxGeometry args={[1.5, 1.1, 1.0]} />} position={[0, 0.9, 1.1]}>
					<Toon c="#2C5AA8" />
				</Ol>
				<mesh position={[0, 1.1, 1.61]}>
					<planeGeometry args={[1.2, 0.45]} />
					<meshBasicMaterial color="#9FD3F0" />
				</mesh>
				{[[-0.75, -1.3], [0.75, -1.3], [-0.75, 1.1], [0.75, 1.1]].map(([x, z], i) => (
					<mesh key={i} position={[x, 0.32, z]} rotation={[0, 0, Math.PI / 2]}>
						<cylinderGeometry args={[0.32, 0.32, 0.25, 16]} />
						<meshBasicMaterial color="#111111" />
					</mesh>
				))}
			</group>
		</ThreeCanvas>
	);
};

Object.assign(TEMPLATES2, {
	factory3d: ({len}: TP) => <Factory3D len={len} />,
});
