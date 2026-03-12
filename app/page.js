import { getAllPosts } from '@/lib/posts'
import PostCard from '@/components/PostCard'
import NewsletterCTA from '@/components/NewsletterCTA'

export default function Home() {
  const posts = getAllPosts()
  const featured = posts[0]
  const recent = posts.slice(1, 4)

  return (
    <div className="max-w-5xl mx-auto px-6">
      {/* Hero */}
      <section className="pt-20 pb-16 md:pt-28 md:pb-20">
        <div className="max-w-2xl">
          <div className="animate-fade-up stagger-1">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-3 border border-white/5 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-400" />
              <span className="text-xs text-text-secondary">Updated weekly</span>
            </div>
          </div>

          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary leading-[1.1] mb-5 animate-fade-up stagger-2">
            AI tools that{' '}
            <span className="text-brand-400 glow-text">actually work</span>
          </h1>

          <p className="text-lg text-text-secondary leading-relaxed max-w-xl animate-fade-up stagger-3">
            Honest reviews, head-to-head comparisons, and automation workflows you can copy. 
            No sponsored rankings. No affiliate-first recommendations. Just the tools worth your time and money.
          </p>

          {/* Quick stats */}
          <div className="flex items-center gap-6 mt-8 animate-fade-up stagger-4">
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2">
                <path d="M12 20V10M18 20V4M6 20v-4"/>
              </svg>
              <span className="text-sm text-text-secondary"><strong className="text-text-primary">{posts.length}</strong> reviews</span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              <span className="text-sm text-text-secondary">Every <strong className="text-text-primary">Tuesday</strong></span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured post */}
      {featured && (
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <h2 className="font-display text-sm font-semibold text-text-secondary uppercase tracking-wider">Latest</h2>
            <div className="flex-1 h-px bg-white/5" />
          </div>
          <PostCard post={featured} featured />
        </section>
      )}

      {/* Recent posts grid */}
      {recent.length > 0 && (
        <section className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recent.map(post => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* What you get */}
      <section className="mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
                </svg>
              ),
              title: 'Honest reviews',
              desc: 'Every tool tested with real workflows. Pros, cons, and who it\'s actually for — not who pays the most.',
            },
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2">
                  <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
                </svg>
              ),
              title: 'Side-by-side comparisons',
              desc: 'Make vs Zapier. Claude vs ChatGPT. Stop reading 10 articles — get the answer in one.',
            },
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2">
                  <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
                </svg>
              ),
              title: 'Copy-paste workflows',
              desc: 'Automation templates for n8n, Make, and Zapier. Import and run — no setup headaches.',
            },
          ].map((item, i) => (
            <div key={i} className="rounded-xl bg-surface-2/50 border border-white/5 p-6">
              <div className="w-10 h-10 rounded-lg bg-brand-500/10 border border-brand-500/20 flex items-center justify-center mb-4">
                {item.icon}
              </div>
              <h3 className="font-display font-semibold text-text-primary text-sm mb-2">{item.title}</h3>
              <p className="text-sm text-text-tertiary leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="mb-20">
        <NewsletterCTA />
      </section>
    </div>
  )
}
