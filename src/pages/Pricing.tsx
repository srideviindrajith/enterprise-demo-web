import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Check,
  X,
  HelpCircle,
  ArrowRight,
  Zap,
  Building,
  Crown,
  Shield,
  Clock,
  Users,
} from 'lucide-react';
import PricingCard from '../components/PricingCard';
import GlassCard from '../components/GlassCard';

const plans = [
  {
    name: 'Starter',
    price: '$999',
    description: 'Perfect for growing businesses ready to begin their AI journey.',
    features: [
      '3 AI Workflows',
      'Up to 5,000 interactions/month',
      '2 AI Chatbots',
      'Basic CRM Integration',
      'Email Support',
      'Standard Analytics',
      '1 User Seat',
    ],
    cta: 'Get Started',
  },
  {
    name: 'Growth',
    price: '$2,499',
    description: 'Scale your automation with advanced AI capabilities.',
    features: [
      'Unlimited AI Workflows',
      'Up to 50,000 interactions/month',
      '10 AI Chatbots',
      'Advanced CRM Integration',
      'Priority Support',
      'Advanced Analytics & Reports',
      '10 User Seats',
      'Custom AI Training',
      'API Access',
    ],
    popular: true,
    cta: 'Start Free Trial',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Tailored solutions for large organizations with complex needs.',
    features: [
      'Unlimited Everything',
      'Unlimited Interactions',
      'Unlimited AI Chatbots',
      'Custom Integrations',
      'Dedicated Account Manager',
      'Enterprise SLA (99.99%)',
      'Unlimited User Seats',
      'On-Premise Deployment Option',
      'Custom Model Training',
      '24/7 Premium Support',
      'Security Audit & Compliance',
    ],
    cta: 'Contact Sales',
  },
];

const faqs = [
  {
    question: 'What does "interactions" mean?',
    answer: 'An interaction is counted each time a user engages with your AI chatbot or an automated workflow triggers. This includes chat messages, form submissions, and API calls.',
  },
  {
    question: 'Can I upgrade or downgrade my plan?',
    answer: 'Yes, you can change your plan at any time. Upgrades take effect immediately, and downgrades apply at the start of your next billing cycle.',
  },
  {
    question: 'What integrations are included?',
    answer: 'All plans include native integrations with popular tools like Salesforce, HubSpot, Slack, and Microsoft 365. Growth and Enterprise plans can connect to any system with our API.',
  },
  {
    question: 'Do you offer custom AI training?',
    answer: 'Growth and Enterprise plans include custom AI model training on your specific data and use cases. This ensures optimal performance for your unique workflows.',
  },
  {
    question: 'What kind of support is included?',
    answer: 'Starter includes email support with 24-hour response. Growth adds priority support with 4-hour response. Enterprise includes dedicated support with 1-hour SLA.',
  },
  {
    question: 'Is there a free trial?',
    answer: 'Yes! Growth plans include a 14-day free trial. Enterprise prospects can request a personalized demo and proof-of-concept deployment.',
  },
];

const features = [
  { icon: Shield, title: 'Enterprise Security', description: 'SOC 2 compliant, end-to-end encryption' },
  { icon: Clock, title: '99.9% Uptime', description: 'Reliable infrastructure you can count on' },
  { icon: Users, title: 'Dedicated Support', description: 'Expert help when you need it' },
];

export default function Pricing() {
  return (
    <main className="relative overflow-hidden pt-24">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-cyan-500/20 rounded-full blur-3xl" />

      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-8">
              <Crown className="w-4 h-4 text-yellow-400" />
              <span className="text-sm text-gray-300">Simple, Transparent Pricing</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold font-['Space_Grotesk',sans-serif] mb-6">
              <span className="text-white">Invest in Your</span>
              <br />
              <span className="gradient-text">Future Growth</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Choose the plan that fits your scale. All plans include our core AI engine with transparent, predictable pricing.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 mb-20">
            {plans.map((plan, index) => (
              <PricingCard key={plan.name} {...plan} />
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <GlassCard className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-6 h-6 text-purple-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400 text-sm">{feature.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-['Space_Grotesk',sans-serif] mb-4">
              <span className="text-white">Frequently Asked</span>
              <span className="gradient-text"> Questions</span>
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
              >
                <GlassCard className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center flex-shrink-0">
                      <HelpCircle className="w-4 h-4 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">{faq.question}</h3>
                      <p className="text-gray-400">{faq.answer}</p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-8 md:p-16 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-cyan-500/10" />
            <div className="relative">
              <Zap className="w-12 h-12 text-purple-400 mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold font-['Space_Grotesk',sans-serif] mb-6">
                <span className="text-white">Not Sure Which Plan</span>
                <br />
                <span className="gradient-text">Is Right for You?</span>
              </h2>
              <p className="text-gray-400 max-w-xl mx-auto mb-8">
                Schedule a free consultation with our team. We'll assess your needs and recommend the perfect solution.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/contact" className="btn-primary flex items-center gap-2">
                  Get Free Consultation
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/case-studies" className="btn-secondary">
                  See Success Stories
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
