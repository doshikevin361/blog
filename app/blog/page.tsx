import Link from "next/link";
import { getBlogListPosts } from "@/lib/blogApi";

export const metadata = {
  title: "Blog — ZeroEfforts demo",
  description: "Published posts from your API feed or fallback post + related.",
};

function formatDate(iso?: string | null) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return "";
  }
}

export default async function BlogListPage() {
  const { posts, source, hint } = await getBlogListPosts();

  return (
    <div className="min-h-screen bg-slate-950 pb-20 pt-10">
      <div className="w-full px-4 sm:px-6 md:px-10 lg:px-14 xl:px-20">
        <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">Blog</p>
        <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">Latest articles</h1>
        <p className="mt-3 max-w-2xl text-slate-400">
          Data from{" "}
          <code className="rounded bg-slate-800 px-1.5 py-0.5 text-xs text-violet-200">
            /api/blog-embed/…
          </code>
          . Click a card to open the detail page.
        </p>
        {hint && (
          <p className="mt-4 rounded-lg border border-amber-500/30 bg-amber-950/30 px-4 py-3 text-sm text-amber-100/90">
            {hint}
          </p>
        )}
        {source === "fallback" && posts.length > 0 && (
          <p className="mt-2 text-xs text-slate-500">
            Source: single post API + related (no{" "}
            <code className="text-slate-400">BLOG_FEED_TOKEN</code>).
          </p>
        )}

        {posts.length === 0 ? (
          <div className="mt-16 rounded-2xl border border-dashed border-slate-700 bg-slate-900/40 p-12 text-center">
            <p className="text-slate-400">No posts to show yet.</p>
            <p className="mt-2 text-sm text-slate-500">
              Set <code className="text-violet-300">NEXT_PUBLIC_BLOG_FEED_TOKEN</code> in{" "}
              <code className="text-violet-300">.env.local</code> (automation embed token from
              portal), or ensure <code className="text-violet-300">NEXT_PUBLIC_ZE_BLOG_EMBED_TOKEN</code>{" "}
              matches a published post.
            </p>
            <Link href="/" className="mt-6 inline-block text-sm font-medium text-violet-400 hover:underline">
              ← Back home
            </Link>
          </div>
        ) : (
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
            {posts.map((post) => {
              const href = post.embedToken
                ? `/blog/post/${encodeURIComponent(post.embedToken)}`
                : null;
              const excerpt = (post.excerpt || "").replace(/<[^>]+>/g, "").slice(0, 160);
              const inner = (
                <>
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-t-xl bg-slate-800">
                    {post.coverImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={post.coverImage}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-slate-600">
                        No cover
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <time className="text-xs text-slate-500">{formatDate(post.publishedAt)}</time>
                    <h2 className="mt-1 text-lg font-semibold text-white">{post.title}</h2>
                    <p className="mt-2 line-clamp-3 text-sm text-slate-400">{excerpt}</p>
                    {post.tags && post.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {post.tags.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] uppercase tracking-wide text-slate-400"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                    {href ? (
                      <span className="mt-4 inline-block text-sm font-medium text-violet-400">
                        Read article →
                      </span>
                    ) : (
                      <span className="mt-4 inline-block text-sm text-slate-600">No embed token</span>
                    )}
                  </div>
                </>
              );
              return (
                <li key={post.embedToken || post.slug || post.title}>
                  {href ? (
                    <Link
                      href={href}
                      className="block overflow-hidden rounded-xl border border-white/10 bg-slate-900/60 shadow-lg transition hover:border-violet-500/40 hover:shadow-violet-500/10"
                    >
                      {inner}
                    </Link>
                  ) : (
                    <div className="block overflow-hidden rounded-xl border border-white/5 bg-slate-900/30 opacity-80">
                      {inner}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
