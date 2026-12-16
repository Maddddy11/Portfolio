import { getExperience } from '@/lib/content'
import Image from 'next/image'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { formatDate } from '@/lib/utils'
import { InlineEditButton } from '@/components/public/InlineEditButton'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Experience & SCIE × NewDaySys Student Buddy',
  description: 'Mayank Hete supported Japanese professionals as a Student Buddy in the SCIE × NewDaySys AI and Cybersecurity Programme, alongside his AI engineering experience and research.',
  alternates: { canonical: '/experience/' },
  openGraph: {
    title: 'Mayank Hete — SCIE × NewDaySys Student Buddy',
    description: 'Student Buddy for the AI and Cybersecurity Programme for Japanese Professionals at Symbiosis Centre for International Education and NewDaySys.',
    url: '/experience/',
    images: [{ url: '/images/news/newdaysys-student-buddy.jpg', alt: 'Mayank Hete at the SCIE and NewDaySys programme' }],
  },
}

export const revalidate = 3600

export default async function ExperiencePage() {
  const experience = await getExperience()
  const featured = experience.find((entry) => entry.id === 'newdaysys-student-buddy-2026')
  const timeline = experience.filter((entry) => entry.id !== featured?.id)

  const distinctions = [
    'Rank 1 of 200+ teams · PBL-2 Industry Conclave 2026',
    'Top 10 · TrackShift',
    'Top 5 · Microsoft Copilot Challenge',
    'HackerRank Problem Solving · 5-star Gold',
    'Cisco CCNA',
    'Nutanix NCA-6',
    'LangChain Academy',
    'Five accepted research papers',
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 py-24">
      <div className="flex items-center gap-3 mb-6">
        <p className="font-mono text-xl font-bold text-ink bg-paper inline-block px-3 py-1 uppercase tracking-widest border-4 border-ink shadow-[4px_4px_0px_0px_#000000]">// EXPERIENCE</p>
        <InlineEditButton section="experience" />
      </div>
      
      <div className="bg-ink p-8 border-4 border-paper shadow-[8px_8px_0px_0px_#000000] mb-16 relative z-10">
        <h1 className="font-display text-5xl md:text-8xl uppercase tracking-tight text-paper mb-4 leading-none">
          PROFESSIONAL <span className="text-soviet">EXPERIENCE</span>
        </h1>
        <p className="font-sans text-2xl font-bold text-paper max-w-2xl">
          AI engineering, privacy research, and international AI training
        </p>
      </div>

      {featured && (
        <section id="scie-newdaysys" aria-labelledby="newdaysys-title" className="mb-20 scroll-mt-24">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <p className="font-mono text-sm font-bold uppercase tracking-widest text-soviet">International programme · October 2026</p>
            <span className="border-2 border-ink bg-gold px-2 py-1 font-mono text-xs font-bold uppercase text-ink">Student Buddy</span>
          </div>
          <div className="grid overflow-hidden border-4 border-ink bg-paper shadow-[8px_8px_0px_0px_#000000] lg:grid-cols-[1.15fr_0.85fr]">
            <figure className="relative aspect-[16/9] w-full bg-ink">
              <Image
                src="/images/news/newdaysys-student-buddy.jpg"
                alt="Mayank Hete with fellow participants at a NewDaySys-related programme event at Symbiosis, Pune"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-ink/90 px-4 py-3 font-mono text-xs font-bold uppercase tracking-wide text-paper">
                Symbiosis Centre for International Education × NewDaySys
              </figcaption>
            </figure>
            <div className="flex flex-col p-6 md:p-8 lg:p-10">
              <p className="mb-3 font-mono text-sm font-bold uppercase tracking-widest text-soviet">SCIE × NewDaySys</p>
              <h2 id="newdaysys-title" className="mb-4 font-display text-4xl uppercase leading-none tracking-wide text-ink md:text-5xl">
                Student Buddy · AI &amp; Cybersecurity Programme
              </h2>
              <div className="prose prose-lg mb-6 max-w-none font-sans font-semibold leading-relaxed text-ink prose-p:text-ink prose-strong:text-ink">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{featured.description_md}</ReactMarkdown>
              </div>
              <p className="mb-6 font-sans text-base leading-relaxed text-ink">
                The international programme connected Symbiosis Centre for International Education (SCIE) with NewDaySys, Japan, bringing professional learning in AI and cybersecurity to Pune.
              </p>
              <div className="mb-7 flex flex-wrap gap-2" aria-label="Programme topics">
                {featured.tech.map((topic) => (
                  <span key={topic} className="border border-ink px-2 py-1 font-mono text-xs font-bold uppercase text-ink">{topic}</span>
                ))}
              </div>
              <div className="mb-8 flex flex-wrap gap-3">
                <a href="/publications/" className="border-2 border-ink bg-ink px-4 py-2 font-mono text-sm font-bold uppercase text-paper underline-offset-4 hover:underline">Research papers</a>
                <a href="/contact/" className="border-2 border-ink px-4 py-2 font-mono text-sm font-bold uppercase text-ink underline-offset-4 hover:bg-ink hover:text-paper">Contact Mayank</a>
                <a href="https://linkedin.com/in/mayankhete" className="border-2 border-ink px-4 py-2 font-mono text-sm font-bold uppercase text-ink underline-offset-4 hover:bg-ink hover:text-paper">LinkedIn</a>
                <a href="https://github.com/Rancidcake" className="border-2 border-ink px-4 py-2 font-mono text-sm font-bold uppercase text-ink underline-offset-4 hover:bg-ink hover:text-paper">GitHub</a>
              </div>
              <figure className="mt-auto grid grid-cols-[6rem_1fr] items-center gap-4 border-t-2 border-ink pt-5">
                <div className="relative aspect-square overflow-hidden border-2 border-ink bg-ink">
                  <Image
                    src="/images/achievements/newdaysys-certificate.jpg"
                    alt="Certificate of Appreciation recognizing Mayank Hete's contribution at Symbiosis Institute of Technology, Pune"
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="font-mono text-xs font-bold uppercase leading-relaxed text-ink">
                  Recognition for Student Buddy support<br />Symbiosis Institute of Technology, Pune
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="mt-10">
            <h3 className="mb-4 font-display text-3xl uppercase tracking-wide text-ink">Selected distinctions</h3>
            <ul className="flex list-none flex-wrap gap-2 p-0" aria-label="Awards, certifications, and research distinctions">
              {distinctions.map((item) => (
                <li key={item} className="border-2 border-ink bg-paper px-3 py-2 font-mono text-xs font-bold uppercase leading-relaxed text-ink shadow-[2px_2px_0px_0px_#000000]">{item}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <div className="relative">
        <div className="absolute left-4 top-0 bottom-0 w-2 bg-ink" />

        <div className="space-y-16 pl-16">
          {timeline.map((exp) => (
            <article key={exp.id} className="relative">
              <div className="absolute -left-[4.75rem] top-2 w-6 h-6 border-4 border-ink bg-soviet shadow-[4px_4px_0px_0px_#000000]" />

              <div className="border-4 border-ink p-8 bg-paper shadow-[8px_8px_0px_0px_#000000]">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6 border-b-4 border-ink pb-6">
                  <div>
                    <h2 className="font-display text-5xl uppercase tracking-wide text-ink mb-2 leading-none">{exp.role}</h2>
                    <p className="font-sans font-bold text-2xl text-ink uppercase tracking-tight">{exp.organization}</p>
                    {exp.location && (
                      <p className="font-mono font-bold text-sm text-ink mt-2 border-2 border-ink inline-block px-2">{exp.location}</p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="font-display text-2xl text-soviet tracking-wider">
                      {exp.date_label ?? `${formatDate(exp.start_date)}${exp.end_date && formatDate(exp.start_date) !== formatDate(exp.end_date) ? ` — ${formatDate(exp.end_date)}` : !exp.end_date ? ' — PRESENT' : ''}`}
                    </p>
                    {!exp.end_date && !exp.date_label && <span className="bg-soviet text-paper font-display text-lg uppercase px-3 py-1 border-2 border-ink shadow-[4px_4px_0px_0px_#000000] inline-block mt-2">CURRENT</span>}
                  </div>
                </div>

                <div className="prose prose-lg max-w-none 
                  prose-headings:font-display prose-headings:uppercase prose-headings:text-ink
                  prose-a:text-soviet prose-a:font-bold prose-a:underline
                  prose-li:text-ink prose-p:text-ink prose-p:font-bold prose-li:font-bold
                  prose-strong:text-ink prose-ul:pl-4">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {exp.description_md}
                  </ReactMarkdown>
                </div>

                {exp.images && exp.images.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    {exp.images.map((image, index) => (
                      <figure key={image.src} className="overflow-hidden border-4 border-ink bg-ink shadow-[6px_6px_0px_0px_#E52E2D]">
                        <div className={`relative ${index === 0 ? 'aspect-[4/5]' : 'aspect-[4/3]'}`}>
                          <Image
                            src={image.src}
                            alt={image.alt}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover"
                          />
                        </div>
                        <figcaption className="border-t-4 border-paper px-4 py-3 font-mono text-xs font-bold uppercase tracking-wide text-paper">
                          {image.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                )}

                {exp.tech.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t-4 border-ink">
                    {exp.tech.map(t => (
                      <span key={t} className="font-mono font-bold text-xs text-ink border-2 border-ink px-2 py-1 uppercase bg-paper shadow-[2px_2px_0px_0px_#000000]">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
