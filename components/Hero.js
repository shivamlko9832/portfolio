'use client'
import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react'

const TYPED_WORDS = [
  'LLM Evaluation Systems.',
  'RAG Architectures.',
  'Agentic Workflows.',
  'Causal AI Research.',
  'Production GenAI.',
]

function useTypingEffect(words, speed = 60, pause = 1800, deleteSpeed = 35) {
  const [text, setText] = useState('')
  const [wordIdx, setWordIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const timeoutRef = useRef(null)

  useEffect(() => {
    const current = words[wordIdx]
    if (!deleting && text === current) {
      timeoutRef.current = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      setDeleting(false)
      setWordIdx(i => (i + 1) % words.length)
    } else {
      timeoutRef.current = setTimeout(() => {
        setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1))
      }, deleting ? deleteSpeed : speed)
    }
    return () => clearTimeout(timeoutRef.current)
  }, [text, wordIdx, deleting, words, speed, pause, deleteSpeed])

  return text
}

export default function Hero() {
  const typed = useTypingEffect(TYPED_WORDS)
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const scrollToProjects = () => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
  const scrollToContact = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-grid">
      {/* Radial glow blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-teal-500/5 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-teal-600/4 blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Status badge */}
        {mounted && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full glass-teal text-xs font-mono tracking-widest text-teal-400 uppercase"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse-slow" />
            Open to GenAI &amp; AI-ML Engineering Roles
          </motion.div>
        )}

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-display text-5xl sm:text-6xl lg:text-7xl font-normal leading-[1.08] tracking-tight text-white mb-6"
        >
          Building AI systems
          <br />
          that{' '}
          <em className="not-italic gradient-text text-glow">actually work</em>
          <br />
          in the real world.
        </motion.h1>

        {/* Typing */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="h-8 mb-8 font-mono text-sm sm:text-base text-slate-400"
        >
          <span className="text-teal-500">→</span>{' '}
          <span className="typing-cursor">{typed}</span>
        </motion.div>

        {/* Sub copy */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="max-w-2xl mx-auto text-slate-400 text-base sm:text-lg leading-relaxed mb-10"
        >
          AI Researcher &amp; Engineer at{' '}
          <span className="text-slate-200 font-medium">Keywords Studios</span>
          . Specializing in LLM evaluation pipelines, RAG architectures, agentic workflows, and self-supervised causal learning.
          M.Sc. Data Science — DIAT–DRDO Pune.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
        >
          <motion.button
            onClick={scrollToProjects}
            className="px-6 py-3 bg-teal-500 hover:bg-teal-600 text-dark-900 font-semibold text-sm rounded-lg transition-all glow-teal-sm"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            View Projects
          </motion.button>
          <motion.button
            onClick={scrollToContact}
            className="px-6 py-3 border border-white/10 hover:border-teal-500/40 text-slate-300 hover:text-teal-400 font-medium text-sm rounded-lg glass transition-all"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Contact Me
          </motion.button>
          <motion.a
            href="https://github.com/shivamlko9832"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 border border-white/10 hover:border-teal-500/40 text-slate-400 hover:text-teal-400 rounded-lg glass transition-all"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <Github size={18} />
          </motion.a>
          <motion.a
            href="https://www.linkedin.com/in/shivamlko9832/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 border border-white/10 hover:border-teal-500/40 text-slate-400 hover:text-teal-400 rounded-lg glass transition-all"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <Linkedin size={18} />
          </motion.a>
          <motion.a
            href="mailto:shivamlko9832@gmail.com"
            className="p-3 border border-white/10 hover:border-teal-500/40 text-slate-400 hover:text-teal-400 rounded-lg glass transition-all"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <Mail size={18} />
          </motion.a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex flex-wrap justify-center gap-8 sm:gap-16"
        >
          {[
            { num: '1,000+', label: 'LLM Evaluations' },
            { num: '96.4%', label: 'R² on TCVAE Model' },
            { num: '25%', label: 'Throughput Gain' },
            { num: 'M.Sc.', label: 'DIAT–DRDO 2025' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + i * 0.1 }}
              className="text-center"
            >
              <div className="font-mono text-xl font-medium text-teal-400">{stat.num}</div>
              <div className="text-xs text-slate-500 mt-1 tracking-wide">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
      >
        <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
        <ArrowDown size={14} />
      </motion.div>
    </section>
  )
}
