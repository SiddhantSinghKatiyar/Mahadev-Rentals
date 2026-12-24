import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Download, PhoneCall } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const vehicle = searchParams.get('vehicle');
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

  const contactDetails = [
    {
      label: t('contact_label_headquarters'),
      value: t('contact_value_headquarters'),
      Icon: MapPin,
    },
    {
      label: t('contact_label_call'),
      value: '+351 920390942',
      Icon: Phone,
    },
    {
      label: t('contact_label_email'),
      value: 'patelkamlesh737@gmail.com',
      Icon: Mail,
    },
  ];

  return (
    <section id="contact" className="relative bg-muted/40 py-32 md:py-40">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-2">

          {/* Left Column: Details */}
          <div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={revealVariants}
            >
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">{t('contact_tagline')}</span>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={revealVariants}
              className="mt-4"
            >
              <h2 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl text-foreground">
                {t('contact_title1')}
                <br />
                <span className="text-gradient">{t('contact_title2')}</span>
              </h2>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={revealVariants}
              className="mt-6"
            >
              <p className="max-w-md text-lg text-muted-foreground leading-relaxed">
                {t('contact_desc')}
              </p>
            </motion.div>

            {/* Info Grid */}
            <div className="mt-12 space-y-6">
              {contactDetails.map((detail, idx) => {
                const IconComp = detail.Icon;
                return (
                  <motion.div
                    key={detail.label}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                    variants={revealVariants}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-border bg-card text-foreground shadow-sm">
                        <IconComp className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-xs uppercase tracking-wider text-muted-foreground">
                          {detail.label}
                        </div>
                        <div className="mt-0.5 font-medium text-foreground">
                          {detail.value}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Quick Actions Grid */}
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {/* Download Catalog Box */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                variants={revealVariants}
                transition={{ delay: 0.3 }}
                className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">{t('contact_catalog_label')}</div>
                  <h4 className="mt-2 text-lg font-semibold text-foreground">{t('contact_catalog_title')}</h4>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                    {t('contact_catalog_desc')}
                  </p>
                </div>
                <a
                  href="/mahadev-rentals-catalog.pdf"
                  download="mahadev-rentals-catalog.pdf"
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-foreground px-4 py-2.5 text-xs font-semibold text-background transition-colors hover:bg-foreground/90 active:scale-95 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  {t('contact_catalog_btn')}
                </a>
              </motion.div>

              {/* Direct Call Box */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                variants={revealVariants}
                transition={{ delay: 0.4 }}
                className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">{t('contact_support_label')}</div>
                  <h4 className="mt-2 text-lg font-semibold text-foreground">{t('contact_support_title')}</h4>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                    {t('contact_support_desc')}
                  </p>
                </div>
                <a
                  href="tel:+351920390942"
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold text-accent-foreground transition-colors hover:bg-accent/90 active:scale-95 cursor-pointer"
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  {t('contact_support_btn')}
                </a>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Google Inquiry Form Card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={revealVariants}
            transition={{ delay: 0.2 }}
            className="overflow-hidden rounded-3xl border border-border bg-card shadow-card"
          >
            {/* Header */}
            <div className="border-b border-border bg-muted/50 px-6 py-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-sm font-semibold text-foreground">{t('contact_form_title')}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{t('contact_form_subtitle')}</div>
              </div>
              {vehicle && (
                <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-accent/10 px-3.5 py-1.5 text-xs font-semibold text-accent border border-accent/20 animate-fade-in">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse"></span>
                  {t('contact_form_inquiring')} {vehicle}
                </div>
              )}
            </div>
            {/* Iframe */}
            <iframe
              src="https://docs.google.com/forms/d/e/1FAIpQLSdBKy1vM1yNhlz8bQdOUZfz9w-J4mzUCF0gjY9kL_0DjAHBEg/viewform?usp=header"
              title="Inquiry"
              className="h-[640px] w-full border-0"
              loading="lazy"
            >
              Loading…
            </iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
