import { getPostBySlug, getAllSlugs } from '@/lib/posts'
import { siteConfig } from '@/lib/config'
import NewsletterCTA from '@/components/NewsletterCTA'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  const slugs = getAllSlugs()
  return slugs.map(slug => ({ slug }))
}

export async function generateMetadata({ params }) {
  try {
    const post = await getPostBySlug(params.slug)
    return {
      title: post.title,
      description: post.excerpt,
      openGraph: {
        title: post.title,
        description: post.excerpt,
        type: 'article',
        publishedTime: post.date,
        url: `${siteConfig.url}/blog/${post.slug}`,
      },
      twitter: {
        card: 'summary_large_image',
        title: post.title,
        description: post.excerpt,
      },
    }
  } catch {
    return { title: 'Post Not Found' }
  }
}

export default async function PostPage({ params }) {
  let post
  try {
    post = await getPostBySlug(params.slug)
  } catch {
    notFound()
  }

  const tagConfig = siteConfig.tags[post.tag] || siteConfig.tags.review
  const tagColorClass = `tag-${tagConfig.color}`

  return (
    <div className="max-w-3xl mx-auto px-6 pt-12 pb-20">
      {/* Breadcrumb */}
      <nav className="mb-8">
        <Link href="/blog" className="text-sm text-text-tertiary hover:text-text-primary transition-colors inline-flex items-center gap-1.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          Back to blog
        </Link>
      </nav>

      {/* Article header */}
      <header className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <span className={`tag ${tagColorClass}`}>{tagConfig.label}</span>
          <span className="text-xs text-text-tertiary">{post.readingTime}</span>
        </div>

        <h1 className="font-display text-3xl md:text-4xl font-bold text-text-primary leading-tight mb-4">
          {post.title}
        </h1>

        <p className="text-lg text-text-secondary leading-relaxed mb-6">
          {post.excerpt}
        </p>

        <div className="flex items-center gap-4 pb-8 border-b border-white/5">
          <time className="text-sm text-text-tertiary">
            {new Date(post.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </time>
          {post.updated && (
            <span className="text-sm text-text-tertiary">
              Updated: {new Date(post.updated).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </span>
          )}
        </div>
      </header>

      {/* Article content */}
      <article
        className="prose-custom mb-16"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {/* Affiliate disclosure */}
      <div className="rounded-lg bg-surface-2 border border-white/5 p-4 mb-12">
        <p className="text-xs text-text-tertiary leading-relaxed">
          <strong className="text-text-secondary">Disclosure:</strong> Some links in this article are affiliate links. 
          This means we may earn a small commission if you sign up through our link, at no extra cost to you. 
          We only recommend tools we&apos;ve personally tested and genuinely believe in.
        </p>
      </div>

      {/* Newsletter CTA */}
      <NewsletterCTA variant="inline" />
    </div>
  )
}
