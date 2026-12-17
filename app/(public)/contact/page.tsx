import type { Metadata } from 'next'
import ResumeDownloadLink from '@/components/public/ResumeDownloadLink'
import PageIntro from '@/components/public/PageIntro'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Mayank Hete — research internships, AI/ML engineering roles, or collaboration.',
}

const socials = [
  { label: 'Email',    value: 'mayankrajeshhete@gmail.com', href: 'mailto:mayankrajeshhete@gmail.com', icon: '✉' },
  { label: 'LinkedIn', value: 'linkedin.com/in/mayankhete',  href: 'https://linkedin.com/in/mayankhete',  icon: 'in' },
  { label: 'GitHub',   value: 'github.com/Rancidcake',       href: 'https://github.com/Rancidcake',       icon: 'gh' },
  { label: 'Phone',    value: '+91 96575 88763',              href: 'tel:+919657588763',                   icon: '☎' },
]

export default function ContactPage() {
  return (
    <div className="page-shell">
      <PageIntro
        eyebrow="Connect protocol"
        title={<>Get in <span className="text-soviet">Touch</span></>}
        description="Open to research internships, agentic AI roles, and post-quantum cryptography collaborations."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          <div>

            <div className="mb-8">
              <ResumeDownloadLink />
            </div>

            <div className="space-y-6">
              {socials.map(({ label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="group flex min-w-0 items-center justify-between gap-4 border-4 border-ink bg-paper p-4 shadow-[6px_6px_0px_0px_#E52E2D] hover:shadow-none hover:translate-y-1 hover:translate-x-1 transition-all sm:p-6 sm:shadow-[8px_8px_0px_0px_#E52E2D]"
                >
                  <div>
                    <p className="font-mono text-xs text-soviet uppercase tracking-widest mb-1">{label}</p>
                    <p className="break-all font-display text-xl uppercase text-ink sm:text-2xl md:text-3xl">{value.replace('linkedin.com/in/', '').replace('github.com/', '')}</p>
                  </div>
                  <span className="text-4xl group-hover:translate-x-2 transition-transform">→</span>
                </a>
              ))}
            </div>
          </div>

          <div className="bg-ink p-5 border-4 border-paper shadow-[6px_6px_0px_0px_#E52E2D] text-paper sm:p-8 sm:shadow-[8px_8px_0px_0px_#E52E2D]">
            <h2 className="font-display text-4xl uppercase tracking-widest mb-8 border-b-4 border-soviet pb-2">Send Message</h2>
            <p className="font-sans text-xl font-bold mb-8 leading-relaxed">
              FOR URGENT INQUIRIES OR FORMAL PROPOSALS, PLEASE USE THE SECURE DIRECT CHANNEL BELOW.
            </p>
            <a
              href="mailto:mayankrajeshhete@gmail.com?subject=Opportunity%20%7C%20Portfolio&body=Hi%20Mayank%2C%0A%0A"
              className="block text-center bg-soviet text-paper border-4 border-paper font-display text-xl uppercase tracking-widest px-4 py-4 hover:bg-paper hover:text-ink transition-all shadow-[6px_6px_0px_0px_#000000] hover:shadow-none sm:px-8 sm:py-6 sm:text-2xl sm:shadow-[8px_8px_0px_0px_#000000]"
            >
              COMPOSE EMAIL ↗
            </a>

            <div className="mt-12 pt-8 border-t-4 border-paper/20">
              <p className="font-mono text-xs text-soviet uppercase tracking-widest mb-6">Status: Seeking</p>
              <ul className="space-y-4">
                {[
                  'Research internships in AI/ML security',
                  'AI/ML engineering roles at LLM teams',
                  'PQC and quantum-security collaborations',
                  'Open-source research partnerships',
                ].map(item => (
                  <li key={item} className="flex items-start gap-3 font-mono text-sm font-bold uppercase">
                    <span className="text-soviet">›</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
    </div>
  )
}
