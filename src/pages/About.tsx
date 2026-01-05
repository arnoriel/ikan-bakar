import { motion } from 'framer-motion';
import { Award, ShieldCheck, Heart, Users } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-32 pb-20 bg-ocean min-h-screen">
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-gold tracking-[0.4em] uppercase text-sm mb-4 font-bold">The Heritage</h2>
          <h1 className="text-5xl md:text-7xl font-playfair font-bold mb-6 italic text-white">Cerita <span className="text-gold">Lautan</span></h1>
          <p className="text-pearl/60 text-lg leading-relaxed">
            Berawal dari keinginan untuk menyajikan kesegaran hasil laut terbaik ke jantung Pondok Rajeg, kami membangun tempat di mana rasa dan kualitas bertemu dalam harmoni sempurna.
          </p>
        </motion.div>

        {/* Visual Storytelling */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="absolute -inset-4 border border-gold/20 rounded-[3rem] -z-10" />
            <img 
              src="https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&q=80" 
              className="rounded-[2.5rem] shadow-2xl gold-glow"
              alt="Chef working"
            />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <h3 className="text-4xl font-playfair font-bold text-white">Komitmen <span className="italic text-gold">Kesegaran</span></h3>
            <p className="text-pearl/60 text-lg">
              Kami bekerja sama langsung dengan nelayan lokal untuk memastikan setiap ikan yang masuk ke dapur kami adalah hasil tangkapan terbaik hari itu. Tidak ada kompromi untuk kesegaran.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                <Award className="text-gold mb-4 w-8 h-8" />
                <h4 className="font-bold text-white mb-2">Resep Otentik</h4>
                <p className="text-xs text-pearl/40">Bumbu rahasia yang diwariskan turun temurun.</p>
              </div>
              <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                <ShieldCheck className="text-gold mb-4 w-8 h-8" />
                <h4 className="font-bold text-white mb-2">Kualitas QC</h4>
                <p className="text-xs text-pearl/40">Standar kebersihan dan kualitas yang ketat.</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Values Section */}
        <div className="bg-white/5 rounded-[4rem] p-12 md:p-20 border border-white/10 text-center">
          <h3 className="text-3xl font-playfair font-bold text-gold mb-12 italic">Kenapa Memilih Kami?</h3>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: <Heart />, title: "Made with Love", desc: "Setiap hidangan disiapkan dengan dedikasi penuh." },
              { icon: <Users />, title: "Family Oriented", desc: "Suasana nyaman untuk momen hangat bersama keluarga." },
              { icon: <ShieldCheck />, title: "Trusted Quality", desc: "Super Partner dengan ratusan ulasan positif." }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="text-gold mb-6">{item.icon}</div>
                <h4 className="text-xl font-bold text-white mb-2 uppercase tracking-widest">{item.title}</h4>
                <p className="text-pearl/40">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;