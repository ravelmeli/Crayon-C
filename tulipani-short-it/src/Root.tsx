import React from 'react';
import {Composition} from 'remotion';
import {ShortVideo} from './short/ShortVideo';
import {TOTAL} from './lib';

export const RemotionRoot: React.FC = () => (
	<>
		<Composition id="TulipaniShort" component={ShortVideo} durationInFrames={TOTAL} fps={30} width={1080} height={1920} defaultProps={{muted: false}} />
	</>
);
