import { getProject, getProjects } from '@/lib/content'
import { notFound } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import Badge from '@/components/ui/Badge'
import Link from 'next/link'
import type { Metadata } from 'next'
import PageIntro from '@/components/public/PageIntro'

interface Props { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const projects = await getProjects()
  return projects.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) return { title: 'Project Not Found' }
  return { title: project.title, description: project.tagline ?? undefined }
}

export const revalidate = 3600

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) notFound()

  return (
    <div className="page-shell page-shell--reading">
      <Link href="/projects" className="font-mono text-xs text-ash hover:text-soviet mb-8 inline-block">
        ← BACK TO PROJECTS
      </Link>

      <PageIntro eyebrow="Project file" title={project.title} description={project.tagline ?? undefined} />

      <div className="mb-8 flex flex-wrap gap-2">
        {project.tags?.map((t: string) => <Badge key={t} variant="soviet">{t}</Badge>)}
        {project.featured && <Badge variant="soviet">FEATURED</Badge>}
      </div>
      <div className="flex flex-wrap gap-2">
        {project.tech_stack?.map((t: string) => (
          <span key={t} className="border border-ink px-2 py-1 font-mono text-xs text-ink">{t}</span>
        ))}
      </div>

      <div className="mb-10 flex flex-wrap gap-4">
          {project.repo_url && (
            <a href={project.repo_url} target="_blank" rel="noopener noreferrer"
              className="font-mono text-sm text-soviet hover:underline uppercase tracking-widest">
              REPOSITORY ↗
            </a>
          )}
          {project.demo_url && (
            <a href={project.demo_url} target="_blank" rel="noopener noreferrer"
              className="font-mono text-sm text-soviet hover:underline uppercase tracking-widest">
              LIVE DEMO ↗
            </a>
          )}
        </div>

      <div className="prose prose-sm md:prose-base max-w-none
        prose-headings:font-sans prose-headings:uppercase prose-headings:tracking-wider prose-headings:text-ink prose-headings:font-bold
        prose-p:text-ink prose-p:text-lg prose-p:leading-relaxed
        prose-li:text-ink prose-li:text-lg
        prose-a:text-soviet prose-a:no-underline prose-a:font-bold hover:prose-a:underline
        prose-code:text-soviet prose-code:bg-soviet/10 prose-code:px-2 prose-code:py-1 prose-code:font-mono
        prose-pre:bg-ink prose-pre:border-4 prose-pre:border-ink prose-pre:p-4 prose-pre:text-paper
        prose-strong:text-ink prose-strong:font-bold
        prose-em:text-soviet">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {project.body_md}
        </ReactMarkdown>
      </div>
    </div>
  )
}
