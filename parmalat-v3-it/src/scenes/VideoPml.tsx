import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Fonts} from '../ui/Fonts';
import {BEATS_PML} from './BeatsPml';
import {TEMPLATES2} from './Tpl2';
import {TitleOverlay} from '../ui/Cards';
import {EndCTA, SubscribePop16, YearTicker16} from '../v2/V3Parts';
import {clamp, easeOut, lerp} from '../lib';

export const EXCERPT_END = 3699; // end of "…sponsor principale della Brabham."
export const EXCERPT_TOTAL = EXCERPT_END + 75;
export const POP_AT = 2650;
const FLAT = new Set(['card', 'chapter']);

const Host: React.FC<{i: number}> = ({i}) => {
	const f = useCurrentFrame();
	const b = BEATS_PML[i];
	const C = TEMPLATES2[b.tpl];
	const len = b.to - b.at;
	const flat = FLAT.has(b.tpl);
	// cuts: quick settle-zoom + motion blur; cards/chapters: fade through black
	const sc = flat ? 1 : lerp(1.06, 1, easeOut(f / 9));
	const blur = !flat && f < 4 ? (4 - f) * 3 : 0;
	const op = flat ? Math.min(clamp(f / 10), clamp((len - f) / 10)) : 1;
	return (
		<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
			<AbsoluteFill style={{transform: `scale(${sc})`, filter: blur ? `blur(${blur}px)` : undefined, opacity: op}}>
				<C f={f} len={len} abs={b.at + f} p={b.p ?? {}} />
			</AbsoluteFill>
			{b.tpl === 'carton3d' && b.p?.title && <TitleOverlay f={f} lines={b.p.titleLines} />}
		</AbsoluteFill>
	);
};

const yearOf = (b: any): number | undefined => {
	const m = String(b?.p?.stamp ?? '').match(/(1[89]\d\d|20\d\d)/);
	return m ? Number(m[1]) : undefined;
};
const Overlay: React.FC = () => {
	const abs = useCurrentFrame();
	const i = BEATS_PML.findIndex((x) => abs >= x.at && abs < x.to);
	const b = BEATS_PML[i];
	let cur: number | undefined;
	let prev: number | undefined;
	let since = 0;
	for (let k = 0; k <= i; k++) {
		const y = yearOf(BEATS_PML[k]);
		if (y !== undefined) {
			prev = cur;
			cur = y;
			since = BEATS_PML[k].at;
		}
	}
	const hide = !b || FLAT.has(b.tpl) || b.tpl === 'board16' || b.tpl === 'carton3d' || cur === undefined;
	const year = cur === undefined ? 0 : prev === undefined ? cur : lerp(prev, cur, easeOut(clamp((abs - since) / 20)));
	return (
		<>
			{!hide && abs < EXCERPT_END && <YearTicker16 year={year} opacity={1} />}
			<SubscribePop16 f={abs - POP_AT} len={80} />
			<EndCTA f={abs - EXCERPT_END} />
		</>
	);
};

export const VideoPml: React.FC<{muted?: boolean}> = ({muted}) => (
	<AbsoluteFill style={{background: '#000'}}>
		<Fonts />
		{BEATS_PML.filter((b) => b.at < EXCERPT_TOTAL).map((b) => (
			<Sequence key={b.id} from={b.at} durationInFrames={Math.max(1, Math.min(b.to, EXCERPT_TOTAL) - b.at)}>
				<Host i={BEATS_PML.indexOf(b)} />
			</Sequence>
		))}
		<Overlay />
		{!muted && <Audio src={staticFile('vo.wav')} />}
	</AbsoluteFill>
);
