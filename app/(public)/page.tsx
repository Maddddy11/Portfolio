import Link from 'next/link'
import Hero from '@/components/public/Hero'
import ProjectCard from '@/components/public/ProjectCard'
import { getProjects } from '@/lib/content'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mayank Hete — AI Governance & Data Protection',
  description: 'Computer Science student at SIT Pune focused on AI governance, privacy engineering, and AI security. 5× peer-reviewed researcher building open-source compliance tools.'
}

export const revalidate = 3600

export default async function HomePage() {
  const projects = await getProjects()

  return (
    <>
      <Hero />

      {/* Featured Projects */}
      <section className="bg-ink border-y-4 sm:border-y-8 border-ink py-12 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-10 mix-blend-screen"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex flex-col items-start justify-between gap-4 mb-8 sm:mb-12 border-b-4 sm:border-b-8 border-paper pb-4 sm:flex-row sm:items-center">
            <h2 className="font-display text-3xl sm:text-4xl md:text-6xl uppercase text-paper tracking-widest">
              All Projects
            </h2>
            <Link href="/projects" className="min-h-12 inline-flex items-center font-mono text-base sm:text-xl text-paper font-bold hover:text-ink uppercase tracking-widest bg-soviet px-4 py-2 hover:bg-paper transition-colors">
              ALL PROJECTS →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map(p => <ProjectCard key={p.id} project={p} />)}
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-24 bg-paper border-x-4 sm:border-x-8 border-ink">
        <div className="border-4 sm:border-8 border-ink bg-soviet p-4 sm:p-12 relative overflow-hidden shadow-[7px_7px_0px_0px_#000000] sm:shadow-[16px_16px_0px_0px_#000000]">
          <div className="absolute inset-y-0 right-0 w-32 opacity-20"
            style={{ background: 'repeating-linear-gradient(-45deg, transparent, transparent 16px, #000000 16px, #000000 24px)' }}
          />
          <p className="font-mono text-xl text-ink font-bold bg-paper inline-block px-3 py-1 uppercase tracking-widest mb-6 border-4 border-ink shadow-[4px_4px_0px_0px_#000000]">// OPEN TO OPPORTUNITIES</p>
          <div className="bg-ink p-4 sm:p-8 border-4 border-paper shadow-[5px_5px_0px_0px_#000000] sm:shadow-[8px_8px_0px_0px_#000000] relative z-10">
            <h2 className="font-display text-3xl sm:text-4xl md:text-6xl uppercase text-paper mb-4 sm:mb-6 tracking-tight leading-[0.95]">
              Let&apos;s Build Something<br />
              <span className="text-soviet">Quantum-Resistant</span>
            </h2>
            <p className="font-sans text-base sm:text-xl text-paper max-w-2xl mb-6 sm:mb-8 leading-relaxed">
              Seeking research internships and AI/ML engineering roles in security-focused or LLM-driven product teams.
            </p>
            <Link
              href="/contact"
              className="bg-paper border-4 border-ink text-ink font-display text-3xl font-bold uppercase tracking-widest px-10 py-6 hover:bg-soviet hover:text-paper shadow-[8px_8px_0px_0px_#E52E2D] hover:shadow-none hover:translate-y-2 hover:translate-x-2 transition-all inline-block"
            >
              GET IN TOUCH
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
