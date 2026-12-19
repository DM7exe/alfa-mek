import type { Document } from '@contentful/rich-text-types';

export interface CmsBlogPostSummary {
  slug: string;
  title: string;
  excerpt: string;
  tag: string;
  readTime: string;
  date: string;
  cover: string;
}

export interface CmsBlogPost extends CmsBlogPostSummary {
  body: Document | null;
}

export const formatBlogDate = (value: string): string => {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('fr-FR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(date);
};

const readJson = async (res: Response) => {
  try {
    return await res.json();
  } catch {
    return null;
  }
};

export const fetchBlogPosts = async (): Promise<{
  configured: boolean;
  posts: CmsBlogPostSummary[];
}> => {
  try {
    const res = await fetch('/api/blog');
    if (!res.ok && res.status !== 502) return { configured: false, posts: [] };
    const data = await readJson(res);
    if (!data?.ok && !data?.configured) return { configured: false, posts: [] };
    return {
      configured: Boolean(data.configured),
      posts: Array.isArray(data.posts) ? data.posts : [],
    };
  } catch {
    return { configured: false, posts: [] };
  }
};

export const fetchBlogPost = async (
  slug: string,
): Promise<{ configured: boolean; post: CmsBlogPost | null }> => {
  try {
    const res = await fetch(`/api/blog?slug=${encodeURIComponent(slug)}`);
    const data = await readJson(res);
    if (!data?.ok && !data?.configured) return { configured: false, post: null };
    return {
      configured: Boolean(data.configured),
      post: data.post ?? null,
    };
  } catch {
    return { configured: false, post: null };
  }
};
