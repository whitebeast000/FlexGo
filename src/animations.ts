import React from 'react';
import SkeletonAnimation from './SkeletonAnimation';
import FrontAnimation from './FrontAnimation';
import { ANIM_DATA } from './animationData';
import { FRONT_DATA } from './frontData';

// exercise id -> animation component.
// Side-view animations come from animationData.ts; front-view ones (frontData.ts) replace them for the same id.
const side = Object.entries(ANIM_DATA).map(([id, spec]) => [id, () => React.createElement(SkeletonAnimation, spec)] as const);
const front = Object.entries(FRONT_DATA).map(([id, spec]) => [id, () => React.createElement(FrontAnimation, spec)] as const);

export const ANIMATIONS: Record<string, React.ComponentType> = Object.fromEntries([...side, ...front]);
