export default function Home() {
  const faqs = [
    {
      q: 'Which AI providers are supported?',
      a: 'We support OpenAI (GPT-4o, GPT-4 Turbo, GPT-3.5), Anthropic (Claude 3.5 Sonnet, Claude 3 Opus, Haiku), and Google (Gemini 1.5 Pro, Flash). More providers added regularly.'
    },
    {
      q: 'How is the quality score calculated?',
      a: 'Quality scores are computed using a combination of response coherence, factual accuracy benchmarks, and user ratings. Each response is evaluated against a standardized rubric.'
    },
    {
      q: 'Can I cancel my subscription anytime?',
      a: 'Yes. Cancel anytime from your billing portal with no questions asked. You keep access until the end of your billing period.'
    }
  ]

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          AI Cost Intelligence
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Compare AI Prompt Costs<br />
          <span className="text-[#58a6ff]">Across Every Provider</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Submit any prompt and instantly see real-time cost breakdowns and quality scores from OpenAI, Anthropic, and Google side by side.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Comparing — $15/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. No lock-in.</p>
      </section>

      {/* Demo Preview */}
      <section className="mb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
          <p className="text-[#8b949e] text-xs uppercase tracking-widest mb-4">Live Cost Comparison Preview</p>
          <div className="grid grid-cols-3 gap-4">
            {[
              { name: 'GPT-4o', cost: '$0.0042', score: '94', color: 'text-green-400' },
              { name: 'Claude 3.5', cost: '$0.0038', score: '96', color: 'text-[#58a6ff]' },
              { name: 'Gemini 1.5', cost: '$0.0021', score: '89', color: 'text-yellow-400' }
            ].map((p) => (
              <div key={p.name} className="bg-[#0d1117] border border-[#30363d] rounded-lg p-4 text-center">
                <p className="text-white font-semibold text-sm mb-2">{p.name}</p>
                <p className={`text-2xl font-bold ${p.color}`}>{p.cost}</p>
                <p className="text-[#8b949e] text-xs mt-1">Quality: {p.score}/100</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$15</p>
          <p className="text-[#8b949e] text-sm mb-6">/month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited prompt comparisons',
              'All 3 major AI providers',
              'Quality scoring & analytics',
              'Cost history & export',
              'Priority support'
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg text-sm transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <p className="text-white font-semibold mb-2">{faq.q}</p>
              <p className="text-[#8b949e] text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} Prompt Cost Leaderboard. All rights reserved.
      </footer>
    </main>
  )
}
