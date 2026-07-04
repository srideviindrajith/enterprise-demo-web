import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Bot,
  Brain,
  MessageSquare,
  Sparkles,
  Zap,
  Shield,
  ArrowRight,
  Check,
  Cpu,
  Network,
  Layers,
} from 'lucide-react';
import GlassCard from '../components/GlassCard';

const solutions = [
  {
    icon: Bot,
    title: 'AI Chatbots',
    subtitle: 'Intelligent Conversational Agents',
    description: 'Deploy sophisticated AI chatbots that understand context, handle complex queries, and provide personalized responses 24/7.',
    features: [
      'Natural language understanding',
      'Multi-language support',
      'Seamless human handoff',
      'Analytics dashboard',
      'Custom training',
    ],
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Brain,
    title: 'Lead Generation AI',
    subtitle: 'Smart Prospecting Engine',
    description: 'AI-powered lead generation that identifies, qualifies, and engages prospects with precision targeting and personalized outreach.',
    features: [
      'Intent data analysis',
      'Automated qualification',
      'Personalized outreach',
      'Lead scoring AI',
      'CRM integration',
    ],
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: MessageSquare,
    title: 'Customer Support AI',
    subtitle: 'Automated Support Excellence',
    description: 'Reduce support workload by 68% with AI-powered ticket routing, instant responses, and intelligent escalation.',
    features: [
      'Smart ticket routing',
      'Instant resolutions',
      'Knowledge base AI',
      'Sentiment analysis',
      'Omnichannel support',
    ],
    gradient: 'from-orange-500 to-red-500',
  },
];

const capabilities = [
  {
    icon: Cpu,
    title: 'Advanced NLP',
    description: 'State-of-the-art natural language processing for human-like interactions',
  },
  {
    icon: Network,
    title: 'Deep Learning',
    description: 'Neural networks that learn and improve from every interaction',
  },
  {
    icon: Layers,
    title: 'Multi-Modal AI',
    description: 'Process text, voice, images, and documents seamlessly',
  },
];

const integrationSteps = [
  'Discovery & Requirements Analysis',
  'Custom AI Model Training',
  'Integration with Your Systems',
  'Testing & Optimization',
  'Deployment & Monitoring',
  'Continuous Improvement',
];

export default function AISolutions() {
  return (
    <main className="relative overflow-hidden pt-24">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />

      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-8">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-gray-300">Enterprise AI Solutions</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold font-['Space_Grotesk',sans-serif] mb-6">
              <span className="text-white">Intelligence That</span>
              <br />
              <span className="gradient-text">Drives Results</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Deploy cutting-edge AI solutions tailored to your enterprise needs. Our intelligent systems learn, adapt, and deliver exceptional business outcomes.
            </p>
          </motion.div>

          <div className="space-y-8">
            {solutions.map((solution, index) => (
              <motion.div
                key={solution.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <GlassCard className="p-8 md:p-12">
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${solution.gradient} flex items-center justify-center mb-6`}>
                        <solution.icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-3xl font-bold text-white mb-2 font-['Space_Grotesk',sans-serif]">
                        {solution.title}
                      </h3>
                      <p className="text-purple-400 mb-4">{solution.subtitle}</p>
                      <p className="text-gray-400 mb-6">{solution.description}</p>
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors duration-300"
                      >
                        Learn More <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                    <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                      <div className="glass-strong rounded-xl p-6">
                        <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Key Features</h4>
                        <ul className="space-y-3">
                          {solution.features.map((feature) => (
                            <li key={feature} className="flex items-center gap-3">
                              <div className="w-5 h-5 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center flex-shrink-0">
                                <Check className="w-3 h-3 text-white" />
                              </div>
                              <span className="text-gray-300">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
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
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-['Space_Grotesk',sans-serif] mb-4">
              <span className="gradient-text">Core AI Capabilities</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Powered by the latest advances in artificial intelligence research.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {capabilities.map((capability, index) => (
              <GlassCard key={capability.title} delay={index * 0.1}>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mb-6">
                  <capability.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{capability.title}</h3>
                <p className="text-gray-400 text-sm">{capability.description}</p>
              </GlassCard>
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
              <span className="text-white">Integration</span>
              <span className="gradient-text"> Pipeline</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Our proven methodology ensures seamless AI deployment in your enterprise.
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-purple-500 to-cyan-500 hidden md:block" />
            <div className="space-y-8">
              {integrationSteps.map((step, index) => (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`flex items-center gap-6 ${index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}
                >
                  <div className={`glass rounded-xl p-6 md:w-[calc(50%-2rem)] ${index % 2 === 1 ? 'md:order-3' : 'order-1'}`}>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                        {index + 1}
                      </div>
                      <h3 className="text-lg font-semibold text-white">{step}</h3>
                    </div>
                  </div>
                  <div className="w-4 h-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex-shrink-0 relative z-10 hidden md:block order-2" />
                </motion.div>
              ))}
            </div>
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
              <h2 className="text-3xl md:text-4xl font-bold font-['Space_Grotesk',sans-serif] mb-6">
                <span className="text-white">Ready to Deploy</span>
                <span className="gradient-text"> AI Solutions?</span>
              </h2>
              <p className="text-gray-400 max-w-xl mx-auto mb-8">
                Get started with a personalized demo and see how our AI can transform your operations.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/contact" className="btn-primary flex items-center gap-2">
                  Schedule Demo
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/pricing" className="btn-secondary">
                  View Pricing
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
