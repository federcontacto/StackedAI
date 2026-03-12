import Link from 'next/link'
import { siteConfig } from '@/lib/config'

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 mt-24">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          {/* Brand */}
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-7 h-7 rounded-md bg-brand-500/20 border border-brand-500/30 flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path d="M8 1L14.5 5V11L8 15L1.5 11V5L8 1Z" stroke="#4ade80" strokeWidth="1.5" fill="none"/>
                  <circle cx="8" cy="8" r="2" fill="#4ade80"/>
                </svg>
              </div>
              <span className="font-display font-semibold text-sm text-text-primary">{siteConfig.name}</span>
            </div>
            <p className="text-sm text-text-tertiary leading-relaxed">
              Curated AI tools and automation workflows. No hype, no fluff — just the tools that actually work.
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-16">
            <div>
              <h4 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-3">Content</h4>
              <div className="flex flex-col gap-2">
                <Link href="/blog" className="text-sm text-text-tertiary hover:text-text-primary transition-colors">Blog</Link>
                <Link href="/blog?tag=review" className="text-sm text-text-tertiary hover:text-text-primary transition-colors">Tool Reviews</Link>
                <Link href="/blog?tag=comparison" className="text-sm text-text-tertiary hover:text-text-primary transition-colors">Comparisons</Link>
              </div>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-3">Connect</h4>
              <div className="flex flex-col gap-2">
                <a href={siteConfig.youtube} target="_blank" rel="noopener noreferrer" className="text-sm text-text-tertiary hover:text-text-primary transition-colors">YouTube</a>
                <a href={siteConfig.twitter} target="_blank" rel="noopener noreferrer" className="text-sm text-text-tertiary hover:text-text-primary transition-colors">Twitter/X</a>
                <a href={siteConfig.newsletterUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-text-tertiary hover:text-text-primary transition-colors">Newsletter</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-text-tertiary">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-xs text-text-tertiary">
            Some links are affiliate links. We only recommend tools we actually use.
          </p>
        </div>
      </div>
    </footer>
  )
}
