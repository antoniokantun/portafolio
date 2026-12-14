'use client';
import { Menu, X } from 'lucide-react';

interface NavigationProps {
  isMenuOpen: boolean;
  toggleMenu: () => void;
  setIsMenuOpen: (value: boolean) => void;
}

const links = [
  { href: '#about', label: 'Sobre mí' },
  { href: '#skill', label: 'Habilidades' },
  { href: '#experience', label: 'Experiencia' },
  { href: '#certificates', label: 'Certificados' },
  { href: '#contact', label: 'Contacto' },
];

export const Navigation = ({ isMenuOpen, toggleMenu, setIsMenuOpen }: NavigationProps) => {
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="site-nav" aria-label="Navegación principal">
      <div className="nav-inner">
        <a href="#top" className="nav-brand" onClick={closeMenu}>AEKC</a>

        <div className="nav-links">
          {links.map(({ href, label }) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </div>

        <button
          type="button"
          className="nav-toggle"
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="mobile-links" id="mobile-navigation">
          {links.map(({ href, label }) => (
            <a key={href} href={href} onClick={closeMenu}>{label}</a>
          ))}
        </div>
      )}
    </nav>
  );
};
