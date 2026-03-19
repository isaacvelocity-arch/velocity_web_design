/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'motion/react';
import { 
  ArrowUpRight, 
  Plus, 
  Minus, 
  Globe, 
  Zap, 
  Command, 
  Layers, 
  Maximize, 
  MoveRight,
  Instagram,
  Twitter,
  Linkedin,
  ArrowDown,
  Sparkles,
  Cpu,
  ShieldCheck,
  Infinity,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

// --- Components ---

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    const handleMouseOver = (e: MouseEvent) => {
      if ((e.target as HTMLElement).tagName === 'A' || (e.target as HTMLElement).tagName === 'BUTTON') {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };
    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 rounded-full border border-accent pointer-events-none z-[9999] hidden md:flex items-center justify-center"
      animate={{
        x: position.x - 16,
        y: position.y - 16,
        scale: isHovering ? 2 : 1,
        backgroundColor: isHovering ? 'rgba(0, 255, 102, 0.2)' : 'transparent',
      }}
      transition={{ type: 'spring', damping: 20, stiffness: 250, mass: 0.5 }}
    >
      <div className="w-1 h-1 bg-accent rounded-full" />
    </motion.div>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex justify-between items-center brutal-border-b bg-obsidian/95 backdrop-blur-xl">
      <div className="flex items-center gap-4 group cursor-pointer">
        <div className="w-10 h-10 bg-accent flex items-center justify-center group-hover:rotate-90 transition-transform duration-500">
          <span className="text-obsidian font-display text-2xl">N</span>
        </div>
        <span className="font-display text-xl tracking-tighter">NEXUS / ARCHITECTS</span>
      </div>

      <div className="hidden md:flex items-center gap-12 font-mono text-[10px] uppercase tracking-[0.4em] font-black">
        {['Studio', 'Expertise', 'Method', 'Contact'].map(item => (
          <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-accent transition-colors relative group">
            {item}
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent group-hover:w-full transition-all duration-300"></span>
          </a>
        ))}
      </div>

      <div className="flex items-center gap-6">
        <button className="hidden sm:block px-8 py-3 bg-white text-obsidian font-mono text-[10px] uppercase tracking-widest font-black hover:bg-accent hover:scale-105 transition-all active:scale-95">
          Start Project
        </button>
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white p-2">
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-obsidian z-50 p-12 flex flex-col justify-center items-center gap-8 md:hidden"
          >
            <button onClick={() => setIsOpen(false)} className="absolute top-8 right-8 text-accent">
              <X size={48} />
            </button>
            {['Studio', 'Expertise', 'Method', 'Contact'].map((item, i) => (
              <motion.a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                onClick={() => setIsOpen(false)} 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="font-display text-6xl hover:text-accent tracking-tighter"
              >
                {item}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="min-h-screen pt-24 grid lg:grid-cols-12 brutal-border-b relative">
      <div className="lg:col-span-7 p-8 md:p-20 flex flex-col justify-center brutal-border-r relative overflow-hidden">
        {/* Background Grid Accent */}
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.05] pointer-events-none">
          <div className="w-full h-full" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10"
        >
          <div className="flex items-center gap-4 mb-8">
            <span className="w-12 h-px bg-accent"></span>
            <span className="font-mono text-[10px] text-accent font-black tracking-[0.6em] uppercase">Digital Supremacy</span>
          </div>
          
          <h1 className="text-[15vw] lg:text-[10vw] leading-[0.8] mb-12 tracking-tighter">
            WE BUILD <br />
            <span className="text-outline-accent">DIGITAL</span> <br />
            EMPIRES
          </h1>

          <div className="grid md:grid-cols-2 gap-12 items-end">
            <p className="font-mono text-xs text-white/60 leading-relaxed uppercase tracking-tight max-w-sm">
              Nexus Architects is a high-performance design collective. We engineer digital infrastructure for brands that demand market dominance.
            </p>
            <div className="flex flex-col gap-4">
              <button className="w-full py-5 bg-accent text-obsidian font-display text-lg hover:bg-white transition-all flex justify-between items-center px-8 group">
                VIEW WORK <ArrowUpRight size={24} className="group-hover:rotate-45 transition-transform" />
              </button>
              <button className="w-full py-5 brutal-border font-display text-lg hover:bg-accent hover:text-obsidian transition-all flex justify-between items-center px-8">
                OUR METHOD <Plus size={24} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="lg:col-span-5 relative bg-white/5 overflow-hidden group min-h-[500px] lg:min-h-0">
        <img 
          src="https://picsum.photos/seed/tech-architecture/1200/1600" 
          alt="Architectural" 
          className="w-full h-full object-cover grayscale brightness-50 group-hover:scale-110 transition-transform duration-[2000ms] ease-out"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-80"></div>
        
        {/* Floating Vertical Label */}
        <div className="absolute top-1/2 -right-4 -translate-y-1/2 vertical-rl font-mono text-[10px] text-white/20 tracking-[1em] uppercase font-black hidden lg:block">
          ARCHITECTING THE FUTURE / 2024
        </div>

        <div className="absolute bottom-12 left-12 right-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex justify-between items-end"
          >
            <div className="max-w-[200px]">
              <span className="font-mono text-[10px] text-accent font-black block mb-2 tracking-widest">FEATURED WORK</span>
              <h3 className="text-4xl font-display leading-tight">AETHERIS <br /> PLATFORM</h3>
            </div>
            <div className="w-20 h-20 bg-white/10 backdrop-blur-md text-white flex items-center justify-center group-hover:bg-accent group-hover:text-obsidian transition-all duration-500 rounded-full">
              <Maximize size={32} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Marquee = () => {
  return (
    <div className="py-8 bg-accent overflow-hidden whitespace-nowrap brutal-border-b">
      <div className="flex animate-marquee">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex items-center gap-12 mx-6">
            <span className="text-obsidian font-display text-4xl tracking-tighter">NEXUS ARCHITECTS</span>
            <Sparkles className="text-obsidian" size={32} />
            <span className="text-obsidian font-display text-4xl tracking-tighter">DIGITAL SUPREMACY</span>
            <Infinity className="text-obsidian" size={32} />
          </div>
        ))}
      </div>
    </div>
  );
};

const Stats = () => {
  const stats = [
    { label: 'PROJECTS DELIVERED', value: '140+' },
    { label: 'AWARDS WON', value: '24' },
    { label: 'GLOBAL CLIENTS', value: '50+' },
    { label: 'LINES OF CODE', value: '2.4M' },
  ];

  return (
    <section className="grid md:grid-cols-4 brutal-border-b bg-obsidian">
      {stats.map((stat, i) => (
        <div key={i} className={`p-16 ${i !== stats.length - 1 ? 'md:brutal-border-r' : ''} flex flex-col gap-6 group hover:bg-accent transition-all duration-500`}>
          <span className="font-mono text-[10px] text-white/40 font-black tracking-[0.4em] group-hover:text-obsidian transition-colors">{stat.label}</span>
          <span className="text-7xl font-display group-hover:text-obsidian group-hover:scale-110 transition-all origin-left">{stat.value}</span>
        </div>
      ))}
    </section>
  );
};

const Expertise = () => {
  const items = [
    { title: 'UI/UX ARCHITECTURE', icon: <Layers size={48} />, desc: 'Structural design systems built for scale and speed. We prioritize logic over decoration.' },
    { title: 'FULL-STACK SYSTEMS', icon: <Cpu size={48} />, desc: 'Robust backends meeting cutting-edge frontends. Engineered for high-traffic dominance.' },
    { title: 'BRAND STRATEGY', icon: <ShieldCheck size={48} />, desc: 'Positioning visionary brands for market dominance. We craft identities that command respect.' },
    { title: 'WEB3 INTEGRATION', icon: <Globe size={48} />, desc: 'Decentralized solutions for the next web evolution. Future-proofing your digital presence.' },
  ];

  return (
    <section id="expertise" className="py-40 px-8 md:px-16 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 mb-32">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-4 mb-6">
              <span className="w-12 h-px bg-accent"></span>
              <span className="font-mono text-xs text-accent font-black tracking-[0.5em]">CORE CAPABILITIES</span>
            </div>
            <h2 className="text-7xl md:text-[10vw] leading-[0.8] tracking-tighter">TECHNICAL <br /> <span className="text-outline">SUPERIORITY</span></h2>
          </div>
          <div className="lg:col-span-4 flex items-end">
            <p className="font-mono text-sm text-white/40 leading-relaxed uppercase tracking-tight border-l-2 border-accent pl-8">
              We don't just design websites; we architect digital ecosystems that drive conversion and command attention.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-white/10 brutal-border overflow-hidden">
          {items.map((item, i) => (
            <div key={i} className="p-20 bg-obsidian hover:bg-accent transition-all duration-700 group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-20 transition-opacity">
                <span className="text-9xl font-display">0{i + 1}</span>
              </div>
              <div className="text-accent mb-12 group-hover:text-obsidian transition-colors">
                {item.icon}
              </div>
              <h3 className="text-4xl font-display mb-8 group-hover:text-obsidian transition-colors tracking-tighter">{item.title}</h3>
              <p className="font-mono text-xs text-white/40 group-hover:text-obsidian/70 leading-relaxed uppercase tracking-tight max-w-sm transition-colors">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Method = () => {
  const steps = [
    { id: '01', title: 'DISCOVERY', desc: 'Deep-dive audit into market position and user behavior. We find the gaps your competitors missed.' },
    { id: '02', title: 'BLUEPRINT', desc: 'Architecting the structural foundation of the project. Logic-first wireframing for maximum efficiency.' },
    { id: '03', title: 'EXECUTION', desc: 'Precision engineering and high-fidelity visual design. We build with the latest tech stacks for speed.' },
    { id: '04', title: 'OPTIMIZATION', desc: 'Continuous refinement for peak digital performance. Data-driven adjustments to ensure ROI.' },
  ];

  return (
    <section id="method" className="py-40 bg-white text-obsidian relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 md:px-16 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-8">
          <h2 className="text-8xl md:text-[12vw] leading-[0.8] tracking-tighter">THE <br /> METHOD</h2>
          <div className="flex flex-col items-end">
            <span className="font-mono text-xs font-black tracking-widest mb-4">/ SYSTEMATIC PRECISION</span>
            <div className="w-32 h-1 bg-obsidian"></div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16">
          {steps.map((step, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col gap-10 group"
            >
              <div className="relative">
                <span className="text-9xl font-display text-obsidian/5 group-hover:text-accent transition-all duration-500 block leading-none">
                  {step.id}
                </span>
                <div className="absolute bottom-4 left-0 w-full h-px bg-obsidian/10"></div>
              </div>
              <h3 className="text-3xl font-display tracking-tighter">{step.title}</h3>
              <p className="font-mono text-[10px] text-obsidian/60 leading-relaxed uppercase tracking-[0.2em] font-black">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-40 px-8 md:px-16 brutal-border-b relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-24 relative z-10">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-4 mb-8">
            <span className="w-12 h-px bg-accent"></span>
            <span className="font-mono text-xs text-accent font-black tracking-[0.5em]">GET IN TOUCH</span>
          </div>
          <h2 className="text-8xl md:text-[10vw] leading-[0.8] mb-16 tracking-tighter">LET'S <br /> BUILD</h2>
          
          <div className="space-y-16">
            <div className="group cursor-pointer">
              <span className="font-mono text-[10px] text-white/40 font-black block mb-4 tracking-[0.4em]">TRANSMISSION CHANNEL</span>
              <span className="text-4xl md:text-5xl font-display group-hover:text-accent transition-all duration-500 tracking-tighter">HELLO@NEXUS.STUDIO</span>
            </div>
            <div className="group cursor-pointer">
              <span className="font-mono text-[10px] text-white/40 font-black block mb-4 tracking-[0.4em]">COMMAND CENTER</span>
              <span className="text-4xl md:text-5xl font-display group-hover:text-accent transition-all duration-500 tracking-tighter">LONDON / SHOREDITCH</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="glass p-12 md:p-20">
            <form className="space-y-16">
              <div className="group">
                <label className="font-mono text-[10px] text-white/30 block mb-6 tracking-[0.4em] group-focus-within:text-accent transition-colors font-black">01 / IDENTITY</label>
                <input type="text" className="w-full bg-transparent border-b-2 border-white/10 py-6 font-mono text-lg outline-none focus:border-accent transition-all placeholder:text-white/10" placeholder="NAME / COMPANY" />
              </div>
              <div className="group">
                <label className="font-mono text-[10px] text-white/30 block mb-6 tracking-[0.4em] group-focus-within:text-accent transition-colors font-black">02 / FREQUENCY</label>
                <input type="email" className="w-full bg-transparent border-b-2 border-white/10 py-6 font-mono text-lg outline-none focus:border-accent transition-all placeholder:text-white/10" placeholder="EMAIL ADDRESS" />
              </div>
              <div className="group">
                <label className="font-mono text-[10px] text-white/30 block mb-6 tracking-[0.4em] group-focus-within:text-accent transition-colors font-black">03 / OBJECTIVE</label>
                <textarea rows={3} className="w-full bg-transparent border-b-2 border-white/10 py-6 font-mono text-lg outline-none focus:border-accent transition-all resize-none placeholder:text-white/10" placeholder="PROJECT BRIEF"></textarea>
              </div>
              <button className="w-full py-8 bg-accent text-obsidian font-display text-2xl hover:bg-white hover:scale-[1.02] transition-all duration-500 active:scale-95 flex justify-between items-center px-12">
                INITIATE TRANSMISSION <MoveRight size={32} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="px-8 md:px-16 py-20 flex flex-col md:flex-row justify-between items-center gap-12 font-mono text-[10px] uppercase tracking-[0.5em] text-white/20 font-black">
      <div className="flex gap-16">
        <a href="#" className="hover:text-accent transition-colors">Instagram</a>
        <a href="#" className="hover:text-accent transition-colors">Twitter</a>
        <a href="#" className="hover:text-accent transition-colors">LinkedIn</a>
      </div>
      <div className="text-center md:text-left">
        <span className="text-accent">NEXUS</span> / DIGITAL ARCHITECTS &copy; 2024
      </div>
      <div className="flex gap-16">
        <a href="#" className="hover:text-accent transition-colors">Privacy</a>
        <a href="#" className="hover:text-accent transition-colors">Terms</a>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="bg-obsidian selection:bg-accent selection:text-obsidian relative">
      {/* Global Noise Overlay */}
      <div className="fixed inset-0 bg-noise opacity-[0.03] pointer-events-none z-[9998]"></div>
      
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Expertise />
        <Method />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

