'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export function SectionHeader({ label, title, subtitle }) {
  return (
    <div className="mb-12">
      <div className="flex items-center gap-4 mb-4">
        <span className="font-mono text-xs tracking-[0.2em] text-teal-500 uppercase">{label}</span>
        <div className="flex-1 h-px bg-gradient-to-r from-teal-500/30 to-transparent" />
      </div>
      {title && (
        <h2 className="font-display text-3xl sm:text-4xl text-white font-normal mb-3">{title}</h2>
      )}
      {subtitle && (
        <p className="text-slate-400 text-base max-w-2xl leading-relaxed">{subtitle}</p>
      )}
    </div>
  )
}

export function RevealSection({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
