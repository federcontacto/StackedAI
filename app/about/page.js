import { siteConfig } from '@/lib/config'
import NewsletterCTA from '@/components/NewsletterCTA'

export const metadata = {
  title: 'About',
  description: 'What AI Stack Weekly is, why it exists, and how we review tools.',
}

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 pt-12 pb-20">
      <h1 className="font-display text-3xl font-bold text-text-primary mb-8">About</h1>

      <div className="prose-custom">
        <p>
          <strong>AI Stack Weekly</strong> exists because the AI tools landscape is overwhelming. 
          New tools launch every day, each claiming to be the "best" at something. Most review sites 
          rank tools based on who pays the highest affiliate commission, not which tool actually 
          solves your problem.
        </p>

        <p>
          We do things differently.
        </p>

        <h2>How we review tools</h2>

        <p>
          Every tool we cover gets tested with real workflows — not a 10-minute trial run. We evaluate 
          based on what matters: does it actually save you time? Is the output quality good enough to 
          use professionally? Is it worth the price compared to alternatives?
        </p>

        <p>
          Our reviews include the cons. If a tool has a terrible onboarding experience, a confusing 
          pricing page, or breaks on edge cases, we&apos;ll tell you. Our readers trust us because we&apos;re 
          honest, not because we&apos;re nice.
        </p>

        <h2>Who&apos;s behind this</h2>

        <p>
          AI Stack Weekly is built by someone who actually uses AI tools to build products every day — 
          not a content farm churning out SEO articles. We build automations, ship SaaS products, 
          and work with AI APIs daily. The recommendations come from real experience.
        </p>

        <h2>Our commitment</h2>

        <ul>
          <li><strong>No pay-to-rank.</strong> Tool companies can&apos;t pay for a better review score.</li>
          <li><strong>Affiliate transparency.</strong> Yes, we use affiliate links. No, they don&apos;t influence our ranking or recommendation.</li>
          <li><strong>Corrections welcome.</strong> If we get something wrong, we update the article and note the change.</li>
          <li><strong>No fluff.</strong> Every article aims to help you make a decision, not to waste your time.</li>
        </ul>

        <h2>Get in touch</h2>

        <p>
          Have a tool you want us to review? Found an error in an article? Want to collaborate?
        </p>

        <p>
          Email us at <a href="mailto:hello@aistackweekly.com">hello@aistackweekly.com</a> or 
          reach out on <a href={siteConfig.twitter} target="_blank" rel="noopener noreferrer">Twitter/X</a>.
        </p>
      </div>

      <div className="mt-16">
        <NewsletterCTA variant="inline" />
      </div>
    </div>
  )
}
