/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  CheckCircle2,
  Star,
  Instagram,
  Zap,
  Wallet
} from 'lucide-react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToContact = () => {
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black relative overflow-x-hidden selection:bg-white/20">
      {/* Background Striking Elements */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Large Liquid Mesh blobs */}
        <div className="absolute top-[-25%] left-[-10%] w-[90%] h-[90%] rounded-full bg-gradient-to-br from-slate-800/20 to-transparent blur-[120px] animate-mesh" />
        <div className="absolute top-[10%] right-[-20%] w-[80%] h-[80%] rounded-full bg-gradient-to-bl from-slate-900/40 to-transparent blur-[140px] animate-liquid" />
        <div className="absolute bottom-[-20%] left-[10%] w-[70%] h-[70%] rounded-full bg-gradient-to-tr from-slate-800/10 to-transparent blur-[120px] animate-float" />
        
        {/* Grain and Depth */}
        <div className="absolute inset-0 bg-noise opacity-[0.04] mix-blend-overlay" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.03),transparent_70%)]" />
        
        {/* Subtle Modern Grid - Reduced opacity for cleaner look */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-black/80 backdrop-blur-xl py-4 border-b border-white/5' : 'bg-transparent py-8'
      }`}>
        <div className="max-w-5xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center group cursor-pointer py-2">
            {/* Si tienes el logo, súbelo a la carpeta raíz como logo.png */}
            <img 
              src="/logo.png" 
              alt="okweb logo" 
              className="h-16 w-auto object-contain transition-transform duration-500 group-hover:scale-110"
              onError={(e) => {
                // Fallback si la imagen no existe
                e.currentTarget.style.display = 'none';
                e.currentTarget.parentElement!.innerHTML = '<div class="bg-white px-3 py-1 rounded-xl text-5xl font-black text-black">Ok</div>';
              }}
            />
          </div>
          <div className="flex items-center gap-6">
            <a 
              href="https://www.instagram.com/okweb_oficial/?hl=es#" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white font-bold hover:text-blue-400 transition-colors"
            >
              <Instagram className="w-5 h-5" />
              <span className="hidden sm:inline">okweb_oficial</span>
            </a>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 pt-40 pb-20 relative z-10 text-white">
        {/* Hero Section */}
        <section className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white text-black rounded-full text-[10px] font-black uppercase tracking-widest mb-8">
              <Star className="w-3 h-3 fill-black" />
              <span>Digital Experiences</span>
            </div>
            <h1 className="font-display text-6xl lg:text-9xl font-black tracking-tighter text-white mb-10 max-w-4xl leading-[0.85]">
              Sitios web
            </h1>
            <p className="text-2xl text-slate-400 mb-12 max-w-xl leading-relaxed font-serif italic">
              Desarrollo de páginas web modernas, elegantes y optimizadas
            </p>
            
            <div className="flex flex-wrap gap-8 mb-16">
              {[
                "Optimizado para ventas",
                "Estilo moderno y elegante",
                "Optimización SEO"
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-2 font-bold text-slate-300 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-blue-500" />
                  {text}
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <button 
                onClick={scrollToContact}
                className="w-full sm:w-auto bg-white text-black px-10 py-5 rounded-2xl font-bold text-xl hover:bg-slate-200 transition-all flex items-center justify-center gap-3 shadow-2xl shadow-white/10"
              >
                Contactate con nosotros
                <ArrowRight className="w-5 h-5" />
              </button>
              <a 
                href="https://www.instagram.com/okweb_oficial/?hl=es#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 font-bold text-slate-400 hover:text-white transition-colors py-4 px-8"
              >
                <Instagram className="w-6 h-6" />
                Síguenos en Instagram
              </a>
            </div>
          </motion.div>
        </section>

        {/* Minimal Interaction Form */}
        <section id="contacto" className="bg-white/5 backdrop-blur-sm p-10 md:p-20 rounded-[60px] text-white border border-white/5 relative overflow-hidden group">
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-600/20 blur-[100px] rounded-full group-hover:bg-blue-600/30 transition-colors" />
          
          <div className="max-w-lg mx-auto text-center relative z-10">
            <h2 className="font-display text-5xl lg:text-6xl font-black mb-6 tracking-tighter">¿Listo para el cambio?</h2>
            <p className="text-slate-400 mb-12 text-lg font-medium italic">"La mejor inversión para tu negocio es una página web que trabaje por vos"</p>
            
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); window.open('https://www.instagram.com/okweb_oficial/?hl=es#', '_blank'); }}>
              <input type="text" placeholder="Tu Nombre" className="w-full p-5 rounded-2xl bg-white/10 border-white/5 text-white placeholder:text-slate-500 focus:bg-white/20 focus:ring-0 transition-all text-center font-bold" required />
              <input type="text" placeholder="@TuInstagram" className="w-full p-5 rounded-2xl bg-white/10 border-white/5 text-white placeholder:text-slate-500 focus:bg-white/20 focus:ring-0 transition-all text-center font-bold" required />
              <button type="submit" className="w-full bg-blue-600 text-white py-6 rounded-2xl font-black text-xl hover:bg-blue-500 transition-all shadow-xl shadow-blue-600/20 active:scale-[0.98]">
                Enviar mensaje
              </button>
            </form>
            
            <div className="mt-12 pt-12 border-t border-white/10 flex flex-col items-center gap-8">
              <div className="flex flex-col items-center gap-4 bg-white/5 p-6 rounded-[32px] border border-white/5 w-full max-w-sm">
                <div className="flex items-center gap-2 text-slate-400 font-bold text-xs uppercase tracking-widest">
                  <Wallet className="w-4 h-4" />
                  Método de Pago
                </div>
                <div className="text-center">
                  <p className="text-blue-400 font-black text-sm mb-1">Mercado Pago</p>
                  <p className="text-2xl font-black tracking-tighter text-white">ok.0425</p>
                </div>
              </div>

              <a 
                href="https://www.instagram.com/okweb_oficial/?hl=es#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-xl font-black hover:text-blue-400 transition-colors"
              >
                <Instagram className="w-8 h-8" />
                @okweb_oficial
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 text-center text-slate-400 text-xs font-bold tracking-widest uppercase">
        <p>© 2026 okweb</p>
      </footer>
    </div>
  );
}

