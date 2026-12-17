'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export function InlineEditButton({ section }: { section: string }) {
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    // Check if user is logged in as admin
    fetch('/api/admin/check')
      .then(res => res.ok && setIsAdmin(true))
      .catch(() => setIsAdmin(false))
  }, [])

  if (!isAdmin) return null

  return (
    <Link
      href="/admin/edit"
      className="inline-flex min-h-10 items-center gap-2 border-2 border-ink bg-paper px-3 py-2 text-xs font-mono font-bold uppercase tracking-wider text-ink shadow-[2px_2px_0px_0px_#E52E2D] transition-colors hover:bg-soviet hover:text-paper"
      title={`Edit ${section} content`}
    >
      <span>✎</span>
      <span>EDIT</span>
    </Link>
  )
}
