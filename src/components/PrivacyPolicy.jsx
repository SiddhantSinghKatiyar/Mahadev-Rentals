import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { Shield, FileText, Mail, Phone, MapPin, Globe, ArrowLeft } from 'lucide-react';

export default function PrivacyPolicy() {
  const { language, toggleLanguage, t } = useLanguage();

  const isPt = language === 'pt';

  useEffect(() => {
    document.title = isPt
      ? 'Política de Privacidade | Mahadev Unipessoal Lda'
      : 'Privacy Policy | Mahadev Unipessoal Lda';
  }, [isPt]);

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

  return (
    <section className="relative py-32 md:py-40 min-h-screen bg-background">
      <div className="container-px mx-auto max-w-4xl">
        
        {/* Navigation Back Button & Legal Tabs Header */}
        <div className="mb-8 flex flex-col gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors group self-start"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            {isPt ? 'Voltar ao Início' : 'Back to Home'}
          </Link>

          {/* Legal Pages Tab Switcher */}
          <div className="flex flex-wrap items-center gap-2 border-b border-border/80 pb-4">
            <Link
              to="/privacy"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-foreground text-background shadow-sm transition-all"
            >
              <Shield className="h-4 w-4" />
              {isPt ? 'Política de Privacidade' : 'Privacy Policy'}
            </Link>
            <Link
              to="/terms"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all"
            >
              <FileText className="h-4 w-4" />
              {isPt ? 'Termos de Serviço' : 'Terms of Service'}
            </Link>
          </div>
        </div>

        {/* Language Quick Toggle Banner */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex items-center justify-between rounded-2xl border border-border/85 bg-muted/30 p-4 backdrop-blur-sm"
        >
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Globe className="h-4 w-4 text-accent" />
            <span>
              {isPt 
                ? 'Visualizando em Português' 
                : 'Viewing in English'}
            </span>
          </div>
          <button
            onClick={toggleLanguage}
            className="inline-flex items-center gap-2 rounded-xl bg-foreground px-4 py-2 text-xs font-semibold text-background transition-all duration-200 hover:bg-foreground/90 active:scale-95 cursor-pointer shadow-sm"
          >
            {isPt ? 'Switch to English' : 'Mudar para Português'}
          </button>
        </motion.div>

        {/* Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          className="space-y-4 text-center md:text-left"
        >
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
            <Shield className="h-5 w-5" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl text-foreground font-display">
            {isPt ? 'Política de Privacidade' : 'Privacy Policy'}
          </h1>
          <p className="text-sm font-medium text-muted-foreground">
            {isPt ? 'Data de Eficácia: 28/06/2026' : 'Effective Date: 28/06/2026'}
          </p>
        </motion.div>

        {/* Intro */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={revealVariants}
          className="mt-8 text-lg leading-relaxed text-muted-foreground"
        >
          {isPt ? (
            <p>
              Na <strong>Mahadev Rental Company</strong>, estamos comprometidos em proteger e respeitar a sua privacidade. Esta Política de Privacidade explica como recolhemos, usamos, divulgamos e protegemos as suas informações quando visita o nosso website e utiliza os nossos serviços de aluguer de veículos.
            </p>
          ) : (
            <p>
              At <strong>Mahadev Rental Company</strong>, we are committed to protecting and respecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our vehicle rental services.
            </p>
          )}
          <p className="mt-4">
            {isPt 
              ? 'Ao aceder ao nosso website e utilizar os nossos serviços, concorda com a recolha e utilização de informações de acordo com esta Política de Privacidade.'
              : 'By accessing our website and using our services, you agree to the collection and use of information in accordance with this Privacy Policy.'}
          </p>
        </motion.div>

        {/* Sections content */}
        <div className="mt-12 space-y-12">
          
          {/* Section 1: Information We Collect */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={revealVariants}
            className="space-y-4"
          >
            <h2 className="text-2xl font-bold text-foreground font-display">
              {isPt ? 'Informações Que Recolhemos' : 'Information We Collect'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {isPt 
                ? 'Podemos recolher informações pessoais que nos fornece voluntariamente ao utilizar o nosso website ou ao reservar os nossos serviços, incluindo, mas não se limitando a:'
                : 'We may collect personal information that you voluntarily provide when using our website or booking our services, including but not limited to:'}
            </p>
            <ul className="grid gap-3 sm:grid-cols-2 text-muted-foreground list-disc pl-5">
              {isPt ? (
                <>
                  <li>Nome completo</li>
                  <li>Número de contacto</li>
                  <li>Endereço de e-mail</li>
                  <li>Morada residencial</li>
                  <li>Detalhes da carta de condução</li>
                  <li>Documentos de identificação</li>
                  <li>Informações de pagamento e faturação</li>
                  <li>Detalhes de reserva e aluguer</li>
                  <li className="sm:col-span-2">Qualquer informação enviada através de formulários de contacto ou consultas</li>
                </>
              ) : (
                <>
                  <li>Full name</li>
                  <li>Contact number</li>
                  <li>Email address</li>
                  <li>Residential address</li>
                  <li>Driving license details</li>
                  <li>Identification documents</li>
                  <li>Payment and billing information</li>
                  <li>Booking and rental details</li>
                  <li className="sm:col-span-2">Any information submitted through contact forms or inquiries</li>
                </>
              )}
            </ul>
          </motion.div>

          {/* Section 2: How We Use Your Information */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={revealVariants}
            className="space-y-4"
          >
            <h2 className="text-2xl font-bold text-foreground font-display">
              {isPt ? 'Como Usamos as Suas Informações' : 'How We Use Your Information'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {isPt
                ? 'As informações que recolhemos podem ser utilizadas para os seguintes fins:'
                : 'The information we collect may be used for the following purposes:'}
            </p>
            <ul className="space-y-2 text-muted-foreground list-disc pl-5">
              {isPt ? (
                <>
                  <li>Processar e gerir reservas de aluguer de veículos</li>
                  <li>Verificar a identidade e elegibilidade do cliente para serviços de aluguer</li>
                  <li>Prestar suporte ao cliente e responder a consultas</li>
                  <li>Processar pagamentos e transações de faturação</li>
                  <li>Melhorar a funcionalidade do nosso website e a experiência do cliente</li>
                  <li>Cumprir com obrigações legais e requisitos de negócio</li>
                </>
              ) : (
                <>
                  <li>To process and manage vehicle rental reservations</li>
                  <li>To verify customer identity and eligibility for rental services</li>
                  <li>To provide customer support and respond to inquiries</li>
                  <li>To process payments and billing transactions</li>
                  <li>To improve our website functionality and customer experience</li>
                  <li>To comply with legal obligations and business requirements</li>
                </>
              )}
            </ul>
          </motion.div>

          {/* Section 3: Our Services */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={revealVariants}
            className="space-y-4"
          >
            <h2 className="text-2xl font-bold text-foreground font-display">
              {isPt ? 'Os Nossos Serviços' : 'Our Services'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {isPt
                ? 'A Mahadev Rental Company fornece serviços de aluguer de veículos, incluindo:'
                : 'Mahadev Rental Company provides vehicle rental services, including:'}
            </p>
            <ul className="space-y-2 text-muted-foreground list-disc pl-5">
              {isPt ? (
                <>
                  <li>Serviços de aluguer de automóveis</li>
                  <li>Serviços de aluguer de motociclos (Moto)</li>
                  <li>Opções de aluguer semanal</li>
                  <li>Serviços de aluguer para particulares e empresas</li>
                </>
              ) : (
                <>
                  <li>Car rental services</li>
                  <li>Motorcycle (Moto) rental services</li>
                  <li>Weekly rental options</li>
                  <li>Rental services for individuals and companies</li>
                </>
              )}
            </ul>
            <p className="text-sm italic text-muted-foreground">
              {isPt
                ? 'Todos os veículos são fornecidos sujeitos aos nossos termos e condições.'
                : 'All vehicles are provided subject to our terms and conditions.'}
            </p>
          </motion.div>

          {/* Section 4: Sharing and Disclosure */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={revealVariants}
            className="space-y-4"
          >
            <h2 className="text-2xl font-bold text-foreground font-display">
              {isPt ? 'Partilha e Divulgação de Informações' : 'Sharing and Disclosure of Information'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {isPt
                ? 'A Mahadev Rental Company valoriza a sua privacidade e não vende, comercializa ou aluga informações de clientes a terceiros.'
                : 'Mahadev Rental Company values your privacy and does not sell, trade, or rent customer information to third parties.'}
            </p>
            <p className="text-muted-foreground leading-relaxed">
              {isPt
                ? 'Podemos divulgar informações pessoais apenas nas seguintes circunstâncias:'
                : 'We may disclose personal information only in the following circumstances:'}
            </p>
            <ul className="space-y-2 text-muted-foreground list-disc pl-5">
              {isPt ? (
                <>
                  <li>A fornecedores de processamento de pagamentos e parceiros de negócios envolvidos na prestação do serviço</li>
                  <li>Para cumprir com obrigações legais ou pedidos governamentais</li>
                  <li>Para proteger os direitos, a segurança e a propriedade da Mahadev Rental Company</li>
                  <li>Quando exigido pelas leis e regulamentos aplicáveis</li>
                </>
              ) : (
                <>
                  <li>To payment processing providers and business partners involved in service delivery</li>
                  <li>To comply with legal obligations or government requests</li>
                  <li>To protect the rights, safety, and property of Mahadev Rental Company</li>
                  <li>When required by applicable laws and regulations</li>
                </>
              )}
            </ul>
          </motion.div>

          {/* Section 5: Data Security */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={revealVariants}
            className="space-y-4"
          >
            <h2 className="text-2xl font-bold text-foreground font-display">
              {isPt ? 'Segurança dos Dados' : 'Data Security'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {isPt
                ? 'Implementamos medidas de segurança razoáveis para proteger as informações pessoais contra acesso não autorizado, alteração, divulgação ou destruição. Embora nos esforcemos para utilizar métodos comercialmente aceitáveis para proteger as informações, nenhum método de transmissão online ou armazenamento eletrónico é totalmente seguro.'
                : 'We implement reasonable security measures to protect personal information against unauthorized access, alteration, disclosure, or destruction. While we strive to use commercially acceptable methods to safeguard information, no method of online transmission or electronic storage is completely secure.'}
            </p>
          </motion.div>

          {/* Section 6: Cookies */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={revealVariants}
            className="space-y-4"
          >
            <h2 className="text-2xl font-bold text-foreground font-display">
              {isPt ? 'Cookies e Tecnologias Web' : 'Cookies and Website Technologies'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {isPt
                ? 'O nosso website pode utilizar cookies e tecnologias semelhantes para melhorar o desempenho do website e a experiência do utilizador. Os utilizadores podem modificar as definições do navegador para recusar cookies se preferirem.'
                : 'Our website may use cookies and similar technologies to improve website performance and user experience. Users may modify browser settings to refuse cookies if preferred.'}
            </p>
          </motion.div>

          {/* Section 7: User Rights */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={revealVariants}
            className="space-y-4"
          >
            <h2 className="text-2xl font-bold text-foreground font-display">
              {isPt ? 'Direitos do Utilizador' : 'User Rights'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {isPt
                ? 'Os utilizadores podem solicitar:'
                : 'Users may request:'}
            </p>
            <ul className="space-y-2 text-muted-foreground list-disc pl-5">
              {isPt ? (
                <>
                  <li>Acesso às suas informações pessoais</li>
                  <li>Correção de informações incorretas</li>
                  <li>Eliminação de informações quando permitido por lei</li>
                  <li>Informações adicionais sobre como os seus dados são processados</li>
                </>
              ) : (
                <>
                  <li>Access to their personal information</li>
                  <li>Correction of inaccurate information</li>
                  <li>Deletion of information where permitted by law</li>
                  <li>Additional information regarding how their data is processed</li>
                </>
              )}
            </ul>
          </motion.div>

          {/* Section 8: Third-Party Websites */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={revealVariants}
            className="space-y-4"
          >
            <h2 className="text-2xl font-bold text-foreground font-display">
              {isPt ? 'Websites de Terceiros' : 'Third-Party Websites'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {isPt
                ? 'O nosso website pode incluir hiperligações para websites de terceiros. A Mahadev Rental Company não é responsável pelas políticas ou práticas de privacidade de websites externos.'
                : 'Our website may include links to third-party websites. Mahadev Rental Company is not responsible for the privacy policies or practices of external websites.'}
            </p>
          </motion.div>

          {/* Section 9: Changes to Policy */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={revealVariants}
            className="space-y-4"
          >
            <h2 className="text-2xl font-bold text-foreground font-display">
              {isPt ? 'Alterações a Esta Política de Privacidade' : 'Changes to This Privacy Policy'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {isPt
                ? 'A Mahadev Rental Company reserva-se o direito de atualizar ou modificar esta Política de Privacidade a qualquer momento. Quaisquer alterações entrarão em vigor imediatamente após a publicação nesta página.'
                : 'Mahadev Rental Company reserves the right to update or modify this Privacy Policy at any time. Any changes will become effective immediately upon posting on this page.'}
            </p>
          </motion.div>

          {/* Contact Block */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={revealVariants}
            className="rounded-3xl border border-border bg-card p-8 md:p-10 shadow-sm"
          >
            <h2 className="text-2xl font-bold text-foreground font-display mb-6">
              {isPt ? 'Informações de Contacto' : 'Contact Information'}
            </h2>
            
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-foreground">
                Mahadev Rental Company
              </h3>

              <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                      {isPt ? 'Endereço' : 'Address'}
                    </div>
                    <div className="text-sm text-muted-foreground leading-relaxed">
                      Rua Doutor Ernestino da Conceição Rodrigues Nº17, R/C Esq, 2080-124, Almeirim, Portugal
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                      {isPt ? 'Telefone' : 'Phone'}
                    </div>
                    <a href="tel:+351920390942" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                      +351 920390942
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                      {isPt ? 'E-mail' : 'Email'}
                    </div>
                    <a href="mailto:Patelkamlesh737@gmail.com" className="text-sm text-muted-foreground hover:text-accent transition-colors break-all">
                      Patelkamlesh737@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Cross-Link Card to Terms of Service */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={revealVariants}
            className="mt-8 rounded-2xl border border-border/80 bg-muted/20 p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <div>
              <h4 className="text-base font-bold text-foreground">
                {isPt ? 'Precisa consultar os Termos de Serviço?' : 'Need to review our Terms of Service?'}
              </h4>
              <p className="text-sm text-muted-foreground mt-1">
                {isPt 
                  ? 'Leia os nossos termos e condições completos para o aluguer de veículos.' 
                  : 'Read our full terms and conditions for vehicle rentals.'}
              </p>
            </div>
            <Link
              to="/terms"
              className="inline-flex items-center gap-2 rounded-xl bg-foreground px-5 py-2.5 text-xs font-semibold text-background hover:bg-foreground/90 transition-all shrink-0 shadow-sm"
            >
              <FileText className="h-4 w-4" />
              {isPt ? 'Ver Termos de Serviço' : 'View Terms of Service'}
            </Link>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
