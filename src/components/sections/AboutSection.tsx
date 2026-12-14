import Image, { StaticImageData } from 'next/image';
import { Code, Coffee } from 'lucide-react';

interface AboutSectionProps {
  perfilImage: StaticImageData;
}

export const AboutSection = ({ perfilImage }: AboutSectionProps) => {
  return (
    <section id="about" className="portfolio-section about-section">
      <div className="section-inner about-grid">
        <div className="about-copy">
          <h2 className="section-heading gsap-reveal">
            <span>Sobre</span> Mí
          </h2>
          <p className="gsap-reveal">
            Me encanta enfrentar nuevos retos y aprender, con el fin de utilizar herramientas y tecnologías modernas. Mis proyectos personales y mi experiencia en una pasantía me han permitido adquirir habilidades prácticas en el desarrollo web. Tengo interés por participar en proyectos desafiantes y quiero colaborar con personas talentosas con el objetivo de crear soluciones innovadoras. En cuanto a mis habilidades, destacaría mi capacidad para trabajar en equipo, el enfoque en la resolución de problemas y el ánimo para aprender y afrontar nuevos retos. Me motiva el trabajo con el objetivo de construir soluciones digitales que generen un impacto positivo.
          </p>
          <div className="about-highlights">
            {[
              { icon: Code, label: 'Desarrollo Web' },
              { icon: Coffee, label: 'Coding & Coffee' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="about-highlight gsap-reveal">
                <Icon aria-hidden="true" />
                <p>{label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="about-portrait gsap-reveal">
          <Image
            src={perfilImage}
            alt="Profile"
            width={600}
            height={600}
          />
        </div>
      </div>
    </section>
  );
};
