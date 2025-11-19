import { motion } from "motion/react";
import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface SportSectionProps {
  id: string;
  title: string;
  emoji: string;
  courts: number;
  description: string;
  imageUrls: string[];
  reverse?: boolean;
}

export function SportSection({
  id,
  title,
  emoji,
  courts,
  description,
  imageUrls,
  reverse = false,
}: SportSectionProps) {
  const images = imageUrls && imageUrls.length > 0 ? imageUrls : [""];
  const [index, setIndex] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);

  React.useEffect(() => {
    if (isPaused || images.length <= 1) return;
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 2500);
    return () => clearInterval(t);
  }, [images.length, isPaused]);

  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setIndex((i) => (i + 1) % images.length);

  return (
    <section id={id} className="py-24 px-4 bg-gray-900 relative overflow-hidden">
      {/* Fondo decorativo */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 to-gray-900" />
      
      {/* Textura de césped */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%">
          <defs>
            <pattern
              id={`grass-${id}`}
              x="0"
              y="0"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 20 L5 10 M10 20 L15 8 M20 20 L25 12 M30 20 L35 9"
                stroke="currentColor"
                strokeWidth="0.5"
                fill="none"
                className="text-green-500"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#grass-${id})`} />
        </svg>
      </div>

      {/* Gradiente animado */}
      <motion.div
        className={`absolute ${reverse ? 'left-0' : 'right-0'} top-1/4 w-96 h-96 bg-green-500/5 rounded-full blur-[120px]`}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className={`grid md:grid-cols-2 gap-12 items-center ${reverse ? 'md:flex-row-reverse' : ''}`}>
          {/* Imagen (carrusel) */}
          <motion.div
            initial={{ opacity: 0, x: reverse ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={`relative ${reverse ? 'md:order-2' : ''}`}
          >
            <div
              className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border-2 border-green-500/20"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <motion.img
                key={images[index]}
                src={images[index]}
                alt={`${title} ${index + 1}`}
                className="w-full h-[500px] object-cover"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
              />
               {/* Overlay con gradiente */}
               <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
               
               {/* Badge flotante */}
            {/*    <div className="absolute top-6 right-6 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full px-6 py-3 shadow-lg shadow-yellow-500/50">
                 <p className="text-3xl">{emoji}</p>
               </div> */}

              {/* Controles prev/next */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={prev}
                    aria-label="Anterior"
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full p-2"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={next}
                    aria-label="Siguiente"
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full p-2"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  {/* Indicadores */}
                  <div className="absolute left-1/2 bottom-4 -translate-x-1/2 flex gap-2">
                    {images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setIndex(i)}
                        className={`w-3 h-3 rounded-full ${i === index ? "bg-green-400" : "bg-white/30"}`}
                        aria-label={`Ir a la imagen ${i + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}
             </div>
           </motion.div>
 
           {/* Contenido */}
           <motion.div
             initial={{ opacity: 0, x: reverse ? -50 : 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className={reverse ? 'md:order-1' : ''}
           >
             <motion.h2
               className="uppercase tracking-widest mb-6 text-white text-5xl md:text-6xl"
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.2 }}
             >
               {title}
             </motion.h2>
             
             <motion.div
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.3 }}
               className="mb-6"
             >
               <div className="inline-block bg-gradient-to-r from-green-500/20 to-green-600/20 text-green-400 px-6 py-3 rounded-full border-2 border-green-500/50 backdrop-blur-sm">
                 <p className="uppercase text-sm tracking-widest">
                   <strong className="text-2xl">{courts}</strong> canchas disponibles
                 </p>
               </div>
             </motion.div>
 
             <motion.p
               className="text-gray-300 text-lg leading-relaxed mb-8"
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.4 }}
             >
               {description}
             </motion.p>
 
             <motion.div
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.5 }}
               className="space-y-4"
             >
               {[
                 "Canchas en excelente estado",
                 "Iluminación LED",
                 "Horarios flexibles de 8:00 a 00:00",
                 "Reserva fácil por WhatsApp",
               ].map((feature, index) => (
                 <motion.div
                   key={index}
                   initial={{ opacity: 0, x: -20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: 0.6 + index * 0.1 }}
                   className="flex items-center gap-3"
                   whileHover={{ x: 5 }}
                 >
                   <div className="w-3 h-3 bg-green-500 rounded-full shadow-lg shadow-green-500/50" />
                   <p className="text-gray-300 text-lg">{feature}</p>
                 </motion.div>
               ))}
             </motion.div>
           </motion.div>
         </div>
       </div>
     </section>
   );
}