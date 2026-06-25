import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, ArrowRight, ArrowUpRight, Send, Instagram, Linkedin, Phone, Mail, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
// Rutas locales absolutas directas a la carpeta public/images/ para máxima robustez offline
const IMAGES = {
  hero1: "/images/55d2a969fc609eaedfdf9745ba9dcd543cde9836.png",
  hero2: "/images/614bb68043c305dc176a286eb6a45bbc1daf6c2c.png",
  hero3: "/images/727d2809dc3e7714eec8b7598155acb0ee852f32.png",
  
  logoClaro: "/images/058581a5717cc878bde460c427a08820637f41cc.png",
  logoEcp: "/images/58f20cc742861e64ac9eff42647c2497669d62e7.png",
  logoNovasis: "/images/2f5a3defb32cc8d2415b610d85fcc1b7451f2685.png",
  logoVidaNica: "/images/8aac8bcc118fb4e2162f62506814e0b5ce8785bc.png",
  logoDeytec: "/images/8e99c0c29c5e4b0a534fe85dc562c953a924dd41.png",
  logoTiaCris: "/images/322cb2cf8948424318858f728938d61af328c612.png",
  logoExpress: "/images/1ce7e57b2ba62dbf92d53a8e530c5994313bd7eb.png",

  work1: "/images/119e2b9cf3e5c072ab316ad6b4479ea7bb7d0b17.png",
  work2: "/images/269f572522c2b8e4702ecc91fe307b35854fb64c.png",
  work3: "/images/40ff27b92e607e79304651fa3b9a20a866f6de72.png",
  work4: "/images/4c17b7789867c053637f12fd5d98f584ecb0e308.png",
  work5: "/images/5bffb580299f4f3ea634dea64bef359a203e92fd.png",
  work6: "/images/66b5fc4b0db29f5c76c0bf7fcb9487e5b2a19f0c.png",

  srv1: "/images/1031bf7c59810c75b1e729e6881a5931e8d03819.png",
  srv2: "/images/36bc2da07d386d06bb24293e2aac95fd81bdb5dc.png",
  srv3: "/images/645801bdbd0b05382051f8fac1b00ac24d6c1340.png",
  srv4: "/images/82bbaf1eb527f137627b5fd0b0f70dda88cacec0.png",
  srv5: "/images/9353bfe8e9365a790af56f3356bd07903b8f2724.png",
  srv6: "/images/a338897be47fb06799af096e1a29aeb038648149.png",

  proc1: "/images/bd37aae033ded0a3b41c58503bb285e902309d1a.png",
  proc2: "/images/b8e5aa2cb8161a86beb964887f7eb868f1d146d4.png",
  proc3: "/images/adc9ad8b7b6c369aad2235798753d32219fc2b03.png",
  proc4: "/images/c2340cc4f028e5db1828d110a96850a40aa470c9.png",

  carlos: "/images/a8de85fcd4970bfcc467c2ef735fe8f8ac7284e1.png",
  jader: "/images/b224891bc5b429bcdf1208e28a163266cde48bf2.png"
};

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeFilter, setActiveFilter] = useState("branding");

  const carouselSlides = [
    { image: IMAGES.hero1, title: "NO HACEMOS MARKETING, HACEMOS QUE TENGA SENTIDO." },
    { image: IMAGES.hero2, title: "CREAMOS ESTRATEGIAS QUE IMPACTAN Y CONVIERTEN." },
    { image: IMAGES.hero3, title: "DISEÑO DE VANGUARDIA PARA MARCAS EXCEPCIONALES." }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const workItems = [
    { id: 1, title: "BRAND STRATEGY", subtitle: "Brand Campaign", category: "branding", image: IMAGES.work1 },
    { id: 2, title: "VISUAL IDENTITY", subtitle: "Rebranding", category: "branding", image: IMAGES.work2 },
    { id: 3, title: "DIGITAL EXPERIENCE", subtitle: "Web Design", category: "diseño", image: IMAGES.work3 },
    { id: 4, title: "EDITORIAL SYSTEM", subtitle: "Packaging", category: "diseño", image: IMAGES.work4 },
    { id: 5, title: "CREATIVE DIRECTION", subtitle: "Product Launch", category: "campañas", image: IMAGES.work5 },
    { id: 6, title: "SOCIAL CONTENT", subtitle: "Content Strategy", category: "campañas", image: IMAGES.work6 },
  ];

  const getFilteredItems = () => {
    if (activeFilter === "branding") {
      return workItems.slice(0, 3);
    } else if (activeFilter === "diseño") {
      return workItems.slice(0, 5);
    } else {
      return workItems;
    }
  };

  const services = [
    { id: 1, title: "BRAND STRATEGY", desc: "Definimos bases sólidas que impulsan el crecimiento y la diferenciación.", icon: IMAGES.srv1 },
    { id: 2, title: "BRANDING & IDENTITY", desc: "Creamos identidades de marca coherentes que conectan emocionalmente.", icon: IMAGES.srv2 },
    { id: 3, title: "UX/UI DESIGN", desc: "Diseñamos experiencias digitales intuitivas centradas en el usuario.", icon: IMAGES.srv3 },
    { id: 4, title: "WEB DEVELOPMENT", desc: "Construimos sitios web de alto rendimiento, rápidos y escalables.", icon: IMAGES.srv4 },
    { id: 5, title: "DIGITAL MARKETING", desc: "Ejecutamos campañas orientadas a resultados que maximizan el retorno.", icon: IMAGES.srv5 },
    { id: 6, title: "CONTENT CREATION", desc: "Producimos contenido visual de alta calidad que cuenta historias únicas.", icon: IMAGES.srv6 }
  ];

  const processSteps = [
    { id: 1, title: "INVESTIGACIÓN", desc: "Analizamos tu mercado, audiencia y competencia para trazar la ruta.", icon: IMAGES.proc1 },
    { id: 2, title: "ESTRATEGIA", desc: "Definimos el plan de acción táctico y los objetivos clave.", icon: IMAGES.proc2 },
    { id: 3, title: "DISEÑO", desc: "Damos vida visual a la estrategia con conceptos innovadores.", icon: IMAGES.proc3 },
    { id: 4, title: "DESARROLLO", desc: "Implementamos las soluciones con la tecnología más avanzada.", icon: IMAGES.proc4 },
    { id: 5, title: "ENTREGA", desc: "Lanzamos el proyecto y medimos su impacto continuo.", icon: IMAGES.proc2 }
  ];

  // Variantes de animación comunes
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  const staggerContainer = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-white flex flex-col overflow-x-hidden">
      
      {/* 1. HEADER / NAVBAR */}
      <header className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-white/5 transition-all duration-300">
        <div className="container flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <span className="text-xl font-black tracking-widest text-white group-hover:text-primary transition-colors">
              VPER<span className="text-primary">.</span>MEDIA
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {["SERVICES", "WORK", "OUR PROCESS", "ABOUT US"].map((item, index) => (
              <a 
                key={index}
                href={`#${item.toLowerCase().replace(" ", "")}`} 
                className="text-xs font-bold tracking-widest text-zinc-400 hover:text-white transition-all duration-300 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-primary hover:after:w-full after:transition-all after:duration-300"
              >
                {item}
              </a>
            ))}
            <Button 
              variant="outline" 
              className="text-xs font-bold tracking-widest border-white/10 hover:border-primary hover:bg-primary hover:text-white transition-all duration-300 transform hover:scale-105 active:scale-95"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              SCHEDULE A CALL
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-zinc-400 hover:text-white transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="md:hidden absolute top-20 left-0 w-full bg-black/95 border-b border-white/5 py-8 px-6 flex flex-col gap-6"
            >
              {["SERVICES", "WORK", "OUR PROCESS", "ABOUT US"].map((item, index) => (
                <a 
                  key={index}
                  href={`#${item.toLowerCase().replace(" ", "")}`} 
                  className="text-sm font-bold tracking-widest text-zinc-400 hover:text-white transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <Button 
                variant="outline" 
                className="w-full text-xs font-bold tracking-widest border-white/10 hover:border-primary hover:bg-primary hover:text-white transition-all duration-300"
                onClick={() => {
                  setMobileMenuOpen(false);
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                SCHEDULE A CALL
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. HERO SECTION - CARRUSEL */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Slides */}
        {carouselSlides.map((slide, index) => (
          <div 
            key={index}
            className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
          >
            {/* Background Image */}
            <div className="absolute inset-0 bg-black/75 z-20" />
            <motion.img 
              src={slide.image} 
              alt="VPER Creative" 
              className="w-full h-full object-cover object-center"
              animate={{ scale: index === currentSlide ? 1.08 : 1 }}
              transition={{ duration: 6, ease: "linear" }}
            />
          </div>
        ))}

        {/* Hero Content */}
        <div className="relative z-30 container text-center px-4 flex flex-col items-center justify-center h-full pt-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-xs font-bold tracking-[0.3em] text-primary bg-primary/10 px-4 py-1.5 rounded-full border border-primary/20 mb-6"
          >
            AGENCIA CREATIVA
          </motion.span>
          
          <AnimatePresence mode="wait">
            <motion.h1 
              key={currentSlide}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
              className="text-4xl md:text-7xl font-black tracking-tight max-w-5xl leading-tight mb-8"
            >
              {carouselSlides[currentSlide].title}
            </motion.h1>
          </AnimatePresence>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-sm md:text-lg text-zinc-400 max-w-2xl font-medium mb-12"
          >
            Campaigns, content and experiences that convert. Creamos experiencias digitales y de marca memorables.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <Button 
              variant="outline" 
              className="border-white/20 hover:border-white text-white font-bold text-xs tracking-widest h-12 px-8 rounded-full bg-transparent hover:bg-white/5 transition-all duration-300 hover:translate-y-[-4px] active:translate-y-0"
              onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
            >
              VIEW WORK
            </Button>
            <Button 
              className="bg-primary hover:bg-primary/90 text-white font-bold text-xs tracking-widest h-12 px-8 rounded-full transition-all duration-300 shadow-[0_4px_20px_rgba(255,90,0,0.3)] hover:translate-y-[-4px] hover:shadow-[0_8px_30px_rgba(255,90,0,0.5)] active:translate-y-0"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              SCHEDULE A CALL
            </Button>
          </motion.div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-30 flex gap-3">
          {carouselSlides.map((_, index) => (
            <button 
              key={index}
              className={`w-12 h-1.5 transition-all duration-500 rounded-full ${index === currentSlide ? 'bg-primary w-16' : 'bg-white/20'}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </section>

      {/* 3. CINTA DE LOGOS INFINITA */}
      <section className="bg-zinc-950 py-12 border-y border-white/5 overflow-hidden">
        <div className="flex w-[280%] md:w-[180%] lg:w-[150%]">
          <div className="flex items-center justify-around w-full animate-ticker py-2 gap-12 md:gap-16">
            {[IMAGES.logoClaro, IMAGES.logoEcp, IMAGES.logoNovasis, IMAGES.logoVidaNica, IMAGES.logoDeytec, IMAGES.logoTiaCris, IMAGES.logoExpress].map((logo, idx) => (
              <img 
                key={idx} 
                src={logo} 
                alt="Client Logo" 
                className="h-8 md:h-12 object-contain opacity-70 hover:opacity-100 hover:scale-110 transition-all duration-300 filter brightness-200 contrast-75 px-2" 
              />
            ))}
            {/* Duplicado para loop infinito */}
            {[IMAGES.logoClaro, IMAGES.logoEcp, IMAGES.logoNovasis, IMAGES.logoVidaNica, IMAGES.logoDeytec, IMAGES.logoTiaCris, IMAGES.logoExpress].map((logo, idx) => (
              <img 
                key={`dup-${idx}`} 
                src={logo} 
                alt="Client Logo" 
                className="h-8 md:h-12 object-contain opacity-70 hover:opacity-100 hover:scale-110 transition-all duration-300 filter brightness-200 contrast-75 px-2" 
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. SELECTED WORK - GALERÍA CON FILTROS */}
      <section id="work" className="py-24 md:py-32 bg-black border-b border-white/5">
        <div className="container">
          {/* Header de la sección */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16"
          >
            <div>
              <span className="text-xs font-bold tracking-[0.3em] text-primary mb-4 block">PORTAFOLIO</span>
              <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-4">SELECTED WORK.</h2>
              <p className="text-sm md:text-base text-zinc-400 max-w-md font-medium">
                Campaigns, content and experiences that convert. Descubre nuestros últimos proyectos destacados.
              </p>
            </div>
            
            {/* Filtros */}
            <div className="flex flex-wrap gap-2">
              {["branding", "diseño", "campañas"].map((filter) => (
                <button
                  key={filter}
                  className={`px-6 py-2.5 text-xs font-bold tracking-widest rounded-full border transition-all duration-300 capitalize ${
                    activeFilter === filter
                      ? "bg-white text-black border-white scale-105 shadow-lg"
                      : "bg-transparent text-zinc-400 border-white/10 hover:border-white/30 hover:text-white hover:scale-105"
                  }`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Grid de Trabajos con AnimatePresence */}
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            <AnimatePresence mode="popLayout">
              {getFilteredItems().map((item) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                  key={item.id} 
                  className="group relative bg-zinc-950 border border-white/5 overflow-hidden transition-all duration-500 hover:border-white/15"
                >
                  {/* Imagen */}
                  <div className="aspect-[4/3] overflow-hidden bg-zinc-900 relative">
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500 z-10" />
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover object-center transform scale-100 group-hover:scale-105 transition-transform duration-700 filter grayscale contrast-110 group-hover:grayscale-0"
                    />
                    {/* Icono de esquina */}
                    <div className="absolute top-4 right-4 z-20 bg-black/80 backdrop-blur-md w-10 h-10 flex items-center justify-center border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-[-10px] group-hover:translate-y-0">
                      <ArrowUpRight size={18} className="text-white" />
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-6 relative z-20">
                    <span className="text-[10px] font-bold tracking-widest text-primary mb-2 block uppercase">{item.subtitle}</span>
                    <h3 className="text-lg font-bold tracking-tight text-white group-hover:text-primary transition-colors">{item.title}</h3>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 5. SERVICIOS - GRID INFORMATIVO */}
      <section id="services" className="py-24 md:py-32 bg-zinc-950 border-b border-white/5">
        <div className="container">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="max-w-3xl mb-20"
          >
            <span className="text-xs font-bold tracking-[0.3em] text-primary mb-4 block">SERVICIOS</span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-4">STRATEGY. DESIGN. IMPACT.</h2>
            <p className="text-sm md:text-base text-zinc-400 font-medium">
              Campaigns, content and experiences that convert. Ofrecemos soluciones creativas integrales para potenciar tu marca.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {services.map((service) => (
              <motion.div 
                variants={fadeInUp}
                key={service.id} 
                className="group p-8 bg-black border border-white/5 hover:border-primary/20 transition-all duration-500 flex flex-col justify-between min-h-[300px] hover:translate-y-[-8px] hover:shadow-[0_10px_30px_rgba(255,90,0,0.05)]"
              >
                <div>
                  <div className="w-14 h-14 bg-zinc-900 rounded-lg flex items-center justify-center mb-8 border border-white/5 group-hover:border-primary/20 group-hover:bg-primary/5 transition-all duration-500 overflow-hidden">
                    <img src={service.icon} alt={service.title} className="w-8 h-8 object-contain filter invert group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h3 className="text-lg font-bold tracking-wider mb-4 text-white group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed font-medium">
                    {service.desc}
                  </p>
                </div>
                <div className="mt-8 flex items-center gap-2 text-xs font-bold tracking-widest text-zinc-500 group-hover:text-primary transition-colors">
                  <span>LEARN MORE</span>
                  <ArrowRight size={14} className="transform translate-x-0 group-hover:translate-x-2 transition-transform" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 6. NUESTRO PROCESO */}
      <section id="process" className="py-24 md:py-32 bg-black border-b border-white/5">
        <div className="container">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="max-w-3xl mb-20"
          >
            <span className="text-xs font-bold tracking-[0.3em] text-primary mb-4 block">METODOLOGÍA</span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-4">NUESTRO PROCESO.</h2>
            <p className="text-sm md:text-base text-zinc-400 font-medium">
              Campaigns, content and experiences that convert. Cómo trabajamos para garantizar el éxito de tu proyecto.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8"
          >
            {processSteps.map((step, index) => (
              <motion.div 
                variants={fadeInUp}
                key={step.id} 
                className="relative group flex flex-col items-center text-center"
              >
                {/* Línea de conexión para pantallas grandes - Ajustada al nuevo tamaño de círculo */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-22 left-[65%] w-full h-[1px] bg-white/5 z-0 group-hover:bg-primary/20 transition-colors duration-500" />
                )}
                
                <div className="relative z-10 flex flex-col items-center text-center">
                  {/* Círculo con imagen de perfil - Aumentado de tamaño para fidelidad con Figma */}
                  <div className="w-36 h-36 md:w-44 md:h-44 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center mb-8 overflow-hidden group-hover:border-primary/30 group-hover:shadow-[0_0_40px_rgba(255,90,0,0.25)] transition-all duration-500">
                    <img 
                      src={step.icon} 
                      alt={step.title} 
                      className="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500"
                    />
                  </div>
                  
                  <span className="text-xs font-bold text-primary tracking-widest mb-3">0{step.id}</span>
                  <h3 className="text-sm font-bold tracking-widest text-white mb-3 uppercase group-hover:text-primary transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed max-w-[200px] font-medium">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 7. CONTACT US - FORMULARIO */}
      <section id="contact" className="py-24 md:py-32 bg-zinc-950 border-b border-white/5">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Columna Izquierda - Info */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
            >
              <span className="text-xs font-bold tracking-[0.3em] text-primary mb-4 block">HABLEMOS</span>
              <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6">CONTACT US.</h2>
              <p className="text-sm md:text-base text-zinc-400 leading-relaxed font-medium mb-12 max-w-md">
                ¿Tienes un proyecto en mente o quieres potenciar tu marca? Completa el formulario y nos pondremos en contacto contigo lo antes posible.
              </p>
              
              {/* Información de contacto directa */}
              <div className="flex flex-col gap-6">
                {[
                  { icon: <Mail size={18} />, label: "EMAIL", val: "info@vpermedia.com", href: "mailto:info@vpermedia.com" },
                  { icon: <Phone size={18} />, label: "TELÉFONO", val: "+505 7782-4749", href: "tel:+50577824749" },
                  { icon: <MapPin size={18} />, label: "UBICACIÓN", val: "Managua, Nicaragua" }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 group">
                    <div className="w-10 h-10 bg-black border border-white/5 flex items-center justify-center rounded-lg text-primary group-hover:border-primary/20 group-hover:bg-primary/5 transition-all duration-300">
                      {item.icon}
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-zinc-500 block tracking-widest">{item.label}</span>
                      {item.href ? (
                        <a href={item.href} className="text-sm font-bold hover:text-primary transition-colors">{item.val}</a>
                      ) : (
                        <span className="text-sm font-bold">{item.val}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Columna Derecha - Formulario */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
              className="bg-black p-8 md:p-10 border border-white/5 relative"
            >
              <form className="flex flex-col gap-6" onSubmit={(e) => { e.preventDefault(); alert('¡Formulario enviado! Nos contactaremos pronto.'); }}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold tracking-widest text-zinc-400">NAME</label>
                    <input 
                      type="text" 
                      placeholder="Tu nombre" 
                      required
                      className="h-12 bg-zinc-950 border border-white/5 px-4 text-xs font-medium focus:border-primary focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold tracking-widest text-zinc-400">SURNAME</label>
                    <input 
                      type="text" 
                      placeholder="Tu apellido" 
                      required
                      className="h-12 bg-zinc-950 border border-white/5 px-4 text-xs font-medium focus:border-primary focus:outline-none transition-colors"
                    />
                  </div>
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold tracking-widest text-zinc-400">EMAIL</label>
                  <input 
                    type="email" 
                    placeholder="tu@email.com" 
                    required
                    className="h-12 bg-zinc-950 border border-white/5 px-4 text-xs font-medium focus:border-primary focus:outline-none transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold tracking-widest text-zinc-400">MESSAGE</label>
                  <textarea 
                    rows={4} 
                    placeholder="Cuéntanos sobre tu proyecto..." 
                    required
                    className="bg-zinc-950 border border-white/5 p-4 text-xs font-medium focus:border-primary focus:outline-none transition-colors resize-none"
                  />
                </div>

                <Button 
                  type="submit"
                  className="bg-primary hover:bg-primary/90 text-white font-bold text-xs tracking-widest h-12 rounded-none transition-all duration-300 shadow-[0_4px_20px_rgba(255,90,0,0.2)] hover:translate-y-[-2px] hover:shadow-[0_8px_30px_rgba(255,90,0,0.4)]"
                >
                  SUBMIT
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="bg-black pt-20 pb-10 border-t border-white/5">
        <div className="container">
          {/* En móviles es un grid de 1 col para Brand y luego un grid interno de 2 col para Nav y Contacto. En md vuelve a ser un grid de 3 col plano */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-16 text-center md:text-left">
            {/* Columna 1 - Brand */}
            <div className="flex flex-col items-center md:items-start">
              <span className="text-xl font-black tracking-widest text-white block mb-6">
                VPER<span className="text-primary">.</span>MEDIA
              </span>
              <p className="text-xs text-zinc-400 leading-relaxed font-medium mb-6 max-w-xs text-center md:text-left">
                Campaigns, content & experiences that convert. Transformamos marcas y aceleramos el crecimiento digital.
              </p>
              <div className="flex gap-4">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 bg-zinc-950 border border-white/5 rounded-full flex items-center justify-center text-zinc-400 hover:text-primary hover:border-primary/20 hover:scale-110 transition-all duration-300">
                  <Instagram size={14} />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-8 h-8 bg-zinc-950 border border-white/5 rounded-full flex items-center justify-center text-zinc-400 hover:text-primary hover:border-primary/20 hover:scale-110 transition-all duration-300">
                  <Linkedin size={14} />
                </a>
              </div>
            </div>

            {/* Grid contenedor de 2 columnas para Móvil (Navigation y Contacto), que se aplana en md */}
            <div className="col-span-1 md:col-span-2 grid grid-cols-2 md:grid-cols-2 gap-8 text-left md:text-left">
              {/* Columna 2 - Navigation */}
              <div className="flex flex-col items-start">
                <h4 className="text-xs font-bold tracking-widest text-white mb-6 uppercase">NAVIGATION</h4>
                <ul className="flex flex-col gap-3 items-start">
                  {["Services", "Work", "Our Process", "Contact"].map((item, idx) => (
                    <li key={idx}>
                      <a href={`#${item.toLowerCase().replace(" ", "")}`} className="text-xs text-zinc-400 hover:text-primary transition-colors font-medium">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Columna 3 - Contact Partners */}
              <div className="flex flex-col items-start">
                <h4 className="text-xs font-bold tracking-widest text-white mb-6 uppercase">CONTACTO</h4>
                <div className="flex flex-col gap-6 w-full items-start">
                  {/* Carlos Escobar */}
                  <div className="flex flex-col xl:flex-row items-start xl:items-center gap-3 group text-left">
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-white/10 bg-zinc-900 group-hover:border-primary/30 transition-all duration-300 shrink-0">
                      <img src={IMAGES.carlos} alt="Carlos Escobar" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="flex flex-col items-start">
                      <span className="text-[11px] font-bold text-white block tracking-wide">CARLOS ESCOBAR</span>
                      <a href="mailto:carlos@vpermedia.com" className="text-[10px] text-zinc-400 hover:text-primary transition-colors block font-medium truncate max-w-[130px] sm:max-w-none">carlos@vpermedia.com</a>
                      <a href="tel:+50577824749" className="text-[10px] text-zinc-500 block font-medium">+505 7782-4749</a>
                    </div>
                  </div>

                  {/* Jader Vanegas */}
                  <div className="flex flex-col xl:flex-row items-start xl:items-center gap-3 group text-left">
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-white/10 bg-zinc-900 group-hover:border-primary/30 transition-all duration-300 shrink-0">
                      <img src={IMAGES.jader} alt="Jader Vanegas" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="flex flex-col items-start">
                      <span className="text-[11px] font-bold text-white block tracking-wide">JADER VANEGAS</span>
                      <a href="mailto:jader@vpermedia.com" className="text-[10px] text-zinc-400 hover:text-primary transition-colors block font-medium truncate max-w-[130px] sm:max-w-none">jader@vpermedia.com</a>
                      <a href="tel:+50768967401" className="text-[10px] text-zinc-500 block font-medium">+507 6896-7401</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <span className="text-[10px] text-zinc-500 font-medium">
              &copy; 2026 VPER Media. Todos los derechos reservados.
            </span>
            <span className="text-[10px] text-zinc-500 font-medium">
              Managua, Nicaragua | Remoto LATAM
            </span>
          </div>
        </div>
      </footer>

    </div>
  );
}
