import React from 'react';
import { motion } from 'framer-motion';
import { Car, Calendar, Zap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Services() {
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

  const services = [
    {
      title: t('services_vehicle_title'),
      description: t('services_vehicle_desc'),
      Icon: Car,
    },
    {
      title: t('services_event_title'),
      description: t('services_event_desc'),
      Icon: Calendar,
    },
    {
      title: t('services_instant_title'),
      description: t('services_instant_desc'),
      Icon: Zap,
    },
  ];

  return (
    <section id="services" className="relative bg-muted/40 pt-32 pb-12 md:pt-40 md:pb-16">
      <div className="container-px mx-auto max-w-7xl">
        
        {/* Header Block */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={revealVariants}
          className="w-full"
        >
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">{t('services_tagline')}</span>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={revealVariants}
          className="mt-4"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-2xl text-3.5xl sm:text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl text-foreground">
              {t('services_title1')}
              <br />
              <span className="text-muted-foreground">{t('services_title2')}</span>
            </h2>
            <p className="max-w-md text-muted-foreground leading-relaxed">
              {t('services_desc')}
            </p>
          </div>
        </motion.div>

        {/* Services Grid (Border separator layout) */}
        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => {
            const IconComp = service.Icon;
            return (
              <motion.div
                key={service.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                variants={revealVariants}
                transition={{ delay: idx * 0.1 }}
                className="h-full"
              >
                <div className="group relative h-full overflow-hidden bg-card p-6 sm:p-8 md:p-10 transition-all duration-500 hover:bg-foreground cursor-pointer">
                  <div className="relative z-10 flex flex-col h-full justify-between">
                    <div>
                      {/* Icon */}
                      <IconComp className="h-7 w-7 text-foreground transition-all duration-500 group-hover:scale-110 group-hover:text-background" />
                      
                      {/* Title */}
                      <h3 className="mt-8 text-2xl font-semibold tracking-tight transition-colors duration-500 group-hover:text-background">
                        {service.title}
                      </h3>
                      
                      {/* Description */}
                      <p className="mt-3 text-muted-foreground transition-colors duration-500 group-hover:text-background/70 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
