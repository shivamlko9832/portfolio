'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, ExternalLink, X, ChevronRight } from 'lucide-react'
import { RevealSection, SectionHeader } from './SectionWrapper'

const projects = [
  {
    id: 1,
    type: 'SERVERLESS GENAI / AWS',
    title: 'End-to-End AI Blog Generator',
    subtitle: 'AWS Lambda + Amazon Bedrock',
    short: 'Production-grade serverless AI pipeline for automated long-form content generation using Llama 3 70B — achieving sub-2s warm latency with 25% throughput improvement.',
    featured: true,
    problem: 'Content generation at scale requires reliable, low-latency serverless inference without managing infrastructure overhead or cold-start penalties.',
    approach: 'Architected a fully event-driven pipeline — API Gateway → Lambda → Amazon Bedrock (Meta Llama 3 70B) → S3. Optimized cold-start performance and concurrency handling. Secured via IAM policies with structured CloudWatch observability throughout.',
    outcome: 'Sub-2s warm latency, 25% throughput improvement over baseline, production-ready observability and logging stack, fully deployable with zero infrastructure management.',
    stack: ['Python', 'AWS Lambda', 'Amazon Bedrock', 'API Gateway', 'S3', 'IAM', 'CloudWatch', 'Llama 3 70B'],
    github: 'https://github.com/shivamlko9832',
    color: 'teal',
  },
  {
    id: 2,
    type: 'CAUSAL ML / RESEARCH',
    title: 'Temporal Causal VAE',
    subtitle: 'Energy Analytics — DIAT DRDO Thesis',
    short: 'Novel TCVAE architecture for disentangled causal inference in multivariate energy time-series. Outperformed LSTM and standard VAE baselines — R²: 0.9642.',
    featured: true,
    problem: 'Standard VAEs lack causal structure to attribute appliance-level energy consumption patterns in multivariate sensor data — they learn correlations, not causes.',
    approach: 'Built a TCVAE with disentangled latent causal variables over multivariate time-series. Robust preprocessing: normalization, windowed segmentation, outlier handling for high-frequency sensor data. Latent causal structures analyzed via t-SNE and representation-level visualizations.',
    outcome: 'MSE: 0.1593, R²: 0.9642 — superior to LSTM and standard VAE baselines. Demonstrated interpretable latent causal structures with clear intervention effects visible in representation space.',
    stack: ['Python', 'PyTorch', 'VAE', 'Causal Inference', 't-SNE', 'REFIT Dataset', 'Scikit-learn', 'NumPy'],
    github: 'https://github.com/shivamlko9832',
    color: 'blue',
  },
  {
    id: 3,
    type: 'RAG / INFORMATION RETRIEVAL',
    title: 'Conversational RAG System',
    subtitle: 'LangChain + Groq + FAISS',
    short: 'Multi-turn retrieval-augmented generation pipeline with FAISS vector search, grounded citations, and Groq-hosted LLM inference.',
    problem: 'Technical knowledge retrieval from unstructured documents requires grounded, hallucination-resistant responses that cite sources — not a generic chat response.',
    approach: 'RAG pipeline with LangChain orchestration, Hugging Face embeddings, FAISS vector index, and Groq-hosted LLM. Multi-turn dialogue preserving conversation context with per-chunk source attribution.',
    outcome: 'Reliable document Q&A with grounded citations, dramatically reduced hallucination surface via retrieval-augmented context injection, sub-second retrieval latency via FAISS.',
    stack: ['LangChain', 'Hugging Face', 'FAISS', 'Groq', 'Python', 'RAG', 'Embeddings'],
    github: 'https://github.com/shivamlko9832',
    color: 'purple',
  },
  {
    id: 4,
    type: 'MULTI-AGENT / AGENTIC',
    title: 'YouTube-to-Blog Agent',
    subtitle: 'CrewAI Multi-Agent Pipeline',
    short: 'Fully automated multi-agent workflow converting YouTube content into polished long-form blog posts — transcript extraction → summarize → write.',
    problem: 'Manual repurposing of video content into long-form articles is time-intensive and inconsistent across writers.',
    approach: 'Multi-agent CrewAI pipeline with defined roles and inter-agent handoffs: transcript extraction agent → summarizer agent → writer agent. Each agent operates with a specific system prompt, tool set, and output contract.',
    outcome: 'Fully automated content pipeline producing polished long-form posts from YouTube URLs with minimal human intervention. Modular design enables swapping individual agents without rebuilding the pipeline.',
    stack: ['CrewAI', 'LangChain', 'Python', 'LLM', 'Multi-Agent', 'YouTube API'],
    github: 'https://github.com/shivamlko9832',
    color: 'amber',
  },
]

const colorMap = {
  teal: { badge: 'bg-teal-500/10 text-teal-400 border-teal-500/20', glow: 'hover:shadow-teal-500/10', tag: 'bg-teal-500/10 text-teal-300 border-teal-500/15' },
  blue: { badge: 'bg-blue-500/10 text-blue-400 border-blue-500/20', glow: 'hover:shadow-blue-500/10', tag: 'bg-blue-500/10 text-blue-300 border-blue-500/15' },
  purple: { badge: 'bg-purple-500/10 text-purple-400 border-purple-500/20', glow: 'hover:shadow-purple-500/10', tag: 'bg-purple-500/10 text-purple-300 border-purple-500/15' },
  amber: { badge: 'bg-amber-500/10 text-amber-400 border-amber-500/20', glow: 'hover:shadow-amber-500/10', tag: 'bg-amber-500/10 text-amber-300 border-amber-500/15' },
}

function ProjectModal({ project, onClose }) {
  const c = colorMap[project.color]
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 30 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="relative max-w-2xl w-full max-h-[90vh] overflow-y-auto glass rounded-2xl p-8 border border-white/10"
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-500 hover:text-slate-200 hover:bg-white/5 rounded-lg transition-all"
        >
          <X size={18} />
        </button>

        <span className={`inline-block font-mono text-xs tracking-widest uppercase px-3 py-1 rounded-full border mb-4 ${c.badge}`}>
          {project.type}
        </span>
        <h3 className="text-2xl font-display font-normal text-white mb-1">{project.title}</h3>
        <p className="text-slate-500 font-mono text-sm mb-6">{project.subtitle}</p>

        <div className="space-y-5 mb-6">
          {[
            { label: 'Problem', text: project.problem },
            { label: 'Approach', text: project.approach },
            { label: 'Outcome', text: project.outcome },
          ].map(({ label, text }) => (
            <div key={label}>
              <div className="text-xs font-mono text-teal-500 tracking-widest uppercase mb-2">{label}</div>
              <p className="text-slate-400 text-sm leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.stack.map(t => (
            <span key={t} className={`text-xs font-mono px-2.5 py-1 rounded border ${c.tag}`}>{t}</span>
          ))}
        </div>

        <div className="flex gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 text-sm border border-white/10 text-slate-300 hover:text-white hover:border-white/20 rounded-lg glass transition-all"
          >
            <Github size={16} /> GitHub
          </a>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="projects" className="relative py-24 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark-800/30 to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto relative">
        <RevealSection>
          <SectionHeader
            label="04 / Projects"
            title="Things I've built."
            subtitle="Production systems, research architectures, and agentic pipelines — click any card to explore the full breakdown."
          />
        </RevealSection>

        <div className="grid sm:grid-cols-2 gap-5">
          {projects.map((proj, i) => {
            const c = colorMap[proj.color]
            return (
              <RevealSection key={proj.id} delay={i * 0.1}>
                <motion.div
                  onClick={() => setSelected(proj)}
                  whileHover={{ y: -4, borderColor: 'rgba(255,255,255,0.1)' }}
                  whileTap={{ scale: 0.98 }}
                  className={`glass rounded-2xl p-6 cursor-pointer group transition-all duration-300 hover:shadow-2xl ${c.glow} card-border-animated ${proj.featured ? 'sm:col-span-1' : ''}`}
                >
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <span className={`inline-block font-mono text-xs tracking-widest uppercase px-3 py-1 rounded-full border ${c.badge}`}>
                      {proj.type}
                    </span>
                    <motion.div
                      className="text-slate-600 group-hover:text-teal-400 transition-colors"
                      whileHover={{ x: 2, y: -2 }}
                    >
                      <ChevronRight size={16} />
                    </motion.div>
                  </div>

                  <h3 className="text-base font-semibold text-white mb-1 group-hover:text-teal-300 transition-colors">
                    {proj.title}
                  </h3>
                  <p className="font-mono text-xs text-slate-500 mb-3">{proj.subtitle}</p>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4">{proj.short}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {proj.stack.slice(0, 5).map(t => (
                      <span key={t} className={`text-xs font-mono px-2 py-1 rounded border ${c.tag}`}>{t}</span>
                    ))}
                    {proj.stack.length > 5 && (
                      <span className="text-xs font-mono px-2 py-1 rounded bg-dark-600 text-slate-500 border border-white/5">
                        +{proj.stack.length - 5}
                      </span>
                    )}
                  </div>
                </motion.div>
              </RevealSection>
            )
          })}
        </div>

        <RevealSection delay={0.4}>
          <div className="mt-8 text-center">
            <a
              href="https://github.com/shivamlko9832"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/10 hover:border-teal-500/40 text-slate-400 hover:text-teal-400 rounded-lg glass text-sm transition-all"
            >
              <Github size={16} />
              View all projects on GitHub
              <ExternalLink size={12} />
            </a>
          </div>
        </RevealSection>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  )
}

// Fix reference in card render
Projects.displayName = 'Projects'
// patch projects render to use proj not project
