'use client'
import { RevealSection, SectionHeader } from './SectionWrapper'
import { motion } from 'framer-motion'

const highlights = [
  { icon: '⬡', text: 'Evaluation-first approach to LLM reliability' },
  { icon: '⬡', text: 'Research depth: custom architectures from scratch' },
  { icon: '⬡', text: 'Production AWS deployments, not just notebooks' },
  { icon: '⬡', text: 'Full GenAI stack: RAG → Agents → Eval → Deploy' },
]

export default function About() {
  return (
    <section id="about" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <RevealSection>
          <SectionHeader
            label="01 / About"
            title="Why I build what I build."
          />
        </RevealSection>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <RevealSection delay={0.1}>
            <div className="space-y-5 text-slate-400 leading-relaxed">
              <p>
                I work at the intersection of AI research and production engineering.
                My focus is on systems that go beyond proof-of-concept — LLM pipelines
                that are reliable, RAG architectures that don&apos;t hallucinate, and
                evaluation frameworks that expose real failure modes before deployment does.
              </p>
              <p>
                At{' '}
                <span className="text-slate-200 font-medium">Keywords Studios</span>
                , I run structured evaluations on frontier LLMs and multimodal models —
                surfacing hallucinations, failure modes, and alignment gaps across reasoning,
                safety, and factual grounding. My work directly feeds RLHF and SFT alignment pipelines.
              </p>
              <p>
                My research at{' '}
                <span className="text-slate-200 font-medium">DIAT–DRDO</span>{' '}
                explored self-supervised causal inference for time-series — building a
                Temporal Causal VAE that disentangles appliance-level causal structures in
                energy data. It&apos;s the kind of problem where you can&apos;t just tune a transformer and call it a day.
              </p>

              <div className="pt-4 space-y-3">
                {highlights.map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * i + 0.2 }}
                    className="flex items-center gap-3 text-sm"
                  >
                    <span className="text-teal-500 text-xs">{h.icon}</span>
                    <span>{h.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </RevealSection>

          <RevealSection delay={0.2}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { num: '1,000+', label: 'Structured LLM evaluations', sub: 'Keywords Studios' },
                { num: '96.4%', label: 'R² on causal model', sub: 'TCVAE — DRDO thesis' },
                { num: '25%', label: 'Throughput improvement', sub: 'AWS Lambda pipeline' },
                { num: '2 yrs', label: 'Research experience', sub: 'DIAT–DRDO Pune' },
              ].map((s, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.03, borderColor: 'rgba(29,158,117,0.4)' }}
                  className="glass rounded-xl p-5 transition-all duration-300"
                >
                  <div className="font-mono text-2xl font-medium text-teal-400 mb-1">{s.num}</div>
                  <div className="text-sm text-slate-200 font-medium mb-1">{s.label}</div>
                  <div className="text-xs text-slate-500 font-mono">{s.sub}</div>
                </motion.div>
              ))}
            </div>

            {/* Location / contact strip */}
            <div className="mt-4 glass rounded-xl p-4 flex items-center justify-between flex-wrap gap-3">
              <div>
                <div className="text-xs text-slate-500 font-mono mb-1">LOCATION</div>
                <div className="text-sm text-slate-300">Gurgaon, India</div>
              </div>
              <div>
                <div className="text-xs text-slate-500 font-mono mb-1">AVAILABILITY</div>
                <div className="flex items-center gap-2 text-sm text-teal-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
                  Open to roles
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 font-mono mb-1">FOCUS</div>
                <div className="text-sm text-slate-300">GenAI Engineer</div>
              </div>
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  )
}
