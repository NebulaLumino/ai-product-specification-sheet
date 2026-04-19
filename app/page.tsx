"use client";
import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({ productName: "", category: "", features: "", technicalSpecs: "", useCases: "", pricingTiers: "", comparisons: "" });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult("");
    setError("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-cyan-600/20 border border-cyan-500/30 mb-6">
            <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            AI Product Specification Sheet Generator
          </h1>
          <p className="text-gray-400 text-lg">Generate a professional product spec sheet with features, specs, and use cases.</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-gray-700/50 rounded-2xl p-8 mb-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Product Name</label>
              <input type="text" required value={form.productName} onChange={(e) => setForm({ ...form, productName: e.target.value })} placeholder="Nebula Analytics Pro" className="w-full bg-gray-800/80 border border-gray-600/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/70 focus:ring-1 focus:ring-cyan-500/30 transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
              <input type="text" required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Business Intelligence / SaaS" className="w-full bg-gray-800/80 border border-gray-600/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/70 focus:ring-1 focus:ring-cyan-500/30 transition-all" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Key Features</label>
            <textarea required rows={3} value={form.features} onChange={(e) => setForm({ ...form, features: e.target.value })} placeholder="Real-time dashboards, AI-powered insights, multi-source data connectors, white-labeling..." className="w-full bg-gray-800/80 border border-gray-600/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/70 focus:ring-1 focus:ring-cyan-500/30 transition-all resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Technical Specifications</label>
            <textarea required rows={3} value={form.technicalSpecs} onChange={(e) => setForm({ ...form, technicalSpecs: e.target.value })} placeholder="REST API, SAML SSO, SOC2 Type II, 99.9% uptime SLA, 50+ native integrations..." className="w-full bg-gray-800/80 border border-gray-600/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/70 focus:ring-1 focus:ring-cyan-500/30 transition-all resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Use Cases</label>
            <textarea required rows={3} value={form.useCases} onChange={(e) => setForm({ ...form, useCases: e.target.value })} placeholder="Sales performance tracking, marketing ROI measurement, operational efficiency monitoring..." className="w-full bg-gray-800/80 border border-gray-600/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/70 focus:ring-1 focus:ring-cyan-500/30 transition-all resize-none" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Pricing Tiers</label>
              <textarea required rows={3} value={form.pricingTiers} onChange={(e) => setForm({ ...form, pricingTiers: e.target.value })} placeholder="Starter $49/mo, Pro $199/mo, Enterprise Custom" className="w-full bg-gray-800/80 border border-gray-600/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/70 focus:ring-1 focus:ring-cyan-500/30 transition-all resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Competitive Positioning</label>
              <textarea required rows={3} value={form.comparisons} onChange={(e) => setForm({ ...form, comparisons: e.target.value })} placeholder="vs. Tableau: faster setup, lower cost; vs. Looker: easier UX, better mobile..." className="w-full bg-gray-800/80 border border-gray-600/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/70 focus:ring-1 focus:ring-cyan-500/30 transition-all resize-none" />
            </div>
          </div>
          <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2">
            {loading ? (<><svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>Generating...</>) : (<><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>Generate Product Spec Sheet</>)}
          </button>
        </form>
        {error && <div className="bg-red-900/30 border border-red-700/50 rounded-xl p-4 mb-8 text-red-300">{error}</div>}
        {result && (
          <div className="bg-gray-900/60 border border-gray-700/50 rounded-2xl p-8">
            <div className="flex items-center gap-2 mb-6"><svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg><h2 className="text-xl font-semibold text-green-400">Generated Product Spec Sheet</h2></div>
            <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">{result}</div>
          </div>
        )}
      </div>
    </div>
  );
}
