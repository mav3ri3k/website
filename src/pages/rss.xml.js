import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const posts = await getCollection('posts', (p) => !p.data.draft && !p.data.unlisted);
  return rss({
    title: 'Apurva Mishra',
    description: "Personal website of Apurva Mishra - thoughts on AI, LLMs, and software development",
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/posts/${post.id}/`,
    })),
    customData: `<language>en-us</language>`,
  });
}
