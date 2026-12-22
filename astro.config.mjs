// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';

// https://astro.build/config
export default defineConfig({
  markdown: {
    processor: satteri({
      mdastPlugins: [
        {
          // Gives every Markdown file in src/pages/posts/ the post layout
          name: 'post-layout',
          text(_node, ctx) {
            const { astro } = ctx.data;
            if (astro && ctx.fileURL?.pathname.includes('/src/pages/posts/')) {
              astro.frontmatter.layout ??= '/src/layouts/PostLayout.astro';
            }
          },
        },
      ],
    }),
  },
});