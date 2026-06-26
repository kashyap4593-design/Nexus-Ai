"use client";
import { useState, useSyncExternalStore } from "react";
import { mediaStore } from "../lib/mediaStore";

const FEATURES = [
  { id: "ingest", title: "Smart Ingestion", body: "Auto-detect schemas from any source in milliseconds." },
  { id: "ai", title: "AI Transforms", body: "Natural-language data transformations powered by LLMs." },
  { id: "monitor", title: "Live Monitoring", body: "Real-time pipeline health with anomaly alerts." },
  { id: "scale", title: "Infinite Scale", body: "From 1 row to 1 billion — same latency." },
];

export default function FeatureShowcase() {
  const isMobile = useSyncExternalStore(
    mediaStore.subscribe, mediaStore.getSnapshot, mediaStore.getServerSnapshot
  );
  const [activeId, setActiveId] = useState(FEATURES[0].id);

  return (
    <section id="features" aria-labelledby="features-title" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 id="features-title" className="text-4xl font-bold text-[#114C5A] mb-12 text-center" style={{ fontFamily: "var(--font-mono)" }}>
          Built for serious data teams
        </h2>

        {isMobile ? (
          <div className="space-y-3">
            {FEATURES.map((f) => (
              <div key={f.id} className="border border-[#D7E8E0] rounded-xl overflow-hidden">
                <button onClick={() => setActiveId(activeId === f.id ? null : f.id)}
                  aria-expanded={activeId === f.id}
                  className="w-full text-left px-5 py-4 font-semibold text-[#114C5A] flex justify-between items-center transition-all duration-200 ease-out">
                  {f.title}<span>{activeId === f.id ? "−" : "+"}</span>
                </button>
                <div hidden={activeId !== f.id} className="px-5 pb-4 text-gray-600 transition-all duration-300 ease-in-out">{f.body}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-4 grid-rows-2 gap-4 h-[400px]">
            {FEATURES.map((f, i) => (
              <article key={f.id} onMouseEnter={() => setActiveId(f.id)}
                className={`rounded-2xl p-6 cursor-pointer transition-all duration-200 ease-out ${i === 0 ? "col-span-2 row-span-2" : ""} ${activeId === f.id ? "bg-[#114C5A] text-white scale-[1.02]" : "bg-[#F1F6F4] text-[#114C5A]"}`}>
                <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                <p className={`text-sm ${activeId === f.id ? "text-gray-200" : "text-gray-600"}`}>{f.body}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}