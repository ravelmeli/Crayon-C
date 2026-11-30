import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Fonts} from '../ui/Fonts';
import {BEATS} from './BeatsShort';
import {Captions, SlamV, StampV, TagV, TitleV, VTPL} from './ShortTpl';

const Host: React.FC<{i: number}> = ({i}) => {
	const f = useCurrentFrame();
	const b = BEATS[i];
	const C = VTPL[b.tpl];
	const o = b.o ?? {};
	return (
		<AbsoluteFill style={{overflow: 'hidden'}}>
			<C f={f} len={b.to - b.at} abs={b.at + f} p={b.p ?? {}} />
			{o.stamp && <StampV f={f - 3} text={o.stamp} />}
			{o.tag && <TagV f={f - (o.tagAt ?? 6)} text={o.tag} sub={o.tagSub} />}
			{o.slam && <SlamV f={f} at={o.slamAt ?? 6} text={o.slam} y={o.slamY ?? 520} color={o.slamColor} />}
			{o.title && <TitleV f={f} hold={84} lines={[{t: '1.000 MILIARDI', accent: true}, {t: 'IN UN GIORNO'}, {t: 'IL CEO DI NVIDIA È TORNATO'}]} />}
		</AbsoluteFill>
	);
};

const CaptionLayer: React.FC = () => {
	const abs = useCurrentFrame();
	const b = BEATS.find((x) => abs >= x.at && abs < x.to);
	return <Captions abs={abs} hide={!b || b.tpl === 'card'} />;
};

export const ShortVideo: React.FC<{muted?: boolean}> = ({muted}) => (
	<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
		<Fonts />
		{BEATS.map((b, i) => (
			<Sequence key={b.id} from={b.at} durationInFrames={Math.max(1, b.to - b.at)}>
				<Host i={i} />
			</Sequence>
		))}
		<CaptionLayer />
		{!muted && <Audio src={staticFile('vo.wav')} />}
	</AbsoluteFill>
);
