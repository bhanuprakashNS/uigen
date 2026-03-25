// Temporary demo page — shows before/after of the prompt styling changes
// Visit: localhost:3000/demo

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Header */}
      <div className="border-b border-neutral-200 px-8 py-5 flex items-center gap-4">
        <div className="w-2 h-2 rounded-full bg-red-400" />
        <div className="w-2 h-2 rounded-full bg-yellow-400" />
        <div className="w-2 h-2 rounded-full bg-green-400" />
        <span className="ml-4 text-sm font-mono text-neutral-500">Prompt change demo — pricing card</span>
      </div>

      <div className="grid grid-cols-2 divide-x divide-neutral-200 min-h-[calc(100vh-56px)]">

        {/* ── LEFT: BEFORE ── */}
        <div className="flex flex-col">
          <div className="px-6 py-3 bg-red-50 border-b border-red-100 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-400" />
            <span className="text-xs font-semibold text-red-700 tracking-wide uppercase">Before — generic Tailwind defaults</span>
          </div>
          <div className="flex-1 bg-gray-100 flex items-center justify-center p-8">
            <div className="bg-white rounded-lg shadow-md p-6 max-w-sm w-full">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Pro Plan</h2>
              <p className="text-gray-600 mb-4">Everything you need to grow</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">$79</span>
                <span className="text-gray-500 text-sm">/month</span>
              </div>
              <ul className="space-y-2 mb-6">
                {["Unlimited projects","100GB storage","Priority support","Custom integrations"].map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
                    <svg className="w-4 h-4 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <button className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors font-medium">
                Get Started
              </button>
            </div>
          </div>
          {/* Annotations */}
          <div className="border-t border-neutral-100 p-5 space-y-2 bg-neutral-50">
            <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-3">What&apos;s wrong</p>
            {[
              ["bg-gray-100", "Default page background — looks like every Tailwind demo"],
              ["bg-white rounded-lg shadow-md", "The universal card pattern — instantly recognisable"],
              ["bg-blue-500 hover:bg-blue-600 rounded-md", "Default Tailwind button — zero personality"],
              ["text-gray-600 / text-gray-500", "Predictable neutral palette — no deliberate choice"],
            ].map(([cls, desc]) => (
              <div key={cls} className="flex gap-3 text-xs">
                <code className="bg-red-50 text-red-600 px-1.5 py-0.5 rounded font-mono shrink-0">{cls}</code>
                <span className="text-neutral-500">{desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT: AFTER ── */}
        <div className="flex flex-col">
          <div className="px-6 py-3 bg-emerald-50 border-b border-emerald-100 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-xs font-semibold text-emerald-700 tracking-wide uppercase">After — actual output with new prompt</span>
          </div>
          <div className="flex-1 bg-stone-950 flex items-center justify-center p-8">
            <div className="border border-amber-400 bg-amber-400/5 ring-1 ring-amber-400 max-w-sm w-full">
              <div className="p-8">
                <p className="text-xs font-light tracking-widest text-stone-400 uppercase mb-1">Most Popular</p>
                <h2 className="text-2xl font-black tracking-tight text-stone-50 mb-2">Professional</h2>
                <p className="text-stone-400 text-sm mb-6">For growing teams</p>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-5xl font-black text-amber-400">$79</span>
                  <span className="text-stone-400 text-sm">/month</span>
                </div>
                <button className="w-full mb-8 py-3 px-6 font-semibold tracking-wide uppercase text-sm bg-amber-400 text-stone-950 hover:bg-amber-300 transition-colors">
                  Get Started
                </button>
                <div className="border-t border-stone-700 my-6" />
                <ul className="space-y-3">
                  {["Unlimited projects","100GB storage","Priority support","Custom integrations"].map(f => (
                    <li key={f} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-amber-400 flex-shrink-0 mt-0.5 flex items-center justify-center">
                        <svg className="w-3 h-3 text-stone-950" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                        </svg>
                      </span>
                      <span className="text-stone-300 text-sm">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          {/* Annotations */}
          <div className="border-t border-neutral-100 p-5 space-y-2 bg-neutral-50">
            <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-3">What changed</p>
            {[
              ["bg-stone-950", "Deliberate dark canvas — from new palette guidance"],
              ["border border-amber-400 ring-1", "Border-defined card, no shadow — original structure"],
              ["bg-amber-400 text-stone-950", "Constrained accent palette — zinc + amber pairing"],
              ["font-black tracking-tight / tracking-widest uppercase", "Editorial typography contrast"],
            ].map(([cls, desc]) => (
              <div key={cls} className="flex gap-3 text-xs">
                <code className="bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded font-mono shrink-0">{cls}</code>
                <span className="text-neutral-500">{desc}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
