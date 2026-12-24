import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import wpbLogo from '../assets/wpb.avif';

export default function WhatsAppButton() {
  const { language } = useLanguage();
  const [isHovered, setIsHovered] = useState(false);

  const phoneNumber = '351920390942'; // +351 920390942
  const messageEn = encodeURIComponent("Hello Mahadev Unipessoal Lda, I'm interested in renting a vehicle.");
  const messagePt = encodeURIComponent("Olá Mahadev Unipessoal Lda, estou interessado em alugar um veículo.");
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${language === 'pt' ? messagePt : messageEn}`;

  const tooltipText = language === 'pt' ? 'Converse no WhatsApp' : 'Chat on WhatsApp';

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-row-reverse items-center gap-3">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label={tooltipText}
      >
        {/* Pulsating background ring */}
        <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500/30 animate-ping opacity-75" />

        {/* Floating Button */}
        <motion.div
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#20ba5a] transition-colors duration-300"
          whileHover={{ scale: 1.1, rotate: 8 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20
          }}
        >
          {/* WhatsApp Business Image Logo */}
          <img
            src={wpbLogo}
            alt="WhatsApp Business Logo"
            className="h-10 w-10 object-contain rounded-full"
          />
        </motion.div>
      </a>

      {/* Localized Tooltip */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none select-none rounded-lg bg-foreground/90 backdrop-blur-md px-3 py-1.5 text-xs font-semibold text-background shadow-md border border-border/40 whitespace-nowrap"
          >
            {tooltipText}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
