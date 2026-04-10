'use client'
import { motion } from 'framer-motion'
import { RevealSection, SectionHeader } from './SectionWrapper'

const certs = [
  {
    name: 'Gen AI Certification Bootcamp',
    issuer: 'Euron',
    year: 'Nov 2025',
    color: 'teal',
  },
  {
    name: 'Azure + Databricks Data Engineering',
    issuer: 'Euron',
    year: '2025',
    color: 'blue',
  },
  {
    name: 'Natural Language Processing & Computer Vision',
    issuer: 'IBM / Coursera',
    year: '2023',
    color: 'purple',
  },
  {
    name: 'Introduction to Artificial Intelligence',
    issuer: 'IBM / Coursera',
    year: '2023',
    color: 'amber',
  },
  {
    name: 'Data Analyst with Python',
    issuer: 'IBM / Coursera',
    year: '2023',
    color: 'teal',
  },
  {
    name: 'Introduction to Programming Using R',
    issuer: 'IBM / Coursera',
    year: '2023',
    color: 'blue',
  },
]

const achievements = [
  {
    label: '91.40 Percentile',
    sub: 'JAM Mathematics — IIT Guwahati, 2023',
    icon: '◆',
    color: 'text-teal-400',
    bg: 'bg-teal-500/10 border-teal-500/20',
  },
  {
    label: 'Top Tutor Award',
    sub: 'SKD Academy, 2022',
    icon: '◆',
    color: 'text-amber-400',
    bg: 'bg-amber-500/10 border-amber-500/20',
  },
  {
    label: 'M.Sc. Data Science',
    sub: 'DIAT–DRDO Pune, 2025',
    icon: '◆',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10 border-blue-500/20',
  },
]

const colorMap = {
  teal: 'border-teal-500/20 bg-teal-500/5 text-teal-400',
  blue: 'border-blue-500/20 bg-blue-500/5 text-blue-400',
  purple: 'border-purple-500/20 bg-purple-500/5 text-purple-400',
  amber: 'border-amber-500/20 bg-amber-500/5 text-amber-400',
}

export default function Certifications() {
  return (
    <section className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <RevealSection>
          <SectionHeader
            label="06 / Credentials"
            title="Certifications & Achievements"
          />
        </RevealSection>

        {/* Achievements row */}
        <RevealSection delay={0.05}>
          <div className="grid sm:grid-cols-3 gap-4 mb-10">
            {achievements.map((a, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4, scale: 1.02 }}
                className={`glass rounded-xl p-5 border ${a.bg} transition-all duration-300`}
              >
                <div className={`text-lg mb-2 ${a.color}`}>{a.icon}</div>
                <div className="text-sm font-semibold text-white mb-1">{a.label}</div>
                <div className="text-xs text-slate-500 font-mono">{a.sub}</div>
              </motion.div>
            ))}
          </div>
        </RevealSection>

        {/* Certs grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certs.map((cert, i) => {
            const c = colorMap[cert.color]
            return (
              <RevealSection key={i} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -3, borderColor: 'rgba(255,255,255,0.1)' }}
                  className="glass rounded-xl p-5 border border-white/5 flex gap-4 items-start transition-all duration-300"
                >
                  <div className={`mt-0.5 w-8 h-8 rounded-lg border flex items-center justify-center flex-shrink-0 text-xs font-mono ${c}`}>
                    ✓
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-200 leading-snug mb-1">{cert.name}</div>
                    <div className="text-xs text-slate-500 font-mono">{cert.issuer} · {cert.year}</div>
                  </div>
                </motion.div>
              </RevealSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}
