import Link from 'next/link'
import { siteConfig } from '@/lib/config'

export default function PostCard({ post, featured = false }) {
  const tagConfig = siteConfig.tags[post.tag] || siteConfig.tags.review
  const tagColorClass = `tag-${tagConfig.color}`

  if (featured) {
    return (
      <Link href={`/blog/${post.slug}`} className="group block">
        <article className="relative rounded-2xl bg-surface-2 border border-white/5 p-8 hover:border-brand-500/20 transition-all hover:bg-surface-3">
          {/* Featured badge */}
          <div className="flex items-center gap-3 mb-4">
            <span className={`tag ${tagColorClass}`}>{tagConfig.label}</span>
            <span className="text-xs text-text-tertiary">{post.readingTime}</span>
          </div>

          <h2 className="font-display text-xl md:text-2xl font-bold text-text-primary group-hover:text-brand-400 transition-colors mb-3">
            {post.title}
          </h2>

          <p className="text-text-secondary text-sm leading-relaxed mb-4 line-clamp-3">
            {post.excerpt}
          </p>

          <div className="flex items-center justify-between">
            <time className="text-xs text-text-tertiary">
              {new Date(post.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </time>
            <span className="text-sm text-brand-400 font-medium group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
              Read more
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </span>
          </div>
        </article>
      </Link>
    )
  }

  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <article className="rounded-xl bg-surface-2 border border-white/5 p-6 hover:border-brand-500/20 transition-all hover:bg-surface-3 h-full flex flex-col">
        <div className="flex items-center gap-3 mb-3">
          <span className={`tag ${tagColorClass}`}>{tagConfig.label}</span>
          <span className="text-xs text-text-tertiary">{post.readingTime}</span>
        </div>

        <h3 className="font-display text-base font-semibold text-text-primary group-hover:text-brand-400 transition-colors mb-2 line-clamp-2">
          {post.title}
        </h3>

        <p className="text-sm text-text-secondary leading-relaxed mb-4 line-clamp-2 flex-1">
          {post.excerpt}
        </p>

        <time className="text-xs text-text-tertiary">
          {new Date(post.date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
          })}
        </time>
      </article>
    </Link>
  )
}
