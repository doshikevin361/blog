export const getApiBase = () =>
  (process.env.NEXT_PUBLIC_API_URL || "https://surpriseking.in").replace(/\/$/, "");

export type BlogCard = {
  title: string;
  excerpt?: string;
  coverImage?: string;
  publishedAt?: string | null;
  embedToken?: string;
  slug?: string;
  tags?: string[];
};

export type FeedJson = {
  success?: boolean;
  posts?: BlogCard[];
  message?: string;
};

export type PostJson = {
  success?: boolean;
  post?: BlogCard & { content?: string; category?: string };
  morePosts?: BlogCard[];
  message?: string;
};

export async function getBlogListPosts(): Promise<{
  posts: BlogCard[];
  source: "feed" | "fallback" | "empty";
  hint?: string;
}> {
  const api = getApiBase();
  const feedTok = process.env.NEXT_PUBLIC_BLOG_FEED_TOKEN?.trim();

  try {
    if (feedTok) {
      const res = await fetch(`${api}/api/blog-embed/${encodeURIComponent(feedTok)}`, {
        cache: "no-store",
      });
      const j = (await res.json()) as FeedJson;
      if (!j.success || !j.posts?.length) {
        return {
          posts: [],
          source: "empty",
          hint: j.message || "Feed empty or invalid NEXT_PUBLIC_BLOG_FEED_TOKEN.",
        };
      }
      return { posts: j.posts, source: "feed" };
    }

    const postTok =
      process.env.NEXT_PUBLIC_ZE_BLOG_EMBED_TOKEN || "8ccbe6e1f3eaa149";
    const res = await fetch(`${api}/api/blog-embed/post/${encodeURIComponent(postTok)}`, {
      cache: "no-store",
    });
    const j = (await res.json()) as PostJson;
    if (!j.success || !j.post) {
      return {
        posts: [],
        source: "empty",
        hint:
          j.message ||
          "Could not load demo post. Start API (port 5001) and check NEXT_PUBLIC_ZE_BLOG_EMBED_TOKEN.",
      };
    }

    const seen = new Set<string>();
    const posts: BlogCard[] = [];
    const push = (p: BlogCard & { embedToken?: string }) => {
      const t = p.embedToken?.trim();
      if (!t || seen.has(t)) return;
      seen.add(t);
      posts.push({ ...p, embedToken: t });
    };

    push({ ...j.post, embedToken: j.post.embedToken || postTok });
    for (const m of j.morePosts || []) push(m as BlogCard);
    return {
      posts,
      source: "fallback",
      hint:
        "Showing this post + “More articles” from the API. Set NEXT_PUBLIC_BLOG_FEED_TOKEN for full automation feed.",
    };
  } catch {
    return {
      posts: [],
      source: "empty",
      hint: "Network error — is the backend running on " + api + "?",
    };
  }
}

export async function getPostByEmbed(embedToken: string): Promise<PostJson | null> {
  const api = getApiBase();
  try {
    const res = await fetch(
      `${api}/api/blog-embed/post/${encodeURIComponent(embedToken)}`,
      { cache: "no-store" }
    );
    return (await res.json()) as PostJson;
  } catch {
    return null;
  }
}
