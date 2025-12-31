import React, { useState, useEffect } from 'react';
import { 
  Globe, MessageCircle, Phone, CheckCircle2, Star, 
  ArrowRight, Sparkles, BookOpen, ShieldCheck, ShoppingBag, 
  TrendingUp, Percent, Zap, RefreshCcw
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const content = {
  en: {
title: "T-Shirt Online Business",
  subtitle: "Aromi Fashion Academy",
  description: "Instead of spending time promoting other people's brands, it's time to build your own. In this 'T-Shirt Online Business Complete Course,' we teach you everything from A to Z:",
  features: [
    "Pattern Making – Complete guide to size charts, cutting, and fitting.",
    "Fabric Types – How to choose single jersey, GSM, and the best quality materials.",
    "DTF Printing – Step-by-step process from design to final print.",
    "Business Management – How to manage stock, pricing, and suppliers.",
    "Financial Management – Creating profit plans, managing loss, and cashflow.",
    "Digital Marketing – FB/IG/TikTok marketing, post boosting, and using AI for ads, captions, and designs."
  ],
  stats: [
    { label: "Money-Back Guarantee", icon: RefreshCcw },
    { label: "AI Technology", icon: Zap },
    { label: "Supplier List", icon: BookOpen },
    { label: "Web Store Facility", icon: Globe }
  ],
    price: "Rs. 5,500",
    oldPrice: "Rs. 12,000",
    buyNow: "Join via WhatsApp",
    specialOffer: "First 50 Registrations Only!",
    offers: [
      "Free Online Web Store Setup",
      "Free Graphic Designs for 1st Collection",
      "50% Discount on our T-Shirt Purchases",
      "Premium Supplier & Machine Shop List"
    ],
    guarantee: "Our Strong Guarantee: If you can't sell a T-shirt after this course, we refund your payment!",
    contactUs: "Claim Your Spot",
    formName: "Full Name",
    formPhone: "WhatsApp Number",
    formMsg: "Tell us your business goal",
    submit: "Register Now"
  },
  si: {
    title: "T-Shirt Online Business",
    subtitle: "ඇරෝමි ෆැෂන් ඇකඩමි",
    description: "අනිත් අයගේ brands promote කරලා time වැය කරනවටවඩා,ඔයාගේ brand එක ගොඩ ගන්න time එක මේ “T‑Shirt Online Business Complete Course” එකෙන් අපි ඔයාට A දාලා Z දක්වා හරියටම කියලා දෙනව:",
    features: [
      " Pattern හදන්න​ – size chart, cutting, fitting සම්පූර්ණෙන්.",
      "Fabric types – single jersey, GSM, best quality තෝරන විදිහ.",
      "DTF print – design එකෙන් print එක දාන process එක step by step.",
      "Business management – stock, pricing, supplier manage කරන්නේ කොහොමද?",
      "Financial management – ලාභ, loss, cashflow, profit plan හදන්න​ ",
      " Digital marketing – Facebook/Instagram/TikTok marketing, FB post boost, AI tools use කරලා ad, caption, design හදන්න​"
    ],
    stats: [
      { label: "මුදල් ආපසු ගෙවීමේ වගකීම", icon: RefreshCcw },
      { label: "AI තාක්ෂණය", icon: Zap },
      { label: "සප්ලයර් ලැයිස්තුව", icon: BookOpen },
      { label: "වෙබ් ස්ටෝර් පහසුකම", icon: Globe }
    ],
    price: "රු. 5,500",
    oldPrice: "රු. 12,000",
    buyNow: "WhatsApp හරහා සම්බන්ධ වන්න",
    specialOffer: "පළමු ලියාපදිංචි 50 දෙනාට පමණයි!",
    offers: [
      "නොමිලේ Online Web Store එකක්",
      "පළමු කලෙක්ෂන් එකට නොමිලේ Designs",
      "අපේ T-shirts සඳහා 50% වට්ටමක්",
      "අඩු මිල සප්ලයර්ස්ලාගේ දුරකථන අංක"
    ],
    guarantee: "අපේ ප්‍රබල පොරොන්දුව: පාඨමාලාවෙන් පසු ඔබට විකුණුම් කරගත නොහැකි වුවහොත් මුදල් ආපසු ගෙවනු ලැබේ!",
    contactUs: "අදම ලියාපදිංචි වන්න",
    formName: "ඔබේ නම",
    formPhone: "WhatsApp අංකය",
    formMsg: "ඔබේ බලාපොරොත්තුව (අත්‍යවශ්‍ය නොවේ)",
    submit: "ඇතුළත් වන්න"
  }
};

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function App() {
  const [lang, setLang] = useState('si');
  const [isScrolled, setIsScrolled] = useState(false);
  const t = content[lang];
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const baseMsg = lang === 'en' ? `New T-Shirt Course Registration:` : `ටී-ෂර්ට් කෝස් එකට අලුත් ලියාපදිංචියක්:`;
    const fullMessage = `${baseMsg}\n\n👤 Name: ${formData.name}\n📞 WhatsApp: ${formData.phone}\n💬 Message: ${formData.message}`;
    const whatsappUrl = `https://wa.me/94703755312?text=${encodeURIComponent(fullMessage)}`;
    window.open(whatsappUrl, '_blank');
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-amber-500/30 selection:text-white relative">
      
      {/* Background Glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-amber-900/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 blur-[120px] rounded-full" />
      </div>

      {/* Nav */}
      <nav className={`sticky top-0 left-0 right-0 z-[100] transition-all duration-500 border-b ${
          isScrolled ? 'bg-slate-950/90 backdrop-blur-2xl py-3 border-white/10 shadow-2xl' : 'bg-transparent py-6 border-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex flex-col cursor-pointer">
            <span className="font-serif text-2xl font-bold tracking-widest text-white">
              AROMI <span className="text-amber-500">FASHION</span>
            </span>
          </div>
          
          <button onClick={() => setLang(lang === 'en' ? 'si' : 'en')} className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all">
            <Globe size={16} className="text-amber-500" />
            <span className="text-xs font-bold uppercase">{lang === 'en' ? 'සිංහල' : 'English'}</span>
          </button>
        </div>
      </nav>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 py-12 md:py-24 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-full text-amber-500 text-xs font-bold uppercase tracking-widest mb-6">
              <TrendingUp size={14} /> Passive Income Strategy
            </div>
            
            <h1 className="text-4xl md:text-7xl font-serif font-bold mb-6 leading-tight text-white">
              {t.title} <br/>
              <span className="text-xl md:text-3xl bg-gradient-to-r from-amber-200 to-amber-500 bg-clip-text text-transparent italic">
                {t.subtitle}
              </span>
            </h1>
            
            <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-xl">
              {t.description}
            </p>

            <div className="grid sm:grid-cols-2 gap-3 mb-10">
              {t.features.map((feat, i) => (
                <div key={i} className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
                  <CheckCircle2 className="text-amber-500" size={18} />
                  <span className="text-slate-300 text-sm">{feat}</span>
                </div>
              ))}
            </div>

            <div className="bg-amber-500/5 border border-amber-500/20 p-4 rounded-2xl mb-10">
               <p className="text-amber-500 font-bold text-sm italic">
                 <ShieldCheck className="inline mr-2" size={18}/> {t.guarantee}
               </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 mb-8">
              <div className="flex flex-col">
                <span className="text-slate-500 line-through text-lg">{t.oldPrice}</span>
                <span className="text-4xl md:text-5xl font-bold text-white tracking-tighter">{t.price}</span>
              </div>
              <div className="bg-amber-500 text-black px-4 py-1 rounded-full font-black text-xs uppercase shadow-lg shadow-amber-500/20">
                Course Fee
              </div>
            </div>

            <motion.a 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href={`https://wa.me/94703755312?text=${encodeURIComponent("I want to join the T-Shirt Business Course")}`}
              className="inline-flex items-center justify-center gap-4 bg-[#25D366] text-white px-8 py-5 rounded-2xl font-bold text-lg shadow-2xl transition-all w-full md:w-auto"
            >
              <MessageCircle fill="currentColor" size={24} />
              {t.buyNow}
            </motion.a>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="relative">
            <div className="absolute -inset-10 bg-amber-500/20 blur-[100px] rounded-full opacity-30"></div>
            <div className="relative bg-slate-900 border border-white/10 p-4 rounded-[2.5rem] overflow-hidden">
               <img src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800" alt="T-Shirt Business" className="rounded-[2rem] w-full" />
               <div className="absolute top-8 right-8 bg-white text-black p-4 rounded-2xl font-bold shadow-2xl flex flex-col items-center">
                  <Percent className="text-amber-600 mb-1" />
                  <span className="text-xs">LIMITED</span>
                  <span className="text-xl">OFFER</span>
               </div>
            </div>
          </motion.div>
        </section>

        {/* Bonus Section */}
        <section className="bg-slate-950/50 py-24 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">{t.specialOffer}</h2>
              <p className="text-amber-500 tracking-widest uppercase text-sm font-bold">Exclusive Bonus Package</p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-6">
              {t.offers.map((offer, i) => (
                <motion.div key={i} {...fadeInUp} transition={{ delay: i * 0.1 }} className="p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-amber-500/50 transition-colors">
                  <div className="bg-amber-500/10 w-12 h-12 rounded-full flex items-center justify-center mb-6">
                    <Sparkles className="text-amber-500" size={24} />
                  </div>
                  <p className="font-bold text-slate-200 leading-snug">{offer}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer / Form */}
        <footer className="relative bg-slate-950 pt-24 pb-12 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24">
            <div>
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8">{t.contactUs}</h2>
              <p className="text-xl text-slate-400 mb-12">Don't wait. Your next income source is just one click away. Join the only academy in Sri Lanka that supports you even after the course.</p>
              
              <div className="flex items-center gap-6 mb-8">
                <div className="bg-white/5 p-5 rounded-2xl border border-white/10">
                  <Phone size={28} className="text-amber-500" />
                </div>
                <div>
                  <p className="text-slate-500 text-xs uppercase tracking-widest font-bold">WhatsApp Hotline</p>
                  <p className="text-2xl text-white font-medium">070 375 5312</p>
                </div>
              </div>
            </div>

            <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/10 backdrop-blur-md">
              <form className="space-y-6" onSubmit={handleContactSubmit}>
                <div>
                  <label className="text-xs uppercase tracking-widest text-amber-500 font-bold block mb-2">{t.formName}</label>
                  <input required type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-slate-900 border border-white/10 rounded-xl px-6 py-4 text-white focus:border-amber-500 outline-none" />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest text-amber-500 font-bold block mb-2">{t.formPhone}</label>
                  <input required type="text" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full bg-slate-900 border border-white/10 rounded-xl px-6 py-4 text-white focus:border-amber-500 outline-none" />
                </div>
                <button type="submit" className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-black py-5 rounded-xl font-black text-lg uppercase tracking-widest hover:scale-[1.02] transition-all">
                  {t.submit}
                </button>
              </form>
            </div>
          </div>
          
          <div className="mt-24 text-center text-slate-600 text-xs border-t border-white/5 pt-12">
            <p>© 2025 Aromi Fashion Academy - Sri Lanka. Crafted for Excellence.</p>
          </div>
        </footer>
      </main>
    </div>
  );
}