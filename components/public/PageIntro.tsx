import type { ReactNode } from 'react'

interface PageIntroProps {
  eyebrow: string
  title: ReactNode
  description?: string
  action?: ReactNode
}

export default function PageIntro({ eyebrow, title, description, action }: PageIntroProps) {
  return (
    <header className="page-intro">
      <div className="page-intro__meta">
        <p className="page-intro__eyebrow">// {eyebrow}</p>
        {action}
      </div>
      <div className="page-intro__panel">
        <h1 className="page-intro__title">{title}</h1>
        {description && <p className="page-intro__description">{description}</p>}
      </div>
    </header>
  )
}
