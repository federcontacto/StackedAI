export const siteConfig = {
  name: 'AI Stack Weekly',
  description: 'Curated AI tools, honest reviews, and automation workflows. Cut through the noise — find the tools that actually work.',
  url: 'https://aistackweekly.com', // Update with your domain
  author: 'AI Stack Weekly',
  
  // Newsletter (Beehiiv)
  newsletterUrl: 'https://aistackweekly.beehiiv.com/subscribe', // Update with your Beehiiv URL
  
  // Social
  youtube: 'https://youtube.com/@aistackweekly', // Update
  twitter: 'https://twitter.com/aistackweekly', // Update
  
  // SEO defaults
  defaultOgImage: '/og-default.png',
  
  // Navigation
  nav: [
    { label: 'Blog', href: '/blog' },
    { label: 'Tools', href: '/blog?tag=review' },
    { label: 'About', href: '/about' },
  ],

  // Post categories/tags
  tags: {
    review: { label: 'Review', color: 'green' },
    comparison: { label: 'Comparison', color: 'blue' },
    tutorial: { label: 'Tutorial', color: 'purple' },
    workflow: { label: 'Workflow', color: 'amber' },
  }
}
