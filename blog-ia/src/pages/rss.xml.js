import rss from '@astrojs/rss';
import { getSortedPosts } from '@/utils/posts';

export async function GET(context) {
  const posts = await getSortedPosts();
  return rss({
    title: 'Blog IA - Douglas Web',
    description: 'Conteúdo prático sobre inteligência artificial, ferramentas, produtividade e tendências.',
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: `/blog-ia/blog/${post.slug}/`,
      categories: [post.data.categoria, ...post.data.tags]
    })),
    customData: '<language>pt-BR</language>'
  });
}
