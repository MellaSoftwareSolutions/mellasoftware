import type { Metadata } from 'next'
import Link from 'next/link'
import { ThemeToggle } from '@/components/ThemeToggle'
import {
  ArrowLeft,
  ArrowUpRight,
  Boxes,
  Scale,
  Flame,
  Layers,
  Receipt,
  Truck,
  BarChart3,
  Activity,
  Image as ImageIcon,
  Gauge,
  Cpu,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Steel Operations Management System — Industrial Operations Platform | Mella Software',
  description:
    'A centralized manufacturing platform managing the full lifecycle from raw material procurement to finished product delivery and financial management.',
  openGraph: {
    title: 'Steel Operations Management System — Industrial Platform',
    description:
      'Connecting procurement, inventory, production, sales, dispatch, and finance into one integrated operational system.',
    url: 'https://mellasoftware.org/projects/steel-operations-management-system',
    siteName: 'Mella Software',
    type: 'website',
  },
}

export default function SteelOperationsPage() {
  const modules: { num: string; title: string; desc: string; icon: typeof Boxes }[] = [
    {
      num: '01',
      title: 'Procurement Management',
      desc: 'Supplier records, purchase requisitions, approval workflows, and payment tracking.',
      icon: Boxes,
    },
    {
      num: '02',
      title: 'Raw Material Inventory',
      desc: 'Tracks incoming billets and scrap by grade, weight, supplier, and yard location with low-stock alerts.',
      icon: Scale,
    },
    {
      num: '03',
      title: 'Production Management',
      desc: 'Monitors batch progress through melting, reheating, and rolling while tracking inputs, outputs, and scrap.',
      icon: Flame,
    },
    {
      num: '04',
      title: 'Finished Goods Inventory',
      desc: 'Records finished products by size and unit with automatic calculation of accumulated manufacturing costs.',
      icon: Layers,
    },
    {
      num: '05',
      title: 'Sales Management',
      desc: 'Customer orders, stock availability checks, automated VAT and withholding calculations, and proforma invoices.',
      icon: Receipt,
    },
    {
      num: '06',
      title: 'Dispatch & Delivery',
      desc: 'Multi-truck order splitting, weighbridge scale tickets, gate passes, and inventory deduction on dispatch.',
      icon: Truck,
    },
    {
      num: '07',
      title: 'Financial Management',
      desc: 'Customer receivables, supplier payables, operating expenses, and cost-per-tonne per production stage.',
      icon: BarChart3,
    },
    {
      num: '08',
      title: 'Management Dashboard',
      desc: 'Plant efficiency, production scrap trends, raw-to-finish cycle times, and business cash flow overview.',
      icon: Activity,
    },
  ]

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
          <a href="#modules" className="nav-link">8 Modules</a>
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
        <div className="moving-pattern-industrial" aria-hidden="true" />

        {/* Soft glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(37,99,255,0.14)_0%,transparent_70%)] pointer-events-none" />

        <div className="section-shell relative z-10 max-w-5xl space-y-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-muted)]">
            <Link href="/projects" className="hover:text-[var(--bright-blue)] transition-colors flex items-center gap-1.5">
              <ArrowLeft className="w-3.5 h-3.5" /> All Projects
            </Link>
            <span>/</span>
            <span className="text-[var(--bright-blue)]">Steel Operations</span>
          </div>

          {/* Title */}
          <div className="space-y-4 max-w-3xl">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.02]">
              Steel Operations<br />Management System<span className="text-[#2563FF]">.</span>
            </h1>
            <p className="text-xl sm:text-2xl font-light text-[var(--text-secondary)]">
              End-to-End Manufacturing Operations Platform
            </p>
          </div>

          {/* Overview paragraph */}
          <p className="text-lg text-[var(--text-secondary)] leading-relaxed max-w-3xl">
            A centralized platform that manages the entire manufacturing lifecycle — from purchasing raw materials to delivering finished products and tracking payments. It connects procurement, warehouse, production, sales, dispatch, and finance into one integrated system, replacing disconnected spreadsheets, phone calls, and manual paperwork.
          </p>

          {/* Quick tags */}
          <div className="flex flex-wrap gap-3 text-xs font-mono">
            <span className="px-3 py-1.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)]">
              Manufacturing ERP
            </span>
            <span className="px-3 py-1.5 rounded-full border border-[var(--border-blue)] text-[var(--bright-blue)]">
              8 Integrated Modules
            </span>
            <span className="px-3 py-1.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)]">
              Bilingual EN / አማርኛ
            </span>
            <span className="px-3 py-1.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)]">
              Rolling Mills & Metallurgy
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
                Disconnected departments hide real costs and slow down operations.
              </h2>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                When procurement, inventory, production, sales, dispatch, and finance operate independently, critical information is hard to track. Inventory records become inaccurate, pricing is inconsistent, production losses go unnoticed, and there is limited visibility into the actual cost of finished products.
              </p>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                SOMS eliminates these gaps by connecting every step of the manufacturing workflow in one place.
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
              Material and financial data flow through five stages.
            </h2>
          </div>

          {/* Horizontal flow — vertical on mobile */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-px bg-[var(--border-subtle)] rounded-2xl overflow-hidden border border-[var(--border-subtle)]">
            {[
              {
                step: '01',
                title: 'Procure & Receive',
                desc: 'Raw billets and scrap are purchased, weighed at the weighbridge, and logged into yard inventory by grade.',
              },
              {
                step: '02',
                title: 'Produce & Track',
                desc: 'Materials enter furnace batches. The system tracks inputs, outputs, oxidation loss, crop scrap, and shift costs.',
              },
              {
                step: '03',
                title: 'Store & Cost',
                desc: 'Finished rebar and structural steel move to warehouse bays with accumulated manufacturing costs calculated.',
              },
              {
                step: '04',
                title: 'Sell & Invoice',
                desc: 'Sales checks available stock, generates compliant proforma invoices with VAT and withholding, and reserves inventory.',
              },
              {
                step: '05',
                title: 'Dispatch & Settle',
                desc: 'Large orders split across multiple trucks with weighbridge tickets. Payments are reconciled against delivered tonnage.',
              },
            ].map((s) => (
              <div key={s.step} className="bg-[var(--surface)] p-6 md:p-7 space-y-4">
                <span className="text-3xl font-mono font-bold text-[var(--bright-blue)]">{s.step}</span>
                <h3 className="text-base font-bold">{s.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          {/* ── IMAGE PLACE 2: Material & Production Flow Visual ── */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg)] p-6 md:p-8 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
              <div>
                <span className="text-xs font-mono text-[var(--bright-blue)] uppercase font-semibold">Production Architecture</span>
                <h4 className="text-lg font-bold">Closed-Loop Scrap Recycling &amp; Stage Yield Tracking</h4>
              </div>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-[rgba(37,99,255,0.1)] border border-[var(--border-blue)] text-[var(--bright-blue)] font-semibold w-fit">
                Batch Traceability
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2 text-xs font-mono">
              <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border-subtle)] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--bright-blue)] font-bold">STAGE 1</span>
                  <span className="text-[var(--text-muted)]">Scrap Yard</span>
                </div>
                <div className="font-bold text-[var(--text-primary)] text-sm">Weighbridge Intake</div>
                <p className="text-[var(--text-secondary)] font-sans text-xs">
                  Raw billets &amp; scrap logged with heat lot numbers upon gate arrival.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border-subtle)] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--bright-blue)] font-bold">STAGE 2</span>
                  <span className="text-amber-600 dark:text-amber-400 font-bold">1,160°C Reheat</span>
                </div>
                <div className="font-bold text-[var(--text-primary)] text-sm">Furnace Allocation</div>
                <p className="text-[var(--text-secondary)] font-sans text-xs">
                  Direct gas/power consumption tracked per tonne charged.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border-subtle)] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--bright-blue)] font-bold">STAGE 3</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">94.6% Yield</span>
                </div>
                <div className="font-bold text-[var(--text-primary)] text-sm">Rolling Mill Output</div>
                <p className="text-[var(--text-secondary)] font-sans text-xs">
                  Rebar bundles tagged; crop ends automatically recycled into scrap inventory.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border-subtle)] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--bright-blue)] font-bold">STAGE 4</span>
                  <span className="text-[var(--bright-blue)]">Weighbridge</span>
                </div>
                <div className="font-bold text-[var(--text-primary)] text-sm">Multi-Truck Dispatch</div>
                <p className="text-[var(--text-secondary)] font-sans text-xs">
                  Scale weight auto-deducted from Bay stock with signed gate pass tickets.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2 text-[11px] font-mono text-[var(--text-muted)]">
              <ImageIcon className="w-3.5 h-3.5 text-[var(--bright-blue)]" />
              <span>Visual Pipeline: Closed-Loop Raw Intake to Customer Scale-Out</span>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          SECTION 4 — SYSTEM STRUCTURE (8 Modules)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="modules" className="py-20 md:py-28 border-t border-[var(--border-subtle)]">
        <div className="section-shell max-w-5xl space-y-14">
          <div className="max-w-2xl space-y-3">
            <span className="eyebrow">System Structure</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Eight modules covering the full operation.
            </h2>
            <p className="text-base text-[var(--text-secondary)]">
              Every department works within its own module, connected to a shared company database.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {modules.map((m) => {
              const Icon = m.icon
              return (
                <div key={m.num} className="flex items-start gap-5 p-5 md:p-6 rounded-2xl border border-[var(--border-subtle)] hover:border-[var(--border-blue)] transition-colors bg-[var(--bg)]">
                  <div className="flex flex-col items-center gap-2 shrink-0">
                    <div className="w-10 h-10 rounded-xl bg-[rgba(37,99,255,0.1)] border border-[var(--border-blue)] flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[var(--bright-blue)]" />
                    </div>
                    <span className="text-xs font-mono text-[var(--text-muted)]">{m.num}</span>
                  </div>
                  <div className="space-y-1 min-w-0">
                    <h3 className="text-base font-bold">{m.title}</h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* ── IMAGE PLACE 3: Enterprise Data Flow & Financial Ledger Preview ── */}
          <div className="p-6 md:p-8 rounded-2xl border border-[var(--border-blue)] bg-[rgba(37,99,255,0.04)] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
              <div>
                <span className="text-xs font-mono text-[var(--bright-blue)] uppercase font-semibold">Unified Data Flow</span>
                <h4 className="text-lg font-bold">Inter-Department Data Synchronization</h4>
              </div>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] w-fit">
                PostgreSQL · Real-Time Events
              </span>
            </div>

            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              <span className="font-bold text-[var(--bright-blue)]">Data flow: </span>
              Raw materials enter through Procurement → move into Raw Material Inventory → are allocated to Production → finished goods are received into Finished Goods Inventory → Sales creates orders against available stock → Dispatch handles multi-truck deliveries → Finance tracks costs, payments, and profitability across every stage. The Management Dashboard surfaces all of this in real time.
            </p>

            <div className="flex items-center gap-2 pt-1 text-[11px] font-mono text-[var(--text-muted)]">
              <ImageIcon className="w-3.5 h-3.5 text-[var(--bright-blue)]" />
              <span>Diagram: 8-Module Bidirectional Operational Synchronizer</span>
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
              Built for plant operations.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: 'Bilingual Interface',
                desc: 'Full English and Amharic support with an instant language toggle for floor operators and management.',
              },
              {
                title: 'Role-Based Access',
                desc: 'Customized access levels for weighbridge operators, shift supervisors, sales officers, and accountants.',
              },
              {
                title: 'Multi-Truck Order Splitting',
                desc: 'Splits 100+ tonne orders across multiple flatbed trailers with separate weighbridge scale tickets.',
              },
              {
                title: 'Closed-Loop Scrap Recycling',
                desc: 'Trimmed crop scrap is automatically logged back into yard inventory for remelting.',
              },
              {
                title: 'Automated Tax Invoices',
                desc: 'Generates proforma and tax invoices with 15% VAT and 2–3% Withholding Tax, with SMS notifications.',
              },
              {
                title: 'Multi-Format Export',
                desc: 'Exports production records, stock statements, and financial ledgers to PDF and Excel.',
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
                SOMS gives manufacturing leadership a connected view of the entire operation — enabling them to track true production costs, eliminate material loss blind spots, and make confident decisions based on reliable, real-time operational data.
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
            <h3 className="text-2xl font-bold">Egre Menged (እግረ መንገድ)</h3>
            <p className="text-sm text-[var(--text-secondary)]">Crowd-Powered Delivery Network with Fayda ID verification.</p>
          </div>

          <Link
            href="/projects/egre-menged"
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
            Looking to modernize your operations?
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            Our engineering team builds custom operational software tailored to your workflows and equipment.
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
