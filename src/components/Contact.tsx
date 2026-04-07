import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, Globe, ChevronRight } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-50 rounded-full border border-brand-100">
                <span className="text-brand-600 text-[10px] font-bold tracking-[0.2em] uppercase">
                  Get In Touch
                </span>
              </div>
              <h2 className="text-6xl md:text-7xl font-bold text-slate-900 leading-[1] tracking-tight text-balance">
                Partner with the <br />
                <span className="text-brand-600 italic font-serif">Global Experts</span>
              </h2>
              <p className="text-xl text-slate-600 leading-relaxed max-w-xl font-light">
                Whether you're looking for a bulk supply partner or custom 
                processing solutions, our export team is ready to assist you 
                with technical specifications and logistics.
              </p>
            </div>

            <div className="space-y-10">
              {[
                { icon: Mail, title: "Email Us", label: "For export inquiries and quotes:", value: "export@ttsfoods.com" },
                { icon: Phone, title: "Call Us", label: "Direct line for international clients:", value: "+91 98765 43210" },
                { icon: Globe, title: "Global HQ", label: "Manufacturing & Export Hub:", value: "Industrial Export Zone, Tamil Nadu, India" }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-8 items-start group">
                  <div className="w-16 h-16 bg-slate-50 rounded-[2rem] flex items-center justify-center text-slate-400 shrink-0 group-hover:bg-brand-600 group-hover:text-white transition-all duration-500 group-hover:shadow-xl group-hover:shadow-brand-600/20 group-hover:-translate-y-1">
                    <item.icon className="w-7 h-7" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-2xl font-bold text-slate-900">{item.title}</h4>
                    <p className="text-slate-500 font-light">{item.label}</p>
                    <p className={idx === 2 ? "text-slate-900 font-medium" : "text-brand-600 font-bold text-2xl tracking-tight"}>
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-slate-50 p-10 md:p-20 rounded-[4.5rem] border border-slate-100 shadow-sm relative overflow-hidden"
          >
            <form className="relative z-10 space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full bg-white border border-slate-200 rounded-2xl px-8 py-5 focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all text-slate-900 placeholder:text-slate-300"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Company Name</label>
                  <input
                    type="text"
                    placeholder="Global Foods Inc."
                    className="w-full bg-white border border-slate-200 rounded-2xl px-8 py-5 focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all text-slate-900 placeholder:text-slate-300"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="john@company.com"
                    className="w-full bg-white border border-slate-200 rounded-2xl px-8 py-5 focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all text-slate-900 placeholder:text-slate-300"
                  />
                </div>
                <div className="space-y-3 relative">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Country</label>
                  <select className="w-full bg-white border border-slate-200 rounded-2xl px-8 py-5 focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all text-slate-900 appearance-none">
                    <option>Select Country</option>
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>Germany</option>
                    <option>United Arab Emirates</option>
                    <option>Japan</option>
                  </select>
                  <ChevronRight className="absolute right-6 bottom-6 w-5 h-5 text-slate-400 rotate-90 pointer-events-none" />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Inquiry Type</label>
                <div className="flex flex-wrap gap-3">
                  {["Bulk Order", "Sample Request", "Partnership", "Other"].map((type) => (
                    <button
                      key={type}
                      type="button"
                      className="px-8 py-3 rounded-full border border-slate-200 bg-white text-sm font-bold text-slate-600 hover:border-brand-500 hover:text-brand-600 transition-all hover:shadow-lg hover:shadow-brand-600/5"
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Message</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your requirements..."
                  className="w-full bg-white border border-slate-200 rounded-[2.5rem] px-8 py-6 focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all text-slate-900 placeholder:text-slate-300 resize-none"
                />
              </div>

              <button className="w-full bg-brand-600 hover:bg-brand-700 text-white py-6 rounded-2xl font-bold transition-all shadow-2xl shadow-brand-600/30 flex items-center justify-center gap-3 group text-lg">
                Send Inquiry
                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
              
              <p className="text-center text-xs text-slate-400 font-medium leading-relaxed">
                By submitting this form, you agree to our <br />
                <a href="#" className="text-brand-600 hover:underline">Privacy Policy</a> and <a href="#" className="text-brand-600 hover:underline">Terms of Service</a>.
              </p>
            </form>

            <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-600/5 rounded-full blur-3xl" />
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-brand-600/5 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
