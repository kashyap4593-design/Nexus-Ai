export default function Hero() {
  return (
    <header className="relative bg-[#0A2E38] text-white overflow-hidden">
      <nav className="max-w-6xl mx-auto flex justify-between items-center px-6 py-6">
        <span className="font-bold text-xl text-[#FFC801]" style={{ fontFamily: "var(--font-mono)" }}>NEXUS<span className="text-white">.AI</span></span>
        <a href="#pricing" className="bg-[#FFC801] text-[#114C5A] px-5 py-2 rounded-full font-medium text-sm transition-all duration-200 ease-out hover:scale-105">Start free</a>
      </nav>
      <div className="max-w-3xl mx-auto text-center px-6 py-28">
        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6" style={{ fontFamily: "var(--font-mono)" }}>
          AI Data Automation,<br /><span className="text-[#FFC801]">Reimagined.</span>
        </h1>
        <p className="text-lg text-gray-300 mb-8">Turn raw data into decisions in milliseconds. No pipelines to babysit.</p>
        <a href="#pricing" className="inline-block bg-[#FFC801] text-[#114C5A] px-8 py-4 rounded-full font-semibold transition-all duration-200 ease-out hover:scale-105">See pricing →</a>
      </div>
    </header>
  );
}