import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowRight, Play, Globe, ShieldCheck, Factory, ChevronDown } from "lucide-react";

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section 
      ref={containerRef}
      id="home" 
      className="relative min-h-[110vh] flex items-center pt-20 overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <motion.div style={{ y, scale }} className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1594489428504-5c0c480a15fd?auto=format&fit=crop&q=80&w=2000"
          alt="Sweet Potato Harvest"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-950/50 to-slate-950/95" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3 bg-white/5 border border-white/10 backdrop-blur-md px-4 py-2 rounded-full"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
              </span>
              <span className="text-brand-400 text-[10px] font-bold tracking-[0.2em] uppercase">
                Global Export Excellence
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-7xl md:text-9xl font-bold leading-[0.9] tracking-tighter text-white text-balance"
            >
              Pure <span className="text-brand-500 italic font-serif">Nature</span>, <br />
              Global <span className="text-brand-500">Quality.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-slate-300 max-w-xl leading-relaxed font-light"
            >
              TTS Foods Private Limited delivers high-purity, industrial-grade sweet potato powder 
              to the world's most demanding food processing industries.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap items-center gap-6 pt-4"
            >
              <button className="bg-brand-600 hover:bg-brand-700 text-white px-10 py-5 rounded-full font-bold transition-all shadow-2xl shadow-brand-600/30 flex items-center gap-3 group text-lg">
                Request Quote
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 text-white px-10 py-5 rounded-full font-bold transition-all flex items-center gap-3 text-lg group">
                <div className="w-12 h-12 rounded-full bg-brand-600 flex items-center justify-center shadow-lg shadow-brand-600/20 group-hover:scale-110 transition-transform">
                  <Play className="w-5 h-5 fill-current text-white" />
                </div>
                Watch Process
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="grid grid-cols-3 gap-12 pt-16 border-t border-white/10"
            >
              {[
                { icon: Globe, value: "40+", label: "Countries" },
                { icon: ShieldCheck, value: "100%", label: "Quality" },
                { icon: Factory, value: "500T", label: "Monthly" }
              ].map((stat, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex items-center gap-3 text-brand-500">
                    <stat.icon className="w-6 h-6" />
                    <span className="text-3xl font-bold text-white tracking-tight">{stat.value}</span>
                  </div>
                  <p className="text-[10px] text-slate-400 uppercase tracking-[0.2em] font-bold">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: "circOut" }}
            className="hidden lg:block lg:col-span-5 relative"
          >
            <div className="relative group">
              <div className="absolute -inset-4 bg-brand-600/20 rounded-[3rem] blur-2xl group-hover:bg-brand-600/30 transition-all" />
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10 aspect-[4/5] bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1621972750749-0fbb1abb7736?auto=format&fit=crop&q=80&w=1000"
                  alt="Fresh Sweet Potatoes"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-10 left-10 right-10 p-8 glass-card rounded-3xl border border-white/20">
                  <p className="text-slate-900 font-medium italic text-xl leading-relaxed">
                    "Our commitment to hygiene and quality standards makes us the 
                    preferred choice for global food manufacturers."
                  </p>
                  <div className="mt-6 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-brand-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-brand-600/20">
                      T
                    </div>
                    <div>
                      <p className="text-slate-900 font-bold">TTS Foods</p>
                      <p className="text-brand-600 text-xs font-bold uppercase tracking-widest">Global Exporter</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </motion.div>
    </section>
  );
}
