import Link from "next/link";

export function SiteNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-none items-center justify-between px-4 sm:px-6 md:px-10 lg:px-14 xl:px-20">
        <Link
          href="/"
          className="text-sm font-semibold tracking-tight text-white sm:text-base"
        >
          Zero<span className="text-violet-400">Efforts</span>
          <span className="ml-2 text-xs font-normal text-slate-400">demo</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/" className="text-slate-300 transition hover:text-white">
            Home
          </Link>
          <Link href="/blog" className="text-slate-300 transition hover:text-white">
            Blog
          </Link>
          <Link href="/embed" className="text-slate-400 transition hover:text-violet-300">
            Embed test
          </Link>
        </nav>
      </div>
    </header>
  );
}
