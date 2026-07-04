import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  TrendingDown,
  TrendingUp,
  Clock,
  Users,
  CheckCircle,
  ArrowRight,
  Building2,
  Bot,
  Workflow,
  BarChart3,
  Quote,
} from 'lucide-react';
import GlassCard from '../components/GlassCard';

const caseStudies = [
  {
    company: 'TechFlow Solutions',
    industry: 'SaaS',
    logo: Building2,
    title: '68% Reduction in Support Workload',
    description: 'How TechFlow Solutions implemented AI-powered customer support and reduced response times by 85% while improving satisfaction scores.',
    metrics: [
      { label: 'Support Workload Reduced', value: '68%', icon: TrendingDown },
      { label: 'Response Time Improved', value: '85%', icon: TrendingUp },
      { label: 'Customer Satisfaction', value: '94%', icon: CheckCircle },
    ],
    challenge: 'TechFlow was struggling with growing customer support demands as they scaled. Their team was overwhelmed, response times were increasing, and customer satisfaction was declining.',
    solution: 'We implemented an AI-powered support system with intelligent ticket routing, instant responses for common queries, and seamless human escalation for complex issues.',
    results: 'Within 3 months, support workload decreased by 68%, response times improved by 85%, and customer satisfaction reached an all-time high of 94%.',
    gradient: 'from-blue-500 to-cyan-500',
    tags: ['AI Chatbots', 'Customer Support', 'Automation'],
  },
  {
    company: 'GlobalScale Inc',
    industry: 'Enterprise Sales',
    logo: TrendingUp,
    title: '42% Increase in Sales Conversions',
    description: 'How GlobalScale transformed their sales process with AI-powered lead generation and automated follow-up sequences.',
    metrics: [
      { label: 'Sales Conversions', value: '+42%', icon: TrendingUp },
      { label: 'Qualified Leads', value: '3x', icon: Users },
      { label: 'Revenue Growth', value: '$2.4M', icon: BarChart3 },
    ],
    challenge: 'GlobalScale\'s sales team was spending 60% of their time on manual prospecting and follow-ups, leaving little time for closing deals.',
    solution: 'We deployed an AI lead generation system that automatically identifies prospects, scores leads, and executes personalized outreach sequences.',
    results: 'The sales team now focuses exclusively on closing. They increased qualified leads by 3x and boosted conversions by 42%, generating an additional $2.4M in annual revenue.',
    gradient: 'from-green-500 to-emerald-500',
    tags: ['Lead Generation', 'Sales Automation', 'AI Outreach'],
  },
  {
    company: 'Nextera Digital',
    industry: 'E-commerce',
    logo: Clock,
    title: '120+ Hours Saved Monthly',
    description: 'How Nextera Digital automated their order processing and customer communication workflows to reclaim valuable time.',
    metrics: [
      { label: 'Hours Saved Monthly', value: '120+', icon: Clock },
      { label: 'Processing Time', value: '-75%', icon: TrendingDown },
      { label: 'Error Rate', value: '0.1%', icon: CheckCircle },
    ],
    challenge: 'Nextera\'s operations team was drowning in manual order processing, inventory updates, and customer notifications across multiple platforms.',
    solution: 'We created end-to-end workflow automation connecting their e-commerce platform, inventory system, shipping partners, and customer communication tools.',
    results: 'What previously took 160 hours monthly now takes 40 hours. The team focuses on strategic work, errors dropped to 0.1%, and customer experience improved dramatically.',
    gradient: 'from-purple-500 to-pink-500',
    tags: ['Workflow Automation', 'E-commerce', 'Operations'],
  },
];

const industries = [
  { name: 'SaaS', count: 45 },
  { name: 'E-commerce', count: 38 },
  { name: 'Financial Services', count: 32 },
  { name: 'Healthcare', count: 28 },
  { name: 'Manufacturing', count: 25 },
  { name: 'Real Estate', count: 20 },
];

const testimonials = [
  {
    quote: 'The ROI was clear within the first month. NeuroFlow AI paid for itself and then some.',
    author: 'James Mitchell',
    role: 'CEO, TechFlow Solutions',
  },
  {
    quote: 'We\'ve tried other automation tools. NeuroFlow is in a completely different league.',
    author: 'Maria Garcia',
    role: 'VP Sales, GlobalScale Inc',
  },
];

export default function CaseStudies() {
  return (
    <main className="relative overflow-hidden pt-24">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />

      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-8">
              <BarChart3 className="w-4 h-4 text-green-400" />
              <span className="text-sm text-gray-300">Proven Results</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold font-['Space_Grotesk',sans-serif] mb-6">
              <span className="text-white">Real Results from</span>
              <br />
              <span className="gradient-text">Real Companies</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Discover how leading enterprises have transformed their operations with NeuroFlow AI. Measurable impact, verifiable outcomes.
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {industries.map((industry) => (
              <div
                key={industry.name}
                className="px-4 py-2 glass rounded-full text-sm cursor-pointer hover:bg-white/20 transition-colors duration-300"
              >
                <span className="text-gray-300">{industry.name}</span>
                <span className="text-purple-400 ml-2">({industry.count})</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-16">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.company}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <GlassCard className="p-0 overflow-hidden">
                  <div className="grid lg:grid-cols-5">
                    <div className={`lg:col-span-2 bg-gradient-to-br ${study.gradient} p-8 lg:p-12 relative`}>
                      <div className="absolute inset-0 bg-black/20" />
                      <div className="relative">
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
                            <study.logo className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-white">{study.company}</h3>
                            <p className="text-white/70 text-sm">{study.industry}</p>
                          </div>
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 font-['Space_Grotesk',sans-serif]">
                          {study.title}
                        </h2>
                        <p className="text-white/80">{study.description}</p>

                        <div className="flex flex-wrap gap-2 mt-6">
                          {study.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1 bg-white/20 backdrop-blur rounded-full text-sm text-white"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-3 p-8 lg:p-12">
                      <div className="grid grid-cols-3 gap-4 mb-8">
                        {study.metrics.map((metric) => (
                          <div key={metric.label} className="text-center p-4 glass-strong rounded-xl">
                            <metric.icon className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                            <div className="text-2xl font-bold gradient-text mb-1">{metric.value}</div>
                            <div className="text-xs text-gray-400">{metric.label}</div>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-6">
                        <div>
                          <h4 className="text-sm font-semibold text-purple-400 uppercase tracking-wider mb-2">Challenge</h4>
                          <p className="text-gray-400">{study.challenge}</p>
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-2">Solution</h4>
                          <p className="text-gray-400">{study.solution}</p>
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-green-400 uppercase tracking-wider mb-2">Results</h4>
                          <p className="text-gray-400">{study.results}</p>
                        </div>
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
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold font-['Space_Grotesk',sans-serif] mb-4">
              <span className="text-white">What Leaders</span>
              <span className="gradient-text"> Are Saying</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <GlassCard className="h-full">
                  <Quote className="w-10 h-10 text-purple-400/30 mb-4" />
                  <p className="text-lg text-gray-300 italic mb-6">{testimonial.quote}</p>
                  <div>
                    <p className="font-semibold text-white">{testimonial.author}</p>
                    <p className="text-gray-400 text-sm">{testimonial.role}</p>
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
              <h2 className="text-3xl md:text-4xl font-bold font-['Space_Grotesk',sans-serif] mb-6">
                <span className="text-white">Ready to Write Your</span>
                <span className="gradient-text"> Success Story?</span>
              </h2>
              <p className="text-gray-400 max-w-xl mx-auto mb-8">
                Join the 150+ enterprises that have transformed their operations with NeuroFlow AI.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/contact" className="btn-primary flex items-center gap-2">
                  Start Your Transformation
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
