import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Check,
  Clock,
  MessageSquare,
  Building2,
  ArrowRight,
} from 'lucide-react';
import GlassCard from '../components/GlassCard';

const contactMethods = [
  {
    icon: Mail,
    title: 'Email Us',
    value: 'enterprise@neuroflow.ai',
    description: 'We respond within 24 hours',
  },
  {
    icon: Phone,
    title: 'Call Us',
    value: '+1 (888) 555-0123',
    description: 'Mon-Fri, 9am-6pm EST',
  },
  {
    icon: MapPin,
    title: 'Visit Us',
    value: '100 AI Boulevard, Tech City',
    description: 'San Francisco, CA 94105',
  },
];

const offices = [
  { city: 'San Francisco', address: '100 AI Boulevard, CA 94105', type: 'Headquarters' },
  { city: 'New York', address: '350 Fifth Avenue, NY 10118', type: 'East Coast' },
  { city: 'London', address: '25 Old Broad Street, EC2N 1HN', type: 'EMEA' },
];

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    interest: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormState({ name: '', email: '', company: '', interest: '', message: '' });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <main className="relative overflow-hidden pt-24">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />

      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-8">
              <MessageSquare className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-gray-300">Get In Touch</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold font-['Space_Grotesk',sans-serif] mb-6">
              <span className="text-white">Let's Build Your</span>
              <br />
              <span className="gradient-text">AI Future Together</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Ready to transform your enterprise with AI? Our team is here to help you get started on your automation journey.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {contactMethods.map((method, index) => (
              <motion.a
                key={method.title}
                href={method.title === 'Email Us' ? 'mailto:enterprise@neuroflow.ai' : method.title === 'Call Us' ? 'tel:+18885550123' : '#'}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <GlassCard className="text-center h-full cursor-pointer group">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <method.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{method.title}</h3>
                  <p className="text-purple-400 mb-2">{method.value}</p>
                  <p className="text-gray-400 text-sm">{method.description}</p>
                </GlassCard>
              </motion.a>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <GlassCard className="p-8">
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center mx-auto mb-6">
                      <Check className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">Message Sent!</h3>
                    <p className="text-gray-400 mb-6">
                      We've received your inquiry and will get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="text-purple-400 hover:text-purple-300 transition-colors duration-300"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold text-white mb-6 font-['Space_Grotesk',sans-serif]">
                      Send Us a Message
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="name" className="block text-sm text-gray-400 mb-2">
                            Full Name
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formState.name}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 glass-strong rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300"
                            placeholder="John Smith"
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-sm text-gray-400 mb-2">
                            Work Email
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formState.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 glass-strong rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300"
                            placeholder="john@company.com"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="company" className="block text-sm text-gray-400 mb-2">
                            Company
                          </label>
                          <input
                            type="text"
                            id="company"
                            name="company"
                            value={formState.company}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 glass-strong rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300"
                            placeholder="Acme Inc"
                          />
                        </div>
                        <div>
                          <label htmlFor="interest" className="block text-sm text-gray-400 mb-2">
                            I'm Interested In
                          </label>
                          <select
                            id="interest"
                            name="interest"
                            value={formState.interest}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 glass-strong rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 bg-transparent"
                          >
                            <option value="" className="bg-[#0a0a1a]">Select a solution</option>
                            <option value="chatbots" className="bg-[#0a0a1a]">AI Chatbots</option>
                            <option value="crm" className="bg-[#0a0a1a]">CRM Automation</option>
                            <option value="leads" className="bg-[#0a0a1a]">Lead Generation AI</option>
                            <option value="sales" className="bg-[#0a0a1a]">Sales Automation</option>
                            <option value="workflow" className="bg-[#0a0a1a]">Workflow Automation</option>
                            <option value="analytics" className="bg-[#0a0a1a]">AI Analytics</option>
                            <option value="enterprise" className="bg-[#0a0a1a]">Enterprise Package</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm text-gray-400 mb-2">
                          Message
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          value={formState.message}
                          onChange={handleChange}
                          rows={4}
                          className="w-full px-4 py-3 glass-strong rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 resize-none"
                          placeholder="Tell us about your project or questions..."
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message
                            <Send className="w-5 h-5" />
                          </>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </GlassCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <GlassCard className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">Schedule a Demo</h3>
                    <p className="text-gray-400 text-sm">See NeuroFlow AI in action</p>
                  </div>
                </div>
                <p className="text-gray-400 mb-6">
                  Get a personalized walkthrough of our platform and discover how AI automation can transform your business.
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors duration-300"
                >
                  Book Your Demo
                  <ArrowRight className="w-4 h-4" />
                </a>
              </GlassCard>

              <GlassCard className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">Our Offices</h3>
                    <p className="text-gray-400 text-sm">Global presence, local expertise</p>
                  </div>
                </div>
                <div className="space-y-4">
                  {offices.map((office) => (
                    <div key={office.city} className="flex items-start gap-4">
                      <div className="w-2 h-2 rounded-full bg-purple-400 mt-2" />
                      <div>
                        <p className="font-medium text-white">{office.city}</p>
                        <p className="text-gray-400 text-sm">{office.address}</p>
                        <p className="text-purple-400/70 text-xs">{office.type}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>

              <GlassCard className="p-8">
                <h3 className="text-lg font-semibold text-white mb-4">What to Expect</h3>
                <ul className="space-y-3">
                  {['Response within 24 hours', 'Free consultation call', 'Custom solution proposal', 'No commitment required'].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
