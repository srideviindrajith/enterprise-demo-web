import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Bot,
  Users,
  Target,
  TrendingUp,
  Workflow,
  BarChart3,
  ArrowRight,
  Play,
  Sparkles,
  Zap,
  Shield,
  Clock,
  ChevronRight,
} from 'lucide-react';
import GlassCard from '../components/GlassCard';
import StatsCounter from '../components/StatsCounter';
import TestimonialCard from '../components/TestimonialCard';

const services = [
  {
    icon: Bot,
    title: 'AI Chatbots',
    description: '24/7 intelligent conversational agents that handle customer inquiries, qualify leads, and provide instant support.',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Users,
    title: 'CRM Automation',
    description: 'Automate contact management, lead scoring, and customer journey orchestration with AI-powered insights.',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Target,
    title: 'Lead Generation AI',
    description: 'AI-driven prospecting that identifies, qualifies, and engages high-value leads automatically.',
    gradient: 'from-orange-500 to-red-500',
  },
  {
    icon: TrendingUp,
    title: 'Sales Automation',
    description: 'Streamline your sales pipeline with AI-powered outreach, follow-ups, and deal intelligence.',
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    icon: Workflow,
    title: 'Workflow Automation',
    description: 'Design and deploy intelligent workflows that connect your tools and eliminate repetitive tasks.',
    gradient: 'from-indigo-500 to-purple-500',
  },
  {
    icon: BarChart3,
    title: 'AI Analytics',
    description: 'Transform raw data into actionable insights with predictive analytics and custom dashboards.',
    gradient: 'from-cyan-500 to-blue-500',
  },
];

const stats = [
  { end: 80, suffix: '%', label: 'Operations Automated' },
  { end: 150, suffix: '+', label: 'Enterprise Clients' },
  { end: 5, suffix: 'M+', label: 'Hours Saved' },
  { end: 99.9, suffix: '%', label: 'Uptime Guarantee' },
];

const testimonials = [
  {
    quote: 'NeuroFlow AI transformed our customer support operations. We reduced response times by 85% and our customer satisfaction scores have never been higher.',
    author: 'Sarah Chen',
    role: 'VP of Operations',
    company: 'TechVentures Inc',
  },
  {
    quote: 'The AI lead generation system paid for itself within the first month. We\'re closing 42% more deals with the same team size.',
    author: 'Michael Rodriguez',
    role: 'Sales Director',
    company: 'GlobalScale Solutions',
  },
  {
    quote: 'Implementing NeuroFlow\'s automation platform saved us 120+ hours monthly across departments. It\'s been a game-changer for productivity.',
    author: 'Emily Watson',
    role: 'COO',
    company: 'Nextera Digital',
  },
];

const trustedLogos = [
  'TechCorp',
  'InnovateLabs',
  'DataSphere',
  'CloudNine',
  'FutureWork',
  'ScaleUp',
  'EnterpriseX',
  'GlobalTech',
];

const features = [
  { icon: Zap, title: 'Lightning Fast', description: 'Deploy AI solutions in days, not months' },
  { icon: Shield, title: 'Enterprise Security', description: 'SOC 2 compliant with end-to-end encryption' },
  { icon: Clock, title: '24/7 Operation', description: 'Your AI agents never sleep' },
];

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-cyan-500/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-8"
            >
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-gray-300">Trusted by 150+ Enterprise Companies</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold font-['Space_Grotesk',sans-serif] mb-6 leading-tight"
            >
              <span className="text-white">Automate </span>
              <span className="gradient-text">80%</span>
              <span className="text-white"> of Your<br />Business Operations with</span>
              <br />
              <span className="gradient-text">AI</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10"
            >
              Scale faster, reduce manual work, and transform enterprise workflows using advanced AI automation systems. Join industry leaders who have already embraced the future.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link to="/contact" className="btn-primary flex items-center gap-2">
                Start Your Transformation
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/case-studies" className="btn-secondary flex items-center gap-2">
                <Play className="w-5 h-5" />
                Watch Demo
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-20 glass rounded-3xl p-4 md:p-8 max-w-5xl mx-auto"
            >
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0f0f2a] to-[#1a1a3a] p-1">
                <img
                  src="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                  alt="Enterprise Dashboard Preview"
                  className="w-full rounded-xl opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a1a] via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full glass flex items-center justify-center cursor-pointer hover:scale-110 transition-transform duration-300">
                    <Play className="w-8 h-8 text-white ml-1" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="text-gray-500 text-sm uppercase tracking-wider">Trusted by Industry Leaders</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {trustedLogos.map((logo, index) => (
              <motion.div
                key={logo}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="flex items-center justify-center"
              >
                <div className="text-2xl font-bold text-gray-600 hover:text-gray-400 transition-colors duration-300 cursor-pointer">
                  {logo}
                </div>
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
            <h2 className="text-3xl md:text-5xl font-bold font-['Space_Grotesk',sans-serif] mb-4">
              <span className="gradient-text">AI-Powered Solutions</span>
              <br />
              <span className="text-white">for Every Enterprise Need</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              From customer engagement to operational efficiency, our AI solutions transform every aspect of your business.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <GlassCard key={service.title} delay={index * 0.1}>
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6`}>
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{service.description}</p>
                <Link
                  to="/ai-solutions"
                  className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors duration-300 text-sm"
                >
                  Learn More <ChevronRight className="w-4 h-4" />
                </Link>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold font-['Space_Grotesk',sans-serif] mb-4">
              <span className="text-white">Real Results,</span>
              <span className="gradient-text"> Real Impact</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Our AI solutions deliver measurable business outcomes that transform operations.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <StatsCounter
                key={stat.label}
                end={stat.end}
                suffix={stat.suffix}
                label={stat.label}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold text-white mb-6 font-['Space_Grotesk',sans-serif]">
                Why Enterprises Choose <span className="gradient-text">NeuroFlow AI</span>
              </h3>
              <div className="space-y-6">
                {features.map((feature) => (
                  <div key={feature.title} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">{feature.title}</h4>
                      <p className="text-gray-400 text-sm">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl blur-3xl" />
              <div className="relative glass rounded-2xl p-8 h-full">
                <h3 className="text-xl font-semibold text-white mb-6">Enterprise Dashboard Preview</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass-strong rounded-xl p-4">
                    <div className="text-3xl font-bold gradient-text mb-2">42%</div>
                    <div className="text-gray-400 text-sm">Sales Increase</div>
                  </div>
                  <div className="glass-strong rounded-xl p-4">
                    <div className="text-3xl font-bold gradient-text mb-2">68%</div>
                    <div className="text-gray-400 text-sm">Support Reduced</div>
                  </div>
                  <div className="glass-strong rounded-xl p-4">
                    <div className="text-3xl font-bold gradient-text mb-2">120+</div>
                    <div className="text-gray-400 text-sm">Hours Saved</div>
                  </div>
                  <div className="glass-strong rounded-xl p-4">
                    <div className="text-3xl font-bold gradient-text mb-2">99.9%</div>
                    <div className="text-gray-400 text-sm">Uptime</div>
                  </div>
                </div>
              </div>
            </motion.div>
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
            <h2 className="text-3xl md:text-5xl font-bold font-['Space_Grotesk',sans-serif] mb-4">
              <span className="text-white">What Our Clients</span>
              <span className="gradient-text"> Say</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Don't just take our word for it. Hear from industry leaders who have transformed their operations.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.author} {...testimonial} />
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
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-cyan-500/20 rounded-full blur-3xl" />

            <div className="relative">
              <h2 className="text-3xl md:text-5xl font-bold font-['Space_Grotesk',sans-serif] mb-6">
                <span className="text-white">Ready to Transform</span>
                <br />
                <span className="gradient-text">Your Enterprise?</span>
              </h2>
              <p className="text-gray-400 max-w-xl mx-auto mb-8">
                Join 150+ companies already leveraging AI to automate their operations and drive growth. Start your journey today.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/contact" className="btn-primary flex items-center gap-2">
                  Schedule a Demo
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
