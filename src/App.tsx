import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageCircle,
  Menu,
  X,
  Scale,
  Home,
  Briefcase,
  AlertCircle,
  ShieldCheck,
  ChevronRight,
  Phone,
  FileText,
  UserCheck,
  Star
} from 'lucide-react';

const phoneNumber = "5518997304863"; // Birigui number
const whatsappLink = `https://wa.me/${phoneNumber}?text=Olá,%20gostaria%20de%20conversar%20com%20a%20Dra.%20Polyane.%20Preciso%20de%20orientação%20jurídica.`;

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-brand-light font-sans text-brand-primary overflow-x-hidden selection:bg-brand-accent selection:text-white">
      <Navbar isScrolled={isScrolled} />
      
      <main>
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <FinalCTASection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

function Navbar({ isScrolled }: { isScrolled: boolean }) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Início", href: "#inicio" },
    { name: "Áreas de Atuação", href: "#atuacao" },
    { name: "Sobre", href: "#sobre" },
    { name: "Depoimentos", href: "#depoimentos" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-md py-4" : "bg-brand-primary/95 backdrop-blur-sm py-6 text-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-2 group">
          <Scale className={`w-8 h-8 ${isScrolled ? "text-brand-accent" : "text-brand-accent"}`} />
          <div className="flex flex-col">
            <span className={`font-display font-bold text-xl leading-none tracking-wide ${isScrolled ? "text-brand-primary" : "text-white"}`}>
              Polyane Mirella
            </span>
            <span className={`text-[10px] uppercase tracking-widest ${isScrolled ? "text-brand-secondary" : "text-gray-300"}`}>
              Advocacia Humanizada
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex flex-1 justify-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium hover:text-brand-accent transition-colors ${
                isScrolled ? "text-brand-secondary" : "text-gray-200"
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-brand-accent hover:bg-brand-accent-hover text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            <MessageCircle className="w-5 h-5" />
            Falar no WhatsApp
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <X className={`w-6 h-6 ${isScrolled ? "text-brand-primary" : "text-white"}`} />
          ) : (
            <Menu className={`w-6 h-6 ${isScrolled ? "text-brand-primary" : "text-white"}`} />
          )}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white shadow-xl overflow-hidden border-t"
          >
            <div className="px-4 py-6 space-y-4 flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-brand-primary font-medium text-lg border-b border-gray-100 pb-2"
                >
                  {link.name}
                </a>
              ))}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 bg-brand-accent text-white px-6 py-3 rounded-md font-semibold mt-4"
              >
                <MessageCircle className="w-5 h-5" />
                Falar com a Advogada
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function HeroSection() {
  return (
    <section id="inicio" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-brand-primary text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full text-white" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0,100 L100,0 L100,100 Z" fill="currentColor" />
        </svg>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-sm font-medium mb-6 backdrop-blur-md border border-white/20">
              <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
              Atendimento em Birigui e Região
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Problemas na família, na herança ou com empresas? <span className="text-brand-accent">Resolva com segurança</span> e sem complicação.
            </h1>
            <p className="text-lg sm:text-xl text-gray-200 mb-8 leading-relaxed">
              Atendimento jurídico humanizado e focado em resultados. Fale diretamente com a advogada e dê o primeiro passo para a solução do seu problema agora mesmo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex justify-center items-center gap-2 bg-brand-accent hover:bg-brand-accent-hover text-white px-8 py-4 rounded-md font-semibold text-lg transition-all shadow-[0_0_20px_rgba(201,162,39,0.3)] hover:shadow-[0_0_30px_rgba(201,162,39,0.5)] transform hover:-translate-y-1"
              >
                <MessageCircle className="w-6 h-6" />
                Quero orientação no WhatsApp
              </a>
            </div>
            
            <div className="mt-8 flex items-center gap-4 text-sm text-gray-300">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full bg-white/20 border-2 border-brand-primary flex items-center justify-center">
                    <UserCheck className="w-4 h-4 text-white" />
                  </div>
                ))}
              </div>
              <p>Centenas de clientes <strong className="text-white">protegidos e satisfeitos</strong>.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="aspect-[4/5] rounded-t-full bg-brand-secondary/50 border-4 border-brand-accent overflow-hidden relative shadow-2xl">
              {/* Fallback image representing the lawyer. In reality, this should be an actual professional photo of Polyane */}
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800" 
                alt="Dra. Polyane Mirella"
                className="w-full h-full object-cover object-top opacity-90 mix-blend-overlay"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-primary via-transparent to-transparent"></div>
              
              {/* Trust Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl flex items-center gap-4 text-white">
                <ShieldCheck className="w-10 h-10 text-brand-accent flex-shrink-0" />
                <div>
                  <p className="font-semibold">Proteção Garantida</p>
                  <p className="text-sm text-gray-200">Seus direitos levados a sério.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    {
      icon: <Home className="w-8 h-8" />,
      title: "Divórcio e Família",
      bad_emotions: "Conflitos, separação, estresse",
      description: "Proteja o que é mais importante: seus filhos e seu patrimônio. Resolvemos divórcio, pensão alimentícia e guarda de forma justa e sem desgaste desnecessário.",
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Inventário e Herança",
      bad_emotions: "Burocracia, brigas familiares",
      description: "Tenha a tranquilidade que sua família precisa neste momento difícil. Descomplicamos partilhas e inventários judiciais ou extrajudiciais com total agilidade.",
    },
    {
      icon: <AlertCircle className="w-8 h-8" />,
      title: "Problemas com Empresas",
      bad_emotions: "Nome sujo, enganação, prejuízo",
      description: "Nome negativado injustamente? Produto não entregue ou cobranças abusivas? Nós fazemos valer os seus direitos e exigimos a indenização que você merece.",
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: "Imóveis e Contratos",
      bad_emotions: "Insegurança, armadilhas",
      description: "Evite dores de cabeça e prejuízos gigantes. Oferecemos assessoria completa para você comprar, vender, alugar ou assinar contratos com segurança absoluta.",
    }
  ];

  return (
    <section id="atuacao" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-4xl font-bold text-brand-primary mb-4">Como posso te ajudar hoje?</h2>
          <p className="text-lg text-brand-secondary">
            Não enfrente problemas difíceis sozinho(a). A orientação certa transforma angústia em alívio e segurança.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-brand-light p-8 rounded-xl border border-gray-100 hover:shadow-xl hover:border-brand-accent/30 transition-all duration-300 group flex flex-col h-full"
            >
              <div className="w-16 h-16 bg-brand-primary text-brand-accent rounded-2xl flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-brand-primary mb-3 font-display">{service.title}</h3>
              <p className="text-brand-secondary mb-6 flex-grow leading-relaxed">
                {service.description}
              </p>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-brand-accent font-semibold hover:text-brand-primary transition-colors mt-auto"
              >
                Resolver esse problema <ChevronRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="sobre" className="py-24 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Using a sophisticated office setting as placeholder */}
            <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl relative">
              <img 
                src="https://images.unsplash.com/photo-1593115057322-e94b59572847?auto=format&fit=crop&q=80&w=800" 
                alt="Escritório de Advocacia"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-brand-primary/10 mix-blend-multiply"></div>
            </div>
            
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-brand-primary rounded-xl p-6 shadow-xl flex flex-col justify-center text-white hidden md:flex border-4 border-white">
              <span className="font-display text-4xl font-bold text-brand-accent mb-2">100%</span>
              <span className="text-sm font-medium leading-tight">Foco no Direito<br/>das Pessoas</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-4xl font-bold text-brand-primary mb-6">Muito prazer, sou Polyane Mirella.</h2>
            <div className="space-y-6 text-lg text-brand-secondary leading-relaxed">
              <p>
                Sou uma advogada apaixonada por resolver problemas e <strong>trazer paz para a vida das pessoas</strong>. Meu escritório em Birigui-SP é focado em um atendimento próximo, transparente e profundamente humano.
              </p>
              <p>
                Sei que procurar um advogado nem sempre é fácil. Geralmente, acontece em momentos de dor, conflito ou insegurança. Por isso, <strong>meu objetivo é que você se sinta acolhido(a) desde a primeira conversa.</strong>
              </p>
              <p>
                Não falo difícil nem complico as coisas. Traduzo a Justiça para você, luto pelos seus direitos com unhas e dentes, e te acompanho passo a passo, até a solução do seu problema.
              </p>
            </div>
            
            <div className="mt-10">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-brand-primary hover:bg-brand-secondary text-white px-8 py-4 rounded-md font-primary font-semibold text-lg transition-colors shadow-lg shadow-brand-primary/20"
              >
                <Phone className="w-5 h-5 text-brand-accent" />
                Falar com Polyane
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      num: "01",
      title: "Contato Inicial",
      desc: "Você clica no botão abaixo e fala diretamente comigo ou com minha equipe pelo WhatsApp. Simples, rápido e sem burocracia."
    },
    {
      num: "02",
      title: "Análise do seu caso",
      desc: "Vamos agendar uma conversa franca, entender o seu problema a fundo e traçar a melhor estratégia jurídica para te proteger."
    },
    {
      num: "03",
      title: "Ação e Resolução",
      desc: "Eu assumo a responsabilidade. Trabalho incansavelmente enquanto você acompanha tudo com transparência e clareza, até chegarmos à solução."
    }
  ];

  return (
    <section className="py-24 bg-brand-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-4xl font-bold mb-4">Como funciona o atendimento?</h2>
          <p className="text-xl text-gray-300">
            A dor de cabeça acaba aqui. Resolva seu problema em apenas 3 passos simples.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-transparent via-brand-accent/50 to-transparent"></div>

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative relative bg-white/5 p-8 rounded-xl border border-white/10 backdrop-blur-sm z-10"
            >
              <div className="text-brand-accent font-display text-5xl font-bold mb-4 opacity-50 absolute -top-6 -right-2">
                {step.num}
              </div>
              <div className="w-12 h-12 bg-brand-accent rounded-full flex items-center justify-center font-bold text-brand-primary mb-6 shadow-lg shadow-brand-accent/20 border-4 border-brand-primary">
                {step.num}
              </div>
              <h3 className="text-2xl font-bold mb-4 font-display">{step.title}</h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex justify-center items-center gap-2 bg-brand-accent hover:bg-brand-accent-hover text-white px-8 py-4 rounded-md font-semibold text-lg transition-transform transform hover:-translate-y-1 shadow-[0_0_20px_rgba(201,162,39,0.4)]"
          >
            Quero dar o primeiro passo <ChevronRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const testimonials = [
    {
      name: "Maria F.",
      issue: "Caso de Divórcio",
      text: "A Dra. Polyane me ajudou muito no meu divórcio. Eu estava com medo e perdida, mas ela foi incrivelmente humana, acolhedora e ágil. Recomendo de olhos fechados!"
    },
    {
      name: "João Carlos",
      issue: "Negativação Indevida",
      text: "As empresas viviam me cobrando por uma dívida que eu não fiz e sujaram meu nome. A Polyane resolveu o problema muito rápido e ainda consegui uma indenização justa."
    },
    {
      name: "Ana T.",
      issue: "Inventário",
      text: "Fizemos o inventário do meu pai com ela e foi tudo muito tranquilo num momento difícil. Ela explica tudo com paciência, sem aquele juridiquês chato e confuso."
    }
  ];

  return (
    <section id="depoimentos" className="py-24 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-4xl font-bold text-brand-primary mb-4">Quem confiou, recomenda.</h2>
          <p className="text-lg text-brand-secondary">
            Nossa maior conquista é a tranquilidade dos nossos clientes. Veja o que dizem sobre nosso trabalho.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 relative"
            >
              <div className="flex gap-1 text-brand-accent mb-6">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="text-brand-secondary italic mb-8 leading-relaxed text-lg">
                "{t.text}"
              </p>
              <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
                <div>
                  <p className="font-bold text-brand-primary">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.issue}</p>
                </div>
                <ShieldCheck className="w-8 h-8 text-green-500 opacity-20" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTASection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-brand-accent/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-primary/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex justify-center items-center w-16 h-16 bg-red-100 text-red-600 rounded-full mb-8 shadow-sm">
            <AlertCircle className="w-8 h-8" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-brand-primary mb-6">
            Não adie a solução do seu problema.
          </h2>
          <p className="text-xl text-brand-secondary mb-10 max-w-2xl mx-auto leading-relaxed">
            O tempo quase sempre piora a situação e reduz seus direitos. A orientação certa hoje evita graves dores de cabeça amanhã. <strong className="text-brand-primary">Você não precisa enfrentar isso sozinho(a).</strong>
          </p>
          
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-col sm:flex-row justify-center items-center gap-3 bg-whatsapp hover:bg-whatsapp-hover text-white px-10 py-5 rounded-md font-bold text-xl transition-all shadow-[0_10px_20px_rgba(37,211,102,0.3)] hover:shadow-[0_15px_30px_rgba(37,211,102,0.4)] transform hover:-translate-y-1 w-full sm:w-auto"
          >
            <MessageCircle className="w-7 h-7" />
            <span>Falar com a advogada no WhatsApp</span>
          </a>
          <p className="mt-4 text-sm text-gray-500">
            Clique acima e fale diretamente conosco. Tratamento sigiloso e humanizado.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  
  return (
    <footer className="bg-brand-primary border-t border-brand-secondary text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 items-center border-b border-brand-secondary/50 pb-8 mb-8">
          <div className="flex items-center gap-2">
            <Scale className="w-8 h-8 text-brand-accent" />
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl leading-none text-white tracking-wide">
                Polyane Mirella
              </span>
              <span className="text-[10px] uppercase tracking-widest text-brand-accent">
                Advocacia Humanizada
              </span>
            </div>
          </div>
          <div className="md:text-right">
            <p>Atendimento em Birigui e Região (SP)</p>
            <p className="text-white font-medium mt-1">OAB/SP: XX.XXX</p>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; {year} Polyane Mirella Advocacia. Todos os direitos reservados.</p>
          <p className="mt-2 md:mt-0 text-gray-500">
            Este site não representa promessa de resultado. A contratação de serviços depende de análise individual. (Provimento 205/2021 CFOAB).
          </p>
        </div>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  return (
    <motion.a
      initial={{ opacity: 0, scale: 0.5, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ 
        type: "spring",
        stiffness: 260,
        damping: 20,
        delay: 1 
      }}
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-whatsapp hover:bg-whatsapp-hover text-white p-4 rounded-full shadow-2xl hover:shadow-[0_0_30px_rgba(37,211,102,0.5)] transition-all transform hover:-translate-y-2 group"
      aria-label="Falar no WhatsApp"
    >
      <MessageCircle className="w-8 h-8" />
      <span className="absolute -top-10 -left-16 bg-white text-gray-800 text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Precisa de ajuda?
        {/* Little triangle arrow at the bottom */}
        <span className="absolute -bottom-1 right-12 w-2 h-2 bg-white transform rotate-45"></span>
      </span>
    </motion.a>
  );
}

