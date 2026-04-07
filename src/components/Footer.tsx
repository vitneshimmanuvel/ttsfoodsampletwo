import { motion } from "motion/react";
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, ArrowUpRight, Globe } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-white pt-32 pb-12 overflow-hidden relative">
      {/* Decorative Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-600/10 rounded-full blur-[120px]" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand-600/10 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-24 mb-24">
          <div className="space-y-8">
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="w-12 h-12 bg-brand-600 rounded-2xl flex items-center justify-center shadow-lg shadow-brand-600/20 group-hover:rotate-6 transition-transform">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold tracking-tight">
                TTS <span className="text-brand-500">Foods</span>
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed font-light text-lg">
              Leading the global market in premium sweet potato powder 
              manufacturing and export. Quality, hygiene, and reliability 
              delivered worldwide.
            </p>
            <div className="flex gap-4">
              {[Linkedin, Twitter, Facebook, Instagram].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center text-slate-400 hover:bg-brand-600 hover:text-white transition-all duration-500 hover:-translate-y-1"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-10 text-white tracking-tight">Quick Links</h4>
            <ul className="space-y-5">
              {["Home", "Products", "Process", "Export", "Certifications", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-slate-400 hover:text-brand-500 transition-colors flex items-center gap-2 group text-lg font-light"
                  >
                    <span className="w-1.5 h-1.5 bg-slate-800 rounded-full group-hover:bg-brand-500 transition-colors" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-10 text-white tracking-tight">Contact Info</h4>
            <ul className="space-y-8">
              <li className="flex gap-5">
                <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-brand-500 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Email</p>
                  <a href="mailto:export@ttsfoods.com" className="text-slate-300 hover:text-white transition-colors text-lg">
                    export@ttsfoods.com
                  </a>
                </div>
              </li>
              <li className="flex gap-5">
                <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-brand-500 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Phone</p>
                  <a href="tel:+919876543210" className="text-slate-300 hover:text-white transition-colors text-lg">
                    +91 98765 43210
                  </a>
                </div>
              </li>
              <li className="flex gap-5">
                <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-brand-500 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Location</p>
                  <p className="text-slate-300 text-lg leading-relaxed">
                    Industrial Export Zone,<br />
                    Tamil Nadu, India
                  </p>
                </div>
              </li>
            </ul>
          </div>

          <div className="space-y-10">
            <h4 className="text-xl font-bold text-white tracking-tight">Newsletter</h4>
            <p className="text-slate-400 font-light leading-relaxed text-lg">
              Subscribe to get the latest market updates and product news.
            </p>
            <form className="space-y-4">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-6 py-5 focus:outline-none focus:border-brand-600 transition-all text-white placeholder:text-slate-600"
                />
                <button className="absolute right-2 top-2 bottom-2 bg-brand-600 hover:bg-brand-700 text-white px-6 rounded-xl transition-all flex items-center justify-center">
                  <ArrowUpRight className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-slate-500 text-sm font-medium">
            © {currentYear} TTS Foods Private Limited. All rights reserved.
          </p>
          <div className="flex gap-10">
            <a href="#" className="text-slate-500 hover:text-white text-sm font-medium transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-500 hover:text-white text-sm font-medium transition-colors">Terms of Service</a>
            <a href="#" className="text-slate-500 hover:text-white text-sm font-medium transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
