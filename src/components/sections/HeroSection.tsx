'use client';
import { useMemo } from 'react';
import Image, { StaticImageData } from 'next/image';
import { NextParticles } from '@tsparticles/nextjs';
import type { ISourceOptions } from '@tsparticles/engine';
import { useReducedMotion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';

interface HeroSectionProps {
  avatarImage: StaticImageData;
}

export const HeroSection = ({ avatarImage }: HeroSectionProps) => {
  const prefersReducedMotion = useReducedMotion();
  const particleOptions = useMemo<ISourceOptions>(
    () => ({
      preset: 'firefly',
      fullScreen: { enable: false },
      background: { color: 'transparent' },
      fpsLimit: 60,
      interactivity: {
        detectsOn: 'window',
        events: {
          onHover: { enable: true, mode: 'trail' },
        },
        modes: {
          trail: {
            delay: 0.08,
            pauseOnStop: true,
            quantity: 3,
          },
        },
      },
      particles: {
        life: { duration: { value: 3, sync: false }, count: 1 },
        move: { speed: 2 },
        opacity: {
          value: { min: 0.18, max: 0.65 },
          animation: { enable: true, speed: 2.5 },
        },
        paint: { fill: { color: { value: '#14b8a6' } } },
        size: { value: { min: 2, max: 4 } },
      },
    }),
    [],
  );

  return (
    <section className="hero-section">
      {!prefersReducedMotion && (
        <div className="hero-particles" aria-hidden="true">
          <NextParticles
            id="hero-mouse-trail"
            className="hero-particles-canvas"
            options={particleOptions}
            style={{ width: '100%', height: '100%' }}
          />
        </div>
      )}
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow hero-reveal">Hola, me llamo</p>
          <h1 className="hero-reveal">
            Antonio
            <span> Emmanuel</span>
          </h1>
          <p className="hero-role hero-reveal">Desarrollador jr</p>
          <div className="hero-socials hero-reveal">
            {[
              { Icon: Github, href: 'https://github.com/antoniokantun', label: 'GitHub' },
              { Icon: Linkedin, href: 'https://www.linkedin.com/in/antonio-emmanuel-kantun-cahum-163b02171/', label: 'LinkedIn' },
              { Icon: Mail, href: 'mailto:tony13.aekc@gmail.com', label: 'Correo electrónico' },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                aria-label={label}
              >
                <Icon className="w-5 h-5 md:w-6 md:h-6" />
              </a>
            ))}
          </div>
        </div>

        <div className="hero-art hero-reveal">
          <Image
            src={avatarImage}
            alt="Developer Avatar"
            width={500}
            height={500}
            priority
          />
        </div>
      </div>
    </section>
  );
};
