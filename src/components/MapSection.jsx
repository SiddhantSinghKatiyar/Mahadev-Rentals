import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function MapSection() {
  const { t } = useLanguage();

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

  const destinationUrl = "https://maps.google.com/?q=39.208225,-8.62064";

  return (
    <section className="relative bg-muted/20 py-24 md:py-32 border-t border-border">
      {/* Background ambient light */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-accent/5 blur-[120px]" />
      </div>

      <div className="container-px mx-auto max-w-7xl relative">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          
          {/* Details Column - takes 5 cols on lg */}
          <div className="lg:col-span-5">
            <div>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                variants={revealVariants}
              >
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  {t('map_subtitle')}
                </span>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                variants={revealVariants}
                className="mt-4"
              >
                <h2 className="text-3xl font-bold leading-tight tracking-tight md:text-5xl text-foreground">
                  {t('map_title')}
                </h2>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                variants={revealVariants}
                className="mt-6 text-muted-foreground leading-relaxed"
              >
                <p>
                  {t('map_description_text')}
                </p>
              </motion.div>
            </div>

            {/* CTA Directions Button */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={revealVariants}
              transition={{ delay: 0.2 }}
              className="mt-8"
            >
              <a
                href={destinationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-foreground px-6 py-4 text-sm font-bold text-background transition-all duration-300 hover:bg-foreground/90 hover:scale-102 active:scale-98 shadow-elegant cursor-pointer w-full sm:w-auto"
              >
                <Navigation className="h-4 w-4" />
                {t('map_btn_directions')}
              </a>
            </motion.div>
          </div>

          {/* Map Column - takes 7 cols on lg */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={revealVariants}
            transition={{ delay: 0.2 }}
            className="lg:col-span-7 h-[300px] md:h-[350px] lg:h-[300px] overflow-hidden rounded-3xl border border-border bg-card p-3 shadow-elegant"
          >
            <iframe
              src="https://maps.google.com/maps?q=39.208225,-8.62064&t=&z=15&ie=UTF8&iwloc=&output=embed"
              title="Mahadev Rentals Headquarters Location"
              className="w-full h-full rounded-2xl border-0"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
