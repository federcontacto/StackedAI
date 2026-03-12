import { getAllPosts } from '@/lib/posts'
import PostCard from '@/components/PostCard'
import NewsletterCTA from '@/components/NewsletterCTA'

export const metadata = {
  title: 'Blog',
  description: 'AI tool reviews, comparisons, tutorials, and automation workflows.',
}

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <div className="max-w-5xl mx-auto px-6 pt-12 pb-20">
      {/* Header */}
      <div className="mb-10">
        <h1 className="font-display text-3xl font-bold text-text-primary mb-3">Blog</h1>
        <p className="text-text-secondary">AI tool reviews, comparisons, and workflows. Updated weekly.</p>
      </div>

      {/* Posts */}
      {posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-16">
          {posts.map(post => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-text-tertiary">
          <p className="text-lg mb-2">First posts coming soon.</p>
          <p className="text-sm">Subscribe to get notified when we publish.</p>
        </div>
      )}

      {/* Newsletter */}
      <NewsletterCTA variant="inline" />
    </div>
  )
}
