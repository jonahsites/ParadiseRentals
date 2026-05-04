/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, ArrowRight, Shield, Zap, 
  MapPin, Car, Gem, ShieldCheck, Check,
  Instagram, Map, Phone, Clock, Info,
  Menu, X, Star
} from 'lucide-react';

const LOGO_URL = "https://scontent-lga3-3.cdninstagram.com/v/t51.82787-19/613565078_18006989093833230_2450913636284998614_n.jpg?cb=8438d1d6-89aba764&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby44MDAuYzIifQ&_nc_ht=scontent-lga3-3.cdninstagram.com&_nc_cat=106&_nc_oc=Q6cZ2gGO9g3UkujbI23jqJg9CV2q9X6YZf8M4c8MffB554zvfVKiBwwNXNwu42j70FMkEHPlrg2XOd-8DzU-WMW9y40I&_nc_ohc=qxG31ghNLJkQ7kNvwEOBWpM&_nc_gid=l-MIWK61l1xYFcdAgYeOzg&edm=AP4sbd4BAAAA&ccb=7-5&oh=00_Af5T3D9qwoc_fEdLdhm5AjKkIyR2wsTBz7gnK4oUrAWXfg&oe=69FDC069&_nc_sid=7a9f4b";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-paradise-dark/80 backdrop-blur-xl py-4 border-b border-paradise-pink/20' : 'bg-transparent py-8'}`}>
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="absolute inset-0 bg-paradise-pink blur-lg opacity-40 rounded-full animate-pulse"></div>
            <img src={LOGO_URL} alt="Paradise Rentals" className="w-14 h-14 rounded-full border-2 border-paradise-blue/50 relative z-10" />
          </div>
          <div className="flex flex-col">
            <span className="text-white font-display font-black tracking-widest uppercase text-2xl leading-none">PARADISE</span>
            <span className="text-paradise-pink font-accent text-lg -mt-2 ml-1 drop-shadow-sm">Rentals</span>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-10">
          {['The Fleet', 'Services', 'Locations', 'Booking'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-white font-tech text-[11px] uppercase tracking-[0.3em] font-bold hover:text-paradise-blue transition-all relative group">
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-paradise-pink group-hover:w-full transition-all duration-300 shadow-[0_0_8px_var(--color-paradise-pink)]"></span>
            </a>
          ))}
          <a href="tel:6043887509" className="px-6 py-2.5 bg-paradise-gradient text-white text-sm font-display tracking-[0.2em] rounded-full hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,0,229,0.3)]">
            Book Now
          </a>
        </div>

        <button className="lg:hidden text-white p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed inset-0 top-[88px] bg-paradise-dark z-50 p-8"
          >
            <div className="flex flex-col gap-8">
              {['The Fleet', 'Services', 'Locations', 'Policy'].map((item) => (
                <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-4xl font-display font-black text-white italic hover:text-paradise-blue transition-colors" onClick={() => setMobileMenuOpen(false)}>
                  {item}
                </a>
              ))}
              <div className="mt-8 pt-8 border-t border-white/5">
                <span className="text-paradise-pink text-xs uppercase tracking-[0.5em] block mb-4 font-bold">Contact Us</span>
                <p className="text-white text-2xl font-bold mb-2">604-388-7509</p>
                <p className="text-white/60">Vancouver BC 📍</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="relative h-screen min-h-[850px] w-full flex flex-col items-center justify-center overflow-hidden font-sans bg-paradise-dark">
    {/* Grid Background Effect */}
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
    
    <div className="absolute inset-0 z-0 overflow-hidden">
      <img src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=2670" className="w-full h-full object-cover opacity-40 scale-110 blur-[2px]" alt="Luxury Supercar" />
      <div className="absolute inset-0 bg-gradient-to-t from-paradise-dark via-paradise-dark/20 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-paradise-dark/80 via-transparent to-paradise-dark/80" />
    </div>

    <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center text-center px-6">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="mb-6 flex items-center gap-4"
      >
        <span className="h-px w-12 bg-paradise-blue"></span>
        <span className="text-[12px] font-bold tracking-[0.8em] text-paradise-blue uppercase">Vancouver's Premier Registry</span>
        <span className="h-px w-12 bg-paradise-blue"></span>
      </motion.div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative mb-12"
      >
        <h1 className="text-[18vw] lg:text-[12vw] font-display font-black italic tracking-tighter leading-none text-white uppercase select-none">
          PARADISE
          <span className="block text-outline text-paradise-pink drop-shadow-[0_0_15px_rgba(255,0,229,0.5)]">RENTALS</span>
        </h1>
        <div className="absolute -top-10 -right-20 hidden lg:block rotate-12">
            <span className="px-6 py-2 bg-paradise-pink text-white font-black text-sm uppercase skew-x-[-20deg] shadow-[5px_5px_0_var(--color-paradise-blue)]">EST 2024</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="flex flex-col md:flex-row gap-6 items-center"
      >
        <button className="px-12 py-5 bg-paradise-gradient text-white font-display text-lg tracking-[0.2em] rounded-lg transition-all hover:scale-110 hover:shadow-[0_0_40px_rgba(255,0,229,0.5)] active:scale-95 shadow-[0_10px_40px_rgba(0,210,255,0.2)]">
          Explore the Fleet
        </button>
        <div className="flex flex-col items-start px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl">
           <span className="text-paradise-blue text-[10px] font-bold font-tech uppercase tracking-[0.2em] mb-1">Direct Hotline</span>
           <span className="text-white text-xl font-display tracking-widest">604-388-7509</span>
        </div>
      </motion.div>
    </div>
    
    <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 hidden md:block">
      <motion.div 
        animate={{ y: [0, 15, 0], opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="flex flex-col items-center gap-2"
      >
        <span className="text-[10px] text-white/40 uppercase tracking-[0.5em] font-medium">Scroll to Cruise</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-paradise-blue to-transparent" />
      </motion.div>
    </div>
  </section>
);

const ServicesSection = () => (
  <section id="services" className="py-24 bg-paradise-dark relative border-y border-white/5">
    <div className="max-w-[1400px] mx-auto px-6 md:px-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {[
          { title: "Chauffeur", icon: <Shield size={32} />, desc: "Professional executive transport service." },
          { title: "Weddings", icon: <Star size={32} />, desc: "Elegance for your most memorable day." },
          { title: "Music Videos", icon: <Zap size={32} />, desc: "The perfect prop for your production." }
        ].map((service, i) => (
          <div key={i} className="group p-10 bg-white/2 border border-white/10 rounded-2xl hover:border-paradise-blue/50 hover:bg-white/5 transition-all">
             <div className="text-paradise-blue mb-6 group-hover:scale-110 group-hover:text-paradise-pink transition-all duration-500">
                {service.icon}
             </div>
             <h3 className="text-2xl font-display font-black text-white italic mb-4 uppercase">{service.title}</h3>
             <p className="text-white/50 leading-relaxed font-body">{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FeatureGrid = () => {
  const cars = [
    { name: "Cullinan", category: "Rolls Royce", img: "https://images.unsplash.com/photo-1631214499520-7a14d0a89e82?auto=format&fit=crop&q=80&w=800" },
    { name: "Huracán EVO", category: "Lamborghini", img: "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&q=80&w=800" },
    { name: "718 Spyder", category: "Porsche", img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800" },
    { name: "Range Rover", category: "Autobiography", img: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800" }
  ];

  return (
    <section id="the-fleet" className="py-32 bg-paradise-dark px-6 md:px-12 relative">
      <div className="max-w-[1600px] mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-paradise-pink text-xs uppercase tracking-[0.6em] font-bold mb-4 block underline decoration-paradise-blue underline-offset-8">Curated Registry</span>
            <h2 className="text-6xl md:text-8xl font-display font-black italic text-white tracking-tighter leading-none mb-6">
              THE <span className="text-paradise-blue">FLEET</span>
            </h2>
            <p className="text-white/50 text-sm md:text-lg leading-relaxed tracking-wide font-body max-w-xl">
              From elite exotic icons to daily luxury drivers. We provide the soundtrack for the Vancouver lifestyle.
            </p>
          </div>
          <button className="flex items-center gap-4 text-paradise-pink hover:text-paradise-blue transition-all group px-8 py-4 border border-paradise-pink/30 rounded-xl hover:border-paradise-blue">
            <span className="text-[12px] uppercase tracking-[0.4em] font-black italic">Full Inventory</span>
            <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cars.map((car, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -15 }}
              className="relative group aspect-[3/4] overflow-hidden rounded-2xl bg-white/5 border border-white/10 cursor-pointer"
            >
              <img src={car.img} alt={car.name} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-paradise-dark via-transparent to-transparent opacity-90" />
              <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end">
                <div className="flex flex-col">
                  <span className="text-paradise-blue text-[10px] font-black uppercase tracking-[0.5em] mb-2">{car.category}</span>
                  <span className="text-white text-3xl font-display font-black italic tracking-tighter uppercase">{car.name}</span>
                </div>
                <div className="w-14 h-14 rounded-full flex items-center justify-center border border-white/20 group-hover:border-paradise-pink group-hover:bg-paradise-pink group-hover:text-white transition-all shadow-xl backdrop-blur-sm">
                  <ChevronRight size={28} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ImportantInfo = () => (
  <section id="policy" className="py-32 bg-paradise-white px-6 md:px-12 relative">
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-24 items-center">
      <div className="relative">
        <div className="absolute -top-10 -left-10 w-64 h-64 bg-paradise-blue/20 rounded-full blur-3xl z-0" />
        <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-paradise-pink/20 rounded-full blur-3xl z-0" />
        <div className="relative z-10 p-2 bg-gradient-to-br from-paradise-blue to-paradise-pink rounded-[40px] shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=2670" 
            className="w-full h-[650px] object-cover rounded-[36px]" 
            alt="Paradise Fleet Details"
          />
        </div>
        <div className="absolute -bottom-10 left-10 bg-paradise-dark p-10 text-white z-20 shadow-2xl rounded-2xl hidden lg:block border border-paradise-pink/30">
           <span className="text-paradise-blue text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">Our Promise</span>
           <h3 className="text-4xl font-display font-black italic leading-none mb-6">GOLD <br /><span className="text-paradise-pink">STANDARD.</span></h3>
           <p className="text-white/40 text-[10px] uppercase tracking-[0.3em] font-bold">Paradise Vancouver // BC 📍</p>
        </div>
      </div>

      <div className="flex flex-col gap-12">
        <div className="flex flex-col">
          <span className="text-paradise-pink text-xs uppercase tracking-[0.6em] font-black mb-6 block">Rental Tiers</span>
          <h2 className="text-6xl md:text-8xl font-display font-black tracking-tighter leading-[0.9] text-paradise-dark italic mb-8 uppercase">
            YOUR <br /><span className="text-paradise-blue">TIMELINE.</span>
          </h2>
          <p className="text-paradise-dark/70 text-lg leading-relaxed font-body font-medium">
             Tailored rental protocols designed to fit your unique schedule. Whether it's a day trip or a monthly residence.
          </p>
        </div>

        <div className="grid gap-6">
          {[
            { title: "Day-to-Day", desc: "For those immediate moments of luxury and performance pulse.", color: "bg-paradise-blue" },
            { title: "Weekly & Bi-Weekly", desc: "Extended business or leisure arrangements with premium rates.", color: "bg-paradise-pink" },
            { title: "Monthly Registry", desc: "Long-term bespoke automotive companionship in the city.", color: "bg-paradise-dark" },
          ].map((item, i) => (
            <div key={i} className="flex gap-6 group bg-paradise-bg p-8 transition-all rounded-3xl border-2 border-transparent hover:border-paradise-blue/20">
              <div className={`w-3 h-12 rounded-full shrink-0 ${item.color} group-hover:scale-y-125 transition-transform`} />
              <div className="flex flex-col gap-1">
                <span className="text-xl font-display font-black uppercase tracking-tight text-paradise-dark italic">{item.title}</span>
                <p className="text-paradise-dark/50 text-sm leading-relaxed font-body font-semibold">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer id="booking" className="pt-32 pb-12 bg-paradise-dark text-white px-6 md:px-12 relative">
    <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-paradise-pink/30 to-transparent"></div>
    <div className="max-w-[1600px] mx-auto text-font-body">
      <div className="grid lg:grid-cols-12 gap-20 pb-24 border-b border-white/5">
        <div className="lg:col-span-12 flex flex-col items-center text-center gap-10 mb-12">
            <h2 className="text-5xl md:text-8xl font-display font-black italic tracking-tighter leading-none text-white uppercase">RESERVE YOUR <span className="text-paradise-blue">PARADISE.</span></h2>
            <div className="flex flex-wrap justify-center gap-8 font-display font-black text-2xl uppercase tracking-tighter">
                <span className="text-paradise-pink flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-paradise-pink animate-ping"></div>CHAUFFEUR</span>
                <span className="text-white">WEDDINGS</span>
                <span className="text-paradise-blue">MUSIC VIDEOS</span>
            </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-10">
          <div className="flex items-center gap-4">
            <img src={LOGO_URL} alt="Paradise" className="w-20 h-20 rounded-full border-2 border-paradise-blue/30" />
            <div className="flex flex-col">
              <span className="text-white font-display font-black tracking-widest uppercase text-3xl italic leading-none">PARADISE</span>
              <span className="text-paradise-pink text-xs tracking-[0.5em] uppercase mt-2 font-bold">VANCOUVER BC 📍</span>
            </div>
          </div>
          <p className="text-white/40 leading-relaxed font-medium max-w-md text-lg">
            Setting the elite standard for Vancouver's premium automotive rental scene. Day-to-day, weekly, and monthly solutions.
          </p>
          <div className="flex gap-6">
             {[
               { icon: <Instagram size={24} />, link: "#" },
               { icon: <Phone size={24} />, link: "tel:6043887509" },
               { icon: <MapPin size={24} />, link: "#" }
             ].map((social, i) => (
               <a key={i} href={social.link} className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-paradise-gradient hover:border-white/20 transition-all cursor-pointer shadow-lg">
                  {social.icon}
               </a>
             ))}
          </div>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-10">
          <span className="text-xs uppercase tracking-[0.5em] font-black text-paradise-blue">Protocol</span>
          <div className="flex flex-col gap-6">
            {['The Fleet', 'Rental Info', 'Chauffeur Service', 'Contact Registry'].map(item => (
              <a key={item} href="#" className="text-white/60 hover:text-paradise-pink transition-all text-lg font-display font-black italic uppercase tracking-tighter">{item}</a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-10">
          <span className="text-xs uppercase tracking-[0.5em] font-black text-paradise-pink">Hotline Enquiry</span>
          <p className="text-white/40 leading-relaxed">Direct line for immediate inquiry and bespoke booking.</p>
          <div className="flex flex-col gap-4">
              <a href="tel:6043887509" className="text-5xl font-display font-black italic text-paradise-blue hover:text-paradise-pink transition-colors">604-388-7509</a>
              <div className="flex items-center gap-4 text-white/30 text-xs font-black uppercase tracking-widest">
                  <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500"></div> AVAILABLE 24/7</span>
              </div>
          </div>
        </div>
      </div>

      <div className="pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col gap-1">
            <span className="text-[10px] text-white/30 uppercase tracking-[0.4em] font-bold">© 2024 Paradise Rentals Vancouver.</span>
            <span className="text-[10px] text-white/10 uppercase tracking-[0.2em]">Exotic Registry Protocol BC-604</span>
        </div>
        <div className="flex gap-10 items-center opacity-30 brightness-0 invert">
           <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-4" alt="Visa" />
           <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-6" alt="Mastercard" />
           <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="h-5" alt="Paypal" />
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="bg-paradise-dark min-h-screen selection:bg-paradise-pink selection:text-white font-body selection:shadow-none">
      <Navbar />
      <main>
        <Hero />
        <ServicesSection />
        <FeatureGrid />
        <ImportantInfo />
      </main>
      <Footer />
    </div>
  );
}
