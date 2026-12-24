import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { FileText, Shield, Mail, Phone, MapPin, Globe, ArrowLeft } from 'lucide-react';

export default function TermsOfService() {
  const { language, toggleLanguage } = useLanguage();

  const isPt = language === 'pt';

  useEffect(() => {
    document.title = isPt
      ? 'Termos de Serviço | Mahadev Unipessoal Lda'
      : 'Terms of Service | Mahadev Unipessoal Lda';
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
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all"
            >
              <Shield className="h-4 w-4" />
              {isPt ? 'Política de Privacidade' : 'Privacy Policy'}
            </Link>
            <Link
              to="/terms"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-foreground text-background shadow-sm transition-all"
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
            <FileText className="h-5 w-5" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl text-foreground font-display">
            {isPt ? 'Termos de Utilização e Contrato de Aluguer' : 'Terms of Use & Rental Agreement'}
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
              Bem-vindo à <strong>Mahadev Rental Company</strong>. Ao aceder ou utilizar o nosso website e serviços, concorda em ficar vinculado por estes Termos de Utilização e Contrato de Aluguer. Por favor, leia-os atentamente antes de utilizar os nossos serviços. Se não concordar com estes termos, não deverá utilizar o nosso website ou serviços.
            </p>
          ) : (
            <p>
              Welcome to <strong>Mahadev Rental Company</strong>. By accessing or using our website and services, you agree to be bound by these Terms of Use and Rental Agreement. Please read them carefully before using our services. If you do not agree with these terms, you must not use our website or services.
            </p>
          )}
        </motion.div>

        {/* Sections content */}
        <div className="mt-12 space-y-12">
          
          {/* Section 1: Acceptance of Terms */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={revealVariants}
            className="space-y-4"
          >
            <h2 className="text-2xl font-bold text-foreground font-display">
              {isPt ? '1. Aceitação dos Termos' : '1. Acceptance of Terms'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {isPt 
                ? 'Ao aceder a este website ou ao reservar qualquer serviço de aluguer com a Mahadev Rental Company, confirma que leu, compreendeu e concorda em ficar vinculado por estes Termos de Utilização, pelo Contrato de Aluguer e por quaisquer políticas relacionadas.'
                : 'By accessing this website or booking any rental service with Mahadev Rental Company, you confirm that you have read, understood, and agree to be bound by these Terms of Use, the Rental Agreement, and any related policies.'}
            </p>
          </motion.div>

          {/* Section 2: Services Provided */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={revealVariants}
            className="space-y-4"
          >
            <h2 className="text-2xl font-bold text-foreground font-display">
              {isPt ? '2. Serviços Prestados' : '2. Services Provided'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {isPt 
                ? 'A Mahadev Rental Company fornece serviços de aluguer de veículos, incluindo:'
                : 'Mahadev Rental Company provides vehicle rental services, including:'}
            </p>
            <ul className="grid gap-3 sm:grid-cols-2 text-muted-foreground list-disc pl-5">
              {isPt ? (
                <>
                  <li>Serviços de aluguer de automóveis</li>
                  <li>Serviços de aluguer de motociclos (motos)</li>
                  <li>Opções de aluguer semanal</li>
                  <li>Alugueres para clientes particulares e corporativos</li>
                </>
              ) : (
                <>
                  <li>Car rental services</li>
                  <li>Motorcycle (moto) rental services</li>
                  <li>Weekly rental options</li>
                  <li>Rentals for individuals and corporate clients</li>
                </>
              )}
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              {isPt
                ? 'Todos os serviços estão sujeitos a disponibilidade e às políticas da empresa.'
                : 'All services are subject to availability and company policies.'}
            </p>
          </motion.div>

          {/* Section 3: Eligibility */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={revealVariants}
            className="space-y-4"
          >
            <h2 className="text-2xl font-bold text-foreground font-display">
              {isPt ? '3. Elegibilidade' : '3. Eligibility'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {isPt
                ? 'Para utilizar os nossos serviços, os clientes devem:'
                : 'To use our services, customers must:'}
            </p>
            <ul className="space-y-2 text-muted-foreground list-disc pl-5">
              {isPt ? (
                <>
                  <li>Cumprir a idade mínima legal para conduzir exigida pela lei aplicável</li>
                  <li>Titular de uma carta de condução válida e adequada para o veículo alugado</li>
                  <li>Fornecer informações de reserva precisas e completas</li>
                  <li>Cumprir quaisquer requisitos adicionais definidos pela Mahadev Rental Company</li>
                </>
              ) : (
                <>
                  <li>Meet the minimum legal driving age required by applicable law</li>
                  <li>Hold a valid driver’s license appropriate for the rented vehicle</li>
                  <li>Provide accurate and complete booking information</li>
                  <li>Meet any additional requirements set by Mahadev Rental Company</li>
                </>
              )}
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              {isPt
                ? 'Reservamo-nos o direito de recusar o serviço se os requisitos de elegibilidade não forem satisfeitos.'
                : 'We reserve the right to refuse service if eligibility requirements are not satisfied.'}
            </p>
          </motion.div>

          {/* Section 4: Bookings and Payments */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={revealVariants}
            className="space-y-4"
          >
            <h2 className="text-2xl font-bold text-foreground font-display">
              {isPt ? '4. Reservas e Pagamentos' : '4. Bookings and Payments'}
            </h2>
            <ul className="space-y-2 text-muted-foreground list-disc pl-5">
              {isPt ? (
                <>
                  <li>Todas as reservas estão sujeitas a confirmação e disponibilidade.</li>
                  <li>Os clientes devem fornecer informações de pagamento precisas.</li>
                  <li>As taxas de aluguer, depósitos, impostos e encargos adicionais serão claramente comunicados durante a reserva.</li>
                  <li>Reservamo-nos o direito de cancelar reservas em caso de informações incorretas, falha de pagamento ou suspeita de fraude.</li>
                </>
              ) : (
                <>
                  <li>All bookings are subject to confirmation and availability.</li>
                  <li>Customers must provide accurate payment information.</li>
                  <li>Rental fees, deposits, taxes, and additional charges will be clearly communicated during booking.</li>
                  <li>We reserve the right to cancel bookings in cases of incorrect information, payment failure, or suspected fraud.</li>
                </>
              )}
            </ul>
          </motion.div>

          {/* Section 5: Vehicle Use */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={revealVariants}
            className="space-y-4"
          >
            <h2 className="text-2xl font-bold text-foreground font-display">
              {isPt ? '5. Utilização do Veículo' : '5. Vehicle Use'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {isPt
                ? 'Os clientes concordam que os veículos alugados deverão:'
                : 'Customers agree that rented vehicles will:'}
            </p>
            <ul className="space-y-2 text-muted-foreground list-disc pl-5">
              {isPt ? (
                <>
                  <li>Ser utilizados de forma responsável e em conformidade com todas as leis aplicáveis.</li>
                  <li>Não ser utilizados para atividades ilegais.</li>
                  <li>Não ser conduzidos sob a influência de álcool ou drogas.</li>
                  <li>Não ser utilizados para corridas, condução perigosa ou uso comercial não autorizado.</li>
                  <li>Ser operados apenas pelos condutores autorizados indicados no contrato.</li>
                </>
              ) : (
                <>
                  <li>Be used responsibly and in compliance with all applicable laws.</li>
                  <li>Not be used for illegal activities.</li>
                  <li>Not be driven under the influence of alcohol or drugs.</li>
                  <li>Not be used for racing, reckless driving, or unauthorized commercial use.</li>
                  <li>Be operated only by authorized drivers listed in the agreement.</li>
                </>
              )}
            </ul>
          </motion.div>

          {/* Section 6: Vehicle Condition and Responsibility */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={revealVariants}
            className="space-y-4"
          >
            <h2 className="text-2xl font-bold text-foreground font-display">
              {isPt ? '6. Estado do Veículo e Responsabilidade' : '6. Vehicle Condition and Responsibility'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {isPt
                ? 'Os clientes são responsáveis por devolver os veículos no mesmo estado em que os receberam, exceto pelo desgaste normal.'
                : 'Customers are responsible for returning vehicles in the same condition received, except for normal wear and tear.'}
            </p>
            <p className="text-muted-foreground leading-relaxed">
              {isPt
                ? 'Os clientes podem ser responsabilizados por:'
                : 'Customers may be held liable for:'}
            </p>
            <ul className="space-y-2 text-muted-foreground list-disc pl-5">
              {isPt ? (
                <>
                  <li>Danos ocorridos durante o período de aluguer.</li>
                  <li>Multas de trânsito, portagens ou penalidades incorridas.</li>
                  <li>Perda, roubo ou uso indevido do veículo.</li>
                  <li>Custos adicionais de limpeza ou reparação, quando aplicável.</li>
                </>
              ) : (
                <>
                  <li>Damage during the rental period.</li>
                  <li>Traffic fines, tolls, or penalties incurred.</li>
                  <li>Loss, theft, or misuse of the vehicle.</li>
                  <li>Excess cleaning or repair costs where applicable.</li>
                </>
              )}
            </ul>
          </motion.div>

          {/* Section 7: Refund Policy & Vehicle Availability Terms */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={revealVariants}
            className="space-y-4"
          >
            <h2 className="text-2xl font-bold text-foreground font-display font-display">
              {isPt ? '7. Política de Reembolso e Disponibilidade de Veículos' : '7. Refund Policy & Vehicle Availability Terms'}
            </h2>
            <ul className="space-y-2 text-muted-foreground list-disc pl-5">
              {isPt ? (
                <>
                  <li>Se o cliente nos informar de um cancelamento com pelo menos 5 dias de antecedência em relação à data da reserva agendada, será fornecido um reembolso de 50% do valor total pago.</li>
                  <li>Se o cliente nos informar de um cancelamento no prazo de 24 horas antes da data da reserva agendada, será fornecido um reembolso de 20% do valor total pago.</li>
                  <li>Se o veículo reservado apresentar qualquer problema mecânico, dano ou acidente, reservamo-nos o direito de substituir o veículo por outro disponível de categoria semelhante, sujeito a disponibilidade.</li>
                  <li>Se nenhum veículo de substituição estiver disponível, reservamo-nos o direito de cancelar a reserva.</li>
                </>
              ) : (
                <>
                  <li>If the customer informs us of a cancellation at least 5 days before the scheduled booking date, a refund of 50% of the total amount paid will be provided.</li>
                  <li>If the customer informs us of a cancellation within 24 hours before the scheduled booking date, a refund of 20% of the total amount paid will be provided.</li>
                  <li>If the reserved vehicle experiences any mechanical issue, damage, or accident, we reserve the right to substitute the vehicle with another available vehicle of a similar category, subject to availability.</li>
                  <li>If no replacement vehicle is available, we reserve the right to cancel the booking.</li>
                </>
              )}
            </ul>
          </motion.div>

          {/* Section 8: Rental Agreement */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={revealVariants}
            className="space-y-4"
          >
            <h2 className="text-2xl font-bold text-foreground font-display">
              {isPt ? '8. Contrato de Aluguer' : '8. Rental Agreement'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {isPt
                ? 'Todos os clientes devem assinar um Contrato de Aluguer separado antes da recolha ou entrega do veículo.'
                : 'All customers are required to sign a separate Rental Agreement before vehicle collection or delivery.'}
            </p>
            <p className="text-muted-foreground leading-relaxed">
              {isPt
                ? 'O Contrato de Aluguer contém termos específicos para cada transação de aluguer, incluindo, mas não se limitando a:'
                : 'The Rental Agreement contains specific terms for each rental transaction, including but not limited to:'}
            </p>
            <ul className="grid gap-2 sm:grid-cols-2 text-muted-foreground list-disc pl-5">
              {isPt ? (
                <>
                  <li>Detalhes do veículo e duração do aluguer</li>
                  <li>Taxas de aluguer e depósito de segurança</li>
                  <li>Autorização e identificação do condutor</li>
                  <li>Condições de recolha e devolução do veículo</li>
                  <li>Cobertura de seguro e termos de responsabilidade</li>
                  <li>Responsabilidades do cliente durante o período de aluguer</li>
                  <li>Política de combustível e requisitos de manutenção</li>
                  <li>Procedimentos em caso de acidentes, danos, roubo ou perda</li>
                  <li>Multas de trânsito, taxas de portagem e penalidades</li>
                  <li className="sm:col-span-2">Condições de cancelamento, prorrogação e devolução</li>
                </>
              ) : (
                <>
                  <li>Vehicle details and rental duration</li>
                  <li>Rental fees and security deposit</li>
                  <li>Driver authorization and identification</li>
                  <li>Vehicle collection and return conditions</li>
                  <li>Insurance coverage and liability terms</li>
                  <li>Customer responsibilities during the rental period</li>
                  <li>Fuel policy and maintenance requirements</li>
                  <li>Procedures for accidents, damage, theft, or loss</li>
                  <li>Traffic fines, toll charges, and penalties</li>
                  <li className="sm:col-span-2">Cancellation, extension, and return conditions</li>
                </>
              )}
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              {isPt
                ? 'Ao assinar o Contrato de Aluguer, o cliente confirma a aceitação de todos os termos e responsabilidades relacionados com o veículo alugado. Em caso de qualquer conflito entre estes Termos de Utilização e o Contrato de Aluguer assinado, o Contrato de Aluguer prevalecerá para essa transação específica.'
                : 'By signing the Rental Agreement, the customer confirms acceptance of all terms and responsibilities related to the rental vehicle. In case of any conflict between these Terms of Use and the signed Rental Agreement, the Rental Agreement shall prevail for that specific transaction.'}
            </p>
          </motion.div>

          {/* Section 9: Limitation of Liability */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={revealVariants}
            className="space-y-4"
          >
            <h2 className="text-2xl font-bold text-foreground font-display">
              {isPt ? '9. Limitação de Responsabilidade' : '9. Limitation of Liability'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {isPt
                ? 'A Mahadev Rental Company não será responsável por:'
                : 'Mahadev Rental Company shall not be liable for:'}
            </p>
            <ul className="space-y-2 text-muted-foreground list-disc pl-5">
              {isPt ? (
                <>
                  <li>Danos indiretos, incidentais ou consequentes.</li>
                  <li>Interrupções ou atrasos de serviço.</li>
                  <li>Perda de bens pessoais deixados nos veículos.</li>
                  <li>Eventos além do controlo razoável.</li>
                </>
              ) : (
                <>
                  <li>Indirect, incidental, or consequential damages.</li>
                  <li>Service interruptions or delays.</li>
                  <li>Loss of personal belongings left in vehicles.</li>
                  <li>Events beyond reasonable control.</li>
                </>
              )}
            </ul>
          </motion.div>

          {/* Section 10: Intellectual Property */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={revealVariants}
            className="space-y-4"
          >
            <h2 className="text-2xl font-bold text-foreground font-display">
              {isPt ? '10. Propriedade Intelectual' : '10. Intellectual Property'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {isPt
                ? 'Todo o conteúdo do website, incluindo textos, imagens, logótipos, gráficos e design, é propriedade da Mahadev Rental Company e não pode ser copiado, reproduzido ou distribuído sem permissão por escrito.'
                : 'All website content, including text, images, logos, graphics, and design, is the property of Mahadev Rental Company and may not be copied, reproduced, or distributed without written permission.'}
            </p>
          </motion.div>

          {/* Section 11: Privacy */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={revealVariants}
            className="space-y-4"
          >
            <h2 className="text-2xl font-bold text-foreground font-display">
              {isPt ? '11. Privacidade' : '11. Privacy'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {isPt
                ? 'A utilização deste website também é regida pela nossa Política de Privacidade.'
                : 'Use of this website is also governed by our Privacy Policy.'}
            </p>
          </motion.div>

          {/* Section 12: Changes to Terms */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={revealVariants}
            className="space-y-4"
          >
            <h2 className="text-2xl font-bold text-foreground font-display">
              {isPt ? '12. Alterações aos Termos' : '12. Changes to Terms'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {isPt
                ? 'Reservamo-nos o direito de atualizar ou modificar estes Termos a qualquer momento. As alterações serão publicadas no website e entrarão em vigor imediatamente após a sua publicação.'
                : 'We reserve the right to update or modify these Terms at any time. Changes will be posted on the website and take effect immediately upon publication.'}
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
              {isPt ? '13. Informações de Contacto' : '13. Contact Information'}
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

          {/* Cross-Link Card to Privacy Policy */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={revealVariants}
            className="mt-8 rounded-2xl border border-border/80 bg-muted/20 p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <div>
              <h4 className="text-base font-bold text-foreground">
                {isPt ? 'Dúvidas sobre a Privacidade dos seus Dados?' : 'Questions about your Data Privacy?'}
              </h4>
              <p className="text-sm text-muted-foreground mt-1">
                {isPt 
                  ? 'Saiba como recolhemos, usamos e protegemos as suas informações pessoais.' 
                  : 'Learn how we collect, use, and safeguard your personal information.'}
              </p>
            </div>
            <Link
              to="/privacy"
              className="inline-flex items-center gap-2 rounded-xl bg-foreground px-5 py-2.5 text-xs font-semibold text-background hover:bg-foreground/90 transition-all shrink-0 shadow-sm"
            >
              <Shield className="h-4 w-4" />
              {isPt ? 'Ver Política de Privacidade' : 'View Privacy Policy'}
            </Link>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
