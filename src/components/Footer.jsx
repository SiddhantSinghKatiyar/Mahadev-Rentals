import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import logo from '../assets/logo.jpg';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border bg-background text-foreground">
      <div className="container-px mx-auto max-w-7xl py-16">
        <div className="grid gap-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand details and social icons */}
          <div className="sm:col-span-2 lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold text-foreground">
              <img
                src={logo}
                alt="Mahadev Unipessoal Lda Logo"
                className="h-12 w-12 object-contain mix-blend-multiply"
              />
              Mahadev Unipessoal Lda
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground leading-relaxed">
              {t('footer_desc')}
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex gap-3">
              <a
                href="#"
                className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:bg-foreground hover:text-background hover:scale-105 active:scale-95"
                aria-label="Instagram"
              >
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a
                href="#"
                className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:bg-foreground hover:text-background hover:scale-105 active:scale-95"
                aria-label="Twitter"
              >
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                </svg>
              </a>
              <a
                href="#"
                className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:bg-foreground hover:text-background hover:scale-105 active:scale-95"
                aria-label="LinkedIn"
              >
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Company Navigation */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t('footer_company')}
            </div>
            <ul className="mt-4 space-y-3 text-sm font-medium">
              <li>
                <Link to="/cars" className="text-muted-foreground hover:text-accent transition-colors">
                  {t('nav_cars')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-accent transition-colors">
                  {t('nav_about')}
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-muted-foreground hover:text-accent transition-colors">
                  {t('nav_services')}
                </Link>
              </li>
              <li>
                <Link to="/app" className="text-muted-foreground hover:text-accent transition-colors">
                  {t('nav_app')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-muted-foreground hover:text-accent transition-colors">
                  {t('nav_contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal Navigation */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t('footer_legal')}
            </div>
            <ul className="mt-4 space-y-3 text-sm font-medium">
              <li>
                <Link to="/privacy" className="text-muted-foreground hover:text-accent transition-colors">
                  {t('footer_privacy')}
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-muted-foreground hover:text-accent transition-colors">
                  {t('footer_terms')}
                </Link>
              </li>

            </ul>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground md:flex-row md:items-center">
          <div>
            © {currentYear} Mahadev Unipessoal Lda. {t('footer_rights')}
          </div>
          <div>
            {t('footer_crafted')}
          </div>
        </div>
      </div>
    </footer>
  );
}
