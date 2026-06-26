export const PRICING_CONFIG = {
  currencies: {
    USD: { symbol: "$", rate: 1,    tariff: 0.00 },
    INR: { symbol: "₹", rate: 83.2, tariff: 0.18 },
    EUR: { symbol: "€", rate: 0.92, tariff: 0.20 },
  },
  annualDiscount: 0.20,
  tiers: [
    { id: "starter", name: "Starter",    baseMonthly: 19, features: ["10K rows/mo", "3 pipelines", "Email support"] },
    { id: "pro",     name: "Pro",        baseMonthly: 49, features: ["1M rows/mo", "Unlimited pipelines", "Priority support"], popular: true },
    { id: "scale",   name: "Enterprise", baseMonthly: 99, features: ["Unlimited rows", "Custom AI models", "Dedicated manager"] },
  ],
};

export function computePrice({ baseMonthly, currency, cycle, cfg = PRICING_CONFIG }) {
  const c = cfg.currencies[currency];
  let amount = baseMonthly * c.rate;
  amount *= (1 + c.tariff);
  if (cycle === "annual") amount *= (1 - cfg.annualDiscount) * 12;
  return { value: Math.round(amount), symbol: c.symbol };
}