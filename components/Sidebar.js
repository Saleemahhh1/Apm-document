import Link from 'next/link'

export default function Sidebar() {
  const items = [
    { href: '/docs/whitepaper', label: 'Whitepaper' },
    { href: '/docs/one-pager', label: 'One-Pager' },
    { href: '/docs/introduction', label: 'Introduction' },
    { href: '/docs/how-it-works', label: 'How It Works' },
    { href: '/docs/architecture', label: 'Architecture' },
    { href: '/docs/governance', label: 'Governance & Authority' },
    { href: '/docs/ai-assistant', label: 'AI Assistant' },
    { href: '/docs/market-lifecycle', label: 'Market Lifecycle & Funds' },
    { href: '/docs/market-resolution-center-and-account-security', label: 'Market Resolution Center & Account Security' },
    { href: '/docs/security-and-privacy', label: 'Security & Privacy' },
    { href: '/docs/contracts-and-deployment', label: 'Contracts & Deployment' },
    { href: '/docs/production-readiness', label: 'Production Readiness' },
    { href: '/docs/v4-alignment-notes', label: 'V4 Alignment Notes' },
    { href: '/docs/tokenomics', label: 'Tokenomics' },
    { href: '/docs/vesting', label: 'Vesting' },
    { href: '/docs/liquidity-locker', label: 'Liquidity Locker' },
    { href: '/docs/roadmap', label: 'Roadmap' },
    { href: '/docs/team', label: 'Team' },
    { href: '/docs/faq', label: 'FAQ' }
  ]

  return (
    <aside className="sidebar col-span-3 pr-6 sticky top-6">
      <div className="card">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-md bg-white/5 flex items-center justify-center overflow-hidden">
            <img
              src="/logo.png"
              alt="APM Logo"
              className="w-10 h-10 object-contain"
            />
          </div>
          <div>
            <h3 className="text-lg header-gold font-semibold">APM Docs</h3>
            <p className="text-muted text-sm">Agro Predict — V4 Documentation</p>
          </div>
        </div>
        <nav aria-label="Documentation pages" className="space-y-1 text-sm">
          {items.map((item) => (
            <Link key={item.href} href={item.href} className="sidebar-link">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-6 text-xs text-muted">APM-Agro V4</div>
      </div>
    </aside>
  )
}
