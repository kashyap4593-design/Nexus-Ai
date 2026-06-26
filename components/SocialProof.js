export default function SocialProof() {
  const logos = ["Acme", "Globex", "Initech", "Umbrella", "Stark"];
  return (
    <section aria-labelledby="proof-title" className="py-20 px-6 bg-[#114C5A] text-center">
      <h2 id="proof-title" className="text-2xl font-semibold text-white mb-2">Trusted by 4,000+ data teams</h2>
      <p className="text-[#FFC801] mb-10">99.99% uptime · 2B rows processed daily</p>
      <div className="flex flex-wrap justify-center gap-10 opacity-80">
        {logos.map((l) => <span key={l} className="text-xl font-bold text-white" style={{ fontFamily: "var(--font-mono)" }}>{l}</span>)}
      </div>
    </section>
  );
}