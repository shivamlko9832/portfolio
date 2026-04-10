'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, Phone, MapPin, Send, CheckCircle } from 'lucide-react'
import { RevealSection, SectionHeader } from './SectionWrapper'

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: 'shivamlko9832@gmail.com',
    href: 'mailto:shivamlko9832@gmail.com',
    color: 'text-teal-400',
    bg: 'bg-teal-500/10 border-teal-500/20',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/shivamlko9832',
    href: 'https://www.linkedin.com/in/shivamlko9832/',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10 border-blue-500/20',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/shivamlko9832',
    href: 'https://github.com/shivamlko9832',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10 border-purple-500/20',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 7309636110',
    href: 'tel:+917309636110',
    color: 'text-amber-400',
    bg: 'bg-amber-500/10 border-amber-500/20',
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setLoading(true)
    // Simulate send — wire to Formspree/Resend in production
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    setSent(true)
  }

  return (
    <section id="contact" className="relative py-24 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-teal-500/[0.02] to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto relative">
        <RevealSection>
          <SectionHeader
            label="07 / Contact"
            title="Let's build something."
            subtitle="Open to GenAI Engineer, Applied ML Engineer, and AI/ML Engineering roles where rigor and real-world usability both matter."
          />
        </RevealSection>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left: contact links */}
          <RevealSection delay={0.1}>
            <div className="space-y-4">
              {contactLinks.map((link, i) => {
                const Icon = link.icon
                return (
                  <motion.a
                    key={i}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    whileHover={{ x: 6, borderColor: 'rgba(255,255,255,0.12)' }}
                    className="flex items-center gap-4 glass rounded-xl p-4 border border-white/5 group transition-all duration-200"
                  >
                    <div className={`w-10 h-10 rounded-lg border flex items-center justify-center flex-shrink-0 ${link.bg}`}>
                      <Icon size={16} className={link.color} />
                    </div>
                    <div>
                      <div className="text-xs font-mono text-slate-500 mb-0.5">{link.label}</div>
                      <div className={`text-sm font-medium group-hover:${link.color} transition-colors text-slate-300`}>
                        {link.value}
                      </div>
                    </div>
                    <div className="ml-auto text-slate-600 group-hover:text-slate-400 transition-colors text-xs font-mono">
                      →
                    </div>
                  </motion.a>
                )
              })}

              {/* Location */}
              <div className="glass rounded-xl p-4 border border-white/5 flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg border bg-slate-500/10 border-slate-500/20 flex items-center justify-center flex-shrink-0">
                  <MapPin size={16} className="text-slate-400" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-500 mb-0.5">Location</div>
                  <div className="text-sm text-slate-300">Gurgaon, Haryana, India</div>
                  <div className="text-xs text-slate-500 mt-0.5">Open to remote worldwide</div>
                </div>
              </div>
            </div>
          </RevealSection>

          {/* Right: contact form */}
          <RevealSection delay={0.2}>
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass rounded-2xl p-10 border border-teal-500/20 flex flex-col items-center justify-center text-center h-full min-h-[360px]"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, delay: 0.1 }}
                >
                  <CheckCircle size={48} className="text-teal-400 mb-4 mx-auto" />
                </motion.div>
                <h3 className="text-xl font-display text-white mb-2">Message sent.</h3>
                <p className="text-slate-400 text-sm">I'll get back to you within 24 hours.</p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass rounded-2xl p-8 border border-white/5 space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-500 uppercase tracking-widest mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                      className="w-full bg-dark-700 border border-white/8 rounded-lg px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-500 uppercase tracking-widest mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      className="w-full bg-dark-700 border border-white/8 rounded-lg px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/20 transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-mono text-slate-500 uppercase tracking-widest mb-2">Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell me about the role or project..."
                    className="w-full bg-dark-700 border border-white/8 rounded-lg px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/20 transition-all resize-none"
                  />
                </div>
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-teal-500 hover:bg-teal-600 disabled:opacity-60 text-dark-900 font-semibold text-sm rounded-lg transition-all glow-teal-sm"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.37 0 0 5.37 0 12h4z" />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </motion.button>
                <p className="text-xs text-slate-600 text-center">
                  Or email directly at{' '}
                  <a href="mailto:shivamlko9832@gmail.com" className="text-teal-500 hover:text-teal-400">
                    shivamlko9832@gmail.com
                  </a>
                </p>
              </form>
            )}
          </RevealSection>
        </div>
      </div>
    </section>
  )
}
