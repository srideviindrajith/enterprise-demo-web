import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

interface PricingCardProps {
  name: string;
  price: string;
  description: string;
  features: string[];
  popular?: boolean;
  cta?: string;
}

export default function PricingCard({
  name,
  price,
  description,
  features,
  popular = false,
  cta = 'Get Started',
}: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`relative ${popular ? 'lg:-mt-4 lg:mb-4' : ''}`}
    >
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full text-sm font-medium">
          Most Popular
        </div>
      )}

      <div
        className={`h-full glass rounded-2xl p-8 card-hover ${
          popular ? 'border-purple-500/50 shadow-xl shadow-purple-500/20' : ''
        }`}
      >
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-white mb-2">{name}</h3>
          <p className="text-gray-400 text-sm">{description}</p>
        </div>

        <div className="mb-8">
          <span className="text-4xl font-bold gradient-text font-['Space_Grotesk',sans-serif]">
            {price}
          </span>
          {price !== 'Custom' && <span className="text-gray-400 ml-2">/month</span>}
        </div>

        <ul className="space-y-4 mb-8">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="w-3 h-3 text-white" />
              </div>
              <span className="text-gray-300 text-sm">{feature}</span>
            </li>
          ))}
        </ul>

        <Link
          to="/contact"
          className={`block w-full text-center py-4 rounded-xl font-semibold transition-all duration-300 ${
            popular
              ? 'bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-[length:200%_100%] hover:bg-right text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40'
              : 'glass hover:bg-white/20 text-white'
          }`}
        >
          {cta}
        </Link>
      </div>
    </motion.div>
  );
}
