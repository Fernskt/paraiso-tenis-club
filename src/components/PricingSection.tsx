import { motion } from "motion/react";
import { CreditCard, Banknote, DollarSign, Sparkles } from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

const pricingOptions = [
  {
    icon: CreditCard,
    title: "Transferencia",
    price: "$19.200",
    description: "Pago bancario sin comisiones",
    features: [
      "Precio fijo por hora",
      "Sin comisiones adicionales",
      "Confirmación inmediata",
    ],
    color: "blue",
    badge: null,
  },
  {
    icon: Banknote,
    title: "Efectivo",
    price: "20% OFF",
    description: "La mejor opción para ahorrar",
    features: [
      "Descuento del 20%",
      "Pago en el club",
      "Precio final más bajo",
    ],
    color: "green",
    badge: "RECOMENDADO",
    highlight: true,
  },
  {
    icon: DollarSign,
    title: "MercadoPago",
    price: "Precio base",
    description: "Paga con tarjeta o QR",
    features: [
      "Acepta todas las tarjetas",
      "Pago en cuotas disponible",
      "Comisión según MP",
    ],
    color: "purple",
    badge: null,
  },
];

export function PricingSection() {
  return (
    <section id="precios" className="py-24 px-4 bg-gray-900 relative overflow-hidden">
      {/* Fondo animado */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/5 rounded-full blur-[120px]"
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
        <motion.div
          className="absolute bottom-0 left-0 w-96 h-96 bg-green-500/5 rounded-full blur-[120px]"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4 uppercase tracking-widest text-white text-4xl md:text-5xl">
            Precios y Formas de Pago
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Elegí el método que más te convenga
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {pricingOptions.map((option, index) => {
            const Icon = option.icon;
            const colorClasses = {
              blue: "from-blue-500 to-blue-600",
              green: "from-green-500 to-green-600",
              purple: "from-purple-500 to-purple-600",
            };

            return (
              <motion.div
                key={option.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <Card
                  className={`p-8 h-full relative overflow-hidden bg-gray-800/50 backdrop-blur-sm ${
                    option.highlight
                      ? "border-4 border-green-400 shadow-2xl shadow-green-500/30"
                      : "border-2 border-gray-700 shadow-lg"
                  }`}
                >
                  {/* Badge */}
                  {option.badge && (
                    <Badge className="absolute -top-2 -right-2 bg-green-500 text-white px-4 py-1 shadow-lg shadow-green-500/50">
                      {option.badge}
                    </Badge>
                  )}

                  {/* Icon */}
                  <div className={`w-16 h-16 bg-gradient-to-br ${colorClasses[option.color as keyof typeof colorClasses]} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="mb-2 uppercase tracking-widest text-white text-2xl">{option.title}</h3>
                  
                  {/* Price */}
                  <div className="mb-4">
                    <p className="text-4xl text-white">{option.price}</p>
                    <p className="text-sm text-gray-400 mt-2">{option.description}</p>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3">
                    {option.features.map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2"
                      >
                        <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <div className="w-2 h-2 bg-green-500 rounded-full" />
                        </div>
                        <span className="text-gray-300 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Special Pricing Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          whileHover={{ scale: 1.01 }}
        >
          <Card className="p-8 bg-gradient-to-r from-yellow-900/30 via-green-900/30 to-blue-900/30 border-2 border-yellow-500/50 relative overflow-hidden backdrop-blur-sm">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-yellow-500/20 to-transparent rounded-full blur-3xl" />
            
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center shadow-lg shadow-yellow-500/50">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="mb-2 uppercase tracking-widest text-yellow-400 text-2xl">Tarifa Reducida</h3>
                  <p className="text-gray-300">
                    <strong>15% de descuento adicional</strong> en turnos antes de las 18:00 hs
                  </p>
                </div>
              </div>
              <Badge className="bg-green-500 text-white px-6 py-3 text-base whitespace-nowrap shadow-lg shadow-green-500/50">
                Antes de 18hs
              </Badge>
            </div>
          </Card>
        </motion.div>

        {/* Info adicional */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="text-gray-500">
            * Los precios pueden variar según disponibilidad y temporada
          </p>
          <p className="text-gray-500 mt-2">
            Iluminación disponible con cargo adicional
          </p>
        </motion.div>
      </div>
    </section>
  );
}