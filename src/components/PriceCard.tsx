import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Check } from "lucide-react";

interface PriceCardProps {
  duration: string;
  features: string[];
  index: number;
  highlight?: boolean;
}

export function PriceCard({ duration, features, index, highlight }: PriceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className={`p-6 md:p-8 ${highlight ? 'border-2 border-green-500 shadow-xl' : 'border-2 border-gray-100'}`}>
        <h3 className="mb-4 text-center">{duration}</h3>
        <ul className="space-y-3">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start gap-2">
              <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">{feature}</span>
            </li>
          ))}
        </ul>
      </Card>
    </motion.div>
  );
}
