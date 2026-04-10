'use client'
import { motion } from 'framer-motion'
import { RevealSection, SectionHeader } from './SectionWrapper'

const experiences = [
  {
    role: 'Research Associate – AI',
    company: 'Keywords Studios',
    location: 'Gurgaon, India',
    period: 'Oct 2025 – Present',
    type: 'Full-time',
    bullets: [
      'Executed 1,000+ structured model evaluations across reasoning depth, factual accuracy, safety, grounding, and adversarial robustness — surfacing hallucinations and systematic failure modes in frontier LLM and multimodal systems.',
      'Contributed to human-in-the-loop SFT and preference-based evaluation workflows, feeding directly into RLHF alignment pipelines for frontier model improvement.',
      'Designed prompt engineering strategies including chain-of-thought scaffolding, prompt decomposition, and structured multi-turn dialogue evaluation.',
      'Conducted adversarial prompt testing under edge cases to stress-test model alignment reliability and map failure surfaces.',
      'Executed multimodal annotation tasks — bounding box labeling and spatial grounding — for VLM capability benchmarking.',
    ],
    tags: ['RLHF', 'SFT', 'LLM Eval', 'Prompt Engineering', 'VLM', 'Adversarial Testing'],
    current: true,
  },
  {
    role: 'Graduate Researcher',
    company: 'DIAT–DRDO',
    location: 'Pune, India',
    period: 'Aug 2023 – Aug 2025',
    type: 'Research',
    bullets: [
      'Designed a Temporal Causal VAE (TCVAE) for disentangled causal inference in multivariate energy time-series — outperforming LSTM and standard VAE baselines (MSE: 0.1593, R²: 0.9642).',
      'Built hybrid contrastive + masked SSL models for temporal representation learning on the REFIT dataset.',
      'Developed a conversational RAG system using LangChain, Hugging Face embeddings, and Groq-hosted LLM for grounded information retrieval.',
      'Architected an end-to-end agentic blog generation workflow using CrewAI and AWS Lambda + Bedrock, enabling fully automated content pipelines.',
    ],
    tags: ['PyTorch', 'VAE', 'SSL', 'RAG', 'LangChain', 'CrewAI', 'AWS'],
    current: false,
  },
  {
    role: 'Teaching Faculty – Physics & Mathematics',
    company: 'SKD Academy',
    location: 'Lucknow, India',
    period: 'Jun 2019 – Aug 2022',
    type: 'Part-time',
    bullets: [
      'Taught Physics and Mathematics to IIT-JEE and NEET aspirants at foundation and advanced levels.',
      'Designed structured lesson plans, problem-solving sessions, and test-series strategies.',
      'Awarded Top Tutor recognition for exceptional student outcomes.',
    ],
    tags: ['Teaching', 'Physics', 'Mathematics', 'IIT-JEE'],
    current: false,
  },
]

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <RevealSection>
          <SectionHeader
            label="03 / Experience"
            title="Where I've built things."
          />
        </RevealSection>

        <div className="relative">
          {/* Timeline vertical line */}
          <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-teal-500/60 via-teal-500/20 to-transparent" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <RevealSection key={i} delay={i * 0.15}>
                <div className="relative pl-12 sm:pl-20">
                  {/* Timeline dot */}
                  <motion.div
                    whileInView={{ scale: [0, 1.2, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className={`absolute left-2 sm:left-6 top-1.5 w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      exp.current
                        ? 'border-teal-400 bg-teal-500/20'
                        : 'border-slate-600 bg-dark-800'
                    }`}
                  >
                    {exp.current && (
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
                    )}
                  </motion.div>

                  <motion.div
                    whileHover={{ borderColor: 'rgba(29,158,117,0.2)' }}
                    className="glass rounded-2xl p-6 transition-all duration-300"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-1">{exp.role}</h3>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-xs text-teal-400">{exp.company}</span>
                          <span className="text-slate-600">·</span>
                          <span className="text-xs text-slate-500">{exp.location}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono text-xs text-slate-400">{exp.period}</div>
                        <div className={`mt-1 inline-block text-xs px-2 py-0.5 rounded font-mono ${
                          exp.current
                            ? 'bg-teal-500/10 text-teal-400 border border-teal-500/20'
                            : 'bg-slate-800 text-slate-500 border border-slate-700'
                        }`}>
                          {exp.type}
                        </div>
                      </div>
                    </div>

                    <ul className="space-y-2 mb-4">
                      {exp.bullets.map((b, bi) => (
                        <li key={bi} className="flex gap-3 text-sm text-slate-400 leading-relaxed">
                          <span className="mt-2 w-1 h-1 rounded-full bg-teal-500 flex-shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map(tag => (
                        <span
                          key={tag}
                          className="text-xs font-mono px-2 py-1 rounded bg-dark-600 text-slate-400 border border-white/5"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
