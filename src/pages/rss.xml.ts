import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '@/data/site';

export async function GET(context: { site?: URL }) {
  const posts = (await getCollection('articles'))
    .filter((p) => !p.data.draft)
    .sort((a, b) => b.data.publishedAt.localeCompare(a.data.publishedAt));

  return rss({
    title: SITE.name,
    description: SITE.homeDescription,
    site: context.site ?? SITE.url,
    items: posts.map((post) => {
      const slug = post.data.slug || post.id.split('/').pop()?.replace(/\.(md|mdx)$/, '');
      return {
        title: post.data.title,
        description: post.data.description,
        pubDate: new Date(post.data.publishedAt),
        link: `/${post.data.category}/${slug}/`,
      };
    }),
    customData: '<language>zh-cn</language>',
  });
}
