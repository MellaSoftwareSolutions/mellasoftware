import type { Metadata } from 'next'
import Link from 'next/link'
import { ThemeToggle } from '@/components/ThemeToggle'
import {
  ArrowLeft,
  ArrowUpRight,
  Package,
  Users,
  Zap,
  ShieldCheck,
  Lock,
  MapPin,
  Code2,
  QrCode,
  Image as ImageIcon,
  Smartphone,
  Navigation,
  CheckCircle2,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Egre Menged — Crowd-Powered Delivery Network | Mella Software',
  description:
    'A crowd-powered delivery marketplace that makes moving items more affordable by connecting senders with Fayda-verified travelers already heading in the same direction.',
  openGraph: {
    title: 'Egre Menged — Crowd-Powered Delivery Network',
    description:
      'A crowd-powered delivery platform verified with National Fayda ID and secured with QR escrow payments.',
    url: 'https://mellasoftware.org/projects/egre-menged',
    siteName: 'Mella Software',
    type: 'website',
  },
}

export default function EgreMengedPage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] font-sans">
      {/* ── Sticky Header ── */}
            <header className="site-header">
        <div className="flex items-center gap-2.5 sm:gap-4">
          <Link href="/" className="brand-logo">
            <img src="/blue icon.svg" alt="Mella Emblem" className="brand-icon" />
            <span>Mella<span className="text-[#2563FF]">.</span></span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 rounded-full bg-[rgba(37,99,255,0.08)] hover:bg-[rgba(37,99,255,0.16)] border border-[var(--border-blue)] text-[var(--bright-blue)] font-bold text-xs sm:text-sm transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>All Projects</span>
          </Link>
        </div>

        <nav className="nav-links" aria-label="Page Navigation">
          <a href="#problem" className="nav-link">Problem</a>
          <a href="#how-it-works" className="nav-link">How It Works</a>
          <a href="#structure" className="nav-link">Structure</a>
          <a href="#capabilities" className="nav-link">Capabilities</a>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link href="/#contact" className="btn-pill btn-md text-xs sm:text-sm px-4 sm:px-6 py-2 sm:py-2.5">
            Discuss a project <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </Link>
        </div>
      </header>

      {/* ════════════════════════════════════════════════════════════════════
          SECTION 1 — OVERVIEW (Hero)
          ════════════════════════════════════════════════════════════════════ */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        {/* Moving grid background */}
        <div className="moving-pattern-bg" aria-hidden="true" />

        {/* Soft glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(37,99,255,0.14)_0%,transparent_70%)] pointer-events-none" />

        <div className="section-shell relative z-10 max-w-5xl space-y-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-muted)]">
            <Link href="/projects" className="hover:text-[var(--bright-blue)] transition-colors flex items-center gap-1.5">
              <ArrowLeft className="w-3.5 h-3.5" /> All Projects
            </Link>
            <span>/</span>
            <span className="text-[var(--bright-blue)]">Egre Menged</span>
          </div>

          {/* Title & Headline */}
          <div className="space-y-4 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <div className="w-14 h-14 rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[#FAF7F0] shadow-sm shrink-0 p-1">
                <img src="/images/projects/egre-menged-logo.jpg" alt="Egre Menged Logo" className="w-full h-full object-contain" />
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(37,99,255,0.12)] border border-[var(--border-blue)] text-xs font-mono text-[var(--bright-blue)] font-bold uppercase">
                <span>IN-HOUSE PROJECT</span>
              </div>
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.02]">
              Egre Menged<span className="text-[#2563FF]">.</span>
            </h1>
            <p className="text-xl sm:text-2xl font-light text-[var(--text-secondary)]">
              Crowd-Powered Delivery Network
            </p>
          </div>

          {/* Overview paragraph */}
          <p className="text-lg text-[var(--text-secondary)] leading-relaxed max-w-3xl">
            Egre Menged connects people who need deliveries with Fayda-verified individuals already traveling in the same direction. Instead of paying for a dedicated courier, senders use existing trips — making delivery more affordable and giving travelers a way to earn from journeys they are already making.
          </p>

          {/* Quick tags */}
          <div className="flex flex-wrap gap-3 text-xs font-mono">
            <span className="px-3 py-1.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)]">
              Delivery Marketplace
            </span>
            <span className="px-3 py-1.5 rounded-full border border-[var(--border-blue)] text-[var(--bright-blue)]">
              Fayda ID Verification
            </span>
            <span className="px-3 py-1.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)]">
              QR Escrow Payments
            </span>
            <span className="px-3 py-1.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)]">
              E-Commerce API
            </span>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          SECTION 2 — THE PROBLEM
          ════════════════════════════════════════════════════════════════════ */}
      <section id="problem" className="py-20 md:py-28 border-t border-[var(--border-subtle)]">
        <div className="section-shell max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
            <div className="md:col-span-4">
              <span className="eyebrow">The Problem</span>
            </div>
            <div className="md:col-span-8 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Dedicated couriers are expensive. Informal alternatives are unreliable.
              </h2>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                Traditional delivery services charge for a full dedicated trip, making even small deliveries costly. Meanwhile, asking friends, taxi drivers, or acquaintances to carry items lacks coordination, tracking, and accountability.
              </p>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                Egre Menged fills this gap by turning everyday journeys into a structured, verifiable delivery network.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          SECTION 3 — HOW IT WORKS
          ════════════════════════════════════════════════════════════════════ */}
      <section id="how-it-works" className="py-20 md:py-28 border-t border-[var(--border-subtle)] bg-[var(--surface)]">
        <div className="section-shell max-w-5xl space-y-14">
          <div className="max-w-2xl space-y-3">
            <span className="eyebrow">How It Works</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Four steps from request to delivery.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-[var(--border-subtle)] rounded-2xl overflow-hidden border border-[var(--border-subtle)]">
            {[
              {
                step: '01',
                title: 'Request & Escrow',
                desc: 'Sender posts a delivery request with pickup and destination details. The delivery fee is held in escrow.',
              },
              {
                step: '02',
                title: 'Route Matching',
                desc: 'The platform matches the request with a Fayda-verified courier whose travel path covers the route.',
              },
              {
                step: '03',
                title: 'QR Pickup & Tracking',
                desc: 'Courier scans a QR code at pickup to confirm possession. Both parties follow progress on a live map.',
              },
              {
                step: '04',
                title: 'QR Delivery & Payout',
                desc: 'Recipient scans a second QR code on arrival. Escrow is released to the courier automatically.',
              },
            ].map((s) => (
              <div key={s.step} className="bg-[var(--surface)] p-6 md:p-8 space-y-4">
                <span className="text-3xl font-mono font-bold text-[var(--bright-blue)]">{s.step}</span>
                <h3 className="text-lg font-bold">{s.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          {/* ── IMAGE PLACE 2: Workflow & Dual QR Handshake Visual ── */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg)] p-6 md:p-8 overflow-hidden space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
              <div>
                <span className="text-xs font-mono text-[var(--bright-blue)] uppercase font-semibold">Workflow Verification</span>
                <h4 className="text-lg font-bold">Two-Step QR Handshake & Escrow Release</h4>
              </div>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-[rgba(37,99,255,0.1)] border border-[var(--border-blue)] text-[var(--bright-blue)] font-semibold w-fit">
                Zero Impersonation Risk
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border-subtle)] space-y-2">
                <div className="w-8 h-8 rounded-lg bg-[rgba(37,99,255,0.1)] flex items-center justify-center text-[var(--bright-blue)] font-mono font-bold text-sm">
                  A
                </div>
                <div className="text-sm font-bold">1. Pickup Scan</div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Courier scans sender&apos;s dynamic QR code. Custody is timestamped and logged on-chain.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border-subtle)] space-y-2">
                <div className="w-8 h-8 rounded-lg bg-[rgba(37,99,255,0.1)] flex items-center justify-center text-[var(--bright-blue)] font-mono font-bold text-sm">
                  B
                </div>
                <div className="text-sm font-bold">2. In-Transit Telemetry</div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Both parties follow courier progress live on an interactive map with masked communication links.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border-subtle)] space-y-2">
                <div className="w-8 h-8 rounded-lg bg-[rgba(37,99,255,0.1)] flex items-center justify-center text-emerald-600 dark:text-emerald-400 font-mono font-bold text-sm">
                  C
                </div>
                <div className="text-sm font-bold">3. Drop-Off Release</div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Recipient scans drop-off QR code. Escrow unlocks instantly into courier&apos;s Telebirr wallet.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2 text-[11px] font-mono text-[var(--text-muted)]">
              <ImageIcon className="w-3.5 h-3.5 text-[var(--bright-blue)]" />
              <span>Visual Flow: Cryptographic Double Handshake Protocol</span>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          SECTION 4 — SYSTEM STRUCTURE
          ════════════════════════════════════════════════════════════════════ */}
      <section id="structure" className="py-20 md:py-28 border-t border-[var(--border-subtle)]">
        <div className="section-shell max-w-5xl space-y-14">
          <div className="max-w-2xl space-y-3">
            <span className="eyebrow">System Structure</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Seven components working together.
            </h2>
            <p className="text-base text-[var(--text-secondary)]">
              Each component handles a clear responsibility within the delivery marketplace.
            </p>
          </div>

          <div className="space-y-0 divide-y divide-[var(--border-subtle)] border border-[var(--border-subtle)] rounded-2xl overflow-hidden">
            {[
              {
                icon: Package,
                title: 'Sender Portal',
                desc: 'Post delivery requests, set package details, and fund escrow payments.',
              },
              {
                icon: Users,
                title: 'Courier App',
                desc: 'Discover route matches, accept deliveries, scan QR tokens, and collect payouts.',
              },
              {
                icon: Zap,
                title: 'Corridor Matching Engine',
                desc: 'Pairs deliveries with couriers whose travel paths intersect the pickup and drop-off points.',
              },
              {
                icon: ShieldCheck,
                title: 'Fayda Verification Service',
                desc: 'Authenticates sender and courier identities against Ethiopia’s national digital ID.',
              },
              {
                icon: Lock,
                title: 'Escrow Payment System',
                desc: 'Holds delivery fees until drop-off confirmation, then transfers funds to the courier’s mobile wallet.',
              },
              {
                icon: MapPin,
                title: 'Tracking & Telemetry',
                desc: 'Provides real-time package progress on a map without exposing personal phone numbers.',
              },
              {
                icon: Code2,
                title: 'Merchant Integration API',
                desc: 'Allows e-commerce platforms to offer Egre Menged as a delivery option at checkout.',
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="flex items-start gap-5 p-5 md:p-6 bg-[var(--bg)] hover:bg-[var(--surface)] transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-[rgba(37,99,255,0.1)] border border-[var(--border-blue)] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[var(--bright-blue)]" />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <h3 className="text-base font-bold">{item.title}</h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* ── IMAGE PLACE 3: Merchant API & Architecture Integration Preview ── */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6 md:p-8 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
              <div>
                <span className="text-xs font-mono text-[var(--bright-blue)] uppercase font-semibold">Integration Architecture</span>
                <h4 className="text-lg font-bold">E-Commerce Checkout API &amp; Webhooks</h4>
              </div>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-[var(--bg)] border border-[var(--border-subtle)] text-[var(--text-secondary)] w-fit">
                REST / JSON Webhooks
              </span>
            </div>

            <div className="p-4 rounded-xl bg-[#0B0F17] text-slate-200 border border-white/10 font-mono text-xs overflow-x-auto space-y-1.5">
              <div className="text-slate-400">// POST /v1/deliveries/match-corridor</div>
              <div className="text-[var(--bright-blue)] font-bold">{'{'}</div>
              <div className="pl-4"><span className="text-emerald-400">&quot;sender_fayda_id&quot;</span>: <span className="text-slate-100">&quot;FAYDA-ET-8942-0129&quot;</span>,</div>
              <div className="pl-4"><span className="text-emerald-400">&quot;pickup&quot;</span>: {'{'} <span className="text-amber-400">&quot;lat&quot;</span>: 9.0054, <span className="text-amber-400">&quot;lng&quot;</span>: 38.7842 {'}'},</div>
              <div className="pl-4"><span className="text-emerald-400">&quot;dropoff&quot;</span>: {'{'} <span className="text-amber-400">&quot;lat&quot;</span>: 9.0321, <span className="text-amber-400">&quot;lng&quot;</span>: 38.7510 {'}'},</div>
              <div className="pl-4"><span className="text-emerald-400">&quot;escrow_amount_etb&quot;</span>: 120.00,</div>
              <div className="pl-4"><span className="text-emerald-400">&quot;qr_handshake_enabled&quot;</span>: true</div>
              <div className="text-[var(--bright-blue)] font-bold">{'}'}</div>
            </div>

            <div className="flex items-center gap-2 pt-1 text-[11px] font-mono text-[var(--text-muted)]">
              <ImageIcon className="w-3.5 h-3.5 text-[var(--bright-blue)]" />
              <span>System Diagram: REST API Dispatches for Online Merchant Checkout</span>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          SECTION 5 — KEY CAPABILITIES
          ════════════════════════════════════════════════════════════════════ */}
      <section id="capabilities" className="py-20 md:py-28 border-t border-[var(--border-subtle)] bg-[var(--surface)]">
        <div className="section-shell max-w-5xl space-y-14">
          <div className="max-w-2xl space-y-3">
            <span className="eyebrow">Key Capabilities</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              What sets the platform apart.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: 'Corridor-Based Matching',
                desc: 'Groups requests along active travel corridors to minimize courier detour time.',
              },
              {
                title: 'Two-Step QR Handshake',
                desc: 'Unique dynamic QR codes at pickup and drop-off guarantee verifiable custody handovers.',
              },
              {
                title: 'Reputation & Rating System',
                desc: 'Tracks completed deliveries and bilateral ratings to qualify couriers for higher package values.',
              },
              {
                title: 'Mobile Wallet Settlement',
                desc: 'Integrates with Telebirr and CBE Birr for immediate automated payouts after delivery.',
              },
              {
                title: 'E-Commerce REST API',
                desc: 'Connects online storefronts to automate delivery dispatches directly at checkout.',
              },
              {
                title: 'Privacy-Preserving Communication',
                desc: 'Coordinates deliveries via masked web links without sharing personal phone numbers.',
              },
            ].map((cap) => (
              <div key={cap.title} className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg)] space-y-2">
                <h3 className="text-base font-bold text-[var(--bright-blue)]">{cap.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          SECTION 6 — IMPACT
          ════════════════════════════════════════════════════════════════════ */}
      <section id="impact" className="py-20 md:py-28 border-t border-[var(--border-subtle)]">
        <div className="section-shell max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
            <div className="md:col-span-4">
              <span className="eyebrow">Impact</span>
            </div>
            <div className="md:col-span-8">
              <p className="text-xl sm:text-2xl font-medium leading-relaxed text-[var(--text-primary)]">
                Egre Menged makes delivery more accessible by turning everyday journeys into delivery opportunities — giving travelers a way to earn and giving senders and businesses a more affordable alternative.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Next Project Banner ── */}
      <section className="py-14 border-t border-[var(--border-subtle)] bg-[var(--surface)]">
        <div className="section-shell flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-xs font-mono text-[var(--bright-blue)] uppercase font-semibold">Next Project</span>
            <h3 className="text-2xl font-bold">Steel Operations Management System</h3>
            <p className="text-sm text-[var(--text-secondary)]">End-to-End Manufacturing Operations Platform.</p>
          </div>

          <Link
            href="/projects/steel-operations-management-system"
            className="btn-primary btn-md text-sm font-bold flex items-center gap-2 px-6 py-3"
          >
            View Project <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-20 md:py-28 overflow-hidden text-center border-t border-[var(--border-subtle)]">
        <div className="glow-climax-bg" />
        <div className="section-shell relative z-10 max-w-3xl space-y-6">
          <span className="eyebrow">Work With Us</span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Have a project in mind?
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            We build custom digital products and business management software tailored to your operations.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <a href="mailto:contact_us@mellasoftware.org" className="btn-primary btn-md text-sm px-7 py-3.5">
              Discuss a project <ArrowUpRight className="w-4 h-4" />
            </a>
            <Link href="/projects" className="btn-ghost btn-md text-sm px-7 py-3.5">
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-[var(--border-subtle)] py-10 bg-[var(--bg)]">
        <div className="section-shell flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs text-[var(--text-secondary)]">
          <div className="space-y-1">
            <Link href="/" className="brand-logo text-lg">
              <img src="/blue icon.svg" alt="Mella Emblem" className="brand-icon" />
              <span>Mella<span className="text-[#2563FF]">.</span></span>
            </Link>
            <p className="text-[var(--text-muted)]">Software built around how your business works.</p>
          </div>

          <nav className="flex flex-wrap gap-6 font-medium text-sm text-[var(--text-secondary)]">
            <Link href="/projects" className="hover:text-[var(--text-primary)] transition-colors">Projects</Link>
            <Link href="/#services" className="hover:text-[var(--text-primary)] transition-colors">What we solve</Link>
            <Link href="/#faq" className="hover:text-[var(--text-primary)] transition-colors">FAQ</Link>
            <Link href="/#contact" className="hover:text-[var(--text-primary)] transition-colors">Contact</Link>
          </nav>

          <div className="text-left md:text-right">
            <div>© 2026 Mella Software Solutions PLC. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </main>
  )
}
