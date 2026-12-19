import { getCollection, type CollectionEntry } from 'astro:content';

export async function publishedPosts() {
  const now = Date.now();
  return (await getCollection('blog'))
    .filter(({ data }) => !data.draft && (data.publishAt ?? data.pubDate).getTime() <= now)
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

export function formatDate(date: Date) {
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export const topics = {
  'AI agents': ['ai-agents', 'llm', 'agentic-ai'],
  Infrastructure: ['infrastructure', 'security', 'docker', 'devops', 'distributed-systems'],
  'Data systems': ['redis', 'sql', 'databases', 'backend-development', 'real-time'],
};

export function postTopics(post: CollectionEntry<'blog'>) {
  return Object.entries(topics)
    .filter(([, tags]) => tags.some((tag) => post.data.tags?.includes(tag)))
    .map(([topic]) => topic);
}
