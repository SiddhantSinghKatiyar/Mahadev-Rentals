import React from 'react';
import { motion } from 'framer-motion';
import appScreen1 from '../assets/app_2.jpeg';
import appScreen2 from '../assets/app-1.jpeg';
import appScreen3 from '../assets/app_3.jpeg';
import { useLanguage } from '../context/LanguageContext';

export default function AppDownload() {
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

  const features = [
    {
      title: t('app_feat1_title'),
      desc: t('app_feat1_desc'),
    },
    {
      title: t('app_feat2_title'),
      desc: t('app_feat2_desc'),
    },
    {
      title: t('app_feat3_title'),
      desc: t('app_feat3_desc'),
    },
  ];

  return (
    <section id="app" className="relative overflow-hidden py-32 md:py-40 bg-background">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left Column - Details */}
          <div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={revealVariants}
            >
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">{t('app_tagline')}</span>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={revealVariants}
              className="mt-4"
            >
              <h2 className="text-3.5xl sm:text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl text-foreground">
                {t('app_title1')}
                <br />
                {t('app_title2')}
              </h2>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={revealVariants}
              className="mt-6"
            >
              <p className="max-w-lg text-lg text-muted-foreground">
                {t('app_desc')}
              </p>
            </motion.div>

            {/* Features List */}
            <div className="mt-10 space-y-6">
              {features.map((feature, idx) => (
                <motion.div
                  key={feature.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-100px' }}
                  variants={revealVariants}
                  transition={{ delay: idx * 0.1 }}
                >
                  <div className="flex items-start gap-4 border-l-2 border-border pl-5 transition-colors duration-300 hover:border-accent group cursor-default">
                    <div>
                      <div className="font-semibold text-foreground group-hover:text-foreground transition-colors">
                        {feature.title}
                      </div>
                      <div className="text-sm text-muted-foreground mt-1">
                        {feature.desc}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={revealVariants}
              className="mt-10 flex flex-wrap gap-3"
            >
              <a
                href="#"
                className="rounded-2xl bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-transform duration-200 hover:scale-[1.02] shadow-sm"
              >
                {t('app_btn_ios')}
              </a>
              <a
                href="#"
                className="rounded-2xl border border-border bg-card px-6 py-3.5 text-sm font-medium text-foreground transition-all duration-200 hover:bg-muted/50 hover:scale-[1.02]"
              >
                {t('app_btn_android')}
              </a>
            </motion.div>
          </div>

          {/* Right Column - Angled Mockups */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-[500px] sm:h-[640px] w-full flex items-center justify-center lg:justify-start"
          >
            {/* Blurry glow background */}
            <div className="absolute inset-0 -z-10 rounded-full bg-gradient-soft" style={{ background: 'var(--gradient-soft)' }}></div>

            {/* Left Phone */}
            <div
              className="absolute hidden sm:block transition-all duration-500 hover:scale-105 sm:left-[0%] lg:left-[5%] xl:left-[10%]"
              style={{
                top: '60px',
                zIndex: 1,
                transform: 'translateY(40px) rotate(-8deg)',
              }}
            >
              <div className="relative h-[480px] w-[230px] lg:h-[520px] lg:w-[250px] rounded-[2.5rem] border-[10px] border-foreground bg-foreground shadow-elegant">
                {/* Notch */}
                <div className="absolute left-1/2 top-2 z-10 h-4 w-16 lg:h-5 lg:w-20 -translate-x-1/2 rounded-full bg-foreground"></div>
                {/* Screen */}
                <div className="h-full w-full overflow-hidden rounded-[1.8rem] bg-background">
                  <img
                    src={appScreen1}
                    alt="App Screen 1"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            {/* Center Phone (Active) */}
            <div
              className="absolute z-10 transition-all duration-500 hover:scale-105 left-1/2 -translate-x-1/2 sm:left-[22%] sm:translate-x-0 lg:left-[27%] xl:left-[32%]"
              style={{
                top: '30px',
                zIndex: 3,
              }}
            >
              <div className="relative h-[480px] w-[230px] lg:h-[520px] lg:w-[250px] rounded-[2.5rem] border-[10px] border-foreground bg-foreground shadow-elegant">
                {/* Notch */}
                <div className="absolute left-1/2 top-2 z-10 h-4 w-16 lg:h-5 lg:w-20 -translate-x-1/2 rounded-full bg-foreground"></div>
                {/* Screen */}
                <div className="h-full w-full overflow-hidden rounded-[1.8rem] bg-background">
                  <img
                    src={appScreen2}
                    alt="App Screen 2"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            {/* Right Phone */}
            <div
              className="absolute hidden sm:block transition-all duration-500 hover:scale-105 sm:left-[44%] lg:left-[49%] xl:left-[54%]"
              style={{
                top: '60px',
                zIndex: 1,
                transform: 'translateY(60px) rotate(8deg)',
              }}
            >
              <div className="relative h-[480px] w-[230px] lg:h-[520px] lg:w-[250px] rounded-[2.5rem] border-[10px] border-foreground bg-foreground shadow-elegant">
                {/* Notch */}
                <div className="absolute left-1/2 top-2 z-10 h-4 w-16 lg:h-5 lg:w-20 -translate-x-1/2 rounded-full bg-foreground"></div>
                {/* Screen */}
                <div className="h-full w-full overflow-hidden rounded-[1.8rem] bg-background">
                  <img
                    src={appScreen3}
                    alt="App Screen 3"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
