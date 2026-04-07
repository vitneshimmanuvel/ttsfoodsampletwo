import { motion } from "motion/react";
import { Droplets, Wind, Zap, Package, ArrowRight, ShieldCheck, Factory, Play } from "lucide-react";

export default function ProcessSection() {
  const steps = [
    {
      icon: <Droplets className="w-8 h-8" />,
      title: "Washing & Cleaning",
      description: "Freshly harvested sweet potatoes are thoroughly washed and sanitized using automated cleaning systems.",
      image: "https://images.unsplash.com/photo-1594489428504-5c0c480a15fd?auto=format&fit=crop&q=80&w=800"
    },
    {
      icon: <Wind className="w-8 h-8" />,
      title: "Drying & Dehydration",
      description: "Advanced low-temperature dehydration preserves the natural nutrients and vibrant color of the sweet potato.",
      image: "https://images.unsplash.com/photo-1621972750749-0fbb1abb7736?auto=format&fit=crop&q=80&w=800"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Precision Grinding",
      description: "The dried slices are ground into a fine, consistent powder using industrial-grade stainless steel mills.",
      image: "https://images.unsplash.com/photo-1590593162201-f67611a18b87?auto=format&fit=crop&q=80&w=800"
    },
    {
      icon: <Package className="w-8 h-8" />,
      title: "Export Packaging",
      description: "The final powder is vacuum-packed in bulk bags or custom cartons, ready for international shipment.",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section id="manufacturing" className="section-padding bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="space-y-6 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-100 rounded-full border border-brand-200">
              <span className="text-brand-600 text-[10px] font-bold tracking-[0.2em] uppercase">
                Manufacturing Excellence
              </span>
            </div>
            <h2 className="text-6xl md:text-7xl font-bold text-slate-900 leading-[1] tracking-tight text-balance">
              Our Advanced <span className="text-brand-600 italic font-serif">Processing</span> Workflow
            </h2>
          </div>
          <p className="text-xl text-slate-600 leading-relaxed max-w-md font-light">
            We combine traditional farming wisdom with modern industrial technology 
            to produce the world's finest sweet potato powder.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="relative group"
            >
              <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden mb-8 shadow-2xl border border-white/20">
                <img
                  src={step.image}
                  alt={step.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                
                <div className="absolute bottom-8 left-8 right-8 text-white space-y-4">
                  <div className="w-14 h-14 bg-brand-600 rounded-2xl flex items-center justify-center mb-4 shadow-xl shadow-brand-600/40 group-hover:scale-110 transition-transform duration-500">
                    {step.icon}
                  </div>
                  <h4 className="text-2xl font-bold leading-tight">{step.title}</h4>
                  <p className="text-sm text-slate-300 leading-relaxed opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                    {step.description}
                  </p>
                </div>
                
                <div className="absolute top-8 right-8 w-12 h-12 glass-card rounded-full flex items-center justify-center text-slate-900 font-bold border border-white/20 text-lg">
                  0{idx + 1}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 p-12 md:p-24 bg-slate-950 rounded-[4.5rem] relative overflow-hidden shadow-2xl"
        >
          <div className="relative z-10 grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <div className="inline-flex items-center gap-2 text-brand-500">
                <ShieldCheck className="w-6 h-6" />
                <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Quality Assurance</span>
              </div>
              <h4 className="text-5xl md:text-6xl font-bold text-white leading-[1] tracking-tight">
                Committed to the Highest <br />
                <span className="text-brand-500">Hygiene Standards</span>
              </h4>
              <p className="text-slate-400 text-xl leading-relaxed font-light">
                Our facilities are ISO 22000 and HACCP certified. We maintain a 
                strictly controlled environment to ensure zero contamination 
                throughout the production cycle.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                {[
                  { label: "HACCP Certified", icon: ShieldCheck },
                  { label: "ISO 22000 Compliant", icon: Factory },
                  { label: "GMP Standards", icon: Zap }
                ].map((badge, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-white/5 border border-white/10 px-6 py-3 rounded-full text-white text-sm font-medium hover:bg-white/10 transition-colors">
                    <badge.icon className="w-4 h-4 text-brand-500" />
                    {badge.label}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative aspect-video rounded-[3rem] overflow-hidden shadow-2xl border border-white/10 group">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000"
                alt="Modern Food Processing Facility"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-600/10 mix-blend-overlay" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 bg-brand-600 rounded-full flex items-center justify-center text-white shadow-2xl shadow-brand-600/40 hover:scale-110 transition-transform cursor-pointer">
                  <Play className="w-10 h-10 fill-current ml-1" />
                </div>
              </div>
            </div>
          </div>
          
          {/* Decorative Background Elements */}
          <div className="absolute -top-48 -right-48 w-96 h-96 bg-brand-600/10 rounded-full blur-[100px]" />
          <div className="absolute -bottom-48 -left-48 w-96 h-96 bg-brand-600/10 rounded-full blur-[100px]" />
        </motion.div>
      </div>
    </section>
  );
}
