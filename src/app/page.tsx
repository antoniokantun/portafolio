'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import avatarImage from '../public/images/he_sitting_with_notebook.png';
import perfilImage from '../public/images/perfil.jpg';
import { Navigation } from '@/components/sections/Navigation';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ContactSection } from '@/components/sections/ContactSection';
import SkillsSection from '@/components/sections/SkillsSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import CertificatesSection from '@/components/sections/CertificatesSection';

gsap.registerPlugin(ScrollTrigger);

export default function Portfolio() {
  const portfolioRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const portfolio = portfolioRef.current;
    const progress = progressRef.current;

    if (!portfolio || !progress) {
      return;
    }

    const context = gsap.context(() => {
      const motionPreference = gsap.matchMedia();

      motionPreference.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.hero-reveal',
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.14,
            ease: 'power3.out',
          },
        );

        gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((element) => {
          gsap.fromTo(
            element,
            { autoAlpha: 0, y: 30 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.75,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: element,
                start: 'top 88%',
                once: true,
              },
            },
          );
        });

        gsap.fromTo(
          progress,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: portfolio,
              start: 'top top',
              end: 'bottom bottom',
              scrub: true,
            },
          },
        );
      });
    }, portfolio);

    return () => context.revert();
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div ref={portfolioRef} id="top" className="portfolio-page">
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
      <Navigation 
        isMenuOpen={isMenuOpen} 
        toggleMenu={toggleMenu}
        setIsMenuOpen={setIsMenuOpen}
      />

      <main>
        <HeroSection avatarImage={avatarImage} />
        <AboutSection perfilImage={perfilImage} />
        <SkillsSection />
        <ExperienceSection />
        <CertificatesSection />
        <ContactSection />
      </main>
    </div>
  );
}