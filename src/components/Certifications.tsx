import { motion } from "motion/react";
import { ShieldCheck, Award, FileCheck, CheckCircle2, ArrowRight } from "lucide-react";

export default function Certifications() {
  const certs = [
    {
      icon: <ShieldCheck className="w-10 h-10" />,
      title: "ISO 22000",
      description: "International standard for food safety management systems."
    },
    {
      icon: <Award className="w-10 h-10" />,
      title: "HACCP",
      description: "Hazard Analysis and Critical Control Points certification."
    },
    {
      icon: <FileCheck className="w-10 h-10" />,
      title: "FSSAI",
      description: "Food Safety and Standards Authority of India certified."
    },
    {
      icon: <CheckCircle2 className="w-10 h-10" />,
      title: "GMP",
      description: "Good Manufacturing Practices for consistent product quality."
    }
  ];

  return (
    <section id="certifications" className="section-padding bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-100 rounded-full border border-brand-200">
            <span className="text-brand-600 text-[10px] font-bold tracking-[0.2em] uppercase">
              Quality & Compliance
            </span>
          </div>
          <h2 className="text-6xl md:text-7xl font-bold text-slate-900 leading-[1] tracking-tight text-balance">
            Our <span className="text-brand-600 italic font-serif">Global Standards</span> & Certifications
          </h2>
          <p className="text-xl text-slate-600 leading-relaxed font-light">
            We adhere to the most stringent international quality standards to 
            ensure our products meet the requirements of any global market.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {certs.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="p-12 bg-white rounded-[3.5rem] border border-slate-100 text-center space-y-8 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group"
            >
              <div className="w-24 h-24 bg-slate-50 rounded-[2.5rem] flex items-center justify-center text-slate-400 mx-auto shadow-sm group-hover:bg-brand-600 group-hover:text-white transition-all duration-500 group-hover:rotate-6">
                {cert.icon}
              </div>
              <div className="space-y-3">
                <h4 className="text-2xl font-bold text-slate-900">{cert.title}</h4>
                <p className="text-slate-500 leading-relaxed font-light">{cert.description}</p>
              </div>
              <div className="pt-4 flex justify-center">
                <div className="px-6 py-2 bg-brand-50 text-brand-600 text-[10px] font-bold rounded-full uppercase tracking-[0.2em] border border-brand-100">
                  Verified Compliance
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 p-12 md:p-24 bg-brand-600 rounded-[4.5rem] relative overflow-hidden shadow-2xl shadow-brand-600/20 group"
        >
          {/* Background Image Overlay */}
          <div className="absolute inset-0 z-0 opacity-20 group-hover:opacity-30 transition-opacity duration-700">
            <img 
              src="https://images.unsplash.com/photo-1594489428504-5c0c480a15fd?auto=format&fit=crop&q=80&w=2000" 
              alt="Sweet Potato Harvest"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-brand-600 mix-blend-multiply" />
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="space-y-10 text-white max-w-2xl text-center lg:text-left">
              <h4 className="text-5xl md:text-6xl font-bold leading-[1] tracking-tight">
                Ready to partner with a reliable <br />
                <span className="text-brand-100 italic font-serif">global exporter?</span>
              </h4>
              <p className="text-brand-50 text-xl leading-relaxed font-light">
                Contact our team today to discuss your specific requirements, 
                get a custom quote, or request product samples for testing.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-6">
              <button className="bg-white text-brand-600 px-12 py-6 rounded-full font-bold hover:bg-brand-50 transition-all shadow-2xl shadow-brand-900/20 text-lg flex items-center gap-2 group">
                Inquire Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-brand-700 text-white border border-brand-500/30 px-12 py-6 rounded-full font-bold hover:bg-brand-800 transition-all text-lg">
                Download Brochure
              </button>
            </div>
          </div>
          
          {/* Decorative Background Elements */}
          <div className="absolute -top-48 -right-48 w-96 h-96 bg-white/10 rounded-full blur-[100px]" />
          <div className="absolute -bottom-48 -left-48 w-96 h-96 bg-white/10 rounded-full blur-[100px]" />
        </motion.div>
      </div>
    </section>
  );
}
