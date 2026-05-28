import React, { useState, useEffect, useRef } from 'react';
import { useScroll, useTransform, useSpring, motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  ChevronRight, 
  ChevronLeft,
  MapPin, 
  Phone, 
  Instagram, 
  Facebook,
  CheckCircle2, 
  Plane, 
  Globe, 
  Users, 
  ShieldCheck, 
  MessageCircle,
  Menu,
  X,
  Star,
  Quote,
  Clock,
  Compass,
  Briefcase,
  Camera,
  Calendar,
  CreditCard,
  Send
} from 'lucide-react';

const WHATSAPP_LINK = "https://wa.me/554899533100";

gsap.registerPlugin(ScrollTrigger);

const CustomCursor = () => {
    const cursorRef = useRef<HTMLDivElement>(null);
    const [isTouch, setIsTouch] = useState(false);

    useEffect(() => {
        const checkTouch = () => {
            setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0);
        };
        checkTouch();

        if (isTouch) return;

        const cursor = cursorRef.current;
        if (!cursor) return;

        let mouseX = 0;
        let mouseY = 0;

        const moveCursor = (e: MouseEvent) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        };

        const updatePosition = () => {
            if (cursor) {
                cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
            }
            requestAnimationFrame(updatePosition);
        };

        const rafId = requestAnimationFrame(updatePosition);
        window.addEventListener('mousemove', moveCursor);
        return () => {
            window.removeEventListener('mousemove', moveCursor);
            cancelAnimationFrame(rafId);
        };
    }, [isTouch]);

    if (isTouch) return null;

    return (
        <>
            <div 
                ref={cursorRef} 
                className="fixed top-0 left-0 w-5 h-5 -ml-2.5 -mt-2.5 pointer-events-none z-[9999] bg-white rounded-full mix-blend-difference will-change-transform shadow-[0_0_10px_rgba(255,255,255,0.5)]"
            />
            <style>{`
                body, a, button, input, select, textarea { cursor: none !important; }
            `}</style>
        </>
    );
};

const SectionDivider = () => (
    <div className="container mx-auto px-6">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
);

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Início', href: '#inicio' },
    { name: 'Destinos', href: '#destinos' },
    { name: 'Experiências', href: '#experiencias' },
    { name: 'Galeria', href: '#galeria' },
    { name: 'Depoimentos', href: '#depoimentos' },
    { name: 'Contato', href: '#contato' }
  ];

  return (
    <header className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-primary-dark/95 backdrop-blur-md py-3 shadow-2xl' : 'bg-transparent py-4 md:py-6'}`}>
      <div className="container mx-auto px-6 h-full flex items-center justify-between">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2 shrink-0">
          <a href="#inicio" className="flex items-center gap-3 group">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-white/10 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:bg-brand-green group-hover:rotate-12">
              <Plane className="text-white w-5 h-5 md:w-6 md:h-6 -rotate-12 group-hover:rotate-0 transition-transform" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg md:text-2xl font-black text-white tracking-tighter uppercase leading-none">Manu Veiga</span>
              <span className="text-[10px] md:text-[12px] font-bold text-white/50 tracking-[0.4em] uppercase leading-none mt-1 group-hover:text-brand-green transition-colors">Travel</span>
            </div>
          </a>
        </motion.div>

        <nav className="hidden xl:flex items-center justify-center gap-8 px-4">
          {navItems.map((item, i) => (
            <motion.a 
              key={item.name} 
              href={item.href} 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="text-white hover:text-gold-detail transition-colors font-bold uppercase tracking-[0.2em] text-[9px]"
            >
              {item.name}
            </motion.a>
          ))}
        </nav>

        <div className="hidden xl:flex justify-end shrink-0">
          <motion.a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="green-button px-6 py-2.5 text-[11px] uppercase tracking-widest"
          >
            <MessageCircle size={14} /> Planejar
          </motion.a>
        </div>

        <div className="xl:hidden flex justify-end">
          <button className="text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }} 
            animate={{ opacity: 1, height: 'auto' }} 
            exit={{ opacity: 0, height: 0 }} 
            className="xl:hidden bg-primary-dark border-t border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-6 text-white text-sm">
              {navItems.map((item) => (
                <a key={item.name} href={item.href} onClick={() => setMobileMenuOpen(false)} className="hover:text-gold-detail">{item.name}</a>
              ))}
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="green-button w-full">Planejar agora</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Hero = () => {
  const scrollToForm = () => {
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToDestinos = () => {
    document.getElementById('destinos')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="inicio" className="relative min-h-[85vh] md:h-[75vh] pt-24 md:pt-32 pb-24 md:pb-12 flex flex-col justify-center">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img 
            src="https://japevuckvzjehuajbudw.supabase.co/storage/v1/object/public/meu%20Site/MANUCERTOHOME.jpeg"
            className="w-full h-full object-cover object-[15%_20%] md:object-[0%_20%]"
            alt="Manu Veiga background"
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/50 to-transparent lg:bg-gradient-to-r lg:from-primary-dark lg:via-primary-dark/60 lg:to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-12 md:gap-16">
        <motion.div 
          initial={{ opacity: 0, x: -50 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 1 }} 
          className="lg:w-full text-center lg:text-left mt-8 md:mt-0"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6 md:mb-8">
            <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-widest text-[#6EC6FF]">Europa com quem entende</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 md:mb-8 leading-[1.1] tracking-tight">
            Curta sua viagem <br />
            <span className="text-brand-green">sem problema.</span>
          </h1>
          <p className="text-sm md:text-lg text-white/70 max-w-2xl mb-8 md:mb-12 leading-relaxed mx-auto lg:mx-0">
            Planejamento completo para você viver a Europa <br className="hidden md:block" />
            com segurança, conforto e experiências inesquecíveis.
          </p>

          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 md:gap-5">
            <button onClick={scrollToForm} className="green-button px-8 md:px-10 py-4 md:py-5 text-base md:text-lg w-full sm:w-auto">
              <MessageCircle size={22} className="mr-1" /> Quero minha cotação
            </button>
            <button onClick={scrollToDestinos} className="outline-button px-8 md:px-10 py-4 md:py-5 text-base md:text-lg w-full sm:w-auto">Ver destinos</button>
          </div>
        </motion.div>
      </div>

      {/* Benefits Bar - Positioned centering between sections */}
      <div className="absolute bottom-0 left-0 w-full translate-y-1/2 z-30">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 p-2.5 rounded-[32px] glass-card shadow-2xl border border-white/10 backdrop-blur-3xl">
            {[
              { icon: <Globe className="text-brand-green" />, title: "Especialista em Europa", desc: "10+ anos de experiência" },
              { icon: <Users className="text-brand-green" />, title: "Atendimento Humano", desc: "Suporte personalizado" },
              { icon: <Clock className="text-brand-green" />, title: "Suporte 24/7", desc: "Sempre com você" },
              { icon: <MapPin className="text-brand-green" />, title: "Personalizados", desc: "Feitos para o seu perfil" }
            ].map((item, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + (idx * 0.1) }}
                className="flex items-center gap-3 p-3 md:p-4 rounded-2xl md:rounded-3xl hover:bg-white/5 transition-colors group"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl glass-card flex items-center justify-center shrink-0 group-hover:bg-brand-green group-hover:text-primary-dark transition-all">
                  {React.cloneElement(item.icon as React.ReactElement, { size: 20 })}
                </div>
                <div className="min-w-0">
                  <h4 className="text-[11px] md:text-[13px] font-bold tracking-tight truncate">{item.title}</h4>
                  <p className="text-[9px] md:text-[11px] text-white/40 truncate">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const CornerDecoration = () => (
  <>
    <motion.div 
      animate={{ x: [0, 5, 0], y: [0, 5, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-brand-green" 
    />
    <motion.div 
      animate={{ x: [0, -5, 0], y: [0, -5, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
      className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-brand-green" 
    />
  </>
);

const Diferencial = () => {
  const cards = [
    { icon: <Compass />, title: "Roteiros Exclusivos", desc: "Criados sob medida para você viver o melhor da Europa." },
    { icon: <Users />, title: "Atendimento Humanizado", desc: "Escuta ativa, empatia e atenção em cada detalhe." },
    { icon: <Globe />, title: "Especialista em Europa", desc: "Conhecimento real dos destinos, culturas e experiências." },
    { icon: <ShieldCheck />, title: "Acompanhamento Completo", desc: "Do planejamento ao retorno, você nunca está só." },
    { icon: <MessageCircle />, title: "Cotação Rápida pelo WhatsApp", desc: "Praticidade e agilidade para tirar seu sonho do papel." },
  ];

  return (
    <section id="experiencias" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <p className="text-brand-green uppercase tracking-[0.4em] text-[10px] font-bold mb-4">Por que viajar com a Manu?</p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-2xl md:text-4xl font-black text-white"
          >
            Viajar bem não começa no aeroporto. <br />
            Começa com um <span className="text-brand-green">planejamento certo.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
          {cards.map((card, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }} 
              className="p-8 md:p-10 glow-border bg-white/15 hover:bg-white text-white hover:text-brand-green transition-all duration-500 text-center flex flex-col items-center group relative overflow-hidden"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-3xl bg-brand-green/10 text-brand-green group-hover:bg-brand-green group-hover:text-white flex items-center justify-center mb-6 md:mb-8 group-hover:scale-110 transition-all duration-500 relative z-10">
                {React.cloneElement(card.icon as React.ReactElement, { size: 28 })}
              </div>
              <h3 className="text-base md:text-lg font-extrabold mb-3 md:mb-4 leading-tight relative z-10 group-hover:text-brand-green transition-colors">{card.title}</h3>
              <p className="text-white/70 group-hover:text-brand-green/80 text-[11px] md:text-xs leading-relaxed relative z-10 transition-colors">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Destinos = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const items = [
    { name: 'Londres', img: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=75', season: 'Mai - Set' },
    { name: 'Paris', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=75', season: 'Abr - Jun' },
    { name: 'Roma', img: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=600&q=75', season: 'Mar - Jun' },
    { name: 'Portugal', img: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=600&q=75', season: 'Abr - Out' },
    { name: 'Espanha', img: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=600&q=75', season: 'Mar - Mai' },
    { name: 'Suíça', img: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=600&q=75', season: 'Dez - Mar' },
    { name: 'Bruxelas', img: 'https://images.unsplash.com/photo-1517736996303-4eec4a66bb17?auto=format&fit=crop&w=600&q=75', season: 'Abr - Set' },
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth / 2 : scrollLeft + clientWidth / 2;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const handleDestinationClick = (name: string) => {
    const msg = `Olá, quero saber mais sobre o destino ${name}`;
    window.open(`${WHATSAPP_LINK}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <section id="destinos" className="py-24 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <p className="text-brand-green uppercase tracking-[0.4em] text-[10px] font-bold mb-2">Destinos em Destaque</p>
            <h2 className="text-4xl md:text-5xl font-black text-white">Escolha seu próximo destino <br /> e viva <span className="text-brand-green">momentos únicos.</span></h2>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => scroll('left')}
              aria-label="Ver destinos anteriores"
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-brand-green hover:text-primary-dark hover:border-brand-green transition-all focus:outline-none focus:ring-2 focus:ring-brand-green"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={() => scroll('right')}
              aria-label="Ver próximos destinos"
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-brand-green hover:text-primary-dark hover:border-brand-green transition-all focus:outline-none focus:ring-2 focus:ring-brand-green"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {items.map((item, idx) => (
            <motion.div 
              key={idx} 
              whileHover={{ y: -5 }} 
              className="min-w-[280px] md:min-w-[320px] aspect-[3/4] rounded-3xl overflow-hidden relative group snap-center"
            >
              <img 
                src={item.img} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                alt={item.name}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <h3 className="text-2xl font-extrabold text-white mb-1">{item.name}</h3>
                <p className="text-white/50 text-[10px] uppercase tracking-widest mb-6">{item.season}</p>
                <button 
                  onClick={() => handleDestinationClick(item.name)}
                  className="w-full bg-brand-green border border-brand-green/20 text-primary-dark hover:bg-gold-detail hover:shadow-[0_0_20px_rgba(255,215,0,0.4)] text-[10px] font-black py-3.5 rounded-full transition-all flex items-center justify-center gap-2 uppercase tracking-widest"
                >
                  Saber mais
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`
        #destinos div::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

const Galeria = () => {
    const [selectedImg, setSelectedImg] = useState<string | null>(null);
    const [isHovered, setIsHovered] = useState(false);
    
    const images = [
        "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=400&q=70",
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=400&q=70",
        "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=400&q=70",
        "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=400&q=70",
        "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=400&q=70",
        "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=400&q=70",
        "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=400&q=70",
        "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=400&q=70"
    ];

    const doubledImages = [...images, ...images];

    return (
        <section id="galeria" className="py-24 overflow-hidden">
            <div className="container mx-auto px-6 mb-16">
                <div className="text-center">
                    <p className="text-brand-green uppercase tracking-[0.4em] text-[10px] font-bold mb-4">Galeria de Memórias</p>
                    <h2 className="text-4xl font-black">Cada viagem, uma história para guardar.</h2>
                </div>
            </div>

            <div className="relative flex overflow-hidden">
                <motion.div 
                    initial={{ x: "0%" }}
                    animate={isHovered ? { x: "0%" } : { x: "-50%" }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="flex gap-4 px-4 min-w-full"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    {doubledImages.map((img, i) => (
                        <div 
                            key={i} 
                            onClick={() => setSelectedImg(img)}
                            className="w-[180px] md:w-[300px] aspect-[4/5] rounded-3xl overflow-hidden glass-card cursor-zoom-in shrink-0 relative group"
                        >
                            <img src={img} className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-500 pointer-events-none" alt="Galeria" loading="lazy" decoding="async" />
                        </div>
                    ))}
                </motion.div>
            </div>

            <AnimatePresence>
                {selectedImg && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedImg(null)}
                        className="fixed inset-0 z-[200] flex items-center justify-center p-4 backdrop-blur-sm bg-black/40"
                    >
                        <motion.div 
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="relative max-w-lg w-full border-4 border-brand-green shadow-[0_0_40px_rgba(40,224,139,0.5)] rounded-3xl overflow-hidden bg-primary-dark"
                        >
                            <button 
                                onClick={() => setSelectedImg(null)}
                                aria-label="Fechar galeria"
                                className="absolute top-4 right-4 bg-primary-dark/80 text-white rounded-full p-2 hover:text-brand-green transition-colors z-30"
                            >
                                <X size={24} />
                            </button>
                            <img 
                                src={selectedImg.replace('w=400&q=70', 'w=1200&q=85')} 
                                className="w-full h-auto" 
                                alt="Visualização" 
                                decoding="async"
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

const CTASection = () => {
    return (
        <section className="relative h-[30vh] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://japevuckvzjehuajbudw.supabase.co/storage/v1/object/public/meu%20Site/MANUlink.png" 
                    className="w-full h-full object-cover brightness-[0.5]" 
                    alt="Manu Veiga"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                />
                <div className="absolute inset-0 bg-primary-dark/60" />
            </div>
            
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="container mx-auto px-6 relative z-10 text-center max-w-4xl p-8 md:p-12"
            >
                <h2 className="text-2xl md:text-4xl font-black mb-8 leading-[1.2]">
                    Viajar bem não começa no aeroporto. <br /> 
                    Começa com um <span className="text-brand-green">planejamento certo.</span>
                </h2>
                <a 
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="green-button px-4 py-2 text-[10px] inline-flex"
                >
                    Falar com a Manu <MessageCircle size={12} className="ml-1" />
                </a>
            </motion.div>
        </section>
    );
};

const ComoFunciona = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end center"]
    });
    const pathLength = useSpring(scrollYProgress, {
        stiffness: 40,
        damping: 15,
        restDelta: 0.001
    });

    const steps = [
        { icon: <MessageCircle />, n: "01", title: "Você conta seu sonho", desc: "Me fale seus desejos, preferências e orçamento." },
        { icon: <Compass />, n: "02", title: "A Manu monta o roteiro", desc: "Crio um roteiro exclusivo pensado nos mínimos detalhes." },
        { icon: <Send />, n: "03", title: "Você recebe tudo organizado", desc: "Roteiro, suporte e orientação completa antes de embarcar." },
        { icon: <Globe />, n: "04", title: "Sua viagem inesquecível", desc: "Suporte total e acompanhamento durante sua jornada." }
    ];

    // Calculate plane position and rotation based on pathLength
    // M 125,50 Q 250,150 375,50 Q 500,-50 625,50 Q 750,150 875,50
    // Simplified approximation for the plane movement along the wavy line
    const planeX = useTransform(pathLength, [0, 1], ["12.5%", "87.5%"]);
    const planeY = useTransform(pathLength, [0, 0.33, 0.66, 1], ["50px", "100px", "0px", "50px"]);
    const planeRotate = useTransform(pathLength, [0, 0.33, 0.66, 1], [30, -30, 30, 0]);

    return (
        <section ref={containerRef} className="py-32 relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-24">
                    <p className="text-brand-green uppercase tracking-[0.4em] text-[10px] font-bold mb-4">Como Funciona</p>
                    <h2 className="text-4xl font-black">Do seu sonho à sua melhor viagem.</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
                    {/* Connecting line for steps */}
                    <div className="absolute top-[32px] left-0 w-full hidden md:block opacity-30 z-0 pointer-events-none">
                        <svg width="100%" height="150" viewBox="0 0 1000 150" preserveAspectRatio="none" className="overflow-visible translate-y-[-20px]">
                            <motion.path 
                                d="M 125,50 Q 250,150 375,50 Q 500,-50 625,50 Q 750,150 875,50" 
                                fill="none" 
                                stroke="#28E08B" 
                                strokeWidth="3" 
                                strokeDasharray="12,12"
                                style={{ pathLength }}
                            />
                        </svg>
                        
                        {/* Flying Plane Icon on the line */}
                        <motion.div 
                            style={{ 
                                left: planeX, 
                                top: planeY,
                                rotate: planeRotate,
                                x: "-50%",
                                y: "-50%"
                            }}
                            className="absolute z-20 text-brand-green drop-shadow-[0_0_10px_rgba(40,224,139,0.5)]"
                        >
                            <Plane size={24} fill="currentColor" className="rotate-90" />
                        </motion.div>
                    </div>

                    <div className="absolute left-1/2 top-[60px] bottom-4 w-px border-l-2 border-dashed border-brand-green/30 md:hidden -translate-x-1/2 z-0" />

                    {steps.map((s, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="relative z-10 flex flex-col items-center text-center group"
                        >
                            <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#001A41] border-2 border-gold-detail/50 flex items-center justify-center mb-6 md:mb-8 shadow-[0_0_20px_rgba(255,215,0,0.2)] group-hover:scale-110 group-hover:border-gold-detail transition-all duration-300">
                                <div className="gold-text gold-glow scale-110">
                                    {React.cloneElement(s.icon as React.ReactElement, { size: 24 })}
                                </div>
                            </div>
                            <div className="flex items-center justify-center gap-2 md:gap-3 mb-3 md:mb-4 px-4 w-full">
                                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#001A41] border-2 border-gold-detail flex items-center justify-center text-[12px] md:text-[14px] font-black shadow-lg shrink-0 transition-transform group-hover:scale-110">
                                    <span className="gold-text">
                                        {s.n}
                                    </span>
                                </div>
                                <h4 className="text-lg font-bold leading-tight text-center md:text-left group-hover:text-gold-detail transition-colors">{s.title}</h4>
                            </div>
                            <p className="text-white/40 text-[11px] leading-relaxed max-w-[240px] md:max-w-[200px] md:ml-12 text-center md:text-left">{s.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Testimonials = () => {
    const reviews = [
        { name: "Juliana S.", d: "Paris, França", t: "A Manu cuidou de cada detalhe da nossa viagem. Cada hotel e restaurante foi uma surpresa maravilhosa. Foi perfeito do início ao fim!", img: "https://i.pravatar.cc/100?img=32" },
        { name: "Roberto e Ana", d: "Londres, Inglaterra", t: "Atendimento impecável! Nos sentimos seguros com todo o suporte e o roteiro otimizou muito nosso tempo precioso.", img: "https://i.pravatar.cc/100?img=12" },
        { name: "Camila M.", d: "Roma, Itália", t: "Dicas valiosas de quem realmente conhece o lugar. Fugimos das armadilhas de turista e vivemos a Itália real. Já queremos a próxima!", img: "https://i.pravatar.cc/100?img=44" },
        { name: "Família Oliveira", d: "Zermatt, Suíça", t: "Viagem em família com 4 pessoas, zero estresse. Logística perfeita entre trens e hotéis. Recomendamos muito a Manu!", img: "https://i.pravatar.cc/100?img=21" }
    ];

    return (
        <section id="depoimentos" className="py-24">
            <div className="container mx-auto px-6">
                <div className="mb-20 text-center md:text-left">
                    <p className="text-brand-green uppercase tracking-[0.4em] text-[10px] font-bold mb-4">Depoimentos</p>
                    <h2 className="text-4xl md:text-5xl font-black">O que meus viajantes dizem <br/> sobre suas <span className="text-brand-green">experiências.</span></h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {reviews.map((r, i) => (
                        <motion.div 
                            key={i} 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ 
                                scale: 1.02,
                                boxShadow: "0 0 30px rgba(40, 224, 139, 0.2)"
                            }}
                            className="p-10 rounded-[32px] bg-white flex flex-col justify-between h-full group border-2 border-transparent transition-all duration-300"
                        >
                            <div>
                                <div className="flex gap-1 mb-6 text-gold-detail">
                                    {[...Array(5)].map((_, starI) => <Star key={starI} size={14} fill="currentColor" />)}
                                </div>
                                <Quote size={24} className="text-[#1E3A8A] mb-4 opacity-20" />
                                <p className="text-[#1E3A8A] text-sm leading-relaxed mb-10 font-bold italic">"{r.t}"</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-brand-green">
                                    <img src={r.img} className="w-full h-full object-cover" alt={r.name} loading="lazy" decoding="async" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-[#1E3A8A] uppercase tracking-tight">{r.name}</h4>
                                    <p className="text-[10px] text-brand-green uppercase font-black">{r.d}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const FormSection = () => {
    const [formData, setFormData] = useState({
        nome: '',
        whatsapp: '',
        destino: '',
        data: '',
        pessoas: '',
        tipo: 'Lazer'
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const msg = `Olá, meu nome é ${formData.nome}, quero uma viagem para ${formData.destino}.\n\nDetalhes:\nWhatsApp: ${formData.whatsapp}\nData: ${formData.data}\nQuantidade de Pessoas: ${formData.pessoas}\nTipo de Viagem: ${formData.tipo}`;
        window.open(`${WHATSAPP_LINK}?text=${encodeURIComponent(msg)}`, '_blank');
    };

    return (
        <section id="contato" className="py-24 scroll-mt-20">
            <div className="container mx-auto px-6">
                <div className="p-6 md:p-12 lg:p-24 rounded-[40px] md:rounded-[60px] glass-card flex flex-col xl:flex-row gap-10 md:gap-20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-brand-green/5 blur-[120px] -mr-48 -mt-48 rounded-full" />
                    
                    <div className="xl:flex-1 relative z-10 text-center xl:text-left">
                        <p className="text-brand-green uppercase tracking-[0.4em] text-[10px] font-bold mb-4">Cotação Personalizada</p>
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-6 md:mb-12 leading-[1.1] tracking-tight">Pronta para viver sua <br className="hidden md:block" /> <span className="text-brand-green">próxima viagem?</span></h2>
                        <p className="text-white/50 text-sm md:text-lg mb-8 md:mb-12 font-light max-w-md mx-auto xl:mx-0">Preencha os dados e receba sua cotação personalizada diretamente no WhatsApp.</p>
                    </div>

                    <div className="xl:flex-1 relative z-10">
                        <form className="space-y-4 md:space-y-6" onSubmit={handleSubmit}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 text-brand-green">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4 flex items-center gap-2">
                                        <Users size={12} className="text-brand-green" /> Nome Completo
                                    </label>
                                    <input 
                                        required
                                        value={formData.nome}
                                        onChange={e => setFormData({...formData, nome: e.target.value})}
                                        type="text" 
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl md:rounded-3xl px-6 md:px-8 py-4 md:py-5 text-sm text-white outline-none focus:border-brand-green transition-all" 
                                        placeholder="Seu nome" 
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4 flex items-center gap-2">
                                        <Phone size={12} className="text-brand-green" /> WhatsApp
                                    </label>
                                    <input 
                                        required
                                        value={formData.whatsapp}
                                        onChange={e => setFormData({...formData, whatsapp: e.target.value})}
                                        type="text" 
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl md:rounded-3xl px-6 md:px-8 py-4 md:py-5 text-sm text-white outline-none focus:border-brand-green transition-all" 
                                        placeholder="(00) 00000-0000" 
                                    />
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4 flex items-center gap-2">
                                        <MapPin size={12} className="text-brand-green" /> Destino Desejado
                                    </label>
                                    <input 
                                        required
                                        value={formData.destino}
                                        onChange={e => setFormData({...formData, destino: e.target.value})}
                                        type="text" 
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl md:rounded-3xl px-6 md:px-8 py-4 md:py-5 text-sm text-white outline-none focus:border-brand-green transition-all" 
                                        placeholder="Ex: Itália Clássica" 
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4 flex items-center gap-2">
                                        <Calendar size={12} className="text-brand-green" /> Data Aproximada
                                    </label>
                                    <input 
                                        required
                                        value={formData.data}
                                        onChange={e => setFormData({...formData, data: e.target.value})}
                                        type="text" 
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl md:rounded-3xl px-6 md:px-8 py-4 md:py-5 text-sm text-white outline-none focus:border-brand-green transition-all" 
                                        placeholder="Ex: Outubro/2024" 
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4 flex items-center gap-2">
                                        <Users size={12} className="text-brand-green" /> Quantas Pessoas
                                    </label>
                                    <input 
                                        required
                                        value={formData.pessoas}
                                        onChange={e => setFormData({...formData, pessoas: e.target.value})}
                                        type="text" 
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl md:rounded-3xl px-6 md:px-8 py-4 md:py-5 text-sm text-white outline-none focus:border-brand-green transition-all" 
                                        placeholder="Ex: 2 adultos" 
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4 flex items-center gap-2">
                                        <Compass size={12} className="text-brand-green" /> Tipo de Viagem
                                    </label>
                                    <select 
                                        value={formData.tipo}
                                        onChange={e => setFormData({...formData, tipo: e.target.value})}
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl md:rounded-3xl px-6 md:px-8 py-4 md:py-5 text-sm text-white outline-none focus:border-brand-green transition-all appearance-none"
                                    >
                                        <option value="Lazer" className="bg-primary-dark">Lazer</option>
                                        <option value="Casal" className="bg-primary-dark">Casal</option>
                                        <option value="Família" className="bg-primary-dark">Família</option>
                                        <option value="Eventos" className="bg-primary-dark">Eventos</option>
                                        <option value="Luxo" className="bg-primary-dark">Luxo</option>
                                    </select>
                                </div>
                            </div>

                            <button type="submit" className="green-button w-full py-5 md:py-6 text-sm md:text-base tracking-[0.2em] uppercase mt-4">
                                Receber minha cotação <Send size={20} className="ml-1" />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
            
            {/* Green band divider with floating items */}
            <div className="h-24 md:h-20 w-full bg-brand-green mt-24 md:mt-32 relative overflow-hidden flex items-center justify-center md:justify-between px-6 md:px-12 shadow-[0_0_40px_rgba(40,224,139,0.3)]">
                <motion.div 
                    animate={{ x: [-1000, 1000] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-white/20 blur-xl w-32"
                />
                
                <div className="relative z-10 text-primary-dark font-black uppercase tracking-tighter text-[10px] md:text-sm hidden md:block italic">
                    sua viagem sem dor de cabeça
                </div>

                <div className="flex items-center gap-8 md:gap-12 relative z-10">
                    <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="p-2.5 bg-primary-dark/10 rounded-full hover:bg-primary-dark hover:text-brand-green transition-all transform hover:scale-125">
                        <MessageCircle size={24} strokeWidth={2.5} className="text-primary-dark hover:text-inherit" />
                    </a>
                    <a href="https://www.instagram.com/manuveigatravel" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-primary-dark/10 rounded-full hover:bg-primary-dark hover:text-brand-green transition-all transform hover:scale-125">
                        <Instagram size={24} strokeWidth={2.5} className="text-primary-dark hover:text-inherit" />
                    </a>
                    <a href="#" className="p-2.5 bg-primary-dark/10 rounded-full hover:bg-primary-dark hover:text-brand-green transition-all transform hover:scale-125">
                        <Facebook size={24} strokeWidth={2.5} className="text-primary-dark hover:text-inherit" />
                    </a>
                </div>

                <div className="relative z-10 text-primary-dark font-black uppercase tracking-tighter text-sm hidden md:block">
                    Manu Veiga Travel
                </div>
            </div>
        </section>
    );
};

const Footer = () => {
    return (
        <footer className="h-0 opacity-0 pointer-events-none overflow-hidden">
            {/* Removed space as requested */}
        </footer>
    );
};

const GlobalFlightPath = () => {
    const { scrollYProgress } = useScroll();
    
    // Smooth the scroll progress for the plane movement
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 30,
        damping: 15,
        restDelta: 0.001
    });

    // Define the path points for the plane transformation
    // This is an approximation of the SVG path below
    const planeX = useTransform(smoothProgress, 
        [0, 0.2, 0.4, 0.6, 0.8, 1], 
        ["85%", "15%", "85%", "15%", "85%", "50%"]
    );
    
    const planeRotate = useTransform(smoothProgress,
        [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
        [150, 180, 210, 180, 150, 180, 210, 180, 150, 180, 180]
    );

    return (
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
            <svg 
                className="w-full h-full opacity-10" 
                viewBox="0 0 100 1000" 
                preserveAspectRatio="none"
            >
                <motion.path
                    d="M 85,0 Q 15,200 85,400 T 15,800 T 50,1000"
                    fill="none"
                    stroke="white"
                    strokeWidth="0.2"
                    strokeDasharray="1,2"
                    style={{ pathLength: scrollYProgress }}
                />
            </svg>
            
            <motion.div
                style={{ 
                    top: useTransform(smoothProgress, [0, 1], ["0%", "100%"]), 
                    left: planeX, 
                    rotate: planeRotate,
                    x: "-50%",
                    y: "-50%"
                }}
                className="fixed z-0 text-white opacity-40 drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]"
            >
                <Plane size={24} fill="currentColor" />
            </motion.div>
        </div>
    );
};

export default function App() {
  return (
    <div className="font-sans text-white selection:bg-brand-green selection:text-primary-dark relative bg-primary-dark cursor-none">
      <CustomCursor />
      <GlobalFlightPath />
      <Header />
      <main className="relative z-10">
        <Hero />
        <SectionDivider />
        <Diferencial />
        <SectionDivider />
        <Destinos />
        <SectionDivider />
        <CTASection />
        <SectionDivider />
        <ComoFunciona />
        <SectionDivider />
        <Galeria />
        <SectionDivider />
        <Testimonials />
        <SectionDivider />
        <FormSection />
      </main>
      <Footer />
      
      {/* Floating WhatsApp Button */}
      <motion.a 
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2 }}
        className="fixed bottom-6 right-6 z-[100] w-14 h-14 bg-brand-green text-primary-dark rounded-full shadow-2xl flex items-center justify-center hover:bg-brand-green-hover transition-all"
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle size={28} />
      </motion.a>
    </div>
  );
}
