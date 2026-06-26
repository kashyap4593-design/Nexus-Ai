"use client";
import { useSyncExternalStore } from "react";
import { pricingStore } from "../lib/pricingStore";
import { PRICING_CONFIG, computePrice } from "../lib/pricing.config";

function PriceCell({ baseMonthly }) {
  const { currency, cycle } = useSyncExternalStore(
    pricingStore.subscribe, pricingStore.getSnapshot, pricingStore.getServerSnapshot
  );
  const { value, symbol } = computePrice({ baseMonthly, currency, cycle });
  return (
    <p className="text-4xl font-bold text-[#114C5A]">
      {symbol}{value.toLocaleString()}
      <span className="text-base font-normal text-gray-500">/{cycle === "annual" ? "yr" : "mo"}</span>
    </p>
  );
}

function Controls() {
  const { currency, cycle } = useSyncExternalStore(
    pricingStore.subscribe, pricingStore.getSnapshot, pricingStore.getServerSnapshot
  );
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
      <div className="flex rounded-full bg-[#D7E8E0] p-1">
        {["monthly", "annual"].map((c) => (
          <button key={c} onClick={() => pricingStore.setCycle(c)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ease-out ${cycle === c ? "bg-[#114C5A] text-white" : "text-[#114C5A]"}`}>
            {c === "annual" ? "Annual (-20%)" : "Monthly"}
          </button>
        ))}
      </div>
      <div className="flex rounded-full bg-[#D7E8E0] p-1">
        {Object.keys(PRICING_CONFIG.currencies).map((cur) => (
          <button key={cur} onClick={() => pricingStore.setCurrency(cur)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ease-out ${currency === cur ? "bg-[#FFC801] text-[#114C5A]" : "text-[#114C5A]"}`}>
            {cur}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="py-24 px-6 bg-[#F1F6F4]">
      <div className="max-w-6xl mx-auto text-center">
        <h2 id="pricing-title" className="text-4xl font-bold text-[#114C5A] mb-4" style={{ fontFamily: "var(--font-mono)" }}>
          Simple, transparent pricing
        </h2>
        <p className="text-gray-600 mb-10">Switch currency or billing — only the prices update.</p>
        <Controls />
        <div className="grid md:grid-cols-3 gap-6">
          {PRICING_CONFIG.tiers.map((t) => (
            <article key={t.id}
              className={`rounded-2xl p-8 text-left bg-white shadow-sm transition-transform duration-200 ease-out hover:-translate-y-1 ${t.popular ? "ring-2 ring-[#FFC801]" : ""}`}>
              {t.popular && <span className="inline-block mb-3 text-xs font-bold bg-[#FFC801] text-[#114C5A] px-3 py-1 rounded-full">MOST POPULAR</span>}
              <h3 className="text-xl font-semibold text-[#114C5A] mb-2">{t.name}</h3>
              <PriceCell baseMonthly={t.baseMonthly} />
              <ul className="mt-6 space-y-2 text-sm text-gray-600">
                {t.features.map((f) => <li key={f}>✓ {f}</li>)}
              </ul>
              <button className="mt-8 w-full py-3 rounded-xl bg-[#114C5A] text-white font-medium transition-all duration-200 ease-out hover:bg-[#0A2E38]">
                Get started
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}