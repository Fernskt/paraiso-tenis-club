import { motion } from "motion/react";
import { Card } from "./ui/card";
import { LucideIcon } from "lucide-react";

interface SportCardProps {
  icon: LucideIcon;
  title: string;
  courts: number;
  description: string;
  emoji: string;
  index: number;
}

export function SportCard({ icon: Icon, title, courts, description, emoji, index }: SportCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.03 }}
    >
      <Card className="p-6 md:p-8 text-center hover:shadow-xl transition-all duration-300 border-2 border-gray-100 cursor-pointer">
        <div className="text-6xl mb-4">{emoji}</div>
        <h3 className="mb-2">{title}</h3>
        <p className="text-green-600 mb-4">{courts} canchas disponibles</p>
        <p className="text-gray-600">{description}</p>
      </Card>
    </motion.div>
  );
}
