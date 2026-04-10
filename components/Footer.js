'use client'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative border-t border-white/5 py-14 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="font-mono text-xs tracking-widest text-teal-500 uppercase mb-3">
              SK / AI-ENG
            </div>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
              Building LLM systems that hold up under adversarial pressure, at production scale.
            </p>
            <div className="flex gap-3 mt-5">
              {[
                { icon: Github, href: 'https://github.com/shivamlko9832' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/shivamlko9832/' },
                { icon: Mail, href: 'mailto:shivamlko9832@gmail.com' },
              ].map(({ icon: Icon, href }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 glass rounded-lg border border-white/8 flex items-center justify-center text-slate-500 hover:text-teal-400 hover:border-teal-500/30 transition-all"
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <div className="text-xs font-mono text-slate-600 uppercase tracking-widest mb-4">Navigation</div>
            <ul className="space-y-2.5">
              {navLinks.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={e => {
                      e.preventDefault()
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="text-sm text-slate-500 hover:text-teal-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Status */}
          <div>
            <div className="text-xs font-mono text-slate-600 uppercase tracking-widest mb-4">Status</div>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
                <span className="text-sm text-slate-400">Open to new roles</span>
              </div>
              <div className="text-sm text-slate-500">
                <span className="font-mono text-xs text-slate-600 block mb-1">Location</span>
                Gurgaon, India · Remote OK
              </div>
              <div className="text-sm text-slate-500">
                <span className="font-mono text-xs text-slate-600 block mb-1">Target role</span>
                GenAI / AI-ML Engineer
              </div>
              <div className="text-sm text-slate-500">
                <span className="font-mono text-xs text-slate-600 block mb-1">Response time</span>
                Within 24 hours
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-slate-600 font-mono">
            © 2025 Shivam Kumar. Built with Next.js, Tailwind, Framer Motion.
          </p>
          <motion.button
            onClick={scrollTop}
            whileHover={{ y: -3, scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 text-xs font-mono text-slate-600 hover:text-teal-400 transition-colors"
          >
            Back to top <ArrowUp size={12} />
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
