import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, useVideoConfig, interpolate, Easing} from 'remotion';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';

// Toon-shaded 3D Omaha house with black outlines (inverted-hull), camera crane/orbit.
const gradient = (() => {
	const data = new Uint8Array([90, 170, 255]);
	const t = new THREE.DataTexture(data, 3, 1, THREE.RedFormat);
	t.minFilter = THREE.NearestFilter;
	t.magFilter = THREE.NearestFilter;
	t.needsUpdate = true;
	return t;
})();

const Toon: React.FC<{geo: React.ReactNode; color: string; pos?: [number, number, number]; rot?: [number, number, number]; outline?: number; emissive?: string}> = ({geo, color, pos = [0, 0, 0], rot = [0, 0, 0], outline = 0.035, emissive}) => (
	<group position={pos} rotation={rot}>
		<mesh>
			{geo}
			<meshToonMaterial color={color} gradientMap={gradient} emissive={emissive ?? '#000000'} emissiveIntensity={emissive ? 0.9 : 0} />
		</mesh>
		<mesh scale={1 + outline}>
			{geo}
			<meshBasicMaterial color="#111111" side={THREE.BackSide} />
		</mesh>
	</group>
);

const roofGeo = () => {
	const g = new THREE.BufferGeometry();
	const w = 2.3, d = 1.8, h = 1.2;
	const v = new Float32Array([
		-w, 0, -d, w, 0, -d, 0, h, -d,
		-w, 0, d, 0, h, d, w, 0, d,
		-w, 0, -d, 0, h, -d, 0, h, d, -w, 0, -d, 0, h, d, -w, 0, d,
		w, 0, -d, w, 0, d, 0, h, d, w, 0, -d, 0, h, d, 0, h, -d,
	]);
	g.setAttribute('position', new THREE.BufferAttribute(v, 3));
	g.computeVertexNormals();
	return g;
};

export const House3D: React.FC<{night?: boolean; from?: number; to?: number; a0?: number; a1?: number; r0?: number; r1?: number; y0?: number; y1?: number}> = ({night = true, from = 0, to = 1, a0 = -0.9, a1 = 0.4, r0 = 13, r1 = 10, y0 = 8, y1 = 3.2}) => {
	const f = useCurrentFrame();
	const {width, height, durationInFrames} = useVideoConfig();
	const t = interpolate(f, [0, durationInFrames], [from, to], {easing: Easing.inOut(Easing.cubic)});
	const ang = a0 + (a1 - a0) * t;
	const r = r0 + (r1 - r0) * t;
	const camY = y0 + (y1 - y0) * t;
	
	const sky = night ? '#22305A' : '#9FC8E8';
	const win = night ? '#F2C744' : '#C9DCEA';
	return (
		<ThreeCanvas width={width} height={height} style={{background: sky}} camera={{fov: 42, position: [Math.sin(ang) * r, camY, Math.cos(ang) * r]}}
			onCreated={({camera}) => camera.lookAt(0, 1.2, 0)}>
			<CamRig ang={ang} r={r} y={camY} />
			<ambientLight intensity={night ? 0.55 : 0.9} />
			<directionalLight position={[5, 9, 6]} intensity={night ? 0.9 : 1.6} color={night ? '#B8C8FF' : '#FFF4D8'} />
			<Toon geo={<boxGeometry args={[40, 0.2, 40]} />} color={night ? '#2E4A2A' : '#6E9A4A'} pos={[0, -0.1, 0]} outline={0} />
			<Toon geo={<boxGeometry args={[4, 2.4, 3.2]} />} color="#E8DCC0" pos={[0, 1.2, 0]} />
			<group position={[0, 3.05, 0]} rotation={[0, Math.PI / 4, 0]} scale={[1.45, 1, 1.15]}>
				<Toon geo={<coneGeometry args={[2.25, 1.3, 4]} />} color="#7A4A3A" />
			</group>
			<Toon geo={<boxGeometry args={[0.5, 1.2, 0.5]} />} color="#8A5A44" pos={[1.1, 3.2, -0.4]} />
			{[-1.1, 1.1].map((x) => (
				<Toon key={x} geo={<boxGeometry args={[0.8, 0.8, 0.06]} />} color={win} emissive={night ? '#F2C744' : undefined} pos={[x, 1.5, 1.62]} outline={0.08} />
			))}
			<Toon geo={<boxGeometry args={[0.7, 1.3, 0.06]} />} color="#6E4726" pos={[0, 0.65, 1.62]} outline={0.06} />
			<Toon geo={<boxGeometry args={[0.9, 0.04, 4]} />} color="#B8B0A0" pos={[0, 0.02, 3.6]} outline={0} />
			{[[-4, -2], [4.5, -1.5], [-5, 3], [5, 3.5], [-2, -5], [3, -5]].map(([x, z], i) => (
				<group key={i} position={[x, 0, z]}>
					<Toon geo={<cylinderGeometry args={[0.15, 0.2, 1.4, 8]} />} color="#5A4030" pos={[0, 0.7, 0]} />
					<Toon geo={<sphereGeometry args={[0.9, 16, 12]} />} color={night ? '#22402A' : '#4E7A3A'} pos={[0, 2, 0]} />
				</group>
			))}
			{night && <pointLight position={[0, 1.5, 3]} intensity={6} distance={8} color="#F2C744" />}
		</ThreeCanvas>
	);
};

const CamRig: React.FC<{ang: number; r: number; y: number}> = ({ang, r, y}) => {
	const {camera} = useThree();
	React.useLayoutEffect(() => {
		camera.position.set(Math.sin(ang) * r, y, Math.cos(ang) * r);
		camera.lookAt(0, 1.3, 0);
		camera.updateProjectionMatrix();
	}, [ang, r, y, camera]);
	return null;
};
