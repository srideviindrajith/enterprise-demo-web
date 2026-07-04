import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Workflow,
  Users,
  TrendingUp,
  Settings,
  ArrowRight,
  Zap,
  GitBranch,
  RefreshCw,
  BarChart3,
  Target,
  Briefcase,
  Clock,
  Check,
} from 'lucide-react';
import GlassCard from '../components/GlassCard';

const services = [
  {
    icon: Users,
    title: 'CRM Automation',
    description: 'Automate contact management, lead scoring, and customer journey orchestration with intelligent workflows.',
    benefits: ['50% faster lead processing', 'Automated follow-ups', 'Smart segmentation', 'Pipeline tracking'],
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: TrendingUp,
    title: 'Sales Automation',
    description: 'Streamline your entire sales pipeline with AI-powered outreach, follow-ups, and deal intelligence.',
    benefits: ['2x sales productivity', 'Automated sequences', 'Deal prediction', 'Smart scheduling'],
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    icon: Workflow,
    title: 'Workflow Automation',
    description: 'Design and deploy intelligent workflows that connect your tools and eliminate repetitive tasks.',
    benefits: ['80% less manual work', 'Cross-app automation', 'Error reduction', 'Audit trails'],
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Settings,
    title: 'Process Optimization',
    description: 'Analyze and optimize existing processes with AI-driven insights and recommendations.',
    benefits: ['Bottleneck detection', 'Performance metrics', 'Continuous improvement', 'Resource allocation'],
    gradient: 'from-orange-500 to-red-500',
  },
];

const workflowExamples = [
  {
    title: 'Lead Qualification Pipeline',
    steps: ['Lead Captured', 'AI Scoring', 'Auto-Segmentation', 'Sales Alert', 'Follow-up Sequence'],
    icon: Target,
  },
  {
    title: 'Customer Onboarding',
    steps: ['Contract Signed', 'Welcome Email', 'Account Setup', 'Training Schedule', 'Success Check-in'],
    icon: Briefcase,
  },
  {
    title: 'Support Escalation',
    steps: ['Ticket Created', 'AI Classification', 'Agent Assignment', 'SLA Tracking', 'Resolution'],
    icon: Clock,
  },
];

const integrations = [
  'Salesforce', 'HubSpot', 'Slack', 'Microsoft 365', 'Google Workspace', 'Zapier',
  'Mailchimp', 'Stripe', 'Zendesk', 'Intercom', 'Asana', 'Notion',
];

const benefits = [
  {
    icon: Zap,
    title: 'Increase Speed',
    description: 'Automate tasks that previously took hours. Complete in seconds.',
    stat: '10x faster',
  },
  {
    icon: RefreshCw,
    title: 'Reduce Errors',
    description: 'Eliminate human error from repetitive tasks with precise automation.',
    stat: '99.9% accuracy',
  },
  {
    icon: GitBranch,
    title: 'Scale Operations',
    description: 'Grow your business without growing your team linearly.',
    stat: 'Unlimited scale',
  },
  {
    icon: BarChart3,
    title: 'Gain Visibility',
    description: 'Full transparency into every process with detailed analytics.',
    stat: 'Real-time data',
  },
];

export default function AutomationServices() {
  return (
    <main className="relative overflow-hidden pt-24">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-green-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />

      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-8">
              <Workflow className="w-4 h-4 text-green-400" />
              <span className="text-sm text-gray-300">Enterprise Automation</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold font-['Space_Grotesk',sans-serif] mb-6">
              <span className="text-white">Automate Everything,</span>
              <br />
              <span className="gradient-text">Achieve More</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Transform manual processes into intelligent automated workflows that save time, reduce errors, and scale with your business.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <GlassCard className="h-full p-8">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6`}>
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3 font-['Space_Grotesk',sans-serif]">{service.title}</h3>
                  <p className="text-gray-400 mb-6">{service.description}</p>
                  <ul className="space-y-3">
                    {service.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-gray-300">{benefit}</span>
                      </li>
                    ))}
                  </ul>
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
              <span className="gradient-text">Key Benefits</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Quantifiable improvements across your organization.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <GlassCard key={benefit.title} delay={index * 0.1}>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-purple-400" />
                </div>
                <div className="text-2xl font-bold gradient-text mb-2">{benefit.stat}</div>
                <h3 className="text-lg font-semibold text-white mb-2">{benefit.title}</h3>
                <p className="text-gray-400 text-sm">{benefit.description}</p>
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
              <span className="text-white">Sample</span>
              <span className="gradient-text"> Workflows</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Visualize how automation transforms your processes.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {workflowExamples.map((workflow, index) => (
              <motion.div
                key={workflow.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <GlassCard className="h-full">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                      <workflow.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{workflow.title}</h3>
                  </div>
                  <div className="space-y-3">
                    {workflow.steps.map((step, stepIndex) => (
                      <div key={step} className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-sm font-medium text-purple-300">
                          {stepIndex + 1}
                        </div>
                        <span className="text-gray-300">{step}</span>
                        {stepIndex < workflow.steps.length - 1 && (
                          <div className="flex-1 h-px bg-gradient-to-r from-purple-500/50 to-transparent" />
                        )}
                      </div>
                    ))}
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
            <h2 className="text-3xl md:text-4xl font-bold font-['Space_Grotesk',sans-serif] mb-4">
              <span className="text-white">Seamless</span>
              <span className="gradient-text"> Integrations</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Connect with your existing tools and platforms.
            </p>
          </motion.div>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {integrations.map((integration, index) => (
              <motion.div
                key={integration}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <GlassCard className="text-center py-6" hover>
                  <span className="text-sm font-medium text-gray-400 hover:text-white transition-colors duration-300">
                    {integration}
                  </span>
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
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-blue-500/10 to-purple-500/10" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold font-['Space_Grotesk',sans-serif] mb-6">
                <span className="text-white">Ready to Automate Your</span>
                <span className="gradient-text"> Operations?</span>
              </h2>
              <p className="text-gray-400 max-w-xl mx-auto mb-8">
                Let us show you how automation can transform your workflows. Get a free consultation today.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/contact" className="btn-primary flex items-center gap-2">
                  Get Free Consultation
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/case-studies" className="btn-secondary">
                  See Case Studies
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
