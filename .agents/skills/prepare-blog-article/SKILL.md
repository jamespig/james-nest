---
name: prepare-blog-article
description: Prepare or revise a post in this site's content/blog directory. Use when creating an article, completing its YAML frontmatter, choosing its category and visual colors, giving editorial suggestions, or highlighting key passages with mark tags.
---

# Prepare a blog article

Use this workflow for Markdown posts in `content/blog/`. Preserve the author's Traditional Chinese voice, first-person observations, and distinctions between personal experience, proposals, and verified facts.

## Read the local contract

- Read `content.config.ts`, `app/data/blogCategories.ts`, `app/pages/blog/index.vue`, `app/assets/css/main.css`, and one or two recent posts relevant to the article. Follow the schema and current rendering code over older posts: some older frontmatter has formatting or date errors.
- Check whether the post belongs in `content/blog/` or `content/blog/ai-generated/`. Preserve its existing location and source classification unless the user requests a move.

## Prepare the article

1. Read the whole draft before choosing metadata or emphasis. If creating from a brief, write a coherent draft within the requested scope; do not invent personal experiences, implementation results, or citations.
2. Create or repair YAML frontmatter using the fields actually used by this site: `title`, `description`, `date`, `category`, `tags`, `ogImage.url`, `sitemap.lastmod`, and `schemaOrg`. Use a valid ISO date for a new article in the user's Asia/Taipei timezone. Preserve an existing publication date; update `lastmod` and `dateModified` when making a material revision. Keep `ogImage.url` empty unless a real image URL is supplied or created.
3. Choose exactly one category from `app/data/blogCategories.ts` based on the article's main subject, not incidental keywords. Add only tags supported by the text. Keep the schema headline, author, publication date, and modification date consistent with the article. Use valid YAML indentation and quote strings where needed.
4. Give concise, actionable editorial suggestions tied to specific passages: unclear premise, missing example or evidence, repeated argument, abrupt transition, or claim stated more strongly than the draft supports. Preserve the author's point of view. Apply prose changes when requested; otherwise present them as suggestions alongside the prepared article.
5. Add `<mark>` around short, self-contained takeaways, decisions, or tradeoffs that help a reader scan the argument. Highlight selectively; avoid whole paragraphs, headings, code fences, repeated claims, and text that becomes misleading without its context. Do not change the claim while marking it.

## Color direction

- Follow the site's black base and existing violet/lime visual language. The blog index currently maps `Frontend` to `bg-lime-300`, `Backend` to `bg-cyan-300`, and `UI/UX` to `bg-violet-300`. Use that mapping for the post's category color; keep text contrast clear.
- If the user asks for a distinct cover or illustration palette, propose a small set of colors grounded in the article's topic and the site's existing palette, with the intended use of each color. Explain the choice briefly. Do not add an article-specific color key to YAML unless the schema and rendering code have been updated to use it.

## Check the result

- Verify the frontmatter parses, the category is allowed, the dates and schema metadata agree, and Markdown content remains intact.
- When editing a file, summarize the metadata/category choice, color direction, editorial suggestions, and what was highlighted. If the user requested suggestions only, do not silently rewrite the article.
