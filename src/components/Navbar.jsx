import React, { useState } from 'react';
import { Link as RouterLink, NavLink as RouterNavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import logo from '../assets/logo.jpg';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { toggleLanguage, t } = useLanguage();

  const toggleMenu = () => setIsOpen(!isOpen);

  // Navigation items from the reference site (as paths)
  const navItems = [
    { label: t('nav_cars'), to: '/cars' },
    { label: t('nav_about'), to: '/about' },
    { label: t('nav_services'), to: '/services' },
    { label: t('nav_app'), to: '/app' },
    { label: t('nav_contact'), to: '/contact' },
  ];

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      >
        <div className="container-px mx-auto max-w-7xl py-5">
          <div className="flex items-center justify-between rounded-full border border-border/60 bg-background/70 px-6 py-3 backdrop-blur-xl shadow-sm">
            {/* Logo */}
            <RouterLink to="/" className="flex items-center gap-2 font-display text-base font-bold tracking-tight text-foreground">
              <img
                src={logo}
                alt="Mahadev Unipessoal Lda Logo"
                className="h-11 w-11 object-contain mix-blend-multiply"
              />
              Mahadev
              <span className="text-muted-foreground font-medium hidden sm:inline"> Unipessoal Lda</span>
            </RouterLink>

            {/* Desktop Navigation Links */}
            <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
              {navItems.map((item) => (
                <RouterNavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `transition-colors duration-200 ${
                      isActive ? 'text-foreground font-semibold' : 'text-muted-foreground hover:text-foreground'
                    }`
                  }
                >
                  {item.label}
                </RouterNavLink>
              ))}
            </nav>

            {/* CTA & Mobile Toggle */}
            <div className="flex items-center gap-4">
              <button
                onClick={toggleLanguage}
                className="group hidden sm:inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-all duration-200 hover:bg-foreground/90 active:scale-95 cursor-pointer"
              >
                {t('nav_btn')}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              {/* Hamburger Icon */}
              <button
                onClick={toggleMenu}
                className="grid h-9 w-9 place-items-center rounded-full border border-border/60 text-muted-foreground hover:text-foreground md:hidden hover:bg-muted/50 transition-colors"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-md pt-24 px-6 md:hidden flex flex-col justify-between pb-8 overflow-y-auto"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div className="flex flex-col gap-6 text-xl font-semibold">
              {navItems.map((item) => (
                <RouterNavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `py-3 border-b border-border/60 transition-colors ${
                      isActive ? 'text-accent font-bold' : 'hover:text-accent'
                    }`
                  }
                >
                  {item.label}
                </RouterNavLink>
              ))}
            </div>
            
            <div className="flex flex-col gap-4">
              <button
                onClick={() => {
                  toggleLanguage();
                  setIsOpen(false);
                }}
                className="flex items-center justify-center gap-2 rounded-2xl bg-foreground py-4 text-base font-semibold text-background shadow-md cursor-pointer"
              >
                {t('nav_btn')}
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
