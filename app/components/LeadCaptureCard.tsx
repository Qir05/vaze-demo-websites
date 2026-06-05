import { SectionHeader } from './SectionHeader'
import type { ReactNode } from 'react'

interface LeadCaptureCardProps {
  eyebrow?: string
  title: string
  subtitle?: string
  buttonLabel: string
  buttonClass?: string
  children: ReactNode
}

export function LeadCaptureCard({
  eyebrow,
  title,
  subtitle,
  buttonLabel,
  buttonClass = 'bg-blue-600 hover:bg-blue-500',
  children,
}: LeadCaptureCardProps) {
  return (
    <div className="glass-dark rounded-2xl p-8 sm:p-12">
      <SectionHeader eyebrow={eyebrow} title={title} subtitle={subtitle} light />
      <form className="mt-8 space-y-4" action="#">
        {children}
        <button
          type="submit"
          className={`w-full ${buttonClass} text-white font-bold py-4 rounded-xl transition-colors`}
        >
          {buttonLabel}
        </button>
      </form>
    </div>
  )
}
