import { useState, useEffect, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  Waves, X, Star, ArrowRight, Menu as MenuIcon, 
  Phone, Fish, Quote, Plus 
} from 'lucide-react';

// Import Pages (Pastikan file ini ada di folder src/pages/)
import About from './pages/About';
import Contact from './pages/Contact';
import menuData from './data.json';

// Komponen Helper: Auto scroll ke atas saat pindah halaman
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

// --- KOMPONEN HOME (KONTEN UTAMA LANDING PAGE) ---
const Home = ({ openFoodMenu }: { openFoodMenu: () => void }) => {
  const { scrollYProgress } = useScroll();
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* 1. HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ y: yParallax }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-ocean/20 via-ocean/60 to-ocean z-10" />
          <img
            src="https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80"
            className="w-full h-full object-cover scale-110"
            alt="Hero Background"
          />
        </motion.div>

        <div className="relative z-20 text-center max-w-5xl px-6">
          <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8 }}>
            <span className="inline-block bg-gold/20 text-gold px-4 py-2 rounded-full text-xs font-bold tracking-[0.3em] uppercase mb-6 border border-gold/30 backdrop-blur-sm">
              The Finest Seafood in Pondok Rajeg
            </span>
            <h1 className="text-6xl md:text-9xl font-playfair font-bold mb-8 leading-tight text-white text-shadow-xl">
              Kelezatan <br /> <span className="text-gold italic drop-shadow-2xl">Tanpa Batas</span>
            </h1>
            <button
              onClick={openFoodMenu}
              className="group bg-gold text-ocean px-12 py-5 rounded-full font-black text-lg flex items-center gap-3 hover:bg-white transition-all hover:scale-105 mx-auto shadow-2xl"
            >
              LIHAT MENU LENGKAP <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </button>
          </motion.div>
        </div>

        <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute bottom-20 left-10 hidden lg:block opacity-20">
          <Fish className="w-32 h-32 text-gold" />
        </motion.div>
      </section>

      {/* 2. MARQUEE PROMO */}
      <div className="bg-gold py-4 overflow-hidden whitespace-nowrap border-y border-white/20">
        <motion.div animate={{ x: [0, -1000] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="flex gap-20 text-ocean font-black text-2xl uppercase italic">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="flex items-center gap-4">
              <Star className="fill-current" /> DISKON 40% DI GOFOOD • IKAN SEGAR TIAP HARI •
            </span>
          ))}
        </motion.div>
      </div>

      {/* 3. PHILOSOPHY SECTION */}
      <section className="py-32 container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 border-l-4 border-t-4 border-gold opacity-30" />
            <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80" className="rounded-[3rem] shadow-2xl gold-glow" alt="Food" />
            <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-3xl text-ocean hidden md:block shadow-2xl">
              <p className="text-5xl font-black italic">10+</p>
              <p className="font-bold uppercase tracking-widest text-xs">Pilihan Sambal</p>
            </div>
          </motion.div>

          <div>
            <h2 className="text-gold font-bold tracking-[0.3em] uppercase mb-4 text-sm">Our Philosophy</h2>
            <h3 className="text-5xl font-playfair font-bold mb-8 leading-tight italic text-white">Kesegaran Laut <br /> Langsung ke Meja Anda</h3>
            <p className="text-pearl/60 text-lg leading-relaxed mb-10">
              Setiap ikan yang kami sajikan dipilih secara teliti untuk memastikan kualitas rasa yang manis dan gurih. Dipadu dengan bumbu rahasia warisan nusantara.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="font-bold text-gold text-2xl mb-2 italic">Fresh Daily</h4>
                <p className="text-sm text-pearl/40">Ikan laut & tawar tiba setiap pagi.</p>
              </div>
              <div>
                <h4 className="font-bold text-gold text-2xl mb-2 italic">Best Spices</h4>
                <p className="text-sm text-pearl/40">Menggunakan rempah alami pilihan.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TESTIMONIALS */}
      <section className="py-32 bg-white/5">
        <div className="container mx-auto px-6 text-center">
          <Quote className="mx-auto text-gold w-16 h-16 opacity-20 mb-6" />
          <h3 className="text-4xl font-playfair font-bold italic text-white mb-20">Apa Kata Mereka?</h3>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            {[
              { name: "Andi Wijaya", text: "Ikan bakar paling meresap bumbunya. Sambal mangganya juara!" },
              { name: "Siska Putri", text: "Tempat favorit keluarga. Ikan segar dan suasana premium." },
              { name: "Budi Santoso", text: "Gak pernah kecewa sama Gurame Bakarnya. Kualitas bintang 5!" }
            ].map((t, i) => (
              <motion.div key={i} whileHover={{ y: -10 }} className="p-10 bg-ocean border border-white/10 rounded-[2rem] relative overflow-hidden group transition-all">
                <Star className="text-gold fill-current w-8 h-8 opacity-10 absolute top-8 right-8" />
                <p className="text-pearl/70 italic mb-8">"{t.text}"</p>
                <p className="font-bold text-gold uppercase tracking-widest text-sm">— {t.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

// --- MAIN APP COMPONENT ---
const App = () => {
  const [isFoodMenuOpen, setIsFoodMenuOpen] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState('Semua');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categories = useMemo(() => ['Semua', ...new Set(menuData.menu.map(item => item.category))], []);
  const filteredMenu = useMemo(() => activeCategory === 'Semua' ? menuData.menu : menuData.menu.filter(item => item.category === activeCategory), [activeCategory]);

  return (
    <Router>
      <ScrollToTop />
      <div className="bg-ocean text-pearl min-h-screen font-sans selection:bg-gold selection:text-ocean overflow-x-hidden">
        
        {/* FLOATING WHATSAPP - PREMIUM RE-DESIGN */}
        <motion.a
          href="https://wa.me/628123456789"
          target="_blank"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-6 right-6 z-[100] flex items-center justify-center w-16 h-16 bg-[#25D366] rounded-full shadow-[0_10px_25px_-5px_rgba(37,211,102,0.4)] hover:shadow-[0_15px_30px_-5px_rgba(37,211,102,0.6)] transition-all group border-4 border-ocean/20 backdrop-blur-sm"
        >
          {/* Ping Animation Effect */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 group-hover:opacity-0 transition-opacity"></span>
          
          <Phone className="w-8 h-8 text-white fill-current relative z-10" />
        </motion.a>

        {/* NAVBAR */}
        <nav className={`fixed w-full z-[100] transition-all duration-700 ${scrolled ? "bg-ocean/90 backdrop-blur-xl py-4 border-b border-gold/20 shadow-2xl" : "bg-transparent py-8"}`}>
          <div className="container mx-auto px-6 flex justify-between items-center">
            <Link to="/" className="flex items-center gap-3 cursor-pointer group">
              <div className="bg-gold p-2 rounded-lg group-hover:rotate-12 transition-transform"><Waves className="text-ocean w-6 h-6" /></div>
              <span className="text-xl md:text-2xl font-playfair font-black tracking-tighter text-white uppercase italic">Ikan Bakar Lautan, Pondok Rajeg</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-10 text-[11px] font-bold tracking-[0.2em] uppercase">
              <Link to="/" className="hover:text-gold transition-colors">Home</Link>
              <Link to="/about" className="hover:text-gold transition-colors">About</Link>
              <Link to="/contact" className="hover:text-gold transition-colors">Contact</Link>
              <button onClick={() => setIsFoodMenuOpen(true)} className="bg-gold hover:bg-white text-ocean px-8 py-3 rounded-full transition-all shadow-xl font-black">EXPLORE MENU</button>
            </div>
            
            {/* Hamburger (Mobile) */}
            <button onClick={() => setIsNavOpen(true)} className="md:hidden text-gold"><MenuIcon className="w-8 h-8" /></button>
          </div>
        </nav>

        {/* --- MOBILE NAVIGATION DRAWER --- */}
        <AnimatePresence>
          {isNavOpen && (
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25 }} className="fixed inset-0 z-[200] bg-ocean flex flex-col items-center justify-center">
              <button onClick={() => setIsNavOpen(false)} className="absolute top-8 right-8 text-gold p-4 border border-gold/20 rounded-full"><X className="w-10 h-10" /></button>
              <div className="flex flex-col items-center gap-10 text-center">
                {['Home', 'About', 'Contact'].map((item) => (
                  <Link 
                    key={item} 
                    to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} 
                    onClick={() => setIsNavOpen(false)}
                    className="text-5xl font-playfair font-bold text-white hover:text-gold transition-colors italic"
                  >
                    {item}
                  </Link>
                ))}
                <button 
                  onClick={() => { setIsNavOpen(false); setIsFoodMenuOpen(true); }}
                  className="mt-6 bg-gold text-ocean px-12 py-5 rounded-full font-black uppercase tracking-widest text-lg shadow-2xl"
                >
                  Daftar Makanan
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* PAGE ROUTES */}
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home openFoodMenu={() => setIsFoodMenuOpen(true)} />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </AnimatePresence>

        {/* --- MODAL KATALOG MENU (2x2 Mobile Grid) --- */}
        <AnimatePresence>
          {isFoodMenuOpen && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[110] bg-ocean/98 backdrop-blur-3xl overflow-y-auto px-4 py-20">
              <button onClick={() => setIsFoodMenuOpen(false)} className="fixed top-8 right-8 z-[120] p-4 bg-gold rounded-full text-ocean hover:rotate-90 transition-transform shadow-2xl"><X className="w-8 h-8" /></button>
              
              <div className="container mx-auto">
                <div className="text-center mb-16">
                  <h2 className="text-5xl md:text-7xl font-playfair font-bold text-white mb-4 italic">Our <span className="text-gold">Menu</span></h2>
                  <div className="flex flex-wrap justify-center gap-2 mt-8">
                    {categories.map(cat => (
                      <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-6 py-2 rounded-full text-[10px] font-bold border transition-all uppercase tracking-widest ${activeCategory === cat ? "bg-gold text-ocean border-gold" : "border-white/20 text-white/50 hover:border-gold"}`}>{cat}</button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
                  {filteredMenu.map(item => (
                    <motion.div layout key={item.id} onClick={() => setSelectedItem(item)} className="group bg-white/5 border border-white/10 rounded-[2rem] p-3 md:p-4 cursor-pointer hover:border-gold/30 transition-all">
                      <div className="h-40 md:h-60 rounded-[1.5rem] overflow-hidden mb-4 relative">
                        <img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={item.name} />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"><Plus className="text-gold w-10 h-10" /></div>
                      </div>
                      <h4 className="text-sm md:text-xl font-bold truncate text-white mb-1">{item.name}</h4>
                      <p className="text-gold font-black text-sm md:text-lg">Rp {item.price.toLocaleString()}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* --- DETAIL ITEM MODAL --- */}
        <AnimatePresence>
          {selectedItem && (
            <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedItem(null)} className="absolute inset-0 bg-black/90 backdrop-blur-xl" />
              <motion.div initial={{ scale: 0.9, y: 50 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 50 }} className="relative bg-ocean border border-gold/30 rounded-[2.5rem] max-w-4xl w-full overflow-hidden flex flex-col md:flex-row shadow-2xl">
                <div className="md:w-1/2 h-64 md:h-auto"><img src={selectedItem.image} className="w-full h-full object-cover" alt={selectedItem.name} /></div>
                <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                  <span className="text-gold font-bold tracking-[0.3em] text-[10px] uppercase mb-4">{selectedItem.category}</span>
                  <h3 className="text-3xl md:text-4xl font-playfair font-bold mb-4 italic text-white">{selectedItem.name}</h3>
                  <p className="text-pearl/60 text-sm md:text-lg mb-8 leading-relaxed">{selectedItem.desc}</p>
                  <p className="text-3xl font-black text-gold mb-10">Rp {selectedItem.price.toLocaleString()}</p>
                  <a href={`https://wa.me/628123456789?text=Halo, saya ingin pesan: ${selectedItem.name}`} target="_blank" className="block text-center bg-gold text-ocean py-4 rounded-xl font-black hover:bg-white transition-all shadow-xl">ORDER ON WHATSAPP</a>
                  <button onClick={() => setSelectedItem(null)} className="mt-4 text-pearl/40 text-[10px] font-bold uppercase tracking-widest hover:text-white transition-colors">Tutup</button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* FOOTER */}
        <footer className="py-24 border-t border-white/10 text-center bg-black/20">
          <Waves className="text-gold mx-auto mb-10" />
          <h2 className="text-3xl font-playfair italic mb-10 text-white">Ikan Bakar Lautan Pondok Rajeg</h2>
          <div className="flex justify-center gap-10 mb-16 text-pearl/40 font-bold uppercase text-[10px] tracking-widest">
             <a href="#" className="hover:text-gold transition-colors">Instagram</a>
             <a href="#" className="hover:text-gold transition-colors">Maps</a>
          </div>
          <p className="text-pearl/10 text-[10px] tracking-[0.3em] uppercase italic">Copyright © 2026 • Taste the Sea</p>
        </footer>
      </div>
    </Router>
  );
};

export default App;
