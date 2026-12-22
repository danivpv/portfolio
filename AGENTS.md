<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes. APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Portfolio Agent & Architecture Rules

Before starting execution of any scope or writing any code in this repository:
1. **Mandatory Next.js Review**: Read the relevant guide in `node_modules/next/dist/docs/` for any Next.js API before implementing changes.
2. **Review Internal Architecture & React 19 Patterns**: Consult `docs/ARCHITECTURE.md` to ensure your implementation adheres strictly to our consolidated React 19 App Router primitives, server/client component boundaries, semantic color tokens, and single source of truth in `lib/data.ts`.
3. **Zero Duplication**: Do not re-introduce boilerplate memoization (`useMemo`/`useCallback`), manual form loading states, or hardcoded style values that violate the architecture guide.


# Blog Diagram Rules

A post's diagram must load fast, never shift the page, and look right in both themes.
1. **Self-host, never hotlink.** Export each diagram with `scripts/export-diagram.sh` into `public/blog/<slug>/`: `architecture.svg` for the post body, `cover.png` for link previews. Add the command to `public/blog/README.md`. The `.drawio.svg` in the project repository, at the commit the post links, stays the source of truth.
2. **SVG in the post, PNG only for `cover_image`.** The optimized SVG is about 10 to 20 KB, stays sharp under pinch-zoom, and follows light/dark mode on its own. Set `cover_image: /blog/<slug>/cover.png` in the frontmatter, because social sites need a raster.
3. **Reference it as `![alt](/blog/<slug>/architecture.svg)`.** `lib/blog-data.ts` reads its width and height, and `DiagramImage` reserves the space with a skeleton. Remote images get no reserved space.
4. **Draw for the column.** Keep the canvas at most about 1,400 px wide and labels at least 12 px. Prefer two focused panels to one wide diagram, and a legend under the diagram to a sidebar.
5. **Keep it true to the code.** Draw only what exists at the commit the post links.

# Blog Post Metadata Rules

The landing page's Systems section lists every published post exactly once, grouped under its system. Two frontmatter fields place a post, so a new post needs no code change:
1. **`project: <id>`** puts the post in that system's series (`id` from `FEATURED_PROJECTS` in `lib/data.ts`), ordered by `part:`. Series longer than three parts fold into "Show N more". A post without a known project appears under "More articles".
2. **`topics: [ai, ml, devops]`** feeds the topic filter. Ids come from `TOPICS` in `lib/data.ts`; adding a topic means adding one entry there.
