import { Mail } from 'lucide-react';

export const ContactSection = () => {
  const email = 'tony13.aekc@gmail.com';

  return (
    <section id="contact" className="contact-section">
      <div className="section-inner">
        <h2 className="section-heading gsap-reveal">
          <span>Contacta</span> Conmigo
        </h2>
        <p className="gsap-reveal">
          Me encantaría formar parte de tu equipo y contribuir con nuevas ideas.
        </p>
        <p className="contact-email gsap-reveal">
          Correo electrónico: <span>{email}</span>
        </p>
        <a className="contact-button gsap-reveal" href={`mailto:${email}`}>
          <Mail className="mr-2 h-5 w-5" aria-hidden="true" />
          Enviar Mensaje
        </a>
      </div>
    </section>
  );
};
