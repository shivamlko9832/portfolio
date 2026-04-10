import './globals.css'

export const metadata = {
  title: 'Shivam Kumar — AI Engineer & Researcher',
  description: 'Building LLM systems that hold up under adversarial pressure, at production scale. GenAI Engineer specializing in RAG, agents, evaluation pipelines, and self-supervised learning.',
  keywords: ['AI Engineer', 'GenAI', 'LLM', 'RAG', 'Machine Learning', 'Shivam Kumar'],
  authors: [{ name: 'Shivam Kumar' }],
  openGraph: {
    title: 'Shivam Kumar — AI Engineer & Researcher',
    description: 'Building LLM systems that hold up under adversarial pressure, at production scale.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-dark-900 text-slate-200 antialiased">
        {children}
      </body>
    </html>
  )
}
