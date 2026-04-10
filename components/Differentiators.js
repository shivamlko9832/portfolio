'use client'
import { motion } from 'framer-motion'
import { RevealSection, SectionHeader } from './SectionWrapper'

const diffs = [
  {
    num: '01',
    title: 'Evaluation-First Mindset',
    body: '1,000+ structured LLM evaluations give a ground-level view of how frontier models fail — not just how they\'re built. Understanding alignment under adversarial pressure is a rare and valuable lens that most engineers never develop.',
    accent: 'text-teal-400',
    border: 'border-teal-500/20',
    bg: 'bg-teal-500/5',
  },
  {
    num: '02',
    title: 'Research Depth + Engineering',
    body: 'TCVAE at DRDO demonstrates the ability to design novel architectures from scratch. The AWS serverless pipeline shows ability to ship production systems. The intersection — rigorous research thinking applied to engineering problems — is rare.',
    accent: 'text-blue-400',
    border: 'border-blue-500/20',
    bg: 'bg-blue-500/5',
  },
  {
    num: '03',
    title: 'Full-Stack GenAI Coverage',
    body: 'RAG → Agents → Eval → Deployment. LangChain, LangGraph, AutoGen, CrewAI, vLLM, Bedrock, FAISS, Pinecone — not just familiarity, but hands-on production-integrated experience across the entire GenAI engineering stack.',
    accent: 'text-purple-400',
    border: 'border-purple-500/20',
    bg: 'bg-purple-500/5',
  },
]

export default function Differentiators() {
  return (
    <section className="relative py-24 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-teal-500/[0.015] to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto relative">
        <RevealSection>
          <SectionHeader
            label="05 / Edge"
            title="What sets me apart."
            subtitle="Three things that define my technical positioning as an AI engineer."
          />
        </RevealSection>

        <div className="grid sm:grid-cols-3 gap-5">
          {diffs.map((d, i) => (
            <RevealSection key={d.num} delay={i * 0.15}>
              <motion.div
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className={`${d.bg} border ${d.border} rounded-2xl p-7 h-full transition-all duration-300 hover:shadow-2xl`}
              >
                <div className={`font-display text-5xl font-normal ${d.accent} mb-5 leading-none opacity-60`}>
                  {d.num}
                </div>
                <h3 className="text-base font-semibold text-white mb-3">{d.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{d.body}</p>
              </motion.div>
            </RevealSection>
          ))}
        </div>

        {/* Headline banner */}
        <RevealSection delay={0.4}>
          <motion.div
            whileHover={{ borderColor: 'rgba(29,158,117,0.3)' }}
            className="mt-8 glass rounded-2xl p-8 text-center border border-white/5"
          >
            <div className="font-mono text-xs text-teal-500 tracking-widest uppercase mb-3">1-Line Positioning</div>
            <p className="font-display text-2xl sm:text-3xl text-white font-normal italic">
              "I build LLM systems that hold up under adversarial pressure, at production scale."
            </p>
          </motion.div>
        </RevealSection>
      </div>
    </section>
  )
}
