'use client'

import React from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ScrollText,
  Receipt,
  Zap,
  Smartphone,
  Wrench,
  Building2,
  CheckCircle2,
} from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'
import { PageJsonLd } from '@/components/JsonLd'

export default function PropertyRentalManagementCaseStudyPage() {
  const modules = [
    {
      num: '01',
      title: 'Lease Contract & Escalation Tracker',
      desc: 'Centralizes lease agreements, security deposit escrows, and automated annual rent escalation step-ups (e.g. +10%/year) with calendar alerts.',
      icon: ScrollText,
    },
    {
      num: '02',
      title: 'Automated Monthly Rent Invoicing',
      desc: 'Generates recurring monthly rent and service fee invoices on the 1st of each month with automated VAT calculation and PDF email delivery.',
      icon: Receipt,
    },
    {
      num: '03',
      title: 'Utility Sub-Meter Billing Engine',
      desc: 'Calculates exact electricity (kWh) and water (m³) consumption per tenant from sub-meter readings, eliminating building-wide utility disputes.',
      icon: Zap,
    },
    {
      num: '04',
      title: 'Tenant Mobile Self-Service Portal',
      desc: 'Tenants access billing statements, payment receipts, parking passes, and contract documents directly from an intuitive smartphone web interface.',
      icon: Smartphone,
    },
    {
      num: '05',
      title: 'Maintenance Work Order Dispatch',
      desc: 'Tenants log plumbing, HVAC, or electrical issues with photos. Property managers assign tickets to verified technicians with SLA tracking.',
      icon: Wrench,
    },
    {
      num: '06',
      title: 'Occupancy & Net Yield Analytics',
      desc: 'Live financial intelligence displaying building occupancy rates, tenant churn forecasting, collection aging, and net operating income per property.',
      icon: Building2,
    },
  ]

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] font-sans">
      <PageJsonLd path="/projects/property-rental-management-system" />
      {/* ── Sticky Island Header ── */}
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
          <a href="#challenge" className="nav-link">The Challenge</a>
          <a href="#how-it-works" className="nav-link">How It Works</a>
          <a href="#modules" className="nav-link">Architecture</a>
          <a href="#impact" className="nav-link">Impact</a>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link href="/#contact" className="hidden sm:inline-flex btn-pill btn-md text-xs sm:text-sm px-4 sm:px-6 py-2 sm:py-2.5">
            Discuss a project <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 inline-block ml-0.5" />
          </Link>
        </div>
      </header>

      {/* ════════════════════════════════════════════════════════════════════
          01. HERO SECTION
          ════════════════════════════════════════════════════════════════════ */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 border-b border-[var(--border-subtle)] bg-white dark:bg-[var(--bg)]">
        <div className="section-shell relative z-10 max-w-5xl space-y-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-muted)]">
            <Link href="/projects" className="hover:text-[var(--bright-blue)] transition-colors flex items-center gap-1.5">
              <ArrowLeft className="w-3.5 h-3.5" /> Projects
            </Link>
            <span>/</span>
            <span className="text-[var(--bright-blue)]">Property Management</span>
          </div>

          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] text-xs font-mono text-[var(--bright-blue)] font-bold uppercase">
              <span>PROPERTY MANAGEMENT CASE STUDY</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] text-[#1237A6] dark:text-[#4D7CFF]">
              Property Rental &amp; Lease Operations <em className="italic font-normal text-[var(--bright-blue)]">System</em>.
            </h1>

            <p className="text-xl sm:text-2xl font-light text-[var(--text-secondary)]">
              Multi-Building Commercial &amp; Residential Leases, Utility Sub-Meters &amp; Tenant Portals
            </p>
          </div>

          <p className="text-lg text-[var(--text-secondary)] leading-relaxed max-w-3xl">
            A comprehensive property management platform built for commercial building owners, business park operators, and residential complexes. It automates lease escalation tracking, monthly rental billing, utility sub-meter reconciliations, tenant maintenance requests, and building yield analytics.
          </p>

          <div className="flex flex-wrap gap-2.5 text-xs font-mono pt-1">
            <span className="px-3 py-1.5 rounded-full border border-[var(--border-blue)] text-[var(--bright-blue)] bg-[rgba(37,99,255,0.06)] font-semibold">
              Lease Escalation Tracker
            </span>
            <span className="px-3 py-1.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)]">
              Utility Sub-Meter Billing
            </span>
            <span className="px-3 py-1.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)]">
              Tenant Self-Service Portal
            </span>
            <span className="px-3 py-1.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)]">
              Maintenance Work Orders
            </span>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          02. THE CHALLENGE
          ════════════════════════════════════════════════════════════════════ */}
      <section id="challenge" className="py-20 md:py-28 border-b border-[var(--border-subtle)] bg-[#091E68] !text-white" style={{ color: '#ffffff' }}>
        <div className="section-shell max-w-5xl space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow !text-blue-300">THE CHALLENGE</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] !text-white">
              Missed lease renewals and chaotic utility <em className="italic font-normal text-[#4D7CFF]">reconciliations</em>.
            </h2>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed font-normal">
              Managing large commercial and residential buildings with spreadsheets creates constant friction. Rent escalations get overlooked in manual contracts, monthly sub-meter electricity reconciliations lead to tenant disputes, maintenance requests get forgotten, and owners lack clear visibility into net yields.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-3xl bg-white text-slate-900 p-6 sm:p-7 space-y-3 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-sm">
                01
              </div>
              <h3 className="text-xl font-bold !text-[#0A1F66]">Overlooked Rent Escalations</h3>
              <p className="text-sm !text-slate-700 leading-relaxed">
                Contractual 10-15% annual rent escalation clauses get lost in filing cabinets, leaving hundreds of thousands in agreed revenue uncollected each year.
              </p>
            </div>

            <div className="rounded-3xl bg-white text-slate-900 p-6 sm:p-7 space-y-3 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-sm">
                02
              </div>
              <h3 className="text-xl font-bold !text-[#0A1F66]">Utility Sub-Meter Disputes</h3>
              <p className="text-sm !text-slate-700 leading-relaxed">
                Manually recording electricity and water sub-meters and calculating variable utility splits across commercial tenants sparks endless payment delays and arguments.
              </p>
            </div>

            <div className="rounded-3xl bg-white text-slate-900 p-6 sm:p-7 space-y-3 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-sm">
                03
              </div>
              <h3 className="text-xl font-bold !text-[#0A1F66]">Untracked Repair Requests</h3>
              <p className="text-sm !text-slate-700 leading-relaxed">
                Maintenance complaints sent over phone calls or chat apps slip through the cracks, causing property deterioration and disgruntled tenants who withhold rent.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          03. HOW IT WORKS
          ════════════════════════════════════════════════════════════════════ */}
      <section id="how-it-works" className="py-20 md:py-28 border-b border-[var(--border-subtle)] bg-[#F0F5FF] dark:bg-[rgba(37,99,255,0.06)]">
        <div className="section-shell max-w-5xl space-y-14">
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow">LEASING WORKFLOW</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Automated lifecycle from contract signing to utility <em className="italic font-normal text-[var(--bright-blue)]">settlement</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)]">
              From lease onboarding to sub-meter calculations, property operations run on automated schedules.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Digital Lease Setup',
                desc: 'Tenant contracts, deposits, indexation formulas, and renewal terms are digitized into a unified, alert-enabled property ledger.',
              },
              {
                step: '02',
                title: 'Automated Billing Run',
                desc: 'On the 1st of each month, the system generates compliant rent and common-service invoices incorporating active contractual escalations.',
              },
              {
                step: '03',
                title: 'Sub-Meter Re-Billing',
                desc: 'Monthly kilowatt-hour and water cubic meter readings convert automatically into tenant utility charges appended to statements.',
              },
              {
                step: '04',
                title: 'Tenant Self-Service',
                desc: 'Tenants view invoices on mobile devices, initiate digital rent transfers, and file photo-backed repair tickets with live status updates.',
              },
            ].map((st) => (
              <div
                key={st.step}
                className="rounded-3xl border border-slate-200/80 bg-white dark:bg-[var(--surface)] text-slate-900 dark:text-[var(--text-primary)] p-6 space-y-4 shadow-md flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <span className="text-3xl font-mono font-extrabold text-[var(--bright-blue)]">
                    {st.step}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-[var(--text-primary)]">
                    {st.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-[var(--text-secondary)] leading-relaxed">
                    {st.desc}
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 dark:border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-muted)]">
                  Stage {st.step} of 04
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          04. CORE ARCHITECTURE
          ════════════════════════════════════════════════════════════════════ */}
      <section id="modules" className="py-20 md:py-28 border-b border-[var(--border-subtle)] bg-[var(--bg)]">
        <div className="section-shell max-w-5xl space-y-14">
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow">SYSTEM ARCHITECTURE</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Six modules engineered for real estate <em className="italic font-normal text-[var(--bright-blue)]">yield</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)]">
              Engineered with multi-building portfolio management, automated utility math, and real-time maintenance dispatch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((m) => {
              const Icon = m.icon
              return (
                <div
                  key={m.num}
                  className="rounded-3xl border border-[var(--border-subtle)] hover:border-[var(--border-blue)] bg-[var(--surface)] p-6 sm:p-7 space-y-4 shadow-sm flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] text-[var(--bright-blue)] flex items-center justify-center group-hover:bg-[var(--bright-blue)] group-hover:text-white transition-colors">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-mono font-bold text-[var(--text-muted)]">
                        MODULE {m.num}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[var(--text-primary)]">
                      {m.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {m.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--border-subtle)] text-xs font-mono text-[var(--bright-blue)] font-semibold flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Active in Production</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          05. IMPACT
          ════════════════════════════════════════════════════════════════════ */}
      <section id="impact" className="py-20 md:py-28 border-b border-[var(--border-subtle)] bg-[var(--surface)]">
        <div className="section-shell max-w-4xl space-y-8">
          <span className="eyebrow">MEASURABLE IMPACT</span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
            Guaranteed contractual rent capture and 98% on-time <em className="italic font-normal text-[var(--bright-blue)]">collection</em>.
          </h2>
          <p className="text-xl sm:text-2xl font-light text-[var(--text-primary)] leading-relaxed">
            Automated escalation alerts recovered over ETB 4.2M in previously missed contract step-ups across 18 commercial and residential properties. Tenant utility dispute resolution time dropped from 8 days to zero, and on-time rent payment rates climbed to 98.4%.
          </p>
        </div>
      </section>

      {/* ── Next Project Banner ── */}
      <section className="py-14 border-b border-[var(--border-subtle)] bg-[var(--bg)]">
        <div className="section-shell max-w-5xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-xs font-mono text-[var(--bright-blue)] uppercase font-semibold">Next Case Study</span>
            <h3 className="text-2xl font-bold text-[var(--text-primary)]">Steel Operations Management System</h3>
            <p className="text-sm text-[var(--text-secondary)]">Factory scrap intake, furnace melt logs, weighbridge ticketing, and finished bundle dispatch.</p>
          </div>

          <Link
            href="/projects/steel-operations-management-system"
            className="btn-pill btn-primary text-sm font-bold flex items-center gap-2 px-6 py-3"
          >
            <span>View Steel Operations</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 md:py-28 bg-[#0B0F17] text-white text-center relative overflow-hidden">
        <div className="section-shell max-w-3xl space-y-6">
          <span className="eyebrow !text-[var(--bright-blue)] mx-auto">WORK WITH US</span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Simplify your real estate operations and lease management.
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            We build modern property management platforms that safeguard contractual revenues, eliminate tenant utility friction, and provide clear operational control.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link href="/#contact" className="btn-pill btn-primary text-sm px-8 py-3.5 font-bold">
              Discuss Your Property <ArrowUpRight className="w-4 h-4 ml-1 inline-block" />
            </Link>
            <Link href="/projects" className="btn-pill btn-secondary text-sm px-7 py-3.5">
              Explore All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-[var(--border-subtle)] py-12 bg-[var(--surface)] text-[var(--text-secondary)] text-sm">
        <div className="section-shell flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[var(--bright-blue)] text-white font-bold flex items-center justify-center text-xs">
              M
            </div>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              © {new Date().getFullYear()} Mella Software PLC. All rights reserved.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-mono">
            <Link href="/services/business-management-systems" className="hover:text-[var(--bright-blue)] transition-colors">
              Management Systems
            </Link>
            <Link href="/services/custom-software-development" className="hover:text-[var(--bright-blue)] transition-colors">
              Custom Software
            </Link>
            <Link href="/services/system-integration-automation" className="hover:text-[var(--bright-blue)] transition-colors">
              System Integration
            </Link>
            <Link href="/projects" className="text-[var(--bright-blue)] font-semibold transition-colors">
              All Projects
            </Link>
          </div>
        </div>
      </footer>
    </main>
  )
}
