---
type: Reference
description: Decisions behind the tech blog hub content (taxonomy, layout, frontmatter, YMYL rules, migration and corrected facts).
tags: [decisions, blog, tech, ymyl, migration]
generated:
  by: claude
  at: 2026-12-11
---

# Decisions

## Taxonomy (2026-12-11)

- Hub `tech` = tech, gadgets and digital safety. 8 categories, 56 subcategories (8+6+7+7+6+7+7+8 in the taxonomy note), from the 16-hub taxonomy research (blog16/taxonomy.md, round 21).
- Categories: `devices-and-apps`, `developer-and-web`, `phones-and-wearables`, `computers-and-home-tech`, `smart-buying-india`, `scams-and-fraud`, `privacy-and-security`, `productivity-and-accessibility`.
- AI tools, coding agents, MCP and local LLMs live in the `ai` hub. General developer skills live here.
- Phone price bands are subcategories (under 15k, 15k to 30k, 30k to 60k, flagship); finer caps are tags.

## Layout and frontmatter (2026-12-11)

- Files at `content/<category>/<subcategory>/<slug>.mdx`. URLs flat: `/blog/<slug>/`.
- Frontmatter: `title`, `description`, `slug`, `hub`, `category`, `subcategory`, `tags`, `type` (`pillar` or `supporting`), `tldr`, `author` (Chirag Singhal), `published`, `updated`, `lastChecked`, `ymyl`, `sensitive`, `sources` (URLs).
- YMYL rule: only `scams-and-fraud` posts are `ymyl: true` (taxonomy answer A). They open with `<NotAdvice />`, cite official sources (MHA/PIB, RBI, NPCI, TRAI, DoT) and put 1930 first. No post here is `sensitive: true`.
- Gadget guides are research-based and say so. No "tested" claims, no affiliate links.
- No runtime AI. All text was written by Claude Code (round 21: no AI in CI).

## Migration (2026-12-11)

- Owner rule: rewrite and merge everything, delete nothing before it is migrated. Old repos are read only from here.
- 19 library `technology/*` articles, the library Python data article and the CSS colour article moved as supporting posts. Bodies are the reviewed library text; `/tools/` links became bold text plus `<ToolLink>` blocks; TLS got a dated note on Let's Encrypt ending OCSP.
- 6 library scam playbooks and their 6 legacy duplicates merged into the pillar `online-fraud-scams-india-guide`. `oriz-blog-gov` also merged them into its own cyber-fraud guide; the tech post is the consumer how-to, gov owns law and grievance routes. Cross-link both ways when the shells exist.
- The 3 home-server series (37 files) merged into `old-laptop-home-server-india-guide` where they overlap. Local AI parts belong to the `ai` hub. 18 single-service parts of `windows-native-home-server` are pending as future supporting posts.
- TypeScript 7 RC post rewritten: 7.0 is GA since 8 July 2026.
- Pending: the 222-word TCS distributed-systems note, and the two site meta posts (`hello-oriz`, `welcome`), which belong on an about page.

## Facts checked (2026-12-11)

- MHA/PIB: 19,18,835 financial fraud complaints (Rs 22,848 crore) in 2024; 24,02,579 (Rs 22,495 crore) in 2025. CFCFRMS saved more than Rs 11,158 crore across more than 32.80 lakh complaints by 30 June 2026.
- RBI customer liability: zero within 3 working days for third-party breach; Rs 5,000 / 10,000 / 25,000 caps for 4 to 7 days; shadow credit in 10 working days; resolution in 90 days. Consolidated into the 2025 responsible business conduct directions by June 2026 amendments.
- RBI authentication directions in force from 1 April 2026; SMS OTP is not discontinued.
- NPCI ended UPI P2P collect from 1 October 2025; on-device biometric UPI authentication from October 2025.
- TRAI MNP Ninth Amendment: no UPC within 7 days of a SIM swap, from 1 July 2024. DoT: SMS barred 24 hours on a replaced SIM.
- Let's Encrypt removed OCSP URLs on 7 May 2025 and shut OCSP responders on 6 August 2025.
- Cloudflare service terms restrict serving video through the standard CDN proxy; a Tunnel does not change that.
- Credit card EMI interest attracts 18 percent GST (CBIC Circular 218/12/2024-GST).
- Removed from old posts: unsourced victim age bands and recovery rates, per-DISCOM 2026 tariff tables, and "Bun Zig to Rust".
