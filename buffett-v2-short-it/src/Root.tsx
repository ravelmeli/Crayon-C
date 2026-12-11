import React from 'react';
import {Composition} from 'remotion';
import {ShortVideo} from './short/ShortVideo';
import {House3D} from './v2/House3D';
import {TOTAL} from './lib';

export const RemotionRoot: React.FC = () => (
	<>
		<Composition id="BuffettV2" component={ShortVideo} durationInFrames={TOTAL} fps={30} width={1080} height={1920} defaultProps={{muted: false}} />
		<Composition id="House3DTest" component={House3D} durationInFrames={90} fps={30} width={1080} height={1920} defaultProps={{night: true}} />
	</>
);
