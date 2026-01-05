import { motion } from 'framer-motion';
import { MapPin, Phone, Instagram } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-32 pb-20 bg-ocean min-h-screen">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Info Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:w-1/3 space-y-12"
          >
            <div>
              <h1 className="text-5xl font-playfair font-bold text-white mb-6">Hubungi <span className="text-gold italic">Kami</span></h1>
              <p className="text-pearl/60 text-lg">
                Siap mencicipi kelezatan laut terbaik? Kami menunggu kunjungan dan pesanan Anda.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="bg-gold/10 p-4 rounded-2xl text-gold">
                  <MapPin />
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase tracking-widest text-sm mb-1">Lokasi Resto</h4>
                  <p className="text-pearl/50">Jl. Raya Pondok Rajeg, Cibinong, Kab. Bogor</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-gold/10 p-4 rounded-2xl text-gold">
                  <Phone />
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase tracking-widest text-sm mb-1">Delivery & Reservasi</h4>
                  <p className="text-pearl/50">+62 812-3456-7890</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-gold/10 p-4 rounded-2xl text-gold">
                  <Instagram />
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase tracking-widest text-sm mb-1">Follow Us</h4>
                  <p className="text-pearl/50">@ikanbakarlautan_pondokrajeg</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:w-2/3 bg-white/5 p-8 md:p-12 rounded-[3rem] border border-white/10"
          >
            <h3 className="text-2xl font-bold text-white mb-8 italic">Kirim Pesan Langsung</h3>
            <form className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gold uppercase tracking-tighter">Nama Lengkap</label>
                <input type="text" placeholder="John Doe" className="w-full bg-ocean/50 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-gold transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gold uppercase tracking-tighter">Email</label>
                <input type="email" placeholder="john@example.com" className="w-full bg-ocean/50 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-gold transition-colors" />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-xs font-bold text-gold uppercase tracking-tighter">Subjek Pesan</label>
                <input type="text" placeholder="Reservasi Meja / Komplain / Kerjasama" className="w-full bg-ocean/50 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-gold transition-colors" />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-xs font-bold text-gold uppercase tracking-tighter">Pesan Anda</label>
                <textarea rows={5} placeholder="Halo, saya ingin..." className="w-full bg-ocean/50 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-gold transition-colors"></textarea>
              </div>
              <button className="md:col-span-2 bg-gold text-ocean py-5 rounded-2xl font-black hover:bg-white transition-all transform hover:scale-[1.02] shadow-xl">
                KIRIM PESAN SEKARANG
              </button>
            </form>
          </motion.div>

        </div>

        {/* Map Integration Placeholder */}
        <div className="mt-20 h-96 w-full rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl">
           <iframe 
             title="map"
             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15858.97652399159!2d106.8206124!3d-6.4277732!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69ebe40e118181%3A0x286311652174c832!2sPondok%20Rajeg%2C%20Cibinong%2C%20Bogor%20Regency%2C%20West%20Java!5e0!3m2!1sen!2sid!4v1700000000000"
             className="w-full h-full grayscale opacity-70 contrast-125"
             loading="lazy"
           ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;