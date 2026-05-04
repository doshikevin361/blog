import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostByEmbed } from "@/lib/blogApi";
import type { Metadata } from "next";

type Props = { params: { embedToken: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = await getPostByEmbed(params.embedToken);
  if (!data?.success || !data.post) return { title: "Post not found" };
  return { title: `${data.post.title} — Blog` };
}

function formatDate(iso?: string | null) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return "";
  }
}

export default async function BlogPostPage({ params }: Props) {
  const data = await getPostByEmbed(params.embedToken);
  if (!data?.success || !data.post) notFound();

  const p = data.post;
  const tags = p.tags || [];

  return (
    <article className="min-h-screen bg-slate-950 pb-24 pt-8">
      <div className="w-full px-4 sm:px-6 md:px-10 lg:px-14 xl:px-20">
        <Link
          href="/blog"
          className="text-sm font-medium text-violet-400 transition hover:text-violet-300"
        >
          ← Back to blog list
        </Link>

        {p.coverImage && (
          <div className="relative mt-8 aspect-[2/1] w-full overflow-hidden rounded-2xl bg-slate-900 ring-1 ring-white/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.coverImage}
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <header className="mt-10">
          <p className="text-sm text-slate-500">{formatDate(p.publishedAt)}</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">{p.title}</h1>
          {tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-violet-500/15 px-3 py-1 text-xs font-medium text-violet-200"
                >
                  {t}
                </span>
              ))}
            </div>
          )}
        </header>

        <div
          className="prose-blog mt-10 text-slate-300"
          dangerouslySetInnerHTML={{ __html: p.content || "" }}
        />
      </div>
    </article>
  );
}
