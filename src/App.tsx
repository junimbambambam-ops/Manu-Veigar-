import React, { useState, useEffect, useRef } from 'react';
import { useScroll, useTransform, useSpring, motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  ChevronLeft,
  MapPin, 
  Phone, 
  Instagram, 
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
    { name: 'Sobre', href: '#sobre' },
    { name: 'Contato', href: '#contato' }
  ];

  return (
    <header className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-primary-dark/95 backdrop-blur-md py-3 shadow-2xl' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 grid grid-cols-3 items-center">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2">
          <div className="text-xl md:text-2xl font-bold tracking-tighter text-white flex items-center gap-2">
            <span className="font-extrabold uppercase">Manu Veiga</span>
            <span className="text-gold-detail font-light text-sm tracking-[0.2em]">TRAVEL</span>
          </div>
        </motion.div>

        <nav className="hidden xl:flex items-center justify-center gap-10">
          {navItems.map((item, i) => (
            <motion.a 
              key={item.name} 
              href={item.href} 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="text-white hover:text-brand-green transition-colors font-bold uppercase tracking-[0.2em] text-[10px]"
            >
              {item.name}
            </motion.a>
          ))}
        </nav>

        <div className="hidden xl:flex justify-end">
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

        <div className="xl:hidden flex justify-end col-span-2">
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
                <a key={item.name} href={item.href} onClick={() => setMobileMenuOpen(false)} className="hover:text-brand-green">{item.name}</a>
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
    <section id="inicio" className="relative min-h-screen pt-32 pb-20 overflow-hidden flex flex-col justify-center">
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="https://japevuckvzjehuajbudw.supabase.co/storage/v1/object/public/meu%20Site/MANUhome.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-16">
        <motion.div 
          initial={{ opacity: 0, x: -50 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 1 }} 
          className="lg:w-full text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#6EC6FF]">Europa com quem entende</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white mb-8 leading-[1.1] tracking-tight">
            Curta sua viagem <br />
            <span className="text-brand-green">sem problema.</span>
          </h1>
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mb-12 leading-relaxed mx-auto lg:mx-0">
            Planejamento completo para você viver a Europa com segurança, conforto e experiências inesquecíveis.
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-5">
            <button onClick={scrollToForm} className="green-button px-10 py-5 text-lg">
              <MessageCircle size={22} className="mr-1" /> Quero minha cotação
            </button>
            <button onClick={scrollToDestinos} className="outline-button px-10 py-5 text-lg">Ver destinos</button>
          </div>
        </motion.div>
      </div>

      {/* Benefits Bar */}
      <div className="container mx-auto px-6 relative z-10 mt-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-2 rounded-[32px] glass-card">
          {[
            { icon: <Globe className="text-brand-green" />, title: "Especialista em Europa", desc: "Mais de 10 anos de experiência" },
            { icon: <Users className="text-brand-green" />, title: "Atendimento Humanizado", desc: "Do planejamento ao retorno" },
            { icon: <Clock className="text-brand-green" />, title: "Suporte 24/7", desc: "Antes, durante e depois da viagem" },
            { icon: <MapPin className="text-brand-green" />, title: "Roteiros Personalizados", desc: "Feitos para o seu perfil" }
          ].map((item, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + (idx * 0.1) }}
              className="flex items-center gap-4 p-4 rounded-3xl hover:bg-white/5 transition-colors group"
            >
              <div className="w-12 h-12 rounded-2xl glass-card flex items-center justify-center shrink-0 group-hover:bg-brand-green group-hover:text-primary-dark transition-all">
                {React.cloneElement(item.icon as React.ReactElement, { size: 24 })}
              </div>
              <div>
                <h4 className="text-[13px] font-bold tracking-tight">{item.title}</h4>
                <p className="text-[11px] text-white/40">{item.desc}</p>
              </div>
            </motion.div>
          ))}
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
    <section id="experiencias" className="py-32 bg-primary-dark">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <p className="text-brand-green uppercase tracking-[0.4em] text-[10px] font-bold mb-4">Por que viajar com a Manu?</p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-black text-white"
          >
            Viajar bem não começa no aeroporto. <br />
            Começa com um <span className="text-brand-green">planejamento certo.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {cards.map((card, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }} 
              className="p-10 glow-border text-center flex flex-col items-center group transition-all relative overflow-hidden"
            >
              <div className="w-16 h-16 rounded-3xl bg-brand-green/10 text-brand-green flex items-center justify-center mb-8 group-hover:scale-110 transition-transform relative z-10">
                {React.cloneElement(card.icon as React.ReactElement, { size: 32 })}
              </div>
              <h3 className="text-lg font-extrabold mb-4 leading-tight relative z-10">{card.title}</h3>
              <p className="text-white/40 text-xs leading-relaxed relative z-10">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Destinos = () => {
  const items = [
    { name: 'Londres', img: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=800', season: 'Mai - Set' },
    { name: 'Paris', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800', season: 'Abr - Jun' },
    { name: 'Roma', img: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=800', season: 'Mar - Jun' },
    { name: 'Portugal', img: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=800', season: 'Abr - Out' },
    { name: 'Espanha', img: 'https://images.unsplash.com/photo-1543783232-af9942f4a47d?q=80&w=800', season: 'Mar - Mai' },
    { name: 'Suíça', img: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=800', season: 'Dez - Mar' },
  ];

  const handleDestinationClick = (name: string) => {
    const msg = `Olá, quero saber mais sobre o destino ${name}`;
    window.open(`${WHATSAPP_LINK}&text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <section id="destinos" className="py-32 bg-primary-dark overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <p className="text-brand-green uppercase tracking-[0.4em] text-[10px] font-bold mb-2">Destinos em Destaque</p>
            <h2 className="text-4xl md:text-5xl font-black text-white">Escolha seu próximo destino <br /> e viva <span className="text-brand-green">momentos únicos.</span></h2>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {items.map((item, idx) => (
            <motion.div 
              key={idx} 
              whileHover={{ y: -5 }} 
              className="aspect-[3/4] rounded-3xl overflow-hidden relative group"
            >
              <img 
                src={item.img} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                alt={item.name}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="absolute inset-0 p-4 flex flex-col justify-end">
                <h3 className="text-lg font-extrabold text-white mb-1">{item.name}</h3>
                <p className="text-white/50 text-[8px] uppercase tracking-widest mb-4">{item.season}</p>
                <button 
                  onClick={() => handleDestinationClick(item.name)}
                  className="w-full bg-brand-green/20 border border-brand-green/40 backdrop-blur-md text-brand-green hover:bg-brand-green hover:text-primary-dark text-[9px] font-bold py-2.5 rounded-full transition-all flex items-center justify-center gap-2"
                >
                  Saber mais
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Galeria = () => {
    const [selectedImg, setSelectedImg] = useState<string | null>(null);
    const [isHovered, setIsHovered] = useState(false);
    
    const images = [
        "https://images.unsplash.com/photo-1543783232-af9942f4a47d?q=80&w=800",
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800",
        "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?q=80&w=800",
        "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=800",
        "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=800",
        "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=800",
        "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=800",
        "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800"
    ];

    const doubledImages = [...images, ...images];

    return (
        <section id="galeria" className="py-32 bg-primary-dark overflow-hidden">
            <div className="container mx-auto px-6 mb-16">
                <div className="text-center">
                    <p className="text-brand-green uppercase tracking-[0.4em] text-[10px] font-bold mb-4">Galeria de Memórias</p>
                    <h2 className="text-4xl font-black">Cada viagem, uma história para guardar.</h2>
                </div>
            </div>

            <div className="relative flex overflow-hidden">
                <motion.div 
                    initial={{ x: "0%" }}
                    animate={(isHovered || !!selectedImg) ? { x: "0%" } : { x: "-50%" }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    className="flex gap-4 px-4 min-w-full"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    {doubledImages.map((img, i) => (
                        <div 
                            key={i} 
                            onClick={() => setSelectedImg(img)}
                            className="w-[200px] md:w-[300px] aspect-[3/4] rounded-3xl overflow-hidden glass-card cursor-zoom-in shrink-0 relative group"
                        >
                            <img src={img} className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-500" alt="Galeria" />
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
                            <button className="absolute top-4 right-4 bg-primary-dark/80 text-white rounded-full p-2 hover:text-brand-green transition-colors z-30">
                                <X size={24} />
                            </button>
                            <img 
                                src={selectedImg} 
                                className="w-full h-auto" 
                                alt="Visualização" 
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
        <section className="relative h-[45vh] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://japevuckvzjehuajbudw.supabase.co/storage/v1/object/public/meu%20Site/MANUlink.png" 
                    className="w-full h-full object-cover brightness-[0.5]" 
                    alt="Manu Veiga"
                    referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary-dark/60" />
            </div>
            
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="container mx-auto px-6 relative z-10 text-center max-w-4xl"
            >
                <h2 className="text-3xl md:text-6xl font-black mb-12 leading-[1.2]">
                    Viajar bem não começa no aeroporto. <br /> 
                    Começa com um <span className="text-brand-green underline decoration-brand-green/30">planejamento certo.</span>
                </h2>
                <a 
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="green-button px-8 py-4 text-sm"
                >
                    Falar com a Manu <MessageCircle size={18} />
                </a>
            </motion.div>
        </section>
    );
};

const ComoFunciona = () => {
    const steps = [
        { icon: <MessageCircle />, n: "01", title: "Você conta seu sonho", desc: "Me fale seus desejos, preferências e orçamento." },
        { icon: <Compass />, n: "03", title: "A Manu monta o roteiro", desc: "Crio um roteiro exclusivo pensado nos mínimos detalhes." },
        { icon: <Send />, n: "03", title: "Você recebe tudo organizado", desc: "Roteiro, suporte e orientação completa antes de embarcar." },
        { icon: <Globe />, n: "04", title: "Sua viagem inesquecível", desc: "Suporte total e acompanhamento durante sua jornada." }
    ];

    return (
        <section className="py-32 relative overflow-hidden bg-primary-dark">
            {/* Plane decoration on the left */}
            <div className="absolute left-8 top-1/2 -translate-y-1/2 opacity-20 hidden lg:block">
                <div className="flex flex-col items-center gap-4">
                    <Plane size={32} className="text-white rotate-45" />
                    <div className="w-px h-32 border-l border-dashed border-white/50" />
                </div>
            </div>

            {/* Decorative dotted path with airplane */}
            <div className="absolute top-[55%] left-0 w-full h-[3px] pointer-events-none hidden md:block opacity-30 px-20">
                <div className="relative w-full h-full">
                    <div className="dotted-path gold-glow" />
                    <motion.div 
                        initial={{ left: "-5%" }}
                        animate={{ left: "105%" }}
                        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                        className="absolute top-1/2 -translate-y-1/2 -mt-[1px]"
                    >
                        <Plane size={24} className="text-white rotate-90 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
                    </motion.div>
                </div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-20">
                    <p className="text-brand-green uppercase tracking-[0.4em] text-[10px] font-bold mb-4">Como Funciona</p>
                    <h2 className="text-4xl font-black">Do seu sonho à sua melhor viagem.</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
                    {steps.map((s, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="relative z-10 flex flex-col items-center text-center group"
                        >
                            <div className="w-16 h-16 rounded-full bg-[#001A41] border-2 border-gold-detail/50 flex items-center justify-center mb-8 shadow-[0_0_20px_rgba(255,215,0,0.2)] group-hover:scale-110 group-hover:border-gold-detail transition-all duration-300">
                                <div className="gold-text gold-glow scale-110">
                                    {React.cloneElement(s.icon as React.ReactElement, { size: 28 })}
                                </div>
                            </div>
                            <div className="flex items-center justify-center gap-3 mb-4 px-4 w-full">
                                <div className="w-10 h-10 rounded-full bg-[#001A41] border-2 border-gold-detail flex items-center justify-center text-[14px] font-black shadow-lg shrink-0 transition-transform group-hover:scale-110">
                                    <span className="gold-text">
                                        {s.n}
                                    </span>
                                </div>
                                <h4 className="text-lg font-bold leading-tight text-left group-hover:text-gold-detail transition-colors">{s.title}</h4>
                            </div>
                            <p className="text-white/40 text-[11px] leading-relaxed max-w-[200px] ml-13 text-left">{s.desc}</p>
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
        <section id="depoimentos" className="py-32 bg-primary-dark">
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
                                    <img src={r.img} className="w-full h-full object-cover" alt={r.name} />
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
        tipo: 'Casal'
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const msg = `Olá, meu nome é ${formData.nome}, quero uma viagem para ${formData.destino}.\n\nDetalhes:\nWhatsApp: ${formData.whatsapp}\nData: ${formData.data}\nPessoas: ${formData.pessoas}\nTipo: ${formData.tipo}`;
        window.open(`${WHATSAPP_LINK}&text=${encodeURIComponent(msg)}`, '_blank');
    };

    return (
        <section id="contato" className="py-32 bg-primary-dark">
            <div className="container mx-auto px-6">
                <div className="p-12 lg:p-24 rounded-[60px] glass-card flex flex-col xl:flex-row gap-20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-brand-green/5 blur-[120px] -mr-48 -mt-48 rounded-full" />
                    
                    <div className="xl:flex-1 relative z-10">
                        <p className="text-brand-green uppercase tracking-[0.4em] text-[10px] font-bold mb-4">Cotação Personalizada</p>
                        <h2 className="text-5xl md:text-7xl font-black mb-10 leading-tight">Pronta para viver sua próxima <span className="text-brand-green underline decoration-brand-green/20">viagem?</span></h2>
                        <p className="text-white/50 text-lg mb-12 font-light">Preencha os dados e receba sua cotação personalizada diretamente no WhatsApp.</p>
                        
                        <div className="flex flex-row flex-wrap gap-8 items-center">
                             <div className="flex items-center gap-3 group">
                                 <div className="w-10 h-10 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-primary-dark transition-all">
                                     <MessageCircle size={18} />
                                 </div>
                                 <span className="text-white/60 text-[11px] font-bold uppercase tracking-widest leading-none">Cotação WhatsApp</span>
                             </div>
                             <div className="flex items-center gap-3 group">
                                 <div className="w-10 h-10 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-primary-dark transition-all">
                                     <Calendar size={18} />
                                 </div>
                                 <span className="text-white/60 text-[11px] font-bold uppercase tracking-widest leading-none">Planejamento</span>
                             </div>
                             <div className="flex items-center gap-3 group">
                                 <div className="w-10 h-10 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-primary-dark transition-all">
                                     <ShieldCheck size={18} />
                                 </div>
                                 <span className="text-white/60 text-[11px] font-bold uppercase tracking-widest leading-none">Segurança</span>
                             </div>
                        </div>
                    </div>

                    <div className="xl:flex-1 relative z-10">
                        <form className="space-y-6" onSubmit={handleSubmit}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-brand-green">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4 flex items-center gap-2">
                                        <Users size={12} className="text-brand-green" /> Nome Completo
                                    </label>
                                    <input 
                                        required
                                        value={formData.nome}
                                        onChange={e => setFormData({...formData, nome: e.target.value})}
                                        type="text" 
                                        className="w-full bg-white/5 border border-white/10 rounded-3xl px-8 py-5 text-sm text-white outline-none focus:border-brand-green transition-all" 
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
                                        className="w-full bg-white/5 border border-white/10 rounded-3xl px-8 py-5 text-sm text-white outline-none focus:border-brand-green transition-all" 
                                        placeholder="(00) 00000-0000" 
                                    />
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4 flex items-center gap-2">
                                        <MapPin size={12} className="text-brand-green" /> Destino Desejado
                                    </label>
                                    <input 
                                        required
                                        value={formData.destino}
                                        onChange={e => setFormData({...formData, destino: e.target.value})}
                                        type="text" 
                                        className="w-full bg-white/5 border border-white/10 rounded-3xl px-8 py-5 text-sm text-white outline-none focus:border-brand-green transition-all" 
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
                                        className="w-full bg-white/5 border border-white/10 rounded-3xl px-8 py-5 text-sm text-white outline-none focus:border-brand-green transition-all" 
                                        placeholder="Ex: Outubro/2024" 
                                    />
                                </div>
                            </div>

                            <button type="submit" className="green-button w-full py-6 text-base tracking-[0.2em] uppercase mt-4">
                                Receber minha cotação <Send size={20} className="ml-1" />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
            
            {/* Green band divider */}
            <div className="h-12 w-full bg-brand-green mt-32 relative overflow-hidden">
                <motion.div 
                    animate={{ x: [-1000, 1000] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-white/20 blur-xl w-32"
                />
            </div>
        </section>
    );
};

const Footer = () => {
    const navItems = [
        { name: 'Início', href: '#inicio' },
        { name: 'Destinos', href: '#destinos' },
        { name: 'Experiências', href: '#experiencias' },
        { name: 'Galeria', href: '#galeria' },
        { name: 'Depoimentos', href: '#depoimentos' },
        { name: 'Sobre', href: '#sobre' },
        { name: 'Contato', href: '#contato' }
    ];

    return (
        <footer className="bg-primary-dark pt-32 pb-16 border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
                    <div className="lg:col-span-1">
                        <div className="text-xl font-black mb-8 tracking-tighter">MANU VEIGA <span className="text-gold-detail">TRAVEL</span></div>
                        <p className="text-white/40 text-sm leading-relaxed max-w-xs mb-10 font-light">
                            Especialista em criar roteiros de luxo e experiências autênticas pelo continente europeu.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-12 h-12 rounded-2xl glass-card flex items-center justify-center hover:bg-brand-green hover:text-primary-dark transition-all">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="w-12 h-12 rounded-2xl glass-card flex items-center justify-center hover:bg-brand-green hover:text-primary-dark transition-all">
                                <Phone size={20} />
                            </a>
                        </div>
                    </div>
                    
                    <div>
                        <h5 className="font-bold mb-8 text-[10px] uppercase tracking-widest text-[#6EC6FF]">Mapa do Site</h5>
                        <ul className="grid grid-cols-1 gap-4 text-xs text-white/40 font-medium">
                            {navItems.map(item => (
                                <li key={item.name}><a href={item.href} className="hover:text-brand-green transition-colors">{item.name}</a></li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h5 className="font-bold mb-8 text-[10px] uppercase tracking-widest text-[#6EC6FF]">Contato</h5>
                        <ul className="space-y-6 text-xs text-white/40 font-light">
                            <li className="flex items-start gap-4">
                                <MapPin size={18} className="text-gold-detail shrink-0" />
                                <span>Atendimento Digital Global <br/> Sede em Florianópolis, SC</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <MessageCircle size={18} className="text-brand-green shrink-0" />
                                <span>+55 (48) 99533-100</span>
                            </li>
                            <li className="flex items-center gap-4 italic opacity-100">
                                <span className="text-white/80">"Curta sua viagem sem problema."</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold mb-8 text-[10px] uppercase tracking-widest text-[#6EC6FF]">Novidades</h3>
                        <p className="text-white/30 text-[10px] leading-relaxed mb-6">Receba dicas exclusivas de viagem Europa diretamente no seu e-mail.</p>
                        <div className="relative">
                            <input type="email" placeholder="Seu melhor e-mail" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-xs outline-none focus:border-brand-green" />
                            <Send size={16} className="absolute right-6 top-1/2 -translate-y-1/2 text-white/20" />
                        </div>
                    </div>
                </div>

                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] text-white/20 uppercase tracking-[0.3em] font-bold">
                    <p>© 2024 Manu Veiga Travel. Todos os direitos reservados.</p>
                    <div className="flex gap-10">
                        <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
                        <a href="#" className="hover:text-white transition-colors">Privacidade</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const TrailEffect = () => {
    const { scrollYProgress } = useScroll();
    const x1 = useTransform(scrollYProgress, [0, 1], ["-20vw", "120vw"]);
    const x2 = useTransform(scrollYProgress, [0, 1], ["-40vw", "100vw"]);
    const x3 = useTransform(scrollYProgress, [0.2, 0.8], ["-30vw", "110vw"]);

    return (
        <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
            <motion.div style={{ x: x1, y: "20vh" }} className="absolute h-[3px] w-[800px] bg-gradient-to-r from-transparent via-white/60 to-transparent rotate-[-15deg] blur-[1px] shadow-[0_0_20px_rgba(255,255,255,0.6)]" />
            <motion.div style={{ x: x2, y: "50vh" }} className="absolute h-[3px] w-[600px] bg-gradient-to-r from-transparent via-white/50 to-transparent rotate-[10deg] blur-[1px] shadow-[0_0_20px_rgba(255,255,255,0.4)]" />
            <motion.div style={{ x: x3, y: "80vh" }} className="absolute h-[3px] w-[1000px] bg-gradient-to-r from-transparent via-white/60 to-transparent rotate-[-5deg] blur-[1px] shadow-[0_0_20px_rgba(255,255,255,0.6)]" />
            
            {/* Animated slow floating trails too */}
            {[...Array(5)].map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ x: "-30vw", y: (20 * i + 5) + "vh", opacity: 0 }}
                    animate={{ 
                        x: "130vw", 
                        opacity: [0, 0.4, 0] 
                    }}
                    transition={{ 
                        duration: 10 + i * 4, 
                        repeat: Infinity, 
                        delay: i * 5,
                        ease: "linear"
                    }}
                    className="absolute h-[2px] w-[600px] bg-gradient-to-r from-transparent via-white/40 to-transparent rotate-[-12deg] border-t border-dashed border-white/30"
                />
            ))}
        </div>
    );
};

export default function App() {
  return (
    <div className="font-sans text-white selection:bg-brand-green selection:text-primary-dark relative">
      <TrailEffect />
      <Header />
      <main className="relative z-10">
        <Hero />
        <Diferencial />
        <Destinos />
        
        <CTASection />
        
        <Galeria />
        <ComoFunciona />
        <Testimonials />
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
