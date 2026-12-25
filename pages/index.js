import Head from 'next/head'
import Link from 'next/link'
import Layout from '../components/Layout'

const documents = [
  { href: '/docs/whitepaper', title: 'Whitepaper', description: 'APM-Agro product vision, scope and operating principles.' },
  { href: '/docs/one-pager', title: 'One-Pager', description: 'A concise overview of the agriculture prediction-market platform.' },
  { href: '/docs/introduction', title: 'Introduction', description: 'Project introduction and core value proposition.' },
  { href: '/docs/how-it-works', title: 'How It Works', description: 'The participant journey and market workflow.' },
  { href: '/docs/architecture', title: 'Architecture', description: 'Application, backend and blockchain architecture.' },
  { href: '/docs/governance', title: 'Governance & Authority', description: 'Factory Owner, creator, participant and AI responsibilities.' },
  { href: '/docs/ai-assistant', title: 'AI Assistant Policy', description: 'Research-only AI boundaries and human decision authority.' },
  { href: '/docs/market-lifecycle', title: 'Market Lifecycle & Funds', description: 'Market states, resolution, claims and fund-handling principles.' },
  { href: '/docs/market-resolution-center-and-account-security', title: 'Market Resolution Center & Account Security', description: 'Evidence deadlines, AI review history, owner-only resolution, notifications and optional biometric authentication.' },
  { href: '/docs/security-and-privacy', title: 'Security & Privacy', description: 'Security controls, privacy principles and incident response.' },
  { href: '/docs/contracts-and-deployment', title: 'Contracts & Deployment', description: 'Contract references, ABI checks and deployment verification.' },
  { href: '/docs/production-readiness', title: 'Production Readiness', description: 'Verification gates and outstanding production requirements.' },
  { href: '/docs/v4-alignment-notes', title: 'V4 Alignment Notes', description: 'Documentation corrections and V4 source-of-truth guidance.' },
  { href: '/docs/tokenomics', title: 'Tokenomics', description: 'APM token allocation and supply notes.' },
  { href: '/docs/vesting', title: 'Vesting', description: 'Vesting design and verification caveats.' },
  { href: '/docs/liquidity-locker', title: 'Liquidity Locker', description: 'Liquidity-locking design and verification caveats.' },
  { href: '/docs/roadmap', title: 'Roadmap', description: 'Development phases and progression gates.' },
  { href: '/docs/team', title: 'Team', description: 'Project team information.' },
  { href: '/docs/faq', title: 'FAQ', description: 'Frequently asked project questions.' }
]

export default function Home() {
  return (
    <Layout>
      <Head>
        <title>APM-Agro Documentation • APM Docs</title>
        <meta name="description" content="APM-Agro V4 product, governance, AI, market lifecycle, security and technical documentation." />
        <meta property="og:title" content="APM-Agro Documentation" />
        <meta property="og:description" content="Turning Local Insights into Global Intelligence." />
      </Head>

      <header className="mb-8">
        <p className="text-sm uppercase tracking-widest text-emerald-300">Turning Local Insights into Global Intelligence</p>
        <h1 className="text-3xl sm:text-4xl font-bold header-gold mt-2">APM-Agro Documentation</h1>
        <p className="text-muted mt-3 max-w-3xl">
          The documentation library for APM-Agro Prediction Market V4. Browse product,
          governance, AI, market lifecycle, security, contracts and project reference material.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2">
        {documents.map((document) => (
          <Link
            key={document.href}
            href={document.href}
            className="card block rounded-xl p-5 transition hover:border-emerald-400/50"
          >
            <h2 className="text-lg font-semibold header-gold">{document.title}</h2>
            <p className="text-sm text-muted mt-2">{document.description}</p>
            <span className="inline-block text-sm text-emerald-300 mt-4">Read document →</span>
          </Link>
        ))}
      </section>

      <footer className="mt-10 border-t border-white/10 pt-5 text-sm text-muted">
        <p>
          Markdown source files and the complete project README are available in the{' '}
          <a
            className="text-emerald-300 underline"
            href="https://github.com/Saleemahhh1/Apm-document"
            target="_blank"
            rel="noreferrer"
          >
            APM-Agro documentation repository
          </a>.
        </p>
        <p className="mt-2">
          Documentation describes intended and verified behavior; it does not itself deploy
          contracts, authorize transactions or prove that a feature is live.
        </p>
      </footer>
    </Layout>
  )
}
