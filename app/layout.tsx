import type { Metadata } from 'next'
import { IBM_Plex_Sans, IBM_Plex_Mono, Bebas_Neue } from 'next/font/google'
import './globals.css'

const ibmPlexSans = IBM_Plex_Sans({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-ibm-plex-sans',
  display: 'swap',
})

const ibmPlexMono = IBM_Plex_Mono({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
})

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas-neue',
  display: 'swap',
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://mayankhete.dev'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Mayank Hete — AI Governance & Security',
    template: '%s | Mayank Hete',
  },
  description:
    'Mayank Hete is a Computer Science and Engineering student at Symbiosis Institute of Technology, Pune. His work spans AI governance, privacy engineering, and cybersecurity, with five accepted research papers.',
  keywords: ['Mayank Hete', 'AI Governance', 'Data Protection', 'AI Security', 'EU AI Act', 'GDPR', 'DPDP Act', 'SIT Pune', 'LLM'],
  authors: [{ name: 'Mayank Hete', url: 'https://linkedin.com/in/mayankhete' }],
  creator: 'Mayank Hete',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Mayank Hete',
    title: 'Mayank Hete — AI Governance & Security',
    description: 'Mayank Hete studies Computer Science and Engineering at SIT Pune and works across AI governance, privacy engineering, AI security, and cybersecurity.',
    images: [{ url: '/og-default.png', width: 1200, height: 630, alt: 'Mayank Hete' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mayank Hete — AI Governance & Security',
    description: 'Mayank Hete studies Computer Science and Engineering at SIT Pune and works across AI governance, privacy engineering, AI security, and cybersecurity.',
    images: ['/og-default.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
}

const personStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${siteUrl}/#person`,
  name: 'Mayank Hete',
  url: `${siteUrl}/`,
  description: 'Computer Science and Engineering student at Symbiosis Institute of Technology, Pune, focused on AI governance, privacy engineering, and security. Student Buddy for the SCIE × NewDaySys AI and Cybersecurity Programme for Japanese Professionals.',
  jobTitle: 'Student Buddy — AI and Cybersecurity Programme',
  affiliation: [
    { '@type': 'Organization', name: 'Symbiosis Centre for International Education' },
    { '@type': 'Organization', name: 'NewDaySys' },
  ],
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Symbiosis Institute of Technology, Pune',
  },
  sameAs: ['https://linkedin.com/in/mayankhete', 'https://github.com/Rancidcake'],
  knowsAbout: ['AI governance', 'AI security', 'privacy engineering', 'cybersecurity', 'secure coding', 'AI and cybersecurity education'],
}

import BootSequence from '@/components/ui/BootSequence'
import TerminalDrawer from '@/components/ui/TerminalDrawer'
import PageDecorations from '@/components/ui/PageDecorations'
import { VisitorTracker } from '@/components/VisitorTracker'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${bebasNeue.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable} antialiased bg-paper text-void`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personStructuredData) }} />
        <VisitorTracker />
        <BootSequence />
        <TerminalDrawer />
        <PageDecorations />
        <div className="fixed inset-0 grid-bg opacity-60 pointer-events-none z-0"></div>
        <div className="relative z-10 flex flex-col min-h-screen">
          {children}
        </div>
      </body>
    </html>
  )
}
