import { motion } from "motion/react";
import { Globe, Ship, Truck, Package, ShieldCheck, Clock, MapPin, ArrowRight } from "lucide-react";

export default function ExportSection() {
  const logistics = [
    {
      icon: <Ship className="w-6 h-6" />,
      title: "Ocean Freight",
      description: "Efficient sea-bound logistics for bulk shipments to major global ports."
    },
    {
      icon: <Truck className="w-6 h-6" />,
      title: "Land Logistics",
      description: "Reliable road transport for regional distribution and port delivery."
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "On-Time Delivery",
      description: "Strict adherence to shipping schedules and lead time commitments."
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: "Customs Support",
      description: "Full documentation and compliance support for international customs."
    }
  ];

  return (
    <section id="export" className="section-padding bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-[3.5rem] overflow-hidden shadow-2xl aspect-[4/3] group">
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1200"
                alt="Global Export Logistics"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
              
              <div className="absolute top-10 left-10 glass-card p-6 rounded-[2rem] border border-white/20">
                <div className="flex items-center gap-4 text-slate-900">
                  <div className="w-12 h-12 bg-brand-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-brand-600/20">
                    <Globe className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-600 leading-none mb-2">Global Reach</p>
                    <p className="text-2xl font-bold leading-none">40+ Countries</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Location Tags */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-10 -right-10 p-10 bg-white rounded-[3rem] shadow-2xl border border-slate-100 max-w-[340px] space-y-6"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none mb-2">Major Hubs</p>
                  <p className="text-base font-bold text-slate-900">USA, EU, Middle East, Asia</p>
                </div>
              </div>
              <div className="h-px bg-slate-100 w-full" />
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                  <Package className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none mb-2">Packaging</p>
                  <p className="text-base font-bold text-slate-900">Bulk 25kg Bags & Custom</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-50 rounded-full border border-brand-100">
                <span className="text-brand-600 text-[10px] font-bold tracking-[0.2em] uppercase">
                  Global Supply Chain
                </span>
              </div>
              <h2 className="text-6xl md:text-7xl font-bold text-slate-900 leading-[1] tracking-tight text-balance">
                Seamless <span className="text-brand-600 italic font-serif">Export</span> Capabilities
              </h2>
              <p className="text-xl text-slate-600 leading-relaxed max-w-xl font-light">
                We have established a robust logistics network that ensures our 
                sweet potato powder reaches your facility in perfect condition, 
                no matter where you are located in the world.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
              {logistics.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-6 group"
                >
                  <div className="shrink-0 w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-brand-600 group-hover:text-white transition-all duration-500 group-hover:shadow-xl group-hover:shadow-brand-600/20 group-hover:-translate-y-1">
                    {item.icon}
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold text-slate-900 text-xl">{item.title}</h4>
                    <p className="text-slate-500 leading-relaxed font-light">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="pt-8">
              <div className="p-12 bg-slate-950 rounded-[3rem] flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
                <div className="relative z-10 space-y-2">
                  <p className="text-brand-500 text-[10px] font-bold uppercase tracking-[0.3em]">Inquiry Response</p>
                  <p className="text-white font-bold text-4xl tracking-tight">Within 24 Hours</p>
                </div>
                <button className="relative z-10 bg-brand-600 hover:bg-brand-700 text-white px-10 py-5 rounded-full font-bold transition-all text-lg shadow-xl shadow-brand-600/20 flex items-center gap-2 group">
                  Contact Export Team
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-brand-600/10 rounded-full blur-3xl" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
