"use client";

export function RiskAssessment() {
  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800">
        {/* Safety stripe */}
        <div className="h-1 bg-[repeating-linear-gradient(90deg,#f97316_0px,#f97316_10px,#1e293b_10px,#1e293b_20px)]" />

        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Back to home */}
            <a href="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-orange-500 rounded-lg group-hover:bg-orange-600 transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                  <path d="M12 2L4 7v10l8 5 8-5V7l-8-5z" />
                  <path d="M12 12v10" />
                  <path d="M12 12L4 7" />
                  <path d="M12 12l8-5" />
                </svg>
              </div>
              <div>
                <span className="font-black text-2xl text-white tracking-tight">HLAP</span>
              </div>
            </a>

            {/* Coming Soon badge */}
            <div className="flex items-center gap-4">
              <span className="hidden sm:inline text-slate-400 text-sm">Part of Appstorius</span>
              <span className="bg-orange-500/20 text-orange-400 px-4 py-2 rounded-full text-sm font-bold border border-orange-500/30">
                IN DEVELOPMENT
              </span>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Hazard stripe accent */}
        <div className="absolute top-20 left-0 right-0 h-2 bg-[repeating-linear-gradient(90deg,#f97316_0px,#f97316_20px,#1e293b_20px,#1e293b_40px)]" />

        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />

        <div className="mx-auto max-w-7xl pt-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-400 px-4 py-2 rounded-full text-sm font-bold mb-6 border border-orange-500/30">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                </span>
                SITE SAFETY JUST GOT SMART
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-6 tracking-tight">
                Safety First.{" "}
                <br />
                <span className="text-orange-500">Home Safely.</span>
              </h1>

              <p className="text-xl text-slate-300 mb-8 max-w-xl leading-relaxed">
                <span className="text-white font-semibold">HLAP</span> - Humanly Low As Possible.
                The compliance platform that helps your team get the job done{" "}
                <span className="text-white font-semibold">and get home safe</span>.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <button
                  className="group inline-flex items-center justify-center gap-2 bg-orange-500 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-orange-600 transition-all shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40"
                >
                  Notify Me When Ready
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:translate-x-1 transition-transform">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
                <a
                  href="/"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/20 transition-all border border-white/20"
                >
                  Back to Appstorius
                </a>
              </div>

              {/* Trust signals */}
              <div className="flex flex-wrap items-center gap-6 text-sm text-slate-400">
                <div className="flex items-center gap-2">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  <span>HSE Compliant</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                  <span>5x5 Matrix Auto-Calc</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span>Setup in 2 minutes</span>
                </div>
              </div>
            </div>

            {/* Right: Live RAG Dashboard Preview */}
            <div className="relative">
              {/* Main card - Assessment preview */}
              <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
                {/* Card header */}
                <div className="bg-slate-800 px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-amber-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-slate-400 text-sm font-mono">Live Assessment</span>
                </div>

                {/* Assessment content */}
                <div className="p-6 space-y-4">
                  {/* Site info */}
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wide font-bold">Work Order</p>
                      <p className="text-lg font-bold text-slate-900">WO-2024-0847</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-slate-500 uppercase tracking-wide font-bold">Site</p>
                      <p className="text-lg font-bold text-slate-900">Fakenham Express</p>
                    </div>
                  </div>

                  {/* Risk codes selected */}
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wide font-bold mb-2">HACCP Codes Applied</p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">TM:TM0001</span>
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">EL:EL0003</span>
                      <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-bold">WH:WH0002</span>
                    </div>
                  </div>

                  {/* Live RAG indicator */}
                  <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-4 border-2 border-green-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-green-700 uppercase tracking-wide font-bold">Overall Risk Rating</p>
                        <p className="text-2xl font-black text-green-700">LOW RISK</p>
                      </div>
                      <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center shadow-lg shadow-green-500/50 animate-pulse">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                          <path d="m9 12 2 2 4-4" />
                        </svg>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <div className="flex-1 h-2 bg-green-200 rounded-full overflow-hidden">
                        <div className="h-full w-1/4 bg-green-500 rounded-full" />
                      </div>
                      <span className="text-xs font-bold text-green-700">Score: 4</span>
                    </div>
                  </div>

                  {/* QR Code preview */}
                  <div className="flex items-center justify-between bg-slate-50 rounded-lg p-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-slate-200 rounded-lg flex items-center justify-center">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2">
                          <rect x="3" y="3" width="7" height="7" />
                          <rect x="14" y="3" width="7" height="7" />
                          <rect x="3" y="14" width="7" height="7" />
                          <rect x="14" y="14" width="3" height="3" />
                          <rect x="18" y="14" width="3" height="3" />
                          <rect x="14" y="18" width="3" height="3" />
                          <rect x="18" y="18" width="3" height="3" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">QR Generated</p>
                        <p className="text-xs text-slate-500">Scan to verify on-site</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded">ACTIVE</span>
                  </div>
                </div>
              </div>

              {/* Floating notification */}
              <div className="absolute -top-4 -right-4 bg-white rounded-xl p-4 shadow-xl border border-slate-200 animate-bounce">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Auto-saved</p>
                    <p className="text-xs text-slate-500">2 seconds ago</p>
                  </div>
                </div>
              </div>

              {/* Stats floating card */}
              <div className="absolute -bottom-4 -left-4 bg-slate-800 rounded-xl p-4 shadow-xl border border-slate-700">
                <p className="text-xs text-slate-400 uppercase tracking-wide font-bold mb-1">This Week</p>
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-black text-green-400">23</p>
                    <p className="text-xs text-slate-500">Completed</p>
                  </div>
                  <div className="w-px h-8 bg-slate-700" />
                  <div className="text-center">
                    <p className="text-2xl font-black text-amber-400">2</p>
                    <p className="text-xs text-slate-500">Pending</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 text-orange-500 font-bold text-sm uppercase tracking-wider mb-4">
              <span className="w-8 h-0.5 bg-orange-500" />
              Features
              <span className="w-8 h-0.5 bg-orange-500" />
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              Everything You Need.{" "}
              <span className="text-orange-500">Nothing You Don&apos;t.</span>
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Purpose-built for property maintenance. No bloat. No complexity. Just get the job done safely.
            </p>
          </div>

          {/* Features grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: "📋", title: "HACCP Code Library", description: "35+ pre-loaded risk codes. Lifting, electrical, confined spaces - all covered.", color: "blue" },
              { icon: "🧮", title: "Auto RAG Calculation", description: "5x5 risk matrix calculates automatically. Green, Amber, Red - every time, correct.", color: "orange" },
              { icon: "📱", title: "Built for Gloves", description: "Big buttons. Swipe navigation. Works one-handed on site.", color: "green" },
              { icon: "📷", title: "QR Verification", description: "Every assessment gets a QR code. Scan on-site to verify.", color: "purple" },
              { icon: "☁️", title: "Never Lose a Form", description: "Auto-saves every 5 seconds. Works offline, syncs when back.", color: "cyan" },
              { icon: "👥", title: "Team Visibility", description: "See who completed what, where, when. Real-time dashboard.", color: "amber" },
            ].map((feature) => (
              <div
                key={feature.title}
                className="p-6 bg-slate-900 rounded-xl border border-slate-700 hover:border-orange-500/50 transition-colors"
              >
                <div className="text-3xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-600 to-orange-500">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">
            Ready to Ditch the Paper?
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Join the waitlist and be the first to know when HLAP launches.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="inline-flex items-center justify-center gap-2 bg-white text-orange-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-orange-50 transition-all shadow-lg">
              Join Waitlist
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <a
              href="/"
              className="inline-flex items-center justify-center gap-2 bg-orange-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-orange-800 transition-all"
            >
              Back to Appstorius
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-slate-900 border-t border-slate-800">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-orange-500 rounded">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M12 2L4 7v10l8 5 8-5V7l-8-5z" />
                <path d="M12 12v10" />
                <path d="M12 12L4 7" />
                <path d="M12 12l8-5" />
              </svg>
            </div>
            <span className="font-bold text-white">HLAP</span>
            <span className="text-slate-500">by Appstorius</span>
          </div>
          <a
            href="https://rwsdk.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-slate-500 hover:text-orange-500 transition-colors"
          >
            Powered by RedwoodSDK
          </a>
        </div>
      </footer>
    </div>
  );
}
