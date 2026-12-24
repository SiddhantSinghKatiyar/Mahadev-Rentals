import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Users, Fuel, Compass, ShieldCheck, Check, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

import talentoImage from '../assets/car_talento.png';
import tipoImage from '../assets/car_tipo.png';
import h1Image from '../assets/car_h1.png';
import vitoImage from '../assets/car_vito.png';
import vitoCargoImage from '../assets/car_vito_cargo.png';
import mg4Image from '../assets/car_mg4.png';
import peugeotImage from '../assets/car_peugeot.png';

// Load all images in assets dynamically
const allAssetModules = import.meta.glob('../assets/**/*.{png,jpg,jpeg,webp}', { eager: true });

const getCarImages = (folderName) => {
  if (!folderName) return [];
  return Object.entries(allAssetModules)
    .filter(([path]) => path.toLowerCase().includes(`/assets/${folderName.toLowerCase()}/`))
    .map(([_, module]) => module.default || module);
};

export default function Cars() {
  const { t, language } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('All');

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

  const getCarTagline = (car) => {
    const key = 'cars_tag_' + car.id.replace('fiat-', '').replace('hyundai-', '').replace('mercedes-vito-tourer', 'vito_tourer').replace('mercedes-vito', 'vito').replace('mg4-electric', 'mg4').replace('peugeot-308-sw', 'peugeot');
    return t(key);
  };
  const [activeCar, setActiveCar] = useState(null);
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  const openGallery = (car) => {
    setActiveCar(car);
    setActiveImgIdx(0);
  };

  const closeGallery = () => {
    setActiveCar(null);
  };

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

  const categories = ['All', 'Vans', 'Hatchbacks & Wagons', 'Electric'];

  const fleet = [
    {
      id: 'fiat-talento',
      name: 'Fiat Talento',
      category: 'Vans',
      folderName: 'Fiat talento',
      tagline: 'Premium Black Passenger Minibus',
      price: '4,500',
      image: talentoImage,
      specs: [
        { icon: Users, label: '9 Seats' },
        { icon: Fuel, label: 'Diesel' },
        { icon: Compass, label: 'Manual' },
        { icon: ShieldCheck, label: 'Color: Black' },
      ],
      trending: false,
    },
    {
      id: 'fiat-tipo',
      name: 'Fiat Tipo',
      category: 'Hatchbacks & Wagons',
      folderName: 'Fiat Tipo',
      tagline: 'Sleek White City Hatchback',
      price: '1,800',
      image: tipoImage,
      specs: [
        { icon: Users, label: '5 Seats' },
        { icon: Fuel, label: 'Petrol' },
        { icon: Compass, label: 'Manual' },
        { icon: ShieldCheck, label: 'Color: White' },
      ],
      trending: false,
    },
    {
      id: 'hyundai-h1',
      name: 'Hyundai H-1',
      category: 'Vans',
      folderName: 'Hyundai H-1',
      tagline: 'Spacious White Family MPV',
      price: '5,000',
      image: h1Image,
      specs: [
        { icon: Users, label: '9 Seats' },
        { icon: Fuel, label: 'Diesel' },
        { icon: Compass, label: 'Automatic' },
        { icon: ShieldCheck, label: 'Color: White' },
      ],
      trending: false,
    },
    {
      id: 'mercedes-vito-tourer',
      name: 'Mercedes-Benz Vito Tourer',
      category: 'Vans',
      folderName: 'Mercedes-Benz Vito Tourer',
      tagline: 'VIP Black Passenger Transport',
      price: '8,000',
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
      id: 'mercedes-vito',
      name: 'Mercedes-Benz Vito',
      category: 'Vans',
      folderName: 'MercedesBenzVito',
      tagline: 'Executive Black Panel Van',
      price: '4,000',
      image: vitoCargoImage,
      specs: [
        { icon: Users, label: '3 Seats' },
        { icon: Fuel, label: 'Diesel' },
        { icon: Compass, label: 'Manual' },
        { icon: ShieldCheck, label: 'Color: Black' },
      ],
      trending: false,
    },
    {
      id: 'mg4-electric',
      name: 'MG 4 Electric',
      category: 'Electric',
      folderName: 'MG 4 Electric',
      tagline: 'Eco-Friendly White Electric',
      price: '3,200',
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
      folderName: 'Peugeot',
      tagline: 'Premium Black Station Wagon',
      price: '3,500',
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

  const filteredFleet = activeFilter === 'All' 
    ? fleet 
    : fleet.filter(car => car.category === activeFilter);

  const perks = [
    t('cars_perk_deposit'),
    t('cars_perk_delivery'),
    t('cars_perk_assistance'),
    t('cars_perk_kilometers'),
  ];

  return (
    <section className="relative min-h-screen py-32 md:py-40 bg-background overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -z-10 h-[500px] w-[800px] rounded-full bg-accent/5 blur-[120px]"></div>

      <div className="container-px mx-auto max-w-7xl">
        
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={revealVariants}
          className="text-center"
        >
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">{t('cars_tagline')}</span>
          <h1 className="mt-4 text-3.5xl sm:text-4xl font-bold leading-[1.1] tracking-tight md:text-6xl lg:text-7xl text-foreground font-display">
            {t('cars_title1')}<br />
            <span className="text-gradient">{t('cars_title2')}</span>
          </h1>
          <p className="mt-6 mx-auto max-w-2xl text-lg text-muted-foreground">
            {t('cars_subtitle')}
          </p>
        </motion.div>

        {/* Filter Pills */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={revealVariants}
          transition={{ delay: 0.1 }}
          className="mt-12 flex justify-center gap-3 flex-wrap"
        >
          {categories.map((cat) => {
            const label = cat === 'All' ? t('cars_filter_all') :
                          cat === 'Vans' ? t('cars_filter_vans') :
                          cat === 'Hatchbacks & Wagons' ? t('cars_filter_hatchbacks') :
                          t('cars_filter_electric');
            return (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`rounded-full px-6 py-2.5 text-sm font-medium transition-all duration-300 ${
                  activeFilter === cat
                    ? 'bg-foreground text-background shadow-md'
                    : 'border border-border bg-card text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }`}
              >
                {label}
              </button>
            );
          })}
        </motion.div>

        {/* Fleet Grid */}
        <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-3 justify-center">
          {filteredFleet.map((car, idx) => {
            return (
              <motion.div
                key={car.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                variants={revealVariants}
                transition={{ delay: idx * 0.05 }}
                className="group h-full"
              >
                <div className="flex flex-col h-full rounded-[2rem] border border-border/80 bg-card overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-card">
                  {/* Image Section */}
                  <div className="relative h-60 w-full overflow-hidden bg-muted">
                    <img
                      src={car.image}
                      alt={car.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {car.trending && (
                      <span className="absolute top-4 left-4 rounded-full bg-accent px-3.5 py-1 text-xs font-semibold text-accent-foreground backdrop-blur-md">
                        {t('cars_trending')}
                      </span>
                    )}
                    <span className="absolute bottom-4 right-4 rounded-xl bg-background/80 px-3 py-1.5 text-xs font-bold text-foreground backdrop-blur-md">
                      {t('cars_filter_' + (car.category === 'Hatchbacks & Wagons' ? 'hatchbacks' : car.category.toLowerCase()))}
                    </span>
                  </div>

                  {/* Details Section */}
                  <div className="flex flex-col flex-1 p-8">
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight text-foreground">{car.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground font-medium">{getCarTagline(car)}</p>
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

                    {/* Spacer to push pricing and button to the bottom */}
                    <div className="flex-1 min-h-[2rem]"></div>

                    {/* View Images Button */}
                    <div className="border-t border-border/60 pt-6">
                      <button
                        onClick={() => openGallery(car)}
                        className="w-full group inline-flex items-center justify-center gap-2 rounded-2xl bg-foreground py-3.5 text-sm font-semibold text-background transition-all duration-300 hover:bg-foreground/90 active:scale-95 shadow-sm cursor-pointer"
                      >
                        {t('cars_view_images')}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Brand Perks Banner */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={revealVariants}
          className="mt-24 md:mt-32 rounded-2xl sm:rounded-[2.5rem] border border-border bg-muted/30 p-6 sm:p-10 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-10"
        >
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl text-foreground font-display">
              {t('cars_perks_title')}
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              {t('cars_perks_desc')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full lg:w-auto shrink-0">
            {perks.map((perk, pIdx) => (
              <div key={pIdx} className="flex items-center gap-3">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-emerald-500/10 text-emerald-500">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm font-semibold text-foreground">{perk}</span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>

      {/* Photo Gallery Modal */}
      <AnimatePresence>
        {activeCar && (() => {
          const carImages = getCarImages(activeCar.folderName);
          const displayImages = carImages.length > 0 ? carImages : [activeCar.image];
          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-md"
              onClick={closeGallery}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl sm:rounded-[2.5rem] border border-border bg-card p-4 sm:p-8 md:p-10 shadow-card scrollbar-none"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={closeGallery}
                  className="absolute right-6 top-6 grid h-10 w-10 place-items-center rounded-full border border-border bg-background text-muted-foreground transition-all hover:text-foreground hover:bg-muted/50 active:scale-95 cursor-pointer"
                  aria-label={t('cars_gallery_close')}
                >
                  <X className="h-5 w-5" />
                </button>

                {/* Header */}
                <div className="mb-6 pr-12">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                    {t('cars_filter_' + (activeCar.category === 'Hatchbacks & Wagons' ? 'hatchbacks' : activeCar.category.toLowerCase()))}
                  </span>
                  <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl mt-1">
                    {activeCar.name}
                  </h2>
                  <p className="text-sm text-muted-foreground mt-0.5">{getCarTagline(activeCar)}</p>
                </div>

                {/* Main Image Slider */}
                <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-muted flex items-center justify-center border border-border/40">
                  {displayImages.length > 0 ? (
                    <>
                      <img
                        src={displayImages[activeImgIdx]}
                        alt={`${activeCar.name} ${activeImgIdx + 1}`}
                        className="h-full w-full object-cover transition-all duration-300"
                      />
                      
                      {/* Left/Right Controls if more than 1 image */}
                      {displayImages.length > 1 && (
                        <>
                          <button
                            onClick={() => setActiveImgIdx((prev) => (prev === 0 ? displayImages.length - 1 : prev - 1))}
                            className="absolute left-4 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full bg-background/70 text-foreground backdrop-blur-sm transition-all hover:bg-background active:scale-90 cursor-pointer"
                          >
                            <ChevronLeft className="h-5 w-5" />
                          </button>
                          <button
                            onClick={() => setActiveImgIdx((prev) => (prev === displayImages.length - 1 ? 0 : prev + 1))}
                            className="absolute right-4 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full bg-background/70 text-foreground backdrop-blur-sm transition-all hover:bg-background active:scale-90 cursor-pointer"
                          >
                            <ChevronRight className="h-5 w-5" />
                          </button>
                        </>
                      )}
                    </>
                  ) : (
                    <div className="text-sm text-muted-foreground">{t('cars_gallery_empty')}</div>
                  )}
                </div>

                {/* Thumbnails row */}
                {displayImages.length > 1 && (
                  <div className="mt-6 flex gap-3 overflow-x-auto pb-2 scrollbar-none justify-center">
                    {displayImages.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImgIdx(idx)}
                        className={`h-16 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition-all cursor-pointer ${
                          activeImgIdx === idx ? 'border-foreground scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt="Thumbnail" className="h-full w-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </section>
  );
}
