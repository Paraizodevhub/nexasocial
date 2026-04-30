import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  MessageSquare, 
  Zap, 
  BarChart3, 
  Users, 
  Clock, 
  CheckCircle2, 
  Menu, 
  X,
  Plus,
  Minus
} from 'lucide-react';

// --- Components ---

const WHATSAPP_LINK = "https://wa.me/5521988513018";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-brand-black/60 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-brand-accent rounded-lg flex items-center justify-center shadow-lg shadow-brand-accent/20">
            <span className="text-white font-bold text-xl font-display">N</span>
          </div>
          <span className="text-xl font-bold font-display tracking-tight text-white">NEXA</span>
        </div>

        <div className="hidden md:flex items-center gap-10 text-sm font-medium text-brand-gray">
          <a href="#solucao" className="hover:text-white transition-colors">Solução</a>
          <a href="#como-funciona" className="hover:text-white transition-colors">Como Funciona</a>
          <a href="#resultados" className="hover:text-white transition-colors">Resultados</a>
          <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
        </div>

        <div className="hidden md:block">
          <a 
            href={WHATSAPP_LINK} 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-white text-brand-black px-6 py-2.5 rounded-full text-sm font-bold hover:bg-brand-accent hover:text-white transition-all active:scale-95 shadow-xl shadow-white/5"
          >
            Agendar Diagnóstico
          </a>
        </div>

        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 right-0 bg-brand-deep-blue border-b border-white/5 p-8 flex flex-col gap-8 md:hidden shadow-2xl"
          >
            <a href="#solucao" className="text-xl font-medium text-white" onClick={() => setMobileMenuOpen(false)}>Solução</a>
            <a href="#como-funciona" className="text-xl font-medium text-white" onClick={() => setMobileMenuOpen(false)}>Como Funciona</a>
            <a href="#resultados" className="text-xl font-medium text-white" onClick={() => setMobileMenuOpen(false)}>Resultados</a>
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-brand-accent text-white py-5 rounded-2xl font-bold text-center"
            >
              Agendar Diagnóstico Gratuito
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-premium-gradient">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand-accent/10 blur-[160px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-royal/20 blur-[120px] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-accent/10 rounded-full text-[10px] font-bold tracking-[0.2em] text-brand-accent mb-10 border border-brand-accent/20"
          >
            <Zap className="w-3 h-3 fill-brand-accent" />
            INTELIGÊNCIA SILENCIOSA
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-8xl font-display font-bold tracking-tight text-white leading-[1.05] mb-10 text-balance"
          >
            Transforme seu WhatsApp em uma máquina de <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-blue-300">vendas real</span>.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-2xl text-brand-gray max-w-2xl mb-14 leading-relaxed font-medium"
          >
            Agentes de IA personalizados que respondem, qualificam e vendem por você 24 horas por dia.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center gap-3 bg-white text-brand-black px-12 py-5 rounded-2xl font-bold text-lg hover:bg-brand-accent hover:text-white transition-all duration-500 active:scale-95 shadow-2xl shadow-brand-accent/20"
            >
              Agendar Diagnóstico Gratuito
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 60, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
            className="mt-28 relative w-full group"
          >
            <div className="absolute inset-0 bg-brand-accent/20 blur-[120px] scale-90 -z-10 group-hover:scale-100 transition-transform duration-1000"></div>
            <div className="w-full aspect-[21/9] rounded-[40px] p-1 bg-gradient-to-b from-white/10 to-transparent">
              <div className="w-full h-full rounded-[38px] bg-brand-deep-blue overflow-hidden relative border border-white/5 shadow-inner">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-screen"></div>
                
                <div className="absolute inset-0 flex items-center justify-center gap-6 p-8">
                   <div className="hidden md:flex flex-col gap-4 w-1/3">
                      <div className="bg-glass p-5 rounded-2xl animate-pulse">
                        <div className="h-2 w-20 bg-white/20 rounded mb-3"></div>
                        <div className="h-2 w-full bg-white/10 rounded"></div>
                      </div>
                      <div className="bg-glass p-5 rounded-2xl delay-75 animate-pulse">
                        <div className="h-2 w-24 bg-white/20 rounded mb-3"></div>
                        <div className="h-2 w-3/4 bg-white/10 rounded"></div>
                      </div>
                   </div>
                   <div className="bg-glass p-8 rounded-3xl flex-1 max-w-xl shadow-2xl border-white/10">
                      <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-12 rounded-2xl bg-brand-accent flex items-center justify-center text-white">
                          <MessageSquare className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="text-white font-bold text-lg">Lead Detectado</p>
                          <p className="text-brand-gray text-xs font-medium uppercase tracking-widest">Inteligência Nexa</p>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="h-2 bg-brand-accent/40 rounded-full w-full"></div>
                        <div className="h-2 bg-white/5 rounded-full w-4/5"></div>
                        <div className="h-2 bg-white/5 rounded-full w-3/4"></div>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ProblemSection = () => {
  return (
    <section className="py-24 md:py-48 bg-brand-black text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-medium leading-[1.1] mb-12 text-balance lg:pr-10">
              A verdade é simples: <br/>
              <span className="text-brand-gray">cada minuto sem resposta é uma venda que deixou de existir.</span>
            </h2>
            <div className="space-y-4">
              {[
                "Os leads esfriam em minutos.",
                "Sua equipe fica sobrecarregada.",
                "Automações comuns parecem robôs."
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-6 p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-white/20 transition-all duration-500">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-accent"></div>
                  <p className="text-xl font-medium opacity-80">{text}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <div className="relative group">
            <div className="absolute -inset-4 bg-brand-accent/20 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
            <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000 border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2670&auto=format&fit=crop" 
                alt="Digital landscape"
                className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const MetricCard = ({ label, value, trend }: { label: string; value: string; trend: string }) => (
  <div className="bg-glass p-8 rounded-3xl">
    <p className="text-brand-gray text-[10px] font-bold uppercase tracking-[0.2em] mb-2">{label}</p>
    <p className="text-4xl font-display font-bold text-white mb-2">{value}</p>
    <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold">
      <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
      {trend}
    </div>
  </div>
);

const PerformanceDashboard = () => (
  <div className="relative w-full max-w-xl mx-auto flex flex-col gap-6">
    <div className="grid grid-cols-2 gap-6">
       <MetricCard label="Lead Conv." value="+42%" trend="Taxa de conversão" />
       <MetricCard label="T. Resposta" value="1.8s" trend="Tempo médio" />
    </div>
    <div className="bg-glass p-10 rounded-[40px] border-white/5 relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/10 to-transparent pointer-events-none"></div>
      <div className="relative z-10">
        <div className="flex justify-between items-center mb-10">
          <h4 className="text-white font-bold tracking-tight">Performance em Escala</h4>
          <span className="text-[10px] font-bold text-brand-accent tracking-widest uppercase">Métrica Semanal</span>
        </div>
        <div className="flex items-end gap-3 h-40">
          {[40, 70, 55, 95, 65, 88, 100].map((h, i) => (
            <motion.div 
              key={i}
              initial={{ height: 0, opacity: 0 }}
              whileInView={{ height: `${h}%`, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 1, ease: "easeOut" }}
              className="flex-1 bg-gradient-to-t from-brand-accent to-blue-400 rounded-lg hover:from-white hover:to-white transition-all duration-500 cursor-help"
            />
          ))}
        </div>
        <div className="flex justify-between mt-6 text-[9px] font-bold text-brand-gray tracking-widest uppercase">
          <span>SEG</span>
          <span>TER</span>
          <span>QUA</span>
          <span>QUI</span>
          <span>SEX</span>
          <span>SÁB</span>
          <span>DOM</span>
        </div>
      </div>
    </div>
  </div>
);

const Solutions = () => {
  return (
    <section id="solucao" className="py-24 md:py-48 bg-brand-deep-blue relative">
       <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.05),transparent)] pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <h2 className="text-4xl md:text-7xl font-display font-bold mb-8 tracking-tight text-white">Escala sem ruído.</h2>
          <p className="text-xl md:text-2xl text-brand-gray leading-relaxed font-medium">
            Agentes projetados para manter a elegância do seu atendimento enquanto multiplicam sua capacidade produtiva.
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Resposta Instantânea", desc: "Dê adeus ao tempo de espera. Engajamento em milissegundos.", icon: Zap },
            { title: "Qualificação de Elite", desc: "Filtre leads de alto valor automaticamente antes do humano atuar.", icon: Users },
            { title: "Agendamento Fluido", desc: "Marque horários sem fricção, direto na agenda do seu time comercial.", icon: Clock },
            { title: "Integração Profunda", desc: "Conecta-se nativamente ao seu CRM, ERP e ferramentas de gestão.", icon: BarChart3 },
            { title: "Funis Dinâmicos", desc: "Mova oportunidades do topo para o fechamento de forma autônoma.", icon: CheckCircle2 },
            { title: "Presença Infinita", desc: "Sua empresa nunca dorme. Atendimento premium 24 horas por dia.", icon: MessageSquare }
          ].map((item, i) => (
            <motion.div 
               key={i}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="group p-10 rounded-[32px] bg-white/5 border border-white/5 hover:border-brand-accent/40 transition-all duration-700 hover:shadow-3xl hover:shadow-brand-accent/5"
            >
              <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                <item.icon className="w-7 h-7 text-brand-accent" />
              </div>
              <h3 className="text-2xl font-bold font-display mb-4 text-white tracking-tight">{item.title}</h3>
              <p className="text-brand-gray text-base leading-relaxed font-medium opacity-70 group-hover:opacity-100 transition-opacity">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Steps = () => {
  const steps = [
    { title: "Diagnóstico", desc: "Análise profunda da sua operação e gaps comerciais." },
    { title: "Arquitetura", desc: "Desenho da inteligência e fluxos de automação." },
    { title: "Execução", desc: "Integração do agente aos seus sistemas reais." },
    { title: "Escala", desc: "Monitoramento e refinamento para máxima performance." },
  ];

  return (
    <section id="como-funciona" className="py-24 md:py-48 bg-brand-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-28">
          <h2 className="text-4xl md:text-7xl font-display font-bold mb-10 tracking-tight text-white">Como Funciona</h2>
          <p className="text-xl text-brand-gray font-medium">Um caminho claro para a sofisticação tecnológica da sua empresa.</p>
        </div>
        <div className="grid md:grid-cols-4 gap-12">
          {steps.map((s, i) => (
            <div key={i} className="group cursor-default">
              <div className="text-5xl font-display font-bold text-brand-accent/10 mb-8 group-hover:text-brand-accent transition-colors duration-500 tracking-tighter">0{i + 1}</div>
              <h3 className="text-2xl font-bold mb-5 font-display text-white tracking-tight">{s.title}</h3>
              <p className="text-lg text-brand-gray leading-relaxed opacity-60 group-hover:opacity-100 transition-opacity font-medium">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQItem = ({ question, answer }: any) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/5 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-8 flex items-center justify-between text-left hover:text-brand-accent transition-colors outline-none group"
      >
        <span className="text-xl font-bold tracking-tight">{question}</span>
        <div className={`w-10 h-10 rounded-full border border-white/10 flex items-center justify-center transition-all ${isOpen ? 'bg-brand-accent border-brand-accent' : 'group-hover:border-white/30'}`}>
          {isOpen ? <Minus className="w-5 h-5 text-white" /> : <Plus className="w-5 h-5 text-white" />}
        </div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <div className="pb-8 text-brand-gray text-lg font-medium leading-relaxed max-w-3xl">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const faqs = [
    { question: "A IA funciona para qualquer tipo de empresa?", answer: "Sim. A Nexa cria agentes personalizados para diferentes operações, modelos comerciais e volumes de atendimento." },
    { question: "O atendimento fica com aparência robótica?", answer: "Não. Os agentes são configurados para manter uma comunicação natural, profissional e alinhada ao seu negócio." },
    { question: "Preciso trocar minhas ferramentas atuais?", answer: "Não necessariamente. A Nexa pode integrar os agentes aos sistemas e ferramentas que sua empresa já utiliza." },
  ];

  return (
    <section id="faq" className="py-24 md:py-48 bg-brand-deep-blue">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl md:text-7xl font-display font-bold mb-20 text-center tracking-tight text-white">FAQ</h2>
        <div className="bg-white/5 rounded-[40px] p-8 md:p-14 border border-white/5 shadow-3xl">
          {faqs.map((f, i) => <FAQItem key={i} {...f} />)}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 bg-brand-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex items-center gap-3">
             <div className="w-9 h-9 bg-brand-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl font-display">N</span>
            </div>
            <span className="text-xl font-bold font-display tracking-tight text-white">NEXA</span>
          </div>
          <div className="flex gap-10 text-sm font-bold text-brand-gray tracking-widest uppercase">
            <a href="#" className="hover:text-white transition-colors">Termos</a>
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="text-brand-accent hover:text-white transition-colors">WhatsApp</a>
          </div>
          <p className="text-sm font-medium text-brand-gray opacity-50">© 2026 Nexa Intelligence. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

const FinalCTA = () => {
  return (
    <section className="py-24 md:py-48 relative overflow-hidden bg-brand-black">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-brand-accent/10 blur-[160px] rounded-full pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center">
          <h2 className="text-4xl md:text-8xl text-white font-display font-bold mb-12 text-balance leading-[1.05] tracking-tight">
            Pronto para o futuro do <span className="italic text-brand-accent">seu negócio</span>?
          </h2>
          <div className="flex flex-col items-center gap-10">
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white text-brand-black px-14 py-7 rounded-[32px] font-bold text-2xl hover:bg-brand-accent hover:text-white transition-all duration-500 active:scale-95 shadow-3xl shadow-brand-accent/20 flex items-center gap-4"
            >
              Quero uma Demonstração Personalizada
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </a>
            <p className="text-brand-gray text-lg font-medium opacity-60">Sem compromisso. Resultados visíveis em poucos dias.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="font-sans selection:bg-brand-accent/30 selection:text-white">
      <Navbar />
      <Hero />
      <ProblemSection />
      
      <section id="resultados" className="py-24 md:py-48 bg-brand-black overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-brand-accent/5 blur-[120px] rounded-full"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div>
              <h2 className="text-4xl md:text-7xl font-display font-bold mb-10 text-white tracking-tight leading-[1.1]">Desempenho além do esperado.</h2>
              <div className="grid gap-4">
                {[
                  "Atendimento 24/7 sem interrupções",
                  "Qualificação instantânea de leads",
                  "Redução de 90% em tarefas repetitivas",
                  "Crescimento de escala sem equipe extra",
                  "Interface profissional e amigável",
                  "Conversões de alta velocidade"
                ].map((item, i) => (
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    key={i} 
                    className="flex items-center gap-5 py-5 px-8 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 transition-colors"
                  >
                    <CheckCircle2 className="w-6 h-6 text-brand-accent" />
                    <span className="font-bold text-white text-lg tracking-tight">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            <PerformanceDashboard />
          </div>
        </div>
      </section>

      <Solutions />
      <Steps />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}
