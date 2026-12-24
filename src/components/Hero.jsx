import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Compass, Calendar, Car, Users, Fuel, ShieldCheck } from 'lucide-react';
import { useCountUp } from '../hooks/useCountUp';
import heroImage from '../assets/hero-rentals1.jpeg';
import { useLanguage } from '../context/LanguageContext';

// Import preview car images
import vitoImage from '../assets/car_vito.png';
import mg4Image from '../assets/car_mg4.png';
import peugeotImage from '../assets/car_peugeot.png';

export default function Hero() {
  const statsRef = useRef(null);
  const isStatsInView = useInView(statsRef, { once: true, margin: '-100px' });
  const { t, language } = useLanguage();

  // Animated counters linked to section visibility
  const customersCount = useCountUp(1000, 1500, isStatsInView);
  const deliveryCount = useCountUp(99, 1500, isStatsInView);
  const supportCount = useCountUp(24, 1500, isStatsInView);

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (customDelay) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
        delay: customDelay,
      },
    }),
  };

  const getTranslatedSpec = (label) => {
    if (label.includes('Seats')) {
      const num = label.split(' ')[0];
      return `${num} ${t('cars_specs_seats')}`;
    }
    if (label === 'Diesel') return t('cars_specs_diesel');
    if (label === 'Petrol') return t('cars_specs_petrol');
    if (label === '100% Electric') return t('cars_specs_electric');
    if (label === 'Manual') return t('cars_specs_manual');
    if (label === 'Automatic') return t('cars_specs_automatic');
    if (label.startsWith('Color:')) {
      const color = label.split(': ')[1];
      const translatedColor = color === 'Black' ? (language === 'pt' ? 'Preto' : 'Black') : (language === 'pt' ? 'Branco' : 'White');
      return `${t('cars_specs_color')}: ${translatedColor}`;
    }
    return label;
  };

  const featuredCars = [
    {
      id: 'mercedes-vito-tourer',
      name: 'Mercedes-Benz Vito Tourer',
      category: 'Vans',
      taglineKey: 'cars_tag_vito_tourer',
      image: vitoImage,
      specs: [
        { icon: Users, label: '9 Seats' },
        { icon: Fuel, label: 'Diesel' },
        { icon: Compass, label: 'Automatic' },
        { icon: ShieldCheck, label: 'Color: Black' },
      ],
      trending: true,
    },
    {
      id: 'mg4-electric',
      name: 'MG 4 Electric',
      category: 'Electric',
      taglineKey: 'cars_tag_mg4',
      image: mg4Image,
      specs: [
        { icon: Users, label: '5 Seats' },
        { icon: Fuel, label: '100% Electric' },
        { icon: Compass, label: 'Automatic' },
        { icon: ShieldCheck, label: 'Color: White' },
      ],
      trending: true,
    },
    {
      id: 'peugeot-308-sw',
      name: 'Peugeot 308 SW',
      category: 'Hatchbacks & Wagons',
      taglineKey: 'cars_tag_peugeot',
      image: peugeotImage,
      specs: [
        { icon: Users, label: '5 Seats' },
        { icon: Fuel, label: 'Petrol' },
        { icon: Compass, label: 'Automatic' },
        { icon: ShieldCheck, label: 'Color: Black' },
      ],
      trending: true,
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section id="top" className="relative min-h-screen overflow-hidden">
        {/* Background Image Layer */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Mahadev Unipessoal Lda Background"
            className="h-full w-full object-cover"
            width="1920"
            height="1280"
          />
          {/* Shadow Overlay Blends */}
          <div className="absolute inset-0 bg-gradient-to-b from-background/25 via-background/45 to-background"></div>
          <div className="absolute inset-0 bg-gradient-soft" style={{ background: 'var(--gradient-soft)' }}></div>
        </div>

        {/* Decorative Blur Circles */}
        <div className="absolute top-1/3 left-[8%] hidden h-32 w-32 rounded-full bg-accent/20 blur-3xl md:block"></div>
        <div className="absolute bottom-1/4 right-[10%] hidden h-40 w-40 rounded-full bg-foreground/10 blur-3xl md:block"></div>

        {/* Main Content Area */}
        <div className="container-px relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center pt-32">

          {/* Badge */}
          <motion.span
            className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-background/60 px-4 py-1.5 text-xs font-medium text-foreground backdrop-blur-md"
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            custom={0.2}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            {t('hero_badge')}
          </motion.span>

          {/* Heading H1 */}
          <motion.h1
            className="mt-8 max-w-5xl text-4xl sm:text-5xl font-bold leading-[1.02] tracking-tight md:text-7xl lg:text-8xl text-foreground font-display"
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            custom={0.3}
          >
            {t('hero_title1')}
            <br />
            <span className="text-gradient">{t('hero_title2')}</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="mt-8 max-w-2xl text-lg text-foreground md:text-xl leading-relaxed font-semibold"
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            custom={0.4}
          >
            {t('hero_subtitle')}
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="mt-10 flex flex-wrap items-center gap-3"
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            custom={0.5}
          >
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background shadow-elegant transition-all duration-300 hover:scale-[1.02]"
            >
              {t('hero_btn_explore')}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/app"
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-6 py-3.5 text-sm font-medium text-foreground backdrop-blur-md transition-all duration-300 hover:bg-background hover:scale-[1.02]"
            >
              {t('hero_btn_app')}
              <svg
                stroke="currentColor"
                fill="none"
                strokeWidth="2"
                viewBox="0 0 24 24"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
              >
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            </Link>
          </motion.div>

          {/* Statistics Grid */}
          <motion.div
            ref={statsRef}
            className="mt-12 md:mt-20 grid max-w-3xl grid-cols-3 gap-4 md:gap-8 border-t border-border/60 pt-8"
            initial={{ opacity: 0 }}
            animate={isStatsInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.6 }}
          >
            <div>
              <div className="font-display text-3xl font-bold tracking-tight md:text-4xl tabular-nums">
                {customersCount}+
              </div>
              <div className="mt-1 text-xs text-foreground md:text-sm">{t('hero_stat_customers')}</div>
            </div>
            <div>
              <div className="font-display text-3xl font-bold tracking-tight md:text-4xl tabular-nums">
                {deliveryCount}%
              </div>
              <div className="mt-1 text-xs text-foreground md:text-sm">{t('hero_stat_delivery')}</div>
            </div>
            <div>
              <div className="font-display text-3xl font-bold tracking-tight md:text-4xl tabular-nums">
                {supportCount}/7
              </div>
              <div className="mt-1 text-xs text-foreground md:text-sm">{t('hero_stat_support')}</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-card py-24 md:py-32 border-t border-border/60">
        <div className="container-px mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              {t('home_how_tagline')}
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl text-foreground font-display">
              {t('home_how_title')}
            </h2>
          </div>

          <div className="mt-16 grid gap-8 grid-cols-1 md:grid-cols-3 justify-center">
            {/* Step 1 */}
            <div className="group rounded-3xl border border-border bg-background p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-sm">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-foreground/5 text-foreground transition-colors group-hover:bg-foreground group-hover:text-background">
                <Car className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-foreground">
                {t('home_how_step1_title')}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {t('home_how_step1_desc')}
              </p>
            </div>

            {/* Step 2 */}
            <div className="group rounded-3xl border border-border bg-background p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-sm">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-foreground/5 text-foreground transition-colors group-hover:bg-foreground group-hover:text-background">
                <Calendar className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-foreground">
                {t('home_how_step2_title')}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {t('home_how_step2_desc')}
              </p>
            </div>

            {/* Step 3 */}
            <div className="group rounded-3xl border border-border bg-background p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-sm">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-foreground/5 text-foreground transition-colors group-hover:bg-foreground group-hover:text-background">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-foreground">
                {t('home_how_step3_title')}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {t('home_how_step3_desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Preview Grid Section */}
      <section className="bg-background py-24 md:py-32 border-t border-border/60">
        <div className="container-px mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              {t('home_featured_tagline')}
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl text-foreground font-display">
              {t('home_featured_title')}
            </h2>
          </div>

          {/* Cards Grid */}
          <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-3 justify-center">
            {featuredCars.map((car) => (
              <div key={car.id} className="group h-full flex flex-col rounded-[2rem] border border-border/80 bg-card overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-card">
                {/* Image Section */}
                <div className="relative h-60 w-full overflow-hidden bg-muted">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-accent px-3.5 py-1 text-xs font-semibold text-accent-foreground backdrop-blur-md">
                    {t('cars_trending')}
                  </span>
                  <span className="absolute bottom-4 right-4 rounded-xl bg-background/80 px-3 py-1.5 text-xs font-bold text-foreground backdrop-blur-md">
                    {t('cars_filter_' + (car.category === 'Hatchbacks & Wagons' ? 'hatchbacks' : car.category.toLowerCase()))}
                  </span>
                </div>

                {/* Details */}
                <div className="flex flex-col flex-1 p-8">
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight text-foreground">{car.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground font-medium">{t(car.taglineKey)}</p>
                  </div>

                  {/* Specs Grid */}
                  <div className="mt-6 grid grid-cols-2 gap-4 border-t border-border/60 pt-6">
                    {car.specs.map((spec, sIdx) => {
                      const IconComp = spec.icon;
                      return (
                        <div key={sIdx} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <IconComp className="h-4.5 w-4.5 text-foreground/75 shrink-0" />
                          <span>{getTranslatedSpec(spec.label)}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Link to full cars list */}
          <div className="mt-16 flex justify-center">
            <Link
              to="/cars"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-8 py-4 text-sm font-semibold text-background shadow-md transition-all duration-300 hover:bg-foreground/90 active:scale-95 cursor-pointer"
            >
              {t('home_featured_btn')}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>


    </>
  );
}
