'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const links = [
  { href: '/',             label: 'HOME' },
  { href: '/about',        label: 'ABOUT' },
  { href: '/projects',     label: 'PROJECTS' },
  { href: '/publications', label: 'RESEARCH' },
  { href: '/experience',   label: 'EXPERIENCE' },
  { href: '/contact',      label: 'CONTACT' },
]

export default function Nav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 border-b-4 sm:border-b-8 border-ink bg-paper">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 h-16 sm:h-20 flex items-center justify-between">
          <Link
            href="/"
            className="font-display text-2xl sm:text-4xl uppercase text-soviet hover:text-ink transition-colors bg-ink text-paper px-2 sm:px-4 py-1 border-2 sm:border-4 border-ink shadow-[2px_2px_0px_0px_#E52E2D] sm:shadow-[4px_4px_0px_0px_#E52E2D] hover:shadow-none hover:translate-y-1 hover:translate-x-1"
          >
            MH
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-4 lg:gap-8">
            {links.map(({ href, label }) => {
              const active = href === '/' ? pathname === '/' : pathname.startsWith(href)
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    'font-display text-lg lg:text-2xl uppercase tracking-wider transition-all px-2 border-2 lg:border-4',
                    active
                      ? 'text-paper bg-soviet border-ink shadow-[2px_2px_0px_0px_#000000] lg:shadow-[4px_4px_0px_0px_#000000]'
                      : 'text-ink hover:text-soviet hover:bg-ink hover:text-paper border-transparent hover:border-ink'
                  )}
                >
                  {label}
                </Link>
              )
            })}
          </nav>

          {/* Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden flex size-12 flex-col items-center justify-center gap-1.5 border-4 border-ink bg-paper"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            <span className={cn('w-6 h-1 bg-ink transition-transform', open && 'rotate-45 translate-y-2.5')} />
            <span className={cn('w-6 h-1 bg-ink transition-opacity', open && 'opacity-0')} />
            <span className={cn('w-6 h-1 bg-ink transition-transform', open && '-rotate-45 -translate-y-2.5')} />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      {open && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="fixed inset-0 z-40 bg-ink flex flex-col items-center justify-center gap-3 px-6 pt-20 md:hidden">
          {links.map(({ href, label }) => {
            const active = href === '/' ? pathname === '/' : pathname.startsWith(href)
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={cn(
                  'flex min-h-14 w-full max-w-sm items-center justify-center border-2 px-4 font-display text-3xl sm:text-5xl uppercase tracking-widest',
                  active ? 'text-soviet border-b-4 sm:border-b-8 border-soviet' : 'text-paper hover:text-soviet transition-colors'
                )}
              >
                {label}
              </Link>
            )
          })}
        </nav>
      )}
    </>
  )
}
