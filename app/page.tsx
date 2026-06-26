"use client";

import { useState, useCallback } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { PRESET_BRANDS } from "@/lib/baked-report";

type AnalysisResult = {
  report: string;
  mode: "demo" | "live";
  brand: string;
  error?: string;
};

function DemoBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
      <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
      Demo mode — sample data
    </span>
  );
}

function LiveBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">
      <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
      Live analysis
    </span>
  );
}

function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-6">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-2 border-zinc-700" />
        <div className="absolute inset-0 rounded-full border-2 border-t-green-400 animate-spin" />
      </div>
      <div className="text-center space-y-1">
        <p className="text-zinc-300 font-medium">Analyzing competitor ads…</p>
        <p className="text-zinc-500 text-sm">
          Haiku extracting per-ad JSON → Sonnet synthesizing report
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  const [brand, setBrand] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const analyze = useCallback(async (brandName: string) => {
    const target = brandName.trim() || "Lumière Skincare";
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ brand: target }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data: AnalysisResult = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      setResult({
        report: "Something went wrong. Please try again.",
        mode: "demo",
        brand: target,
        error: String(err),
      });
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    analyze(brand);
  };

  const handlePreset = (preset: (typeof PRESET_BRANDS)[number]) => {
    setBrand(preset.label);
    analyze(preset.label);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero */}
      <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-white tracking-tight">
              ad-scout
            </span>
            <span className="text-xs text-zinc-500 hidden sm:inline">
              competitor ad intelligence
            </span>
          </div>
          <a
            href="https://github.com/liamssbusiness/ad-scout"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors"
          >
            <svg
              className="w-4 h-4"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                clipRule="evenodd"
              />
            </svg>
            View on GitHub
          </a>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-12 sm:py-20">
        {/* Hero section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
            Open source · Haiku → Sonnet pipeline
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4">
            ad-scout
          </h1>
          <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Pick a brand. Get an AI-powered breakdown of their competitor ad
            hooks, angles, and offers — powered by a Haiku → Sonnet pipeline.
          </p>
        </div>

        {/* Search form */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-8 mb-8">
          {/* Preset chips */}
          <div className="flex flex-wrap gap-2 mb-5">
            <span className="text-xs text-zinc-500 flex items-center mr-1">
              Try:
            </span>
            {PRESET_BRANDS.map((preset) => (
              <button
                key={preset.value}
                onClick={() => handlePreset(preset)}
                disabled={loading}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white border border-zinc-700 hover:border-zinc-500 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <span>{preset.emoji}</span>
                {preset.label}
              </button>
            ))}
          </div>

          {/* Input + button */}
          <form onSubmit={handleSubmit} className="flex gap-3">
            <input
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="Enter a brand name…"
              disabled={loading}
              className="flex-1 bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-green-500/50 focus:ring-1 focus:ring-green-500/30 transition-all disabled:opacity-50 text-sm sm:text-base"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-3 rounded-xl font-semibold text-sm sm:text-base bg-green-500 hover:bg-green-400 text-black transition-all disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
            >
              {loading ? "Analyzing…" : "Analyze competitors"}
            </button>
          </form>
        </div>

        {/* Loading state */}
        {loading && <LoadingSpinner />}

        {/* Report card */}
        {!loading && result && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
            {/* Report header */}
            <div className="flex items-center justify-between px-6 sm:px-8 py-4 border-b border-zinc-800 bg-zinc-950/50">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-green-400" />
                <span className="text-sm font-medium text-zinc-200">
                  Analysis: {result.brand}
                </span>
              </div>
              {result.mode === "demo" ? <DemoBadge /> : <LiveBadge />}
            </div>

            {/* Markdown content */}
            <div className="px-6 sm:px-8 py-6 prose-dark overflow-x-auto">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {result.report}
              </ReactMarkdown>
            </div>
          </div>
        )}

        {/* Empty state */}
        {!loading && !result && (
          <div className="text-center py-16 text-zinc-600">
            <div className="text-4xl mb-3">🔍</div>
            <p className="text-sm">
              Pick a preset brand or enter your own to generate a report
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 mt-auto">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500">
          <span>
            Live demo of{" "}
            <a
              href="https://github.com/liamssbusiness/ad-scout"
              className="text-zinc-400 hover:text-white transition-colors underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              ad-scout
            </a>{" "}
            · Built by{" "}
            <a
              href="https://github.com/liamssbusiness"
              className="text-zinc-400 hover:text-white transition-colors underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Liam Schnorr
            </a>
          </span>
          <span className="text-zinc-600">
            Deploy your own →{" "}
            <a
              href="https://github.com/liamssbusiness/ad-scout"
              className="hover:text-zinc-400 transition-colors underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/liamssbusiness/ad-scout
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
