'use client'

import { useState } from 'react'
import { siteConfig } from '@/lib/config'

export default function NewsletterCTA({ variant = 'default' }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email) return

    setStatus('loading')
    
    // Option 1: Direct link to Beehiiv (simplest)
    // window.open(`${siteConfig.newsletterUrl}?email=${encodeURIComponent(email)}`, '_blank')
    // setStatus('success')
    
    // Option 2: Beehiiv API integration
    // Replace PUBLICATION_ID with your actual Beehiiv publication ID
    try {
      const res = await fetch('https://api.beehiiv.com/v2/publications/YOUR_PUBLICATION_ID/subscriptions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer YOUR_API_KEY`, // Move to env var in production
        },
        body: JSON.stringify({
          email,
          utm_source: 'website',
          utm_medium: 'organic',
        }),
      })

      if (res.ok) {
        setStatus('success')
        setEmail('')
      } else {
        // Fallback: redirect to Beehiiv
        window.open(`${siteConfig.newsletterUrl}?email=${encodeURIComponent(email)}`, '_blank')
        setStatus('success')
      }
    } catch {
      // Fallback: redirect to Beehiiv
      window.open(`${siteConfig.newsletterUrl}?email=${encodeURIComponent(email)}`, '_blank')
      setStatus('success')
    }
  }

  if (variant === 'inline') {
    return (
      <div className="rounded-xl bg-surface-2 border border-white/5 p-6">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-brand-500/15 border border-brand-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
          </div>
          <div>
            <h3 className="font-display font-semibold text-text-primary text-sm">Get the weekly roundup</h3>
            <p className="text-xs text-text-tertiary mt-1">Best AI tools + one actionable tip. Every Tuesday. Free.</p>
          </div>
        </div>
        {status === 'success' ? (
          <p className="text-sm text-brand-400 font-medium">You&apos;re in! Check your inbox.</p>
        ) : (
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              required
              className="flex-1 bg-surface-3 border border-white/10 rounded-lg px-3 py-2 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/20"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="px-4 py-2 bg-brand-500 hover:bg-brand-600 text-surface-0 text-sm font-medium rounded-lg transition-colors disabled:opacity-50"
            >
              {status === 'loading' ? '...' : 'Join'}
            </button>
          </form>
        )}
      </div>
    )
  }

  // Default: hero variant
  return (
    <section className="relative">
      <div className="max-w-2xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 mb-6">
          <div className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
          <span className="text-xs font-medium text-brand-400">Free weekly newsletter</span>
        </div>

        <h2 className="font-display text-2xl md:text-3xl font-bold text-text-primary mb-3">
          The AI tools that actually matter
        </h2>
        <p className="text-text-secondary mb-8 max-w-lg mx-auto">
          One email per week. The best tool find, a comparison that saves you research, and one workflow you can implement today. No spam, no hype.
        </p>

        {status === 'success' ? (
          <div className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-500/10 border border-brand-500/20">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            <span className="text-brand-400 font-medium">You&apos;re subscribed! Check your inbox.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="flex-1 bg-surface-2 border border-white/10 rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-brand-500/50 focus:ring-2 focus:ring-brand-500/20"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="px-6 py-3 bg-brand-500 hover:bg-brand-600 text-surface-0 text-sm font-semibold rounded-xl transition-all hover:shadow-lg hover:shadow-brand-500/20 disabled:opacity-50"
            >
              {status === 'loading' ? 'Subscribing...' : 'Subscribe — It\u0027s Free'}
            </button>
          </form>
        )}

        <p className="text-xs text-text-tertiary mt-4">
          Join 0 readers. Unsubscribe anytime. {/* Update count as it grows */}
        </p>
      </div>
    </section>
  )
}
