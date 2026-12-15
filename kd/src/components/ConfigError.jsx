import React from "react";
import { AlertTriangle } from "lucide-react";

export default function ConfigError({ message, detail }) {
  return (
    <main className="grid min-h-screen place-items-center bg-ink px-5 text-bone">
      <div className="w-full max-w-xl rounded-3xl border border-ruby/40 bg-coal p-8">
        <AlertTriangle className="text-ruby" size={34} />
        <h1 className="mt-4 font-display text-3xl font-bold uppercase">Website setup problem</h1>
        <p className="mt-3 text-bone/80">{message}</p>
        {detail && <pre className="mt-4 overflow-x-auto rounded-xl bg-black/50 p-3 text-xs text-bone/60">{detail}</pre>}
        <p className="mt-5 text-sm text-bone/55">
          Site owner: fix the setting in Render → your site → <strong>Environment</strong>, then run <strong>Manual Deploy → Deploy latest commit</strong>.
        </p>
      </div>
    </main>
  );
}
