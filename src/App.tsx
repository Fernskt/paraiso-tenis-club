import React from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { MessageCircle, MapPin, Clock, Phone, Instagram, Facebook, ChevronDown } from "lucide-react";
import { Button } from "./components/ui/button";
import { Navbar } from "./components/Navbar";
import { AnimatedBackground, GrassTexture } from "./components/AnimatedBackground";
import { BookingForm } from "./components/BookingForm";
import { SportSection } from "./components/SportSection";
import { PricingSection } from "./components/PricingSection";
import videoSrc from "./assets/video.mp4";
import img1 from "./assets/img1.jpg";
import img2 from "./assets/img2.jpg";
import img3 from "./assets/img3.jpg";
import img6 from "./assets/img6.jpg";
import img5 from "./assets/img5.jpg";
import logo from "./assets/logo.png";
import logo3 from "./assets/logo3.png";
const video = videoSrc;

const tenisImages = [img1, img2, img6];
const paddleImages = [img3, img1, img5];

export default function App() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const abrirWhatsApp = () => {
    window.open("https://wa.me/5491160428780", "_blank");
  };

  const scrollToBooking = () => {
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToPrecios = () => {
    document.getElementById("precios")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-black overflow-x-hidden">
      {/* Textura de césped global */}
      <GrassTexture />

      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-20">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <video
            className="w-full h-full object-cover"
            src={video}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
          />
          {/* Lighter Overlay con gradiente desde la izquierda */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/40" />
        </div>

        {/* Animated Background Effects */}
        <AnimatedBackground />

        {/* Hero Content - Aligned Left */}
        <motion.div
          style={{ opacity }}
          className="relative z-10 px-4 md:px-8 lg:px-8 max-w-7xl mx-auto w-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-left max-w-3xl"
          >
            {/* Logo/Emoji */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mb-10 flex flex-col md:flex-row"
            >
              <img src={logo} width={250} alt="Paraiso Tenis Logo" className="object-contain" />
              <img src={logo3} width={500} alt="Paraiso Tenis Logo Alternate" className="h-22 md:h-22 object-contain ml-4" />
            </motion.div>

            {/* <motion.h1
              className="text-white mb-6 text-4xl md:text-6xl lg:text-9xl uppercase tracking-widest leading-none"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <span className="block">PARAISO</span>
            </motion.h1> */}

          {/*   <motion.p
              className="text-white/90 text-sm md:text-3xl mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              Tenis y Paddle en Adrogué.
              <br />
              <span className="text-green-400 uppercase tracking-wider">Reservá fácil.</span>
            </motion.p> */}

            <motion.div
              className="flex flex-col sm:flex-row gap-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  onClick={scrollToBooking}
                  className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white h-16 px-10 text-lg cursor-pointer uppercase tracking-widest shadow-2xl shadow-green-500/50"
                >
                  <MessageCircle className="w-6 h-6 mr-2" />
                  Reservar Turno
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  onClick={scrollToPrecios}
                  className="bg-white/10 backdrop-blur-md border-2 border-white/30 text-white hover:bg-white/20 h-16 px-10 text-lg cursor-pointer uppercase tracking-widest shadow-xl"
                >
                  Ver Precios
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-12 right-8 md:right-16 cursor-pointer"
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          onClick={scrollToBooking}
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-green-400 text-lg uppercase tracking-widest rotate-90 origin-center whitespace-nowrap">Scroll</span>
            <ChevronDown className="w-10 h-10 text-green-400" />
          </div>
        </motion.div>
      </section>

      {/* Booking Form Section */}
      <section id="booking" className="py-24 md:py-32 px-4 bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="mb-4 uppercase tracking-widest text-white text-4xl md:text-5xl">
              Sistema de Reserva
            </h2>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">
              Completá el formulario en 3 simples pasos y confirmá tu turno por WhatsApp
            </p>
          </motion.div>
          <BookingForm />
        </div>
      </section>

      {/* Tenis Section */}
      <SportSection
        id="tenis"
        title="Tenis"
        emoji="🎾"
        courts={7}
        description="7 canchas listas para jugar todos los días. Entrená, competí, viví el deporte. Nuestras canchas de polvo de ladrillo están en perfecto estado para que disfrutes cada partido al máximo."
        imageUrls={tenisImages}
      />

      {/* Paddle Section */}
      <SportSection
        id="paddle"
        title="Paddle"
        emoji="🏓"
        courts={8}
        description="8 canchas con césped sintético. El lugar ideal para compartir con amigos y familia. Jugá en las mejores instalaciones de la zona."
        imageUrls={paddleImages}
        reverse
      />

      {/* Pricing Section */}
      <PricingSection />

      {/* Location Section */}
      <section id="ubicacion" className="py-24 px-4 bg-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black to-gray-900" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="mb-4 uppercase tracking-widest text-white text-4xl md:text-5xl">
              Ubicación
            </h2>
            <p className="text-gray-400 text-lg">
              Fácil acceso desde toda la zona sur
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <motion.div
                className="flex items-start gap-4"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-red-500/30">
                  <MapPin className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="mb-2 uppercase tracking-widest text-white text-xl">Dirección</h3>
                  <p className="text-gray-400 text-lg">30 de Septiembre 1300, B1846 Adrogué, Buenos Aires</p>
                </div>
              </motion.div>

              <motion.div
                className="flex items-start gap-4"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/30">
                  <Clock className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="mb-2 uppercase tracking-widest text-white text-xl">Horarios</h3>
                  <p className="text-gray-400 text-lg">Lunes a Sábado: 8:00 a 00:00 hs</p>
                  <p className="text-red-400 mt-1">Cerrado los domingos</p>
                </div>
              </motion.div>

              <motion.div
                className="flex items-start gap-4"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-green-500/30">
                  <Phone className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="mb-2 uppercase tracking-widest text-white text-xl">WhatsApp</h3>
                  <p className="text-gray-400 text-lg">+54 9 11 6042 8780</p>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      onClick={abrirWhatsApp}
                      className="mt-3 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 cursor-pointer shadow-lg shadow-green-500/30"
                    >
                      Contactar ahora
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl overflow-hidden shadow-2xl shadow-black/50 h-[500px] border-2 border-gray-700"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3276.627948998231!2d-58.39946461726307!3d-34.79014040298177!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcd3412a95212d%3A0x22a04eb69bda7e32!2sClub%20Paraiso%20Tenis%2FPadel%20Adrogue!5e0!3m2!1ses!2sar!4v1763515321965!5m2!1ses!2sar"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa de ubicación"
              ></iframe>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-32 px-4 bg-gradient-to-br from-black via-green-950 to-black text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.h2
              className="text-white mb-8 text-5xl md:text-7xl uppercase tracking-widest"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              Reservá tu cancha ahora mismo
            </motion.h2>
            
            <motion.p
              className="text-white/90 text-xl md:text-2xl mb-12 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
             
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={scrollToBooking}
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 h-20 px-12 text-2xl cursor-pointer uppercase tracking-widest shadow-2xl shadow-green-500/50"
              >
                <MessageCircle className="w-8 h-8 mr-3" />
                Reservar
              </Button>
            </motion.div>

            {/* Decoración */}
            <motion.div
              className="mt-16 flex items-center justify-center gap-8 text-white/60"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <motion.div
                className="text-center"
                whileHover={{ scale: 1.05 }}
              >
                <p className="text-4xl mb-1 text-green-400">15</p>
                <p className="text-sm uppercase tracking-widest">Canchas</p>
              </motion.div>
              <div className="w-px h-12 bg-white/20" />
              <motion.div
                className="text-center"
                whileHover={{ scale: 1.05 }}
              >
                <p className="text-4xl mb-1 text-yellow-400">16h</p>
                <p className="text-sm uppercase tracking-widest">Diarias</p>
              </motion.div>
              <div className="w-px h-12 bg-white/20" />
              <motion.div
                className="text-center"
                whileHover={{ scale: 1.05 }}
              >
                <p className="text-4xl mb-1 text-blue-400">6/7</p>
                <p className="text-sm uppercase tracking-widest">Días</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-16 px-4 border-t border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* Logo y descripción */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src={logo} alt="Paraiso Tenis Logo" className="h-10 object-contain" />
                <img src={logo3} alt="Paraiso Tenis Logo Alternate" className="h-10 object-contain" />
                
              </div>
              <p className="text-gray-400 leading-relaxed">
                El mejor lugar para practicar tenis y paddle en Adrogué. Canchas de primera calidad y atención personalizada.
              </p>
            </div>

            {/* Información de contacto */}
            <div>
              <h3 className="text-white mb-4 uppercase tracking-widest">Contacto</h3>
              <div className="space-y-3 text-gray-400">
                <p className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-green-500" />
                  30 de Septiembre 1300, Adrogué
                </p>
                <p className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-blue-500" />
                  Lun - Sáb: 8:00 - 00:00
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-yellow-500" />
                  +54 9 11 6042 8780
                </p>
              </div>
            </div>

            {/* Redes sociales */}
            <div>
              <h3 className="text-white mb-4 uppercase tracking-widest">Síguenos</h3>
              <div className="flex gap-4">
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  href="https://www.instagram.com/paraisoadrogue/?hl=es"
                  className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center hover:shadow-lg hover:shadow-pink-500/50 transition-all cursor-pointer"
                  aria-label="Instagram"
                >
                  <Instagram className="w-6 h-6" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  href="#"
                  className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center hover:shadow-lg hover:shadow-blue-500/50 transition-all cursor-pointer"
                  aria-label="Facebook"
                >
                  <Facebook className="w-6 h-6" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  href="https://wa.me/5491160428780"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-700 rounded-xl flex items-center justify-center hover:shadow-lg hover:shadow-green-500/50 transition-all cursor-pointer"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="w-6 h-6" />
                </motion.a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-500 uppercase tracking-widest">
              © 2025 Paraiso Tenis Club — Tenis y Paddle en Adrogué
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}