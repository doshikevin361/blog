import Link from "next/link";
import { BlogEmbedPlayground } from "@/components/BlogEmbedPlayground";

const EMBED_TOKEN =
  process.env.NEXT_PUBLIC_ZE_BLOG_EMBED_TOKEN || "8ccbe6e1f3eaa149";
const EMBED_SCRIPT =
  process.env.NEXT_PUBLIC_ZE_BLOG_EMBED_SCRIPT ||
  "https://surpriseking.in/api/blog-embed/post-inject.js?v=2";

export const metadata = {
  title: "Embed playground",
  description: "Paste-style embed using post-inject.js + data-ze-embed-token",
};

export default function EmbedPlaygroundPage() {
  return (
    <div className="min-h-screen bg-slate-950 px-4 py-12 sm:px-6 md:px-10 lg:px-14 xl:px-20">
      <div className="w-full max-w-none">
        <Link href="/" className="text-sm text-violet-400 hover:underline">
          ← Home
        </Link>
        <h1 className="mt-6 text-2xl font-bold text-white">Embed playground</h1>
        <p className="mt-2 text-sm text-slate-400">
          Same as portal snippet: <code className="text-violet-300">#ze-blog-root</code> +{" "}
          <code className="text-violet-300">data-ze-embed-token</code> +{" "}
          <code className="text-violet-300">post-inject.js</code>.
        </p>
        <p className="mt-2 text-xs text-slate-500 break-all">
          Token: {EMBED_TOKEN} · Script: {EMBED_SCRIPT}
        </p>
        <section className="mt-10 rounded-2xl border border-white/10 bg-slate-900/50 p-6">
          <p className="mb-4 text-xs font-medium uppercase tracking-wide text-slate-500">
            Live inject (#ze-blog-root)
          </p>
          <BlogEmbedPlayground embedToken={EMBED_TOKEN} scriptUrl={EMBED_SCRIPT} />
        </section>
      </div>
    </div>
  );
}
