'use client'
import { motion } from 'framer-motion'
import { RevealSection, SectionHeader } from './SectionWrapper'

const skillGroups = [
  {
    label: 'LLM & GenAI',
    color: 'teal',
    skills: ['LangChain', 'LangGraph', 'AutoGen', 'CrewAI', 'vLLM', 'Amazon Bedrock', 'Prompt Engineering', 'RAG', 'RLHF', 'SFT', 'Chain-of-Thought', 'Adversarial Eval'],
  },
  {
    label: 'ML / Deep Learning',
    color: 'blue',
    skills: ['PyTorch', 'TensorFlow', 'Hugging Face', 'Scikit-learn', 'SSL', 'Causal Inference', 'VAE', 'CNN-Transformer', 'Keras', 'OpenCV'],
  },
  {
    label: 'Cloud & MLOps',
    color: 'purple',
    skills: ['AWS Lambda', 'API Gateway', 'S3', 'IAM', 'CloudWatch', 'Docker', 'MLflow', 'CI/CD', 'GPU Acceleration', 'Azure', 'Databricks'],
  },
  {
    label: 'Vector DBs & Data',
    color: 'amber',
    skills: ['FAISS', 'Chroma', 'Pinecone', 'MySQL', 'MongoDB', 'Pandas', 'NumPy', 'Python', 'SQL', 'R'],
  },
]

const colorMap = {
  teal: {
    badge: 'bg-teal-500/10 text-teal-300 border-teal-500/20 hover:border-teal-400/50 hover:bg-teal-500/20',
    label: 'text-teal-400 border-teal-500/30',
    glow: 'hover:shadow-teal-500/10',
  },
  blue: {
    badge: 'bg-blue-500/10 text-blue-300 border-blue-500/20 hover:border-blue-400/50 hover:bg-blue-500/20',
    label: 'text-blue-400 border-blue-500/30',
    glow: 'hover:shadow-blue-500/10',
  },
  purple: {
    badge: 'bg-purple-500/10 text-purple-300 border-purple-500/20 hover:border-purple-400/50 hover:bg-purple-500/20',
    label: 'text-purple-400 border-purple-500/30',
    glow: 'hover:shadow-purple-500/10',
  },
  amber: {
    badge: 'bg-amber-500/10 text-amber-300 border-amber-500/20 hover:border-amber-400/50 hover:bg-amber-500/20',
    label: 'text-amber-400 border-amber-500/30',
    glow: 'hover:shadow-amber-500/10',
  },
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 px-6">
      {/* Subtle background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-teal-500/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        <RevealSection>
          <SectionHeader
            label="02 / Skills"
            title="The technical stack."
            subtitle="Production-grade tools I've used in real systems — not just ticked on a checklist."
          />
        </RevealSection>

        <div className="grid sm:grid-cols-2 gap-6">
          {skillGroups.map((group, gi) => {
            const c = colorMap[group.color]
            return (
              <RevealSection key={group.label} delay={gi * 0.1}>
                <motion.div
                  whileHover={{ borderColor: 'rgba(255,255,255,0.08)', scale: 1.01 }}
                  className={`glass rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl ${c.glow}`}
                >
                  <div className={`inline-block font-mono text-xs tracking-widest uppercase mb-4 px-3 py-1 rounded-full border ${c.label} bg-transparent`}>
                    {group.label}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill, si) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: si * 0.04 }}
                        whileHover={{ scale: 1.08, y: -2 }}
                        className={`text-xs font-mono px-3 py-1.5 rounded-md border cursor-default transition-all duration-200 ${c.badge}`}
                      >
                        {skill}
                      </motion.span>
                    ))}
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
