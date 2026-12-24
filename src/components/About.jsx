import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

export default function About() {
  const { t } = useLanguage();

  // Animation settings for scroll-revealed elements
  const revealVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const pillarCards = [
    {
      label: t('about_mission_label'),
      text: t('about_mission_text'),
    },
    {
      label: t('about_vision_label'),
      text: t('about_vision_text'),
    },
    {
      label: t('about_values_label'),
      text: t('about_values_text'),
    },
  ];

  return (
    <section id="about" className="relative py-32 md:py-40">
      <div className="container-px mx-auto max-w-7xl">
        
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={revealVariants}
          className="w-full"
        >
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">{t('about_tagline')}</span>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={revealVariants}
          className="mt-4"
        >
          <h2 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl text-foreground">
            {t('about_title')}
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={revealVariants}
          className="mt-6"
        >
          <p className="max-w-2xl text-lg text-muted-foreground">
            {t('about_intro')}
          </p>
        </motion.div>

        {/* Pillars Grid */}
        <div className="mt-20 grid gap-8 md:grid-cols-3">
          {pillarCards.map((card, idx) => (
            <motion.div
              key={card.label}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={revealVariants}
              transition={{ delay: idx * 0.15 }}
              className="h-full"
            >
              <div className="group h-full rounded-3xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
                <div className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  {card.label}
                </div>
                <p className="mt-4 text-xl font-medium leading-snug text-foreground">
                  {card.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* About Us Content Block */}
        <div className="mt-32 max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={revealVariants}
          >
            <h3 className="text-3xl font-bold tracking-tight md:text-4xl text-foreground font-display">
              {t('about_us_title')}
            </h3>
            
            <div className="mt-8 space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                {t('about_us_p1')}
              </p>
              <p>
                {t('about_us_p2')}
              </p>
              <p>
                {t('about_us_p3')}
              </p>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
