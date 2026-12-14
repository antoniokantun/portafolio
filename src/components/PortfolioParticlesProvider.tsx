'use client';

import type { Engine } from '@tsparticles/engine';
import { NextParticlesProvider } from '@tsparticles/nextjs';
import type { PropsWithChildren } from 'react';

const initializeParticles = async (engine: Engine): Promise<void> => {
  const { loadFireflyPreset } = await import('@tsparticles/preset-firefly');
  await loadFireflyPreset(engine);
};

export const PortfolioParticlesProvider = ({ children }: PropsWithChildren) => (
  <NextParticlesProvider init={initializeParticles}>
    {children}
  </NextParticlesProvider>
);
