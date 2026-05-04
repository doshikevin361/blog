"use client";

import Script from "next/script";

type Props = {
  embedToken: string;
  scriptUrl: string;
};

/** Same behaviour as paste-in snippet: meta handled in layout optional; data-attr + script. */
export function BlogEmbedPlayground({ embedToken, scriptUrl }: Props) {
  return (
    <>
      <div
        id="ze-blog-root"
        data-ze-embed-token={embedToken}
        className="min-h-[200px] rounded-xl border border-dashed border-slate-600 bg-slate-900/50 p-4"
      />
      <Script src={scriptUrl} strategy="afterInteractive" />
    </>
  );
}
