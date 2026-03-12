---
title: "How to Automate Content Repurposing with AI (Complete Workflow)"
excerpt: "Turn one blog post into 10 social media posts, a newsletter, and video scripts — automatically. Here's the exact workflow we use with n8n, Claude, and Make."
date: "2026-03-08"
tag: "workflow"
---

## The problem

You write a 2,000-word blog post. It takes 3-4 hours. Then you need to turn it into:
- 5 LinkedIn posts
- 3 Twitter/X threads
- 1 newsletter issue
- 2 YouTube Shorts scripts
- Instagram carousel copy

Doing this manually takes another 2-3 hours. Per post. Every week.

That's insane. Here's how to automate 80% of it.

## The workflow overview

```
Blog post (published)
    → AI extracts key points
    → AI generates platform-specific content
    → Content goes to review queue
    → Approved content gets scheduled
```

Total human time after setup: ~20 minutes per blog post (reviewing and approving AI output).

## Step 1: Trigger on new blog post

If your blog has an RSS feed (most do), use it as the trigger. In n8n or Make, set up a "Watch RSS Feed" node that checks for new posts every hour.

**n8n setup:**
- Add RSS Feed Read node
- Set URL to your blog's feed
- Set polling interval to 1 hour

**Make setup:**
- Add RSS module → Watch RSS feed items
- Same config

## Step 2: Extract the full content

The RSS feed usually gives you a summary. You want the full article text for the AI to work with. Use an HTTP request to fetch the full page, then extract the article content.

In n8n, chain: RSS → HTTP Request → HTML Extract node (CSS selector for your article body).

## Step 3: AI content generation

This is where it gets powerful. Send the full article text to Claude or GPT-4 with specific prompts for each platform.

**LinkedIn prompt example:**

```
You are a LinkedIn content strategist. Given the following blog post, 
create 5 standalone LinkedIn posts. Each post should:
- Open with a hook (first line must stop the scroll)
- Be 150-250 words
- End with a question or CTA
- Be self-contained (reader doesn't need to read the original article)
- Include relevant hashtags (3-5 max)

Blog post:
[FULL_ARTICLE_TEXT]
```

**Twitter/X thread prompt:**

```
Create a Twitter thread (8-12 tweets) from this blog post.
Rules:
- Tweet 1 must be a compelling hook
- Each tweet should be under 280 characters
- Use "🧵" emoji on tweet 1
- Last tweet should CTA to the full article with a link placeholder
- Make it conversational, not formal

Blog post:
[FULL_ARTICLE_TEXT]
```

**Newsletter prompt:**

```
Create a newsletter section (300-400 words) summarizing this blog post.
Format:
- Attention-grabbing subject line
- 2-3 sentence intro explaining why the reader should care
- 3-5 key takeaways as short paragraphs (not bullet points)
- CTA to read the full article

Blog post:
[FULL_ARTICLE_TEXT]
```

## Step 4: Review queue

Don't auto-publish AI output. Send everything to a review queue where you can edit and approve before it goes live.

Options for the review queue:
- **Notion database** — Create a page per content piece with status (Draft → Approved → Published)
- **Google Sheet** — Simple but effective. One row per content piece.
- **Slack channel** — Get a message with the content, react with ✅ to approve

We use a Notion database because it's easy to edit rich text and organize by platform.

## Step 5: Schedule approved content

Once you approve a piece, the automation picks it up and schedules it:
- **LinkedIn & Twitter**: Use Buffer or Publer API
- **Newsletter**: Add to next Beehiiv draft
- **YouTube Shorts**: Save script to a production queue

## Tools and costs

| Tool | Role | Cost |
|------|------|------|
| n8n (self-hosted) | Orchestration | $5/mo (VPS) |
| Claude API | Content generation | ~$2-5/mo at this volume |
| Notion | Review queue | Free |
| Buffer | Social scheduling | $6/mo |
| **Total** | | **~$15/month** |

## Results

After running this for 2 months:
- Blog post to social content: from **3 hours** to **20 minutes** (human time)
- Content output: **5x more** social posts per week
- Quality: 7/10 raw AI output → 9/10 after quick human edit
- Engagement: Comparable to fully manual content

## The template

We've packaged the n8n workflow and all the prompts into a downloadable template. It includes the exact JSON you can import into n8n, plus all the Claude prompts pre-configured.

[Get the Content Repurposing Workflow Template →](YOUR_PRODUCT_LINK_HERE)

## Key takeaway

The goal isn't to remove yourself from content creation — it's to remove yourself from the *repetitive reformatting*. Write once, distribute everywhere, review quickly. That's the system.
