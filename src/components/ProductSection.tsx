import { motion } from "motion/react";
import { CheckCircle2, Package, Droplets, Leaf, ShieldCheck, Zap, ArrowRight } from "lucide-react";

export default function ProductSection() {
  const features = [
    {
      icon: <Droplets className="w-6 h-6" />,
      title: "High Purity",
      description: "100% natural sweet potato powder with zero additives or preservatives."
    },
    {
      icon: <Leaf className="w-6 h-6" />,
      title: "Organic Sourcing",
      description: "Sourced from certified organic farms ensuring rich nutrient profile."
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: "Food Grade Safe",
      description: "Produced in state-of-the-art facilities following global safety standards."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Rich Nutrition",
      description: "High in fiber, vitamins, and antioxidants for health-conscious products."
    }
  ];

  return (
    <section id="products" className="section-padding bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-50 rounded-full border border-brand-100">
                <span className="text-brand-600 text-[10px] font-bold tracking-[0.2em] uppercase">
                  Our Signature Product
                </span>
              </div>
              <h2 className="text-6xl md:text-7xl font-bold text-slate-900 leading-[1] tracking-tight text-balance">
                Industrial Grade <br />
                <span className="text-brand-600">Sweet Potato Powder</span>
              </h2>
              <p className="text-xl text-slate-600 leading-relaxed max-w-xl font-light">
                Our sweet potato powder is processed using advanced low-temperature 
                drying technology to preserve the natural color, flavor, and 
                nutritional value of the fresh vegetable.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-2xl hover:shadow-brand-600/10 transition-all duration-500 hover:-translate-y-1"
                >
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-slate-400 mb-6 group-hover:bg-brand-600 group-hover:text-white transition-all duration-500 shadow-sm">
                    {feature.icon}
                  </div>
                  <h4 className="font-bold text-slate-900 text-xl mb-3">{feature.title}</h4>
                  <p className="text-slate-500 leading-relaxed font-light">{feature.description}</p>
                </motion.div>
              ))}
            </div>

            <div className="pt-6 flex flex-wrap gap-4">
              <button className="bg-slate-900 text-white px-10 py-5 rounded-full font-bold hover:bg-slate-800 transition-all flex items-center gap-3 group shadow-xl shadow-slate-900/10">
                Technical Datasheet
                <Package className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
              </button>
              <button className="text-slate-900 px-10 py-5 rounded-full font-bold hover:bg-slate-50 transition-all flex items-center gap-2 group">
                Learn More
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-[3.5rem] overflow-hidden shadow-2xl aspect-[4/5] group">
              <img
                src="https://images.unsplash.com/photo-1590593162201-f67611a18b87?auto=format&fit=crop&q=80&w=1200"
                alt="Premium Sweet Potatoes"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Floating Info Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="absolute bottom-10 right-10 p-8 glass-card rounded-[2.5rem] shadow-2xl border border-white/20 max-w-[300px]"
              >
                <div className="flex items-center gap-3 text-brand-600 mb-4">
                  <div className="w-10 h-10 bg-brand-100 rounded-xl flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <span className="font-bold text-xs uppercase tracking-[0.2em]">Certified</span>
                </div>
                <p className="text-slate-700 font-medium leading-relaxed">
                  Our powder meets the highest international food safety standards 
                  for export to EU and US markets.
                </p>
              </motion.div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-brand-500/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-brand-600/10 rounded-full blur-3xl animate-pulse" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
