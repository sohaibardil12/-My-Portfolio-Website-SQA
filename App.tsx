
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { 
  Linkedin, Mail, Phone, ArrowRight, Terminal, Bug, CheckCircle2, 
  Menu, X, Briefcase, Award, CircleDot, Fingerprint, ChevronRight, 
  User, Target, Sparkles, Zap, Quote, MapPin, Languages, Code2, 
  Activity, FileSearch, Globe, Layers, Cpu, MonitorCheck, ShieldCheck,
  Clock, History, Database, HardDrive
} from 'lucide-react';
import { SKILLS, PROJECTS, EXPERIENCE, CERTIFICATIONS } from './constants';

const RevealText = ({ children }: { children?: React.ReactNode }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  return (
    <div ref={ref} className="overflow-hidden">
      <motion.div
        initial={{ y: "100%" }}
        animate={isInView ? { y: 0 } : { y: "100%" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
};

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { scrollYProgress } = useScroll();
  
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100, damping: 30, restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -40% 0px' }
    );

    ['home', 'about', 'arsenal', 'reports', 'timeline'].forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: id === 'home' ? 0 : offsetPosition, behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const navLinks = [
    { name: 'About', id: 'about' },
    { name: 'Arsenal', id: 'arsenal' },
    { name: 'Reports', id: 'reports' },
    { name: 'Timeline', id: 'timeline' },
  ];

  return (
    <div className="relative min-h-screen">
      
      {/* Scroll Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-blue-600 z-[110] origin-left" style={{ scaleX }} />

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-[100] px-6 transition-all duration-700 ${scrolled ? 'py-4' : 'py-8'}`}>
        <div className={`max-w-6xl mx-auto flex justify-between items-center glass-card rounded-[2rem] px-8 py-3 ring-1 ring-inset ring-white/20 transition-all duration-500 ${scrolled ? 'shadow-2xl bg-white/90 scale-[0.98]' : 'bg-white/40'}`}>
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4 cursor-pointer group"
            onClick={() => scrollToSection('home')}
          >
            <div className="w-10 h-10 bg-[#0f172a] rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-6 transition-transform duration-500">
              <Fingerprint className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-sm tracking-tight text-[#0f172a] leading-none">ARDIL.</span>
              <span className="text-[9px] font-black text-blue-600 uppercase tracking-widest mt-1 opacity-70">QA Lead</span>
            </div>
          </motion.div>
          
          <div className="hidden md:flex gap-1 text-[11px] font-black uppercase tracking-widest text-slate-400">
            {navLinks.map((link) => (
              <button 
                key={link.id} 
                onClick={() => scrollToSection(link.id)}
                className={`px-5 py-2 rounded-full transition-all flex items-center gap-2 group relative overflow-hidden ${activeSection === link.id ? 'text-blue-600' : 'hover:text-[#0f172a]'}`}
              >
                {activeSection === link.id && (
                  <motion.span layoutId="navBG" className="absolute inset-0 bg-blue-50 rounded-full -z-10 ring-1 ring-inset ring-blue-100" />
                )}
                <span className={`w-1.5 h-1.5 rounded-full bg-blue-600 transition-transform ${activeSection === link.id ? 'scale-100' : 'scale-0'}`}></span>
                {link.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex gap-2">
               <a href="https://linkedin.com/in/muhammad-sohaib-ardil-68447b277/" target="_blank" className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-900/5 text-slate-500 hover:text-white hover:bg-[#1e293b] transition-all">
                <Linkedin size={18} />
              </a>
              <a href="mailto:msohaibardil678@gmail.com" className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-900/5 text-slate-500 hover:text-white hover:bg-[#1e293b] transition-all">
                <Mail size={18} />
              </a>
            </div>
            <button className="md:hidden p-2.5 bg-white shadow-sm rounded-xl ring-1 ring-slate-100" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={20}/> : <Menu size={20}/>}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed inset-x-6 top-24 z-[99] md:hidden"
          >
            <div className="glass-card rounded-[2.5rem] p-6 shadow-2xl bg-white/95 ring-1 ring-black/5">
              <div className="flex flex-col gap-2">
                {navLinks.map((item) => (
                  <button 
                    key={item.id} 
                    onClick={() => scrollToSection(item.id)}
                    className={`flex justify-between items-center p-5 rounded-[1.5rem] transition-all ${activeSection === item.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' : 'hover:bg-slate-50 text-slate-600'}`}
                  >
                    <span className="font-bold text-sm uppercase tracking-widest">{item.name}</span>
                    <ChevronRight size={18} />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6 overflow-hidden">
        <div className="max-w-6xl w-full text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-white ring-1 ring-slate-200 shadow-sm text-[10px] font-black uppercase tracking-[0.4em] mb-12">
              <CircleDot className="w-3.5 h-3.5 text-blue-500" /> Engineering Reliability
            </div>
            
            <h1 className="text-8xl md:text-[12rem] font-black tracking-tighter text-[#0f172a] mb-12 leading-[0.75] drop-shadow-sm">
              <RevealText>ZERO.</RevealText>
              <RevealText><span className="text-blue-600 italic">BUGS.</span></RevealText>
            </h1>
            
            <p className="text-slate-500 text-lg md:text-2xl max-w-3xl mx-auto leading-relaxed mb-16 font-medium">
              Lead Software Quality Assurance Engineer at <span className="text-[#0f172a] font-bold">Phi Horizon</span>. I build bulletproof validation systems for high-performance apps.
            </p>

            <div className="flex flex-wrap justify-center gap-6">
              <button 
                onClick={() => scrollToSection('about')}
                className="group relative px-12 py-5 bg-[#0f172a] text-white rounded-[1.5rem] font-black text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-2xl flex items-center gap-3 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative">Explore Profile</span> 
                <ArrowRight size={16} className="relative" />
              </button>
              <button 
                onClick={() => scrollToSection('reports')}
                className="px-12 py-5 bg-white ring-1 ring-slate-200 text-[#0f172a] rounded-[1.5rem] font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-all"
              >
                Case Studies
              </button>
            </div>
          </motion.div>
        </div>

        {/* Ambient Visuals */}
        <div className="absolute inset-0 pointer-events-none -z-10">
          <motion.div 
            animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            className="absolute top-1/4 -left-20 w-[40rem] h-[40rem] bg-blue-500/10 rounded-full blur-[120px]" 
          />
          <motion.div 
            animate={{ x: [0, -40, 0], y: [0, 60, 0] }}
            transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
            className="absolute bottom-1/4 -right-20 w-[40rem] h-[40rem] bg-indigo-500/10 rounded-full blur-[120px]" 
          />
        </div>
      </section>

      {/* About Section - Bento Grid Layout */}
      <section id="about" className="py-32 px-6 scroll-mt-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 grid-rows-1 gap-8">
            {/* Large Intro Card */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-8 bg-white rounded-[3.5rem] p-12 md:p-16 ring-1 ring-slate-200 relative overflow-hidden group shadow-sm"
            >
              <div className="absolute top-0 right-0 p-12 text-slate-100 group-hover:text-blue-500/10 transition-colors duration-700">
                <Fingerprint size={160} />
              </div>
              <div className="relative z-10">
                <span className="text-blue-600 font-black text-xs uppercase tracking-[0.5em] mb-6 block">01 // IDENTITY</span>
                <h2 className="text-6xl md:text-8xl font-black text-[#0f172a] tracking-tighter mb-10 leading-none uppercase">
                  SOHAIB <br/><span className="text-blue-600 italic">ARDIL</span>
                </h2>
                <div className="space-y-6 text-xl text-slate-500 font-medium leading-relaxed max-w-2xl">
                  <p>
                    I am a Peshawar-based <span className="text-[#0f172a] font-bold">SQA Lead Engineer</span>. My career is built on the philosophy that quality isn't just about finding bugs—it's about engineering trust.
                  </p>
                  <p>
                    Currently leading at <strong>Phi Horizon</strong>, I specialize in <span className="text-blue-600">Automation Architecture</span>, transforming manual validation bottlenecks into streamlined, automated CI/CD pipelines with over <span className="text-[#0f172a] font-bold">4 years of precision experience</span>.
                  </p>
                </div>
                <div className="mt-12 flex flex-wrap gap-4">
                  <div className="px-6 py-4 bg-slate-50 rounded-2xl flex items-center gap-4 ring-1 ring-slate-100">
                    <MapPin className="text-blue-600" size={20} />
                    <span className="text-sm font-bold uppercase tracking-tight text-[#1e293b]">Peshawar, PK</span>
                  </div>
                  <div className="px-6 py-4 bg-slate-50 rounded-2xl flex items-center gap-4 ring-1 ring-slate-100">
                    <Languages className="text-emerald-600" size={20} />
                    <span className="text-sm font-bold uppercase tracking-tight text-[#1e293b]">English / Urdu / Pashto</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Vertical Stats Card */}
            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-4 flex flex-col gap-8"
            >
              <div className="flex-1 bg-blue-600 rounded-[3.5rem] p-10 text-white relative overflow-hidden group shadow-2xl shadow-blue-500/20">
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <Zap size={24} />
                  </div>
                  <div>
                    <span className="block text-7xl font-black mb-2 tracking-tighter">4Y+</span>
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] opacity-60">Industry Impact</span>
                  </div>
                </div>
                <div className="absolute -bottom-10 -right-10 text-white/10 group-hover:scale-150 transition-transform duration-1000">
                  <Activity size={200} />
                </div>
              </div>

              <div className="bg-[#1e293b] rounded-[3.5rem] p-10 text-white flex flex-col justify-between shadow-xl">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] mb-6 block opacity-50">Core Philosophy</span>
                <p className="text-2xl font-black tracking-tight leading-tight">
                  "Engineering software resilience, ensuring every release is perfect."
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Arsenal Section */}
      <section id="arsenal" className="py-32 px-6 scroll-mt-32 bg-slate-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center mb-24 text-center">
            <span className="text-blue-600 font-black text-xs uppercase tracking-[0.5em] mb-6 block">02 // TECHNOLOGIES</span>
            <h2 className="text-5xl md:text-8xl font-black tracking-tighter text-[#0f172a] uppercase leading-none">THE <span className="text-blue-600 italic">STACK</span></h2>
            <div className="w-24 h-2 bg-blue-600 rounded-full mt-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILLS.map((skill, idx) => {
              const icons = [<Code2 />, <User />, <Cpu />, <Activity />, <MonitorCheck />, <Globe />];
              return (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="group bg-white rounded-[3rem] p-10 ring-1 ring-slate-200 hover:ring-blue-200 hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-500"
                >
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-[#0f172a] mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-sm ring-1 ring-slate-100">
                    {React.cloneElement(icons[idx % icons.length] as React.ReactElement, { size: 24 })}
                  </div>
                  <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">{skill.category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <span key={item} className="px-4 py-2 bg-slate-50 text-slate-700 rounded-xl text-[10px] font-black uppercase tracking-widest ring-1 ring-slate-100 group-hover:bg-blue-50 group-hover:ring-blue-100 transition-all">
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reports (Projects) */}
      <section id="reports" className="py-32 px-6 scroll-mt-32">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-10">
            <div>
              <span className="text-blue-600 font-black text-xs uppercase tracking-[0.5em] mb-6 block">03 // FIELD LOGS</span>
              <h2 className="text-6xl md:text-8xl font-black tracking-tighter text-[#0f172a] uppercase leading-none">QUALITY <br/><span className="text-blue-600 italic">REPORTS</span></h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-12">
            {PROJECTS.map((project, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-[4rem] p-12 lg:p-20 flex flex-col lg:flex-row gap-16 group relative overflow-hidden ring-1 ring-slate-200 hover:ring-blue-600/20 transition-all duration-700 shadow-sm hover:shadow-3xl"
              >
                <div className="lg:w-2/5 flex flex-col justify-between relative z-10">
                  <div>
                    <div className="flex items-center gap-3 text-emerald-600 text-[10px] font-black uppercase tracking-widest mb-10">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_15px_#10b981]"></span>
                      Stable Deployment
                    </div>
                    <h3 className="text-4xl md:text-6xl font-black text-[#0f172a] mb-8 leading-tight group-hover:text-blue-600 transition-colors">
                      {project.name}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {project.tools.map(tool => (
                      <span key={tool} className="text-[9px] font-black px-4 py-2 bg-[#0f172a] text-white rounded-xl uppercase tracking-[0.2em] shadow-lg group-hover:bg-blue-600 transition-colors">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="lg:w-3/5 space-y-4 relative z-10">
                  {project.responsibilities.map((resp, i) => (
                    <div key={i} className="flex gap-6 p-6 bg-slate-50 rounded-[2.5rem] border border-transparent group-hover:bg-blue-50 transition-all duration-500">
                      <div className="w-10 h-10 rounded-2xl bg-white text-blue-600 flex items-center justify-center flex-shrink-0 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <CheckCircle2 size={18} />
                      </div>
                      <p className="text-slate-600 text-base leading-relaxed font-bold group-hover:text-[#1e293b] transition-colors">
                        {resp}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="absolute -bottom-10 -right-10 opacity-[0.02] group-hover:opacity-[0.06] transition-all duration-1000 pointer-events-none">
                  <span className="text-[300px] font-black text-[#0f172a] leading-none uppercase">Report</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section - Light Theme Audit Log */}
      <section id="timeline" className="py-32 px-6 scroll-mt-32 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center mb-32 text-center">
            <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-blue-600/5 border border-blue-600/10 text-[11px] font-black uppercase tracking-[0.5em] text-blue-600 mb-8">
              <History size={16} /> Chronological Audit
            </div>
            <h2 className="text-6xl md:text-9xl font-black tracking-tighter uppercase leading-[0.8] text-[#0f172a]">System <span className="text-blue-600 italic">History</span></h2>
            <p className="text-slate-500 mt-10 max-w-xl font-medium">Tracing the deployment milestones and architectural evolutions over 4+ years of professional engineering.</p>
          </div>

          <div className="grid lg:grid-cols-12 gap-16 relative">
            {/* Main Log Stream */}
            <div className="lg:col-span-8 relative">
              {/* Central Pulse Line */}
              <div className="absolute left-0 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-200/0 via-blue-400/50 to-blue-200/0 hidden lg:block">
                <motion.div 
                  animate={{ top: ["0%", "100%"] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                  className="absolute w-1 h-20 bg-blue-500 blur-sm -left-[1.5px]"
                />
              </div>

              <div className="space-y-24">
                {EXPERIENCE.map((exp, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={`relative flex flex-col ${idx % 2 === 0 ? 'lg:items-end' : 'lg:items-start'} group`}
                  >
                    {/* Timestamp Badge */}
                    <div className={`flex items-center gap-3 mb-8 lg:absolute lg:top-0 ${idx % 2 === 0 ? 'lg:-right-16 lg:translate-x-full' : 'lg:-left-16 lg:-translate-x-full'}`}>
                      <div className="w-12 h-12 bg-white rounded-xl border border-slate-200 flex items-center justify-center text-blue-600 shadow-sm">
                        <Clock size={20} />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-mono text-[10px] text-blue-600/60 uppercase tracking-widest">Execution Period</span>
                        <span className="font-black text-xs uppercase tracking-widest text-[#0f172a]">{exp.period}</span>
                      </div>
                    </div>

                    <div className={`w-full lg:w-[45%] bg-white border border-slate-200 rounded-[3rem] p-10 lg:p-12 hover:border-blue-400/50 transition-all duration-700 group hover:shadow-[0_20px_60px_-15px_rgba(59,130,246,0.1)] shadow-sm`}>
                      <div className="flex items-center gap-4 mb-8">
                        <div className="px-4 py-1.5 bg-emerald-50 border border-emerald-100 text-emerald-600 text-[9px] font-black uppercase tracking-widest rounded-full">
                          [ STATUS: PASS ]
                        </div>
                        <div className="h-px flex-1 bg-slate-100" />
                      </div>

                      <h3 className="text-3xl font-black mb-2 text-[#0f172a] group-hover:text-blue-600 transition-colors tracking-tight">{exp.role}</h3>
                      <p className="font-mono text-blue-600 text-xs mb-10 uppercase tracking-widest flex items-center gap-2">
                        <Database size={14} /> {exp.company}
                      </p>

                      <div className="space-y-4">
                        {exp.highlights.map((h, i) => (
                          <div key={i} className="flex gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100 group-hover:bg-blue-50 transition-all">
                            <Terminal className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                            <p className="text-sm font-bold text-slate-600 leading-relaxed group-hover:text-slate-900">{h}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Certification Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-40 space-y-8">
                <div className="p-10 bg-blue-600 rounded-[3rem] shadow-2xl shadow-blue-500/20 relative overflow-hidden group">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                    className="absolute -top-10 -right-10 opacity-10"
                  >
                    <Award size={200} />
                  </motion.div>
                  <div className="relative z-10 text-white">
                    <Award className="mb-6" size={32} />
                    <h3 className="text-2xl font-black mb-2 uppercase tracking-tight">Verified Skills</h3>
                    <p className="text-blue-100/60 text-sm font-medium">Industry standard certifications validating architectural excellence.</p>
                  </div>
                </div>

                <div className="grid gap-4">
                  {CERTIFICATIONS.map((cert, idx) => (
                    <motion.div 
                      key={idx}
                      whileHover={{ x: 10 }}
                      className="p-8 bg-white border border-slate-200 rounded-[2.5rem] flex items-center gap-6 group hover:border-blue-200 hover:bg-blue-50/30 transition-all shadow-sm"
                    >
                      <div className="w-14 h-14 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                        <ShieldCheck size={24} />
                      </div>
                      <div>
                        <h4 className="font-black text-sm uppercase tracking-tight mb-1 text-[#0f172a]">{cert.name}</h4>
                        <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500 uppercase">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> {cert.issuer}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="p-10 bg-white/50 border border-dashed border-slate-300 rounded-[3rem] flex flex-col items-center text-center">
                  <HardDrive className="text-slate-400 mb-6" size={40} />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">More updates processing...</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Redesigned Call to Action Section - Clean Light UI */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden bg-white border border-slate-200 rounded-[4rem] p-12 md:p-24 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.08)] group"
          >
            {/* Subtle Morphing Background Glows */}
            <motion.div 
              animate={{ x: [0, 100, 0], y: [0, -50, 0], scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
              className="absolute top-0 right-0 w-[50rem] h-[50rem] bg-blue-100/50 rounded-full blur-[140px] -z-10"
            />
            <motion.div 
              animate={{ x: [0, -80, 0], y: [0, 100, 0], scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
              className="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-indigo-50/40 rounded-full blur-[120px] -z-10"
            />

            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
              <div className="flex-1 text-center lg:text-left">
                <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-blue-600/5 border border-blue-600/10 text-[11px] font-black uppercase tracking-[0.5em] text-blue-600 mb-10">
                  <ShieldCheck size={16} /> Precision Audit Ready
                </div>
                <h2 className="text-6xl md:text-9xl font-black text-[#0f172a] tracking-tighter leading-[0.8] mb-12 uppercase">
                  READY TO <br/><span className="text-blue-600 italic">VALIDATE?</span>
                </h2>
                <p className="text-slate-500 text-xl font-medium leading-relaxed mb-12 max-w-2xl mx-auto lg:mx-0">
                  Don't leave your deployment to chance. Secure your software lifecycle with data-driven SQA strategy and high-fidelity automation.
                </p>
                <div className="flex flex-wrap gap-5 justify-center lg:justify-start">
                  <a href="mailto:msohaibardil678@gmail.com" className="group relative px-14 py-7 bg-blue-600 text-white rounded-[2rem] font-black text-sm uppercase tracking-widest hover:scale-105 transition-all shadow-2xl shadow-blue-500/40 flex items-center justify-center gap-4 overflow-hidden">
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
                    <Mail size={20} /> Secure Consultation
                  </a>
                  <a href="tel:+923329417429" className="px-14 py-7 bg-slate-50 text-[#0f172a] rounded-[2rem] font-black text-sm uppercase tracking-widest hover:bg-slate-100 transition-all border border-slate-200 flex items-center justify-center gap-4">
                    <Phone size={20} /> Direct Call
                  </a>
                </div>
              </div>

              <div className="lg:w-[420px] grid grid-cols-1 gap-5">
                {[
                  { icon: <Target className="text-blue-600" />, title: "Precision Audits", desc: "Architecture-first bottleneck analysis." },
                  { icon: <Globe className="text-emerald-600" />, title: "Global Delivery", desc: "4 Years of cross-border SQA leadership." },
                  { icon: <Zap className="text-amber-600" />, title: "Rapid Automation", desc: "CI/CD ready regression architecture." }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ x: 10, background: "rgba(255,255,255,0.8)" }}
                    className="p-8 bg-slate-50/50 rounded-[2.5rem] border border-slate-100 backdrop-blur-sm transition-all shadow-sm"
                  >
                    <div className="flex items-center gap-5 mb-3">
                      <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center border border-slate-200 shadow-md">
                        {item.icon}
                      </div>
                      <h4 className="text-lg font-black text-[#0f172a]">{item.title}</h4>
                    </div>
                    <p className="text-sm font-bold text-slate-500 leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Premium Footer - Light Modern Palette */}
      <footer className="py-24 px-6 bg-slate-50 text-[#0f172a] rounded-t-[5rem] relative overflow-hidden border-t border-slate-200">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-24">
            <div className="max-w-2xl">
              <span className="text-blue-600 font-black text-[12px] uppercase tracking-[1em] mb-12 block">Engineering Software Perfection</span>
              <h2 className="text-8xl md:text-[11rem] font-black tracking-tighter leading-none mb-14 text-[#0f172a]">
                LET'S <br/><span className="text-blue-600 italic">CONNECT.</span>
              </h2>
              <div className="p-8 bg-white rounded-[3rem] border border-slate-200 shadow-sm max-w-md">
                 <p className="text-slate-500 font-bold italic leading-relaxed">
                   "Precision in SQA is the bridge between a startup and an enterprise-grade product. Let's build that bridge today."
                 </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 w-full lg:w-96">
              <a href="https://linkedin.com/in/muhammad-sohaib-ardil-68447b277/" target="_blank" className="p-12 bg-white rounded-[3.5rem] hover:bg-blue-600 hover:text-white transition-all duration-700 flex flex-col items-center group border border-slate-200 shadow-sm">
                <Linkedin size={48} className="mb-8 group-hover:scale-110 transition-transform duration-500" />
                <span className="text-[12px] font-black uppercase tracking-[0.4em] opacity-60 text-center group-hover:opacity-100 transition-opacity">LinkedIn Professional Network</span>
              </a>
              <div className="p-12 bg-white rounded-[3.5rem] border border-slate-200 flex flex-col items-center text-center shadow-sm">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 ring-1 ring-slate-200">
                  <Globe size={32} className="text-blue-600" />
                </div>
                <span className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400">Available for Global Remote Roles <br/> & High-Scale Audits</span>
              </div>
            </div>
          </div>

          <div className="mt-40 pt-16 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-white rounded-[1.5rem] flex items-center justify-center text-[#0f172a] ring-1 ring-slate-200 hover:bg-blue-600 hover:text-white transition-all group shadow-sm">
                <Fingerprint size={28} className="group-hover:scale-110 transition-transform" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-black uppercase tracking-tight">SOHAIB ARDIL</span>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">© {new Date().getFullYear()} Precision Engineered QA Architecture</span>
              </div>
            </div>
            <div className="flex gap-12">
              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-[11px] font-black text-slate-400 hover:text-blue-600 transition-all uppercase tracking-[0.5em] group flex items-center gap-3">
                 To Top <ChevronRight size={14} className="-rotate-90 group-hover:-translate-y-1 transition-transform" />
              </button>
              <div className="flex flex-col items-end">
                <span className="text-[11px] font-black text-[#0f172a] uppercase tracking-[0.4em]">Peshawar, PK</span>
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">4 Years Professional Impact</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
