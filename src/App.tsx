/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import {
  ArrowRight,
  Building2,
  Check,
  ChevronRight,
  Clock,
  Coins,
  Globe,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  LayoutDashboard,
  MapPin,
  Play,
  ShieldCheck,
  TrendingUp,
  Users,
  Zap,
  Target,
  BarChart3,
  Award,
  Activity,
  Cpu,
  Shield,
  ChevronDown,
  Star
} from "lucide-react";
import React, { useState, useEffect } from "react";

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToForm = () => {
    document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const enviarFormulario = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    try {
      const nome = (form.querySelector('[name="nome"]') as HTMLInputElement)?.value || '';
      const whatsapp = (form.querySelector('[name="whatsapp"]') as HTMLInputElement)?.value || '';
      const email = (form.querySelector('[name="email"]') as HTMLInputElement)?.value || '';

      const estrategia = [...form.querySelectorAll('input[name="estrategia"]:checked')]
        .map(el => (el as HTMLInputElement).value).join(', ') || 'Não informado';

      const investimentos = [...form.querySelectorAll('input[name="investimentos"]:checked')]
        .map(el => (el as HTMLInputElement).value).join(', ') || 'Não informado';

      const valor = (form.querySelector('input[name="valor"]:checked') as HTMLInputElement)?.value || 'Não informado';

      // Captura parâmetros de UTM e origem da URL
      const urlParams = new URLSearchParams(window.location.search);
      const utm_source = urlParams.get('utm_source') || '';
      const utm_medium = urlParams.get('utm_medium') || '';
      const utm_campaign = urlParams.get('utm_campaign') || '';
      const utm_content = urlParams.get('utm_content') || '';
      const utm_term = urlParams.get('utm_term') || '';
      const referrer = document.referrer || '';
      const paginaOrigem = window.location.href;

      const GOOGLE_SHEETS_WEBHOOK_URL = (import.meta as any).env?.VITE_GOOGLE_SHEETS_URL || "https://script.google.com/macros/s/AKfycbyFFZoaqOS1Q0s3JE559CXodD8eJB7IP2ifWnn2oVERAHxkQYXnce6VKYWwPDmjST5N5g/exec";

      // Envia os dados para a Planilha do Google Sheets
      if (GOOGLE_SHEETS_WEBHOOK_URL && GOOGLE_SHEETS_WEBHOOK_URL !== "SUA_URL_DO_APPS_SCRIPT_AQUI") {
        fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            dataHora: new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" }),
            nome,
            whatsapp,
            email,
            estrategia,
            investimentos,
            valor,
            utm_source,
            utm_medium,
            utm_campaign,
            utm_content,
            utm_term,
            referrer,
            paginaOrigem
          })
        }).catch(err => console.error("Erro ao registrar no Google Sheets:", err));
      }

      // Mantém o envio via EmailJS se configurado
      // @ts-ignore
      if (window.emailjs) {
        // @ts-ignore
        window.emailjs.send("service_dkvav5j", "template_85zn41g", {
          nome,
          whatsapp,
          email,
          estrategia,
          investimentos,
          valor
        })
          .then(() => {
            alert("Dados enviados com sucesso!");
            form.reset();
          })
          .catch((error: any) => {
            console.error(error);
            alert("Erro ao enviar. Tente novamente.");
          });
      } else {
        alert("Dados registrados com sucesso!");
        form.reset();
      }

    } catch (error) {
      console.error(error);
      alert("Erro inesperado no envio.");
    }
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen font-sans overflow-x-hidden bg-white">
      {/* Header / Logo */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-lg py-2 border-b border-white/10' : 'bg-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-1 md:gap-4">
            {/* Logo Real do Link (Fidelidade Total) */}
            <div className="h-16 md:h-20 flex items-center cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <img
                src="https://i.postimg.cc/qNMrzgq2/logo-robo-construtor.png"
                alt="Robô Construtor Logo"
                className="h-full w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Navigation Menu & Stats */}
            <div className="hidden lg:flex flex-col items-end ml-12 pt-2">
              <nav className="flex items-center gap-12 mb-1">
                {[
                  { id: 'como-funciona', label: 'Como funciona' },
                  { id: 'tecnologia', label: 'Tecnologia', highlighted: true },
                  { id: 'oportunidade', label: 'Oportunidade', highlighted: true },
                  { id: 'retorno', label: 'Retorno' },
                  { id: 'quem-somos', label: 'Quem Somos' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`text-[11px] font-bold ${item.highlighted ? 'text-white' : 'text-white/60'} hover:text-brand-green uppercase tracking-[0.2em] transition-colors`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
              <div className="text-[9px] font-black text-brand-green/60 uppercase tracking-[0.3em] pr-2">
                • +100 Obras entregues.
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            {/* SYSTEM ACTIVE removed as requested */}

            <div className="relative group">
              <button
                onClick={scrollToForm}
                className="relative px-7 py-2.5 bg-brand-green text-white text-[11px] font-black uppercase tracking-widest rounded-full overflow-hidden shadow-[0_0_20px_rgba(0,200,0,0.3)] hover:shadow-[0_0_40px_rgba(0,200,0,0.5)] transition-all duration-500 hover:-translate-y-1"
              >
                <div className="absolute inset-0 bg-white/20 translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                <span className="relative flex items-center gap-2">
                  Reservar Vaga
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-red-600 text-white text-[9.5px] px-2.5 py-1 rounded font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
                Apenas 7 vagas restantes
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col pt-[108px] md:pt-[148px] pb-12 md:pb-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/75 z-10" />
          <div className="absolute inset-0 tech-grid z-10 opacity-30" />
          <div className="scanline" />

          <div className="absolute inset-0 w-full h-full pointer-events-none">
            <iframe
              src="https://www.youtube.com/embed/AzhbyUItaCA?autoplay=1&mute=1&loop=1&playlist=AzhbyUItaCA&controls=0&showinfo=0&modestbranding=1&rel=0&enablejsapi=1&playsinline=1"
              title="RAIC Builders Background"
              className="absolute top-[46%] left-1/2 w-[105vw] h-[59.06vw] min-h-[105vh] min-w-[186.66vh] -translate-x-1/2 -translate-y-1/2 opacity-60"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* Decorative Tech Elements - Removed as requested */}

        <div className="relative z-20 max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-3xl">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[17px] sm:text-3xl md:text-4xl lg:text-6xl font-bold text-white mb-8 leading-tight tracking-tighter"
            >
              <span className="block whitespace-nowrap">
                <span className="text-brand-green italic hover:drop-shadow-[0_0_15px_rgba(0,200,0,0.8)] transition-all duration-300 cursor-default">Invista em imóveis</span>
                <span className="text-white/40"> a preço de custo</span>
              </span>
              <span className="block whitespace-nowrap mt-1 md:mt-2">
                e lucre como uma incorporadora
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg md:text-xl lg:text-2xl text-white/60 mb-12 max-w-xl leading-relaxed font-light"
            >
              Invista em imóveis construídos com o <span className="text-white font-medium">Robô Construtor</span>. Participe da fase mais lucrativa da incorporação imobiliária.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center gap-6"
            >
              <button
                onClick={scrollToForm}
                className="group relative btn-green !px-12 !py-5 overflow-hidden shadow-[0_20px_50px_rgba(0,200,0,0.3)] hover:shadow-[0_20px_60px_rgba(0,200,0,0.5)] hover:-translate-y-1 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <span className="relative flex items-center gap-2">
                  Ver Oportunidades →
                </span>
              </button>

              <div className="flex items-center gap-3 text-white/40">
                <div className="flex -space-x-2">
                  {[
                    "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&crop=faces&q=80&w=100&h=100",
                    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&crop=faces&q=80&w=100&h=100",
                    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&crop=faces&q=80&w=100&h=100"
                  ].map((src, i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-black bg-zinc-800 flex items-center justify-center overflow-hidden">
                      <img src={src} alt="Investidor" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
                <div className="flex flex-col">
                  <span className="text-[14.5px] font-medium tracking-tight text-white/40">Grupo de Investidores ativos</span>
                  <span className="text-[12px] font-medium text-brand-green/60 lowercase mt-1">com média de 2,5% de retorno ao mês</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-12 bg-gradient-to-b from-brand-green to-transparent"
          />
        </motion.div>
      </section>

      {/* What is Incorporation */}
      <section id="como-funciona" className="section-dark relative overflow-hidden">
        {/* Decorative elements similar to Hero */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-green/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-green/30 to-transparent" />
        <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-64 h-64 bg-brand-green/5 blur-[120px] rounded-full" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-2 px-2 py-1 border-l border-white/20 h-6 mb-8">
                <div className="w-1 h-1 bg-brand-green rounded-full shadow-[0_0_8px_#00c800]" />
                <span className="text-[12px] font-bold text-white/40 tracking-[0.2em] uppercase whitespace-nowrap">Modelo de Negócio</span>
              </div>

              <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 leading-tight">
                O que é a <span className="text-brand-green glow-text italic">Incorporação Imobiliária?</span>
              </h2>

              <div className="space-y-6 text-white/70 text-lg leading-relaxed font-light">
                <p className="border-l-2 border-brand-green/30 pl-6">
                  A incorporação imobiliária transforma terreno em lucro — passando por planejamento, aprovação, construção e venda.
                </p>
                <p className="border-l-2 border-white/10 pl-6">
                  Você investe na incorporação e entra como <span className="text-white font-bold">sócio do projeto</span> antes da construção começar, ou seja, participa da valorização completa do empreendimento: <span className="text-brand-green font-bold">do terreno ao metro quadrado entregue</span>, com altas margens no curto e médio prazo.
                </p>
                <p className="border-l-2 border-white/10 pl-6">
                  Com o <span className="text-white font-bold">Robô Construtor</span>, tudo acelera: obras mais rápidas, menor custo e mais previsibilidade — retorno antecipado e maior lucratividade.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative group"
            >
              {/* Tech Frame */}
              <div className="absolute -inset-1 bg-gradient-to-tr from-brand-green/20 via-transparent to-brand-green/20 rounded-2xl blur-sm opacity-50 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 bg-zinc-900 shadow-2xl">
                {/* Scanline effect */}
                <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden opacity-20">
                  <div className="scanline" />
                </div>

                {/* UI Elements Overlay */}
                <div className="absolute top-4 right-4 z-30 flex flex-col gap-2">
                  <div className="px-2 py-1 bg-black/60 backdrop-blur-md border border-white/10 rounded text-[8px] font-bold text-brand-green tracking-tighter uppercase">
                    Investor Profile: Confirmed
                  </div>
                  <div className="px-2 py-1 bg-black/60 backdrop-blur-md border border-white/10 rounded text-[8px] font-bold text-white/60 tracking-tighter uppercase">
                    ROI Target: High
                  </div>
                </div>

                <img
                  src="./IMG_INCORPORACAO_IMOBILIARIA.jpeg"
                  alt="Incorporação Imobiliária"
                  className="w-full aspect-[4/5] object-cover object-top transition-all duration-700 scale-105 group-hover:scale-100"
                  referrerPolicy="no-referrer"
                />

                {/* Tech/Building Glow Effect at the bottom - Neutral/Green Style */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-brand-green/20 via-transparent to-transparent z-20 mix-blend-screen opacity-60" />
                <div className="absolute bottom-0 left-0 right-0 h-40 z-25 flex items-end justify-around px-6 pb-2 opacity-30">
                  {[...Array(14)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1 bg-brand-green/30 rounded-t-sm"
                      style={{ height: `${Math.random() * 60 + 20}%` }}
                    />
                  ))}
                </div>

                {/* Bottom Gradient */}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black via-transparent to-transparent z-30" />
              </div>

              {/* Decorative Corner */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r-2 border-b-2 border-brand-green/40 z-0" />
              <div className="absolute -top-4 -left-4 w-12 h-12 border-l-2 border-t-2 border-brand-green/40 z-0" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why it's the preferred model */}
      <section id="tecnologia" className="section-dark relative overflow-hidden py-32">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-green/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-green/30 to-transparent" />
        <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-64 h-64 bg-brand-green/5 blur-[120px] rounded-full" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-left mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 leading-tight">
                Por que o Robô Construtor <span className="text-brand-green glow-text italic">muda o jogo</span> para os <br className="hidden md:block" />
                investidores?
              </h2>
              <p className="max-w-5xl text-white/70 text-lg md:text-xl font-light leading-relaxed">
                Se investir em incorporação já é lucrativo, imagine quando toda a obra é acelerada. Com tecnologia robótica,<br className="hidden md:block" />
                reduzimos tempo, custo e risco — aumentando diretamente sua margem de lucro.
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Clock, title: "Paredes prontas em 24h", desc: "Construção acelerada com tecnologia proprietária." },
              { icon: TrendingUp, title: "Margens Maiores", desc: "Menor custo de obra resulta em mais lucro no projeto final." },
              { icon: ShieldCheck, title: "Previsibilidade de retorno", desc: "Prazos controlados refletem em mais rentabilidade." },
              { icon: Zap, title: "Retorno Antecipado", desc: "Ciclos de obra mais curtos permitem reinvestir mais rápido." }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-green/30 transition-all duration-500"
              >
                <div className="w-12 h-12 bg-brand-green/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <item.icon className="text-brand-green w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-brand-green group-hover:drop-shadow-[0_0_10px_rgba(0,200,0,0.6)] transition-all duration-500">{item.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Video Placeholder Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-24 max-w-4xl mx-auto flex justify-center"
          >
            <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 bg-black shadow-2xl w-full max-w-[800px] flex items-center justify-center">
              <iframe
                src="https://www.youtube.com/embed/O1DFb5yMc00"
                title="YouTube video player"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </motion.div>

          {/* New CTA 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-20 flex justify-center"
          >
            <button
              onClick={scrollToForm}
              className="group relative px-10 py-4 bg-brand-green text-white font-black rounded-full overflow-hidden shadow-[0_0_30px_rgba(0,200,0,0.3)] hover:shadow-[0_0_50px_rgba(0,200,0,0.5)] transition-all duration-500 hover:-translate-y-1 uppercase tracking-widest text-xs"
            >
              <div className="absolute inset-0 bg-white/20 translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
              <span className="relative flex items-center gap-2">
                Quero lucrar com tecnologia
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </motion.div>
        </div>
      </section>
      <section id="oportunidade" className="pt-32 pb-12 bg-zinc-50 relative overflow-hidden">
        {/* Subtle light tech grid */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
          backgroundImage: 'linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-5xl mb-20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-[1px] bg-brand-green" />
                <span className="text-[15px] font-bold text-brand-green tracking-[0.3em] uppercase">Investimento Estratégico</span>
              </div>
              <h2 className="font-display text-[32px] md:text-[51px] font-bold mb-10 text-zinc-900 leading-[1.1]">
                3 formas de investir no <span className="text-brand-green italic">empreendimento</span>
              </h2>
              <p className="text-lg md:text-xl text-zinc-500">
                Escolha a estratégia que combina com seu perfil e objetivos financeiros:
              </p>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-stretch">
            {[
              {
                id: "ESTRATÉGIA 01",
                title: "Lucro Rápido no Lançamento",
                desc: "Você investe na fase pré-lançamento e vende sua cota com a valorização gerada no lançamento — sem precisar esperar a obra terminar.",
                ideal: "quem quer retorno em curto prazo e prefere liquidez",
                highlight: "Liquidez e rentabilidade direta",
                estimate: "Valorização estimada de 25–40% no lançamento",
                icon: Clock,
                color: "bg-brand-green"
              },
              {
                id: "ESTRATÉGIA 02",
                title: "Construir Patrimônio Real",
                desc: "Escolha uma unidade no pré-lançamento e receba ela valorizada ao final da obra — um ativo físico que cresce enquanto a construção avança.",
                ideal: "quem quer acumular ativos imóveis com valorização no tempo",
                highlight: "Acúmulo de ativos reais",
                estimate: "Valorização média de 40–60% até a entrega das chaves",
                icon: BarChart3,
                color: "bg-zinc-900"
              },
              {
                id: "ESTRATÉGIA 03",
                title: "O Melhor dos Dois Mundos",
                desc: "Venda parte das unidades no lançamento para recuperar o investimento — e mantenha as demais para gerar renda passiva e valorização contínua.",
                ideal: "quem quer diversificar — parte do lucro agora, parte como renda futura",
                highlight: "Renda passiva + valorização",
                subHighlight: "Combine lucro imediato com patrimônio de longo prazo",
                icon: Star,
                color: "bg-brand-green",
                featured: true,
                badge: "Mais escolhida"
              }
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`group relative p-8 rounded-3xl transition-all duration-500 flex flex-col h-full ${card.featured
                  ? 'bg-white shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border-2 border-brand-green'
                  : 'bg-white border border-zinc-200 hover:shadow-xl'
                  }`}
              >
                {card.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-green text-white text-[10px] font-black py-1.5 px-6 rounded-full shadow-lg z-10 whitespace-nowrap">
                    {card.badge.toUpperCase()}
                  </div>
                )}

                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-14 h-14 ${card.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-lg shrink-0`}>
                    <card.icon className="text-white w-7 h-7" />
                  </div>
                  <span className="text-[13px] font-bold text-zinc-400 uppercase tracking-widest">{card.id}</span>
                </div>

                <h3 className="text-[28px] font-bold mb-4 text-zinc-900 leading-tight">{card.title}</h3>
                <p className="text-zinc-500 text-base leading-relaxed mb-6">{card.desc}</p>

                <div className="bg-zinc-50 rounded-xl p-4 mb-8">
                  <p className="text-[13px] leading-relaxed text-zinc-600">
                    <span className="font-bold text-zinc-900">Ideal para:</span> {card.ideal}
                  </p>
                </div>

                <div className="mt-auto">
                  <div className="pt-6 border-t border-zinc-100 mb-8">
                    <p className="text-brand-green font-bold text-[14px] flex items-center gap-2 mb-3">
                      <Check className="w-4 h-4" />
                      {card.highlight}
                    </p>
                    {card.subHighlight && (
                      <p className="text-zinc-500 text-[13px] mb-3 ml-6 font-medium">
                        {card.subHighlight}
                      </p>
                    )}
                    <p className="text-zinc-900 font-bold text-[13px] ml-6 leading-tight">
                      {card.estimate}
                    </p>
                  </div>

                  <button
                    onClick={scrollToForm}
                    className="w-full flex items-center justify-center gap-2 py-4 px-6 border border-zinc-200 rounded-xl text-zinc-900 font-bold text-[14px] hover:bg-zinc-900 hover:text-white transition-all duration-300 group/btn"
                  >
                    Quero essa estratégia
                    <ArrowRight className="w-5 h-5 translate-y-[1px] group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Subtle Tech Divider */}
      <div className="relative py-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative h-px w-full bg-zinc-100">
            <motion.div
              animate={{
                x: ['-100%', '200%'],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.5, 1]
              }}
              className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-brand-green to-transparent shadow-[0_0_15px_rgba(0,200,0,0.4)]"
            />
          </div>
        </div>
      </div>

      {/* Opportunities / Map Section */}
      <section className="pt-12 pb-12 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-5xl mb-20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-[1px] bg-brand-green" />
                <span className="text-[15px] font-bold text-brand-green tracking-[0.3em] uppercase">Projetos Atuais</span>
              </div>
              <h2 className="font-display text-[32px] md:text-[51px] font-bold mb-10 text-zinc-900 leading-[1.1]">
                <span className="md:whitespace-nowrap">Oportunidades de investimento em imóveis</span> <br className="hidden md:block" />
                construídos com o <span className="text-brand-green italic">Robô Construtor.</span>
              </h2>
              <p className="text-lg md:text-xl text-zinc-500">
                <span className="font-bold text-zinc-900">Imóveis Exclusivos</span> - Para investimentos a partir de R$ 100 mil.
              </p>
            </motion.div>
          </div>
        </div>
        <div className="relative max-w-5xl mx-auto">
          <img
            src="https://i.postimg.cc/xTPtX72k/Chat-GPT-Image-26-de-fev-de-2026-14-34-23.png"
            alt="RAIC Living - São José dos Campos"
            className="w-full rounded-3xl shadow-2xl aspect-[16/8] object-cover object-top"
            referrerPolicy="no-referrer"
          />
          {/* Markers */}
          <div className="absolute top-[20%] left-[20%] group">
            {/* The Dot */}
            <div className="w-4 h-4 bg-brand-green rounded-full animate-ping absolute" />
            <div className="w-4 h-4 bg-brand-green rounded-full relative z-20 shadow-[0_0_15px_rgba(0,200,0,0.6)]" />

            {/* The Stem */}
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: 32 }}
              viewport={{ once: true }}
              className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-t from-brand-green to-transparent z-10"
            />

            {/* The Label */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-16 -left-1/2 -translate-x-1/4 z-30"
            >
              <div className="relative overflow-hidden bg-white/90 backdrop-blur-md border border-brand-green/30 px-4 py-2 rounded-xl shadow-[0_10px_30px_-5px_rgba(0,0,0,0.2)] flex items-center gap-3 group-hover:border-brand-green transition-colors duration-500">
                {/* Shine Effect */}
                <motion.div
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "linear", repeatDelay: 3 }}
                  className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-20deg]"
                />

                <div className="w-8 h-8 bg-brand-green/10 rounded-lg flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-brand-green" />
                </div>

                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-brand-green uppercase tracking-widest leading-none mb-1">Polo de Valorização Imobiliária</span>
                  <span className="text-sm font-bold text-zinc-900 whitespace-nowrap">RAIC Living - São José dos Campos</span>
                </div>
              </div>

              {/* Little triangle pointer */}
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white/90 rotate-45 border-r border-b border-brand-green/30" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Subtle Tech Divider */}
      <div className="relative py-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative h-px w-full bg-zinc-100">
            <motion.div
              animate={{
                x: ['-100%', '200%'],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.5, 1]
              }}
              className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-brand-green to-transparent shadow-[0_0_15px_rgba(0,200,0,0.4)]"
            />
          </div>
        </div>
      </div>

      {/* Investment Thesis */}
      <section id="retorno" className="pt-12 pb-24 bg-zinc-50 relative overflow-hidden">
        {/* Subtle light tech grid */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
          backgroundImage: 'linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-[1px] bg-brand-green" />
                <span className="text-[15px] font-bold text-brand-green tracking-[0.3em] uppercase">Tese de Investimento</span>
              </div>
              <h2 className="font-display text-[32px] md:text-[51px] font-bold mb-10 text-zinc-900 leading-[1.1] lg:whitespace-nowrap">
                Rápido retorno e <span className="text-brand-green italic">Alta Rentabilidade.</span>
              </h2>

              <p className="text-lg md:text-xl text-zinc-500 mb-8">
                SJC é a Capital da Tecnologia do Brasil — e faltam casas para quem vive e trabalha aqui.
              </p>

              <ul className="space-y-0 border-t border-zinc-100">
                {[
                  "Polo imobiliário, São José Dos Campos - SP, com forte valorização",
                  "Alta demanda para venda e locação",
                  "Obras mais rápidas antecipam o retorno do capital",
                  "Ciclos mais curtos permitem mais giros de capital",
                  "Tecnologia robótica resulta em vantagem competitiva",
                  "Padrão classe média, mas acessível e com alta liquidez"
                ].map((item, i) => (
                  <motion.li
                    key={i}
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-6 py-4 border-b border-zinc-100 group transition-colors hover:bg-zinc-50/50 px-2"
                  >
                    <div className="relative flex items-center justify-center shrink-0">
                      <div className="w-6 h-[2px] bg-brand-green/30 group-hover:w-10 group-hover:bg-brand-green transition-all duration-500" />
                      <div className="absolute right-0 w-1 h-1 bg-brand-green rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="text-lg md:text-xl text-zinc-700 group-hover:text-zinc-900 transition-colors font-medium">
                      {item}
                    </p>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <div className="space-y-6 lg:mt-auto lg:pb-2">
              {/* ROI Comparison Chart (Compact) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="p-6 bg-white rounded-3xl border border-zinc-100 shadow-lg"
              >
                <h4 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-6">Comparativo de Rentabilidade Mensal</h4>
                <div className="space-y-4">
                  {[
                    { label: "RAIC Builders", value: 2.5, color: "bg-brand-green", text: "text-brand-green" },
                    { label: "Selic (Tesouro Direto)", value: 1.2, color: "bg-zinc-300", text: "text-zinc-400" },
                    { label: "Média FIIs", value: 0.8, color: "bg-zinc-200", text: "text-zinc-400" }
                  ].map((bar, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between text-[11px] font-bold">
                        <span className="text-zinc-700">{bar.label}</span>
                        <span className={bar.text}>{bar.value}% ao mês</span>
                      </div>
                      <div className="h-2 w-full bg-zinc-50 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${(bar.value / 2.5) * 100}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: i * 0.2 }}
                          className={`h-full ${bar.color} rounded-full`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-[9px] text-zinc-400 italic leading-tight">
                  * Valores aproximados baseados em médias históricas de mercado.
                </p>
              </motion.div>

              {/* Certifications Card (Compact & Aligned) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="absolute -inset-4 bg-brand-green/5 rounded-3xl blur-2xl" />
                <div className="relative bg-white border border-zinc-200 rounded-3xl p-5 flex flex-col items-center gap-4 shadow-sm">
                  <div className="text-center w-full">
                    <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-[0.3em] mb-4 block">Certificações e Tecnologia</span>
                    <div className="flex justify-between items-center px-2 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                      <div className="flex flex-col items-center">
                        <span className="font-black text-2xl text-zinc-900 leading-none">ISO 9001</span>
                        <span className="text-[10px] font-bold text-zinc-400 mt-1">QUALIDADE</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="font-black text-2xl text-zinc-900 leading-none">PBQP-H</span>
                        <span className="text-[10px] font-bold text-zinc-400 mt-1">CONFORMIDADE</span>
                      </div>
                    </div>
                  </div>

                  <div className="w-full h-px bg-zinc-100" />

                  <div className="flex flex-col items-center text-center">
                    <div className="w-10 h-10 bg-brand-green/10 rounded-xl flex items-center justify-center mb-2">
                      <Cpu className="w-5 h-5 text-brand-green" />
                    </div>
                    <span className="font-black text-xl tracking-widest uppercase text-zinc-900 leading-none">Robótica Patenteada</span>
                    <span className="text-[11px] font-bold text-brand-green mt-2 tracking-[0.2em] uppercase">Tecnologia Exclusiva</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* New CTA 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-16 flex justify-center"
          >
            <button
              onClick={scrollToForm}
              className="group flex items-center gap-4 px-8 py-4 border-2 border-brand-green bg-brand-green/5 text-brand-green font-black rounded-2xl hover:bg-brand-green hover:text-white transition-all duration-500 uppercase tracking-widest text-xs shadow-[0_0_20px_rgba(0,200,0,0.05)] hover:shadow-[0_0_30px_rgba(0,200,0,0.3)]"
            >
              Reservar minha Vaga
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Stats & Timeline Section */}
      <section className="bg-black py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-black border border-white/10 rounded-[40px] shadow-[0_20px_80px_rgba(0,0,0,0.8)] overflow-hidden"
          >
            {/* Stats Row */}
            <div className="pt-12 md:pt-20 pb-4 md:pb-6 px-12 md:px-20 relative overflow-hidden">
              {/* Subtle Green Glow */}
              <div className="absolute -top-24 -left-24 w-48 h-48 bg-brand-green/10 blur-[100px]" />
              <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-brand-green/10 blur-[100px]" />

              <div className="grid md:grid-cols-3 gap-12 relative z-10">
                {/* Stat 1 */}
                <div className="flex flex-col items-center text-center">
                  <div className="text-2xl md:text-5xl font-bold text-white mb-3 tracking-tight whitespace-nowrap">+100 obras</div>
                  <div className="text-brand-green text-[11px] uppercase tracking-[0.4em] font-black">Entregues</div>
                </div>
                {/* Stat 2 */}
                <div className="flex flex-col items-center text-center">
                  <div className="text-2xl md:text-5xl font-bold text-white mb-3 tracking-tight whitespace-nowrap">+ Investidores</div>
                  <div className="text-brand-green text-[11px] uppercase tracking-[0.4em] font-black">Grupo Ativo</div>
                </div>
                {/* Stat 3 */}
                <div className="flex flex-col items-center text-center">
                  <div className="text-2xl md:text-5xl font-bold text-white mb-3 tracking-tight whitespace-nowrap">2,5% ao mês</div>
                  <div className="text-brand-green text-[11px] uppercase tracking-[0.4em] font-black">Média Histórica*</div>
                </div>
              </div>
            </div>

            {/* Timeline Image - Merged into the same block */}
            <div className="relative">
              <img
                src="https://i.postimg.cc/ht5q9tmW/raic-timeline-Copia3-1.jpg"
                alt="RAIC Timeline"
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Strategic Partners */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <span className="text-[15px] font-bold text-brand-green uppercase tracking-[0.3em] mb-4 block">Parceiros Estratégicos</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-zinc-900">Instituições que garantem nossa excelência</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { img: "https://i.postimg.cc/xd3QMbVS/CAIXA.png", role: "Parceira de crédito" },
              { img: "https://i.postimg.cc/NG7Nt77G/APCER.png", role: "AUDITORIA" },
              { img: "https://i.postimg.cc/J4FjCGgL/TBM.png", role: "SOLUÇÃO FINANCEIRA" },
              { img: "https://i.postimg.cc/Y0sL7sdf/63578-RAIC-Builders-180623-Cl-01.png", role: "Robô Construtor" }
            ].map((partner, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-zinc-50 border border-zinc-100 p-8 rounded-2xl flex flex-col items-center justify-center text-center hover:bg-white hover:shadow-xl hover:border-brand-green/20 transition-all duration-500 group h-full"
              >
                <div className="h-20 flex items-center justify-center mb-6 grayscale group-hover:grayscale-0 transition-all duration-500">
                  <img
                    src={partner.img}
                    alt={partner.role}
                    className="max-h-full max-w-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{partner.role}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="py-24 bg-zinc-900 relative overflow-hidden">
        {/* Subtle tech grid for dark section */}
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{
          backgroundImage: 'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }} />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <span className="text-[15px] font-bold text-brand-green uppercase tracking-[0.3em] mb-4 block">Depoimentos</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-white">A voz de quem <span className="text-brand-green italic">investe conosco</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 max-w-4xl mx-auto">
            {/* Video 1 - Left */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl group"
            >
              <iframe
                src="https://www.youtube.com/embed/0WDTdrzzruw?modestbranding=1&rel=0"
                title="Depoimento Investidor 1"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
              <div className="absolute inset-0 pointer-events-none border-2 border-brand-green/20 rounded-3xl group-hover:border-brand-green/40 transition-colors duration-500" />
            </motion.div>

            {/* Video 2 - Right (Placeholder for now) */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl group bg-black flex items-center justify-center"
            >
              <div className="relative h-full aspect-[9/16]">
                <iframe
                  src="https://www.youtube.com/embed/xjI-igp1BuM?modestbranding=1&rel=0"
                  title="Depoimento Investidor 2"
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="absolute inset-0 pointer-events-none border-2 border-brand-green/20 rounded-3xl group-hover:border-brand-green/40 transition-colors duration-500" />
            </motion.div>
          </div>

          {/* Native Testimonial Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Card 1 - Leonardo Pontes */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl border border-zinc-200/80 flex flex-col justify-between relative group hover:shadow-brand-green/5 transition-all duration-300"
            >
              <div>
                <p className="text-zinc-700 text-base md:text-[17px] leading-relaxed relative">
                  <span className="text-[#cfc5ba] text-4xl md:text-5xl font-serif select-none leading-none -ml-1 mr-2 align-top">“</span>
                  Investimos <strong className="font-bold text-[#8f6d25]">R$600 mil</strong> em <strong className="font-bold text-[#8f6d25]">6</strong> cotas com o André, e toda a operação foi extremamente profissional. O modelo é claro, seguro e os resultados vieram conforme contratado. Ficamos muito satisfeitos com a parceria e recomendamos com <strong className="font-bold text-zinc-900">confiança</strong>.
                  <span className="text-[#cfc5ba] text-3xl md:text-4xl font-serif select-none leading-none ml-1 align-baseline">”</span>
                </p>
              </div>

              <div className="flex items-center gap-4 pt-6 mt-8 border-t border-zinc-100">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden flex-shrink-0 shadow-md border-2 border-white ring-1 ring-zinc-200 bg-zinc-100">
                  <img
                    src="./LEONARDO.png"
                    alt="Leonardo Pontes"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-bold text-zinc-900 text-lg md:text-xl font-display leading-tight">Leonardo Pontes</h3>
                  <p className="text-zinc-500 text-sm md:text-[15px] font-medium mt-0.5">Terras de Bonanza</p>
                </div>
              </div>
            </motion.div>

            {/* Card 2 - Coronel Pereira */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl border border-zinc-200/80 flex flex-col justify-between relative group hover:shadow-brand-green/5 transition-all duration-300"
            >
              <div>
                <p className="text-zinc-700 text-base md:text-[17px] leading-relaxed relative">
                  <span className="text-[#cfc5ba] text-4xl md:text-5xl font-serif select-none leading-none -ml-1 mr-2 align-top">“</span>
                  Investi <strong className="font-bold text-zinc-950">R$70 mil</strong> em uma cota com o André e, pra ser sincero, me surpreendi. Em 4 meses, tive cerca de 5% de retorno ao mês — foi o melhor resultado que já tive. Tudo foi tranquilo e transparente, e já indiquei para amigos.
                  <span className="text-[#cfc5ba] text-3xl md:text-4xl font-serif select-none leading-none ml-1 align-baseline">”</span>
                </p>
              </div>

              <div className="flex items-center gap-4 pt-6 mt-8 border-t border-zinc-100">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden flex-shrink-0 shadow-md border-2 border-white ring-1 ring-zinc-200 bg-zinc-100">
                  <img
                    src="./CORONEL.jpeg"
                    alt="Coronel Pereira"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <h3 className="font-bold text-zinc-900 text-lg md:text-xl font-display leading-tight">Coronel Pereira</h3>
                  <p className="text-zinc-500 text-sm md:text-[15px] font-medium mt-0.5">Polícia Militar</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="quem-somos" className="py-32 bg-zinc-50 relative overflow-hidden">
        {/* Subtle light tech grid */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
          backgroundImage: 'linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center relative z-10">
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-[1px] bg-brand-green" />
                <span className="text-[15px] font-bold text-brand-green tracking-[0.3em] uppercase">Quem Somos</span>
              </div>

              <h2 className="font-display text-4xl md:text-5xl font-bold mb-10 text-zinc-900 leading-tight">
                ROBÔ <span className="text-brand-green italic uppercase">CONSTRUTOR</span> - RAIC Builders
              </h2>

              <div className="space-y-6">
                <p className="text-lg md:text-xl text-zinc-600 leading-relaxed">
                  O <span className="text-brand-green font-bold">Robô Construtor</span> é uma tecnologia patenteada pela <span className="text-zinc-900 font-bold">RAIC Builders</span>, uma construtech brasileira que une incorporação imobiliária com tecnologia robótica. A <span className="text-zinc-900 font-bold">RAIC</span>, fundada por André Souza, desenvolveu esta inovação para aumentar a produtividade, reduzir custos e acelerar resultados em projetos que vão do padrão popular ao alto padrão.
                </p>

                <div className="p-8 bg-white border border-zinc-200 rounded-2xl shadow-sm relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1 h-full bg-brand-green" />
                  <p className="text-lg text-zinc-900 leading-relaxed font-medium relative z-10">
                    Aqui, você investe no metro quadrado abaixo do valor de mercado — em regiões valorizadas — com transparência e segurança.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 rounded-[40px] overflow-hidden shadow-2xl border border-zinc-200 relative group"
          >
            <div className="aspect-video bg-zinc-200 relative flex items-center justify-center">
              <iframe
                src="https://www.youtube.com/embed/x1VWKxyKvtQ?modestbranding=1&rel=0"
                title="Quem Somos - RAIC Builders"
                className="absolute inset-0 w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-bold text-zinc-900 mb-4">Dúvidas Frequentes</h2>
            <p className="text-zinc-500">Tudo o que você precisa saber antes de investir.</p>
          </div>

          <div className="space-y-4">
            {[
              { q: "Como funciona a garantia do meu investimento?", a: "Seu investimento é garantido pelo patrimônio imobiliário do projeto. Você entra como sócio da incorporação, tendo lastro real no empreendimento." },
              { q: "Qual o prazo médio de retorno?", a: "Trabalhamos com ciclos otimizados pela tecnologia robótica, variando geralmente entre 12 a 24 meses para o retorno total do capital + lucros." },
              { q: "Qual o aporte mínimo para participar?", a: "Temos modalidades a partir de R$ 100 mil para Imóveis Exclusivos, permitindo que diferentes perfis de investidores acessem a incorporação." },
              { q: "Como acompanho a evolução da obra?", a: "Você recebe relatórios mensais detalhados e acessa a plataforma do investidor da RAIC, com fotos, vídeos e o status em tempo real da operação e da construção robótica." }
            ].map((item, i) => (
              <details key={i} className="group bg-zinc-50 rounded-2xl border border-zinc-100 overflow-hidden transition-all hover:border-brand-green/30">
                <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                  <span className="font-bold text-zinc-900">{item.q}</span>
                  <ChevronDown className="w-5 h-5 text-zinc-400 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="px-6 pb-6 text-zinc-600 leading-relaxed">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Form Section */}
      <section id="lead-form" className="bg-black pt-12 pb-32 lg:py-32 relative overflow-hidden">
        {/* Subtle tech grid */}
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{
          backgroundImage: 'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }} />

        {/* Glow Effects */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-green/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-green/5 blur-[120px] rounded-full" />

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 relative z-10">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-[1px] bg-brand-green" />
                <span className="text-[15px] font-bold text-brand-green tracking-[0.3em] uppercase">Contato</span>
              </div>

              <h2 className="font-display text-4xl md:text-6xl font-bold mb-8 leading-tight text-white">
                Seu próximo investimento está em <span className="text-brand-green italic">SJC.</span>
              </h2>
              <p className="text-white/50 text-lg md:text-xl mb-12 leading-relaxed">
                SJC é a Capital da Tecnologia do Brasil — e faltam casas para quem vive e trabalha aqui. Você entra antes do lançamento.
                <span className="inline-block mt-8 lg:hidden text-white font-black text-sm animate-pulse filter drop-shadow-[0_0_12px_#00ff00]">
                  Cadastro rápido abaixo, menos de 1 minuto.
                </span>
              </p>

              {/* Mobile/Tablet Form Version */}
              <div className="lg:hidden mt-8 mb-12">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="relative group"
                >
                  <div className="absolute -inset-1 bg-brand-green/20 rounded-[42px] blur-2xl opacity-50 animate-pulse pointer-events-none" />
                  <div className="relative bg-zinc-900/90 backdrop-blur-xl p-6 md:p-10 rounded-[40px] border border-white/20 shadow-[0_0_50px_rgba(0,200,0,0.1)]">
                    <form className="space-y-8" onSubmit={enviarFormulario}>
                      <div className="mb-10 text-center">
                        <h3 className="text-xl font-bold text-white mb-2">Reservar minha posição</h3>
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-green/10 border border-brand-green/20 rounded-full">
                          <div className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
                          <span className="text-[9px] font-black text-brand-green uppercase tracking-wider">Vagas limitadas</span>
                        </div>
                      </div>

                      <div className="space-y-6">
                        <div className="space-y-3">
                          <label className="text-[13px] font-bold uppercase tracking-widest text-white/70 ml-1">NOME COMPLETO</label>
                          <input type="text" name="nome" placeholder="Seu nome" className="w-full bg-white border border-transparent rounded-lg px-5 py-4 text-zinc-900 focus:border-brand-green outline-none transition-all placeholder:text-zinc-400 font-medium" />
                        </div>
                        <div className="space-y-3">
                          <label className="text-[13px] font-bold uppercase tracking-widest text-white/70 ml-1">WHATSAPP</label>
                          <input type="tel" name="whatsapp" placeholder="(00) 00000-0000" className="w-full bg-white border border-transparent rounded-lg px-5 py-4 text-zinc-900 focus:border-brand-green outline-none transition-all placeholder:text-zinc-400 font-medium" />
                        </div>
                        <div className="space-y-3">
                          <label className="text-[13px] font-bold uppercase tracking-widest text-white/70 ml-1">E-MAIL</label>
                          <input type="email" name="email" placeholder="seu@email.com" className="w-full bg-white border border-transparent rounded-lg px-5 py-4 text-zinc-900 focus:border-brand-green outline-none transition-all placeholder:text-zinc-400 font-medium" />
                        </div>
                      </div>

                      <div className="w-full h-px bg-white/5" />

                      <div className="space-y-6">
                        <label className="block text-[13px] font-bold uppercase tracking-widest text-white/70 ml-1 mb-4">QUAL ESTRATÉGIA TE INTERESSA?</label>
                        <div className="grid grid-cols-1 gap-y-4">
                          {["Lucro rápido no lançamento", "Construir patrimônio", "O melhor dos dois mundos", "Ainda não sei"].map(opt => (
                            <label key={opt} className="flex items-center gap-3 text-xs text-white/50 cursor-pointer hover:text-white transition-colors group">
                              <div className="relative flex items-center justify-center">
                                <input type="checkbox" name="estrategia" value={opt} className="peer appearance-none w-4 h-4 border border-white/20 rounded bg-white/5 checked:bg-brand-green checked:border-brand-green transition-all" />
                                <Check className="absolute w-2.5 h-2.5 text-black opacity-0 peer-checked:opacity-100 transition-opacity" />
                              </div>
                              <span className="group-hover:translate-x-1 transition-transform">{opt}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="w-full h-px bg-white/5" />

                      <div className="space-y-6">
                        <div className="space-y-2">
                          <label className="text-[13px] font-bold uppercase tracking-widest text-white/70 ml-1">VOCÊ JÁ INVESTE EM ALGUMA DESSAS ÁREAS?</label>
                        </div>
                        <div className="grid grid-cols-1 gap-y-4">
                          {["Renda fixa", "Renda variável", "Fundos imobiliários", "Imóveis", "Incorporação imobiliária", "Ainda não invisto"].map(opt => (
                            <label key={opt} className="flex items-center gap-3 text-xs text-white/50 cursor-pointer hover:text-white transition-colors group">
                              <div className="relative flex items-center justify-center">
                                <input type="checkbox" name="investimentos" value={opt} className="peer appearance-none w-4 h-4 border border-white/20 rounded bg-white/5 checked:bg-brand-green checked:border-brand-green transition-all" />
                                <Check className="absolute w-2.5 h-2.5 text-black opacity-0 peer-checked:opacity-100 transition-opacity" />
                              </div>
                              <span className="group-hover:translate-x-1 transition-transform">{opt}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="w-full h-px bg-white/5" />



                      <div className="space-y-6">
                        <label className="block text-[13px] font-bold uppercase tracking-widest text-white/70 ml-1 mb-4">QUAL O VALOR DISPONÍVEL PARA RESERVAR VAGA?</label>
                        <div className="grid grid-cols-1 gap-y-4">
                          {["De R$100 mil a R$300 mil", "De R$300 mil a R$500 mil", "De R$500 mil a R$1 milhão", "Acima de R$1 milhão"].map(opt => (
                            <label key={opt} className="flex items-center gap-3 text-xs text-white/50 cursor-pointer hover:text-white transition-colors group">
                              <div className="relative flex items-center justify-center">
                                <input type="radio" name="valor" value={opt} className="peer appearance-none w-4 h-4 border border-white/20 rounded-full bg-white/5 checked:border-brand-green transition-all" />
                                <div className="absolute w-2 h-2 rounded-full bg-brand-green opacity-0 peer-checked:opacity-100 transition-opacity" />
                              </div>
                              <span className="group-hover:translate-x-1 transition-transform">{opt}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4">
                        <button type="submit" className="w-full bg-brand-green hover:bg-brand-green/90 text-white font-black py-5 rounded-xl transition-all duration-500 shadow-[0_0_30px_rgba(0,200,0,0.3)] hover:shadow-[0_0_50px_rgba(0,200,0,0.5)] hover:-translate-y-1 uppercase tracking-widest text-sm">
                          Quero conhecer as oportunidades
                        </button>
                        <p className="text-[10px] text-white/30 text-center mt-6">
                          Sem compromisso. Retorno em até 24h pelo WhatsApp.
                        </p>
                      </div>
                    </form>
                  </div>
                </motion.div>
              </div>

              <div className="space-y-4 mb-12">
                {[
                  { text: "Cotas a partir de R$100 mil", sub: "padrão classe média, alta liquidez" },
                  { text: "2.5% ao mês", sub: "acima da Selic e dos FIIs" },
                  { text: "Tecnologia robótica patenteada", sub: "obras mais rápidas, retorno antecipado" },
                  { text: "ISO 9001 + PBQP-H", sub: "construtora certificada" }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-green mt-2.5 shrink-0" />
                    <p className="text-white/80 text-sm md:text-base leading-relaxed">
                      <span className="font-bold text-white">{item.text}</span> — {item.sub}
                    </p>
                  </div>
                ))}
              </div>

              <div className="w-full h-px bg-white/10 mb-12" />

              <div className="space-y-10">
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center group-hover:border-brand-green/50 transition-colors duration-500">
                    <MapPin className="text-brand-green w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-white text-lg">São José dos Campos — SP</div>
                    <div className="text-white/40 text-sm uppercase tracking-widest">sede administrativa</div>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center group-hover:border-brand-green/50 transition-colors duration-500">
                    <Globe className="text-brand-green w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-white text-lg">www.raicbuilders.com</div>
                    <div className="text-white/40 text-sm uppercase tracking-widest">acesse nosso portal</div>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center group-hover:border-brand-green/50 transition-colors duration-500">
                    <Instagram className="text-brand-green w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-white text-lg">RAIC</div>
                    <div className="text-white/40 text-sm uppercase tracking-widest">@raicbuilders</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5, transition: { duration: 0.3 } }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative group hidden lg:block"
          >
            {/* Pulsing Background Glow */}
            <div className="absolute -inset-1 bg-brand-green/20 rounded-[42px] blur-2xl opacity-50 group-hover:opacity-100 animate-pulse transition-opacity duration-700 pointer-events-none" />

            <div className="relative bg-zinc-900/90 backdrop-blur-xl p-8 md:p-12 rounded-[40px] border border-white/20 shadow-[0_0_50px_rgba(0,200,0,0.1)] group-hover:shadow-[0_0_80px_rgba(0,200,0,0.2)] transition-all duration-700">
              <form className="space-y-8" onSubmit={enviarFormulario}>
                <div className="mb-10">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Reservar minha posição</h3>
                  <p className="text-white/40 text-sm md:text-base leading-relaxed mb-6">
                    Preencha e nossa equipe entra em contato em até 24h
                  </p>
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-green/10 border border-brand-green/20 rounded-full">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
                    <span className="text-[10px] font-black text-brand-green uppercase tracking-wider">Vagas limitadas — pré-lançamento</span>
                  </div>
                </div>

                <div className="grid md:grid-cols-1 gap-6">
                  <div className="space-y-3">
                    <label className="text-[13px] font-bold uppercase tracking-widest text-white/70 ml-1">NOME COMPLETO</label>
                    <input type="text" name="nome" placeholder="Seu nome" className="w-full bg-white border border-transparent rounded-lg px-5 py-4 text-zinc-900 focus:border-brand-green outline-none transition-all placeholder:text-zinc-400 font-medium" required />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[13px] font-bold uppercase tracking-widest text-white/70 ml-1">WHATSAPP</label>
                    <input type="tel" name="whatsapp" placeholder="(00) 00000-0000" className="w-full bg-white border border-transparent rounded-lg px-5 py-4 text-zinc-900 focus:border-brand-green outline-none transition-all placeholder:text-zinc-400 font-medium" required />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[13px] font-bold uppercase tracking-widest text-white/70 ml-1">E-MAIL</label>
                    <input type="email" name="email" placeholder="seu@email.com" className="w-full bg-white border border-transparent rounded-lg px-5 py-4 text-zinc-900 focus:border-brand-green outline-none transition-all placeholder:text-zinc-400 font-medium" required />
                  </div>
                </div>

                <div className="w-full h-px bg-white/5" />

                <div className="space-y-6">
                  <label className="block text-[13px] font-bold uppercase tracking-widest text-white/70 ml-1 mb-4">QUAL ESTRATÉGIA TE INTERESSA?</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                    {["Lucro rápido no lançamento", "Construir patrimônio", "O melhor dos dois mundos", "Ainda não sei"].map(opt => (
                      <label key={opt} className="flex items-center gap-3 text-xs text-white/50 cursor-pointer hover:text-white transition-colors group">
                        <div className="relative flex items-center justify-center">
                          <input type="checkbox" name="estrategia" value={opt} className="peer appearance-none w-4 h-4 border border-white/20 rounded bg-white/5 checked:bg-brand-green checked:border-brand-green transition-all" />
                          <Check className="absolute w-2.5 h-2.5 text-black opacity-0 peer-checked:opacity-100 transition-opacity" />
                        </div>
                        <span className="group-hover:translate-x-1 transition-transform">{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="w-full h-px bg-white/5" />

                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[13px] font-bold uppercase tracking-widest text-white/70 ml-1">VOCÊ JÁ INVESTE EM ALGUMA DESSAS ÁREAS?</label>
                    <p className="text-[10px] text-white/30 italic">Pode marcar mais de uma — ou nenhuma, tudo bem</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                    {["Renda fixa", "Renda variável", "Fundos imobiliários", "Imóveis", "Incorporação imobiliária", "Ainda não invisto"].map(opt => (
                      <label key={opt} className="flex items-center gap-3 text-xs text-white/50 cursor-pointer hover:text-white transition-colors group">
                        <div className="relative flex items-center justify-center">
                          <input type="checkbox" name="investimentos" value={opt} className="peer appearance-none w-4 h-4 border border-white/20 rounded bg-white/5 checked:bg-brand-green checked:border-brand-green transition-all" />
                          <Check className="absolute w-2.5 h-2.5 text-black opacity-0 peer-checked:opacity-100 transition-opacity" />
                        </div>
                        <span className="group-hover:translate-x-1 transition-transform">{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="w-full h-px bg-white/5" />



                <div className="space-y-6">
                  <label className="block text-[13px] font-bold uppercase tracking-widest text-white/70 ml-1 mb-4">QUAL O VALOR DISPONÍVEL PARA RESERVAR VAGA?</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                    {["De R$100 mil a R$300 mil", "De R$300 mil a R$500 mil", "De R$500 mil a R$1 milhão", "Acima de R$1 milhão"].map(opt => (
                      <label key={opt} className="flex items-center gap-3 text-xs text-white/50 cursor-pointer hover:text-white transition-colors group">
                        <input type="radio" name="valor" value={opt} className="w-4 h-4 border border-white/20 bg-white/5 checked:bg-brand-green checked:border-brand-green accent-brand-green appearance-none rounded-full" />
                        <span className="group-hover:translate-x-1 transition-transform">{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="pt-4">
                  <button type="submit" className="w-full bg-brand-green hover:bg-brand-green/90 text-white font-black py-5 rounded-xl transition-all duration-500 shadow-[0_0_30px_rgba(0,200,0,0.3)] hover:shadow-[0_0_50px_rgba(0,200,0,0.5)] hover:-translate-y-1 uppercase tracking-widest text-sm">
                    Quero conhecer as oportunidades
                  </button>
                  <p className="text-[10px] text-white/30 text-center mt-6">
                    Sem compromisso. Retorno em até 24h pelo WhatsApp.
                  </p>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-black border-t border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="flex flex-col items-center md:items-start gap-6">
              <a
                href="https://www.raicbuilders.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group transition-transform hover:scale-105"
                title="Acessar raicbuilders.com"
              >
                <img src="./LOGO_RAIC.png" alt="Logo RAIC" className="w-10 h-10 object-contain rounded-xl overflow-hidden group-hover:ring-2 group-hover:ring-brand-green/50 transition-all" referrerPolicy="no-referrer" />
                <span className="font-display font-black text-2xl tracking-tighter text-white group-hover:text-brand-green transition-colors">RAIC BUILDERS</span>
              </a>
              <p className="text-white/30 text-sm max-w-xs text-center md:text-left leading-relaxed">
                Transformando a construção civil através da robótica e inteligência artificial.
              </p>
            </div>

            <div className="flex flex-col items-center gap-4">
              <div className="text-white/20 text-[10px] uppercase tracking-[0.3em] font-bold mb-2">Legal</div>
              <div className="text-white/40 text-[11px] uppercase tracking-widest text-center">
                Copyright © RAIC BUILDERS CONSTRUTECH LTDA <br className="md:hidden" /> - Todos os direitos reservados
              </div>
            </div>

            <div className="flex flex-col items-center md:items-end gap-6">
              <div className="text-white/20 text-[10px] uppercase tracking-[0.3em] font-bold mb-2">Social</div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {/* 1. Instagram */}
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Instagram"
                  className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-green hover:border-brand-green group transition-all duration-300"
                >
                  <Instagram className="text-white group-hover:text-black w-5 h-5 transition-colors" />
                </a>

                {/* 2. WhatsApp */}
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="WhatsApp"
                  className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-green hover:border-brand-green group transition-all duration-300"
                >
                  <svg className="w-5 h-5 fill-current text-white group-hover:text-black transition-colors" viewBox="0 0 24 24">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.587 1.954.918 3.208.918 3.179 0 5.767-2.587 5.767-5.766.001-3.187-2.575-5.77-5.767-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.693.072-2.18-.544-1.898-.787-3.125-2.73-3.22-2.856-.095-.127-.773-1.029-.773-1.963 0-.933.489-1.393.664-1.583.174-.191.38-.239.507-.239.127 0 .253.002.363.007.117.006.273-.044.427.327.158.38.539 1.314.587 1.409.047.095.079.207.016.333-.063.127-.095.206-.19.317-.095.111-.2.247-.286.333-.095.095-.194.198-.083.389.111.19.493.813 1.059 1.317.729.648 1.344.85 1.534.945.191.095.302.079.413-.047.111-.127.476-.555.603-.745.127-.19.254-.158.428-.095.174.063 1.111.524 1.301.619.19.095.317.143.364.222.048.079.048.459-.096.864zM12 2C6.477 2 2 6.477 2 12c0 1.891.526 3.661 1.442 5.176L2 22l4.981-1.306A9.957 9.957 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.182c-1.63 0-3.14-.492-4.401-1.336l-.316-.21-2.962.777.791-2.887-.231-.368A8.146 8.146 0 013.818 12c0-4.512 3.67-8.182 8.182-8.182 4.512 0 8.182 3.67 8.182 8.182 0 4.512-3.67 8.182-8.182 8.182z"/>
                  </svg>
                </a>

                {/* 3. LinkedIn */}
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="LinkedIn"
                  className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-green hover:border-brand-green group transition-all duration-300"
                >
                  <Linkedin className="text-white group-hover:text-black w-5 h-5 transition-colors" />
                </a>

                {/* 4. YouTube */}
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="YouTube"
                  className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-green hover:border-brand-green group transition-all duration-300"
                >
                  <Youtube className="text-white group-hover:text-black w-5 h-5 transition-colors" />
                </a>

                {/* 5. Facebook */}
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Facebook"
                  className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-green hover:border-brand-green group transition-all duration-300"
                >
                  <Facebook className="text-white group-hover:text-black w-5 h-5 transition-colors" />
                </a>

                {/* 6. X (Twitter) */}
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="X (Twitter)"
                  className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-green hover:border-brand-green group transition-all duration-300"
                >
                  <svg className="w-4 h-4 fill-current text-white group-hover:text-black transition-colors" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
