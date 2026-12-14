import { Award } from 'lucide-react';

const certificates = ['GitHub Foundations', 'Fundamentos de AI-900 — Microsoft'];

const CertificatesSection = () => {
  return (
    <section id="certificates" className="portfolio-section certificate-section">
      <div className="section-inner">
        <h2 className="section-heading gsap-reveal">
          Mis <span>Certificados</span>
        </h2>
        <div className="certificates-grid">
          {certificates.map((certificate) => (
            <article key={certificate} className="certificate-card gsap-reveal">
              <Award aria-hidden="true" />
              <h3>{certificate}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificatesSection;
