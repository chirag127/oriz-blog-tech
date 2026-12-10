---
okf_version: "0.3"
title: Oriz blog tech knowledge
description: Content layout, frontmatter, migration state and decisions for the tech, gadgets and digital safety blog hub (oriz.in/blog/tech/).
license: "MIT"
---

# Oriz blog tech knowledge

- [Decisions](decisions.md): taxonomy, layout, frontmatter, YMYL rules, migration choices and facts corrected from the old posts.

## Layout

- `content/<category>/<subcategory>/<slug>.mdx`: posts. Post URLs stay flat at `/blog/<slug>/` through the frontmatter `slug`.
- `migration.json`: every old item that belongs to this hub, with `old_path`, `old_url_guess`, `new_slug` and `status` (`migrated`, `merged` or `pending`). Pending items carry a `note` with the target.
- The site shell (Next.js) is built in a later stage in this same repo. It must render the MDX components the posts use: `<NotAdvice />`, `<Callout type title>`, `<ToolLink app tool label />`, `<Chart type title unit data />`, Mermaid code blocks, GFM tables and KaTeX math (`$...$`, `$$...$$`, used by the migrated library articles).

## Checks

- Every post compiles with `@mdx-js/mdx` 3 plus `remark-gfm`, `remark-math` and `remark-frontmatter`, and has all required frontmatter fields with a path that matches `category`, `subcategory` and `slug`. The shell stage should add this as a CI check.
