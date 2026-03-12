import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="max-w-5xl mx-auto px-6 pt-32 pb-20 text-center">
      <h1 className="font-display text-6xl font-bold text-text-primary mb-4">404</h1>
      <p className="text-text-secondary mb-8">This page doesn&apos;t exist. Yet.</p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 bg-surface-3 border border-white/10 rounded-lg text-sm text-text-primary hover:border-brand-500/30 transition-colors"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
        Back home
      </Link>
    </div>
  )
}
