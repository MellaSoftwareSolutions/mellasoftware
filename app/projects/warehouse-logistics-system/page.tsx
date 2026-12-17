'use client'

import React from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  LayoutGrid,
  ScanLine,
  ArrowLeftRight,
  Layers,
  Truck,
  ClipboardCheck,
  CheckCircle2,
} from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'
import { PageJsonLd } from '@/components/JsonLd'

export default function WarehouseLogisticsCaseStudyPage() {
  const modules = [
    {
      num: '01',
      title: '3D Bin & Aisle Location Matrix',
      desc: 'Visual rack hierarchy mapping specific warehouse zones, aisles, levels, and bins, ensuring every pallet has an exact system coordinate.',
      icon: LayoutGrid,
    },
    {
      num: '02',
      title: 'Mobile Barcode Scanner Dispatch',
      desc: 'Empowers forklift operators with handheld scanners that validate picked items in real time, preventing incorrect pallet dispatches.',
      icon: ScanLine,
    },
    {
      num: '03',
      title: 'Cross-Docking Transshipment Hub',
      desc: 'Routes high-priority incoming freight directly to outbound delivery trucks without racking, cutting dock handling time by 70%.',
      icon: ArrowLeftRight,
    },
    {
      num: '04',
      title: '3PL Multi-Tenant Client Ledger',
      desc: 'Segregates third-party client inventories, automatically calculating volumetric storage fees, handling charges, and demurrage penalties.',
      icon: Layers,
    },
    {
      num: '05',
      title: 'Fleet Waybill & Route Telematics',
      desc: 'Generates digital freight manifests, tracks vehicle turnarounds, and captures electronic proof-of-delivery signatures on arrival.',
      icon: Truck,
    },
    {
      num: '06',
      title: 'Cycle Count & Discrepancy Audits',
      desc: 'Enables continuous cycle counting without shutting down warehouse operations, immediately flagging phantom stock and misplaced items.',
      icon: ClipboardCheck,
    },
  ]

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] font-sans">
      <PageJsonLd path="/projects/warehouse-logistics-system" />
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
            <span className="text-[var(--bright-blue)]">Warehouse Logistics</span>
          </div>

          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] text-xs font-mono text-[var(--bright-blue)] font-bold uppercase">
              <span>WAREHOUSE LOGISTICS CASE STUDY</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] text-[#1237A6] dark:text-[#4D7CFF]">
              Warehouse Storage &amp; Fleet Logistics <em className="italic font-normal text-[var(--bright-blue)]">System</em>.
            </h1>

            <p className="text-xl sm:text-2xl font-light text-[var(--text-secondary)]">
              Multi-Tier Rack Bin Mapping, Barcode Dispatch, Cross-Docking &amp; 3PL Customer Billing
            </p>
          </div>

          <p className="text-lg text-[var(--text-secondary)] leading-relaxed max-w-3xl">
            An enterprise warehouse management and freight logistics platform designed for multi-facility distribution hubs, bulk storage terminals, and 3PL freight forwarders. It optimizes 3D bin/rack allocation, guides barcode-directed picking routes, manages cross-dock transshipments, and tracks line-haul fleet deliveries with digital proof of custody.
          </p>

          <div className="flex flex-wrap gap-2.5 text-xs font-mono pt-1">
            <span className="px-3 py-1.5 rounded-full border border-[var(--border-blue)] text-[var(--bright-blue)] bg-[rgba(37,99,255,0.06)] font-semibold">
              3D Bin Location Matrix
            </span>
            <span className="px-3 py-1.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)]">
              Barcode Scanner Dispatch
            </span>
            <span className="px-3 py-1.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)]">
              Cross-Docking Transshipment
            </span>
            <span className="px-3 py-1.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)]">
              Digital Fleet Waybills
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
              Disorganized storage and lost transit <em className="italic font-normal text-[#4D7CFF]">visibility</em>.
            </h2>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed font-normal">
              As warehousing facilities scale across thousands of square meters, paper spreadsheets lead to chaotic placement, lost pallets, and agonizingly slow truck loading times. Meanwhile, transport coordinators struggle with misplaced physical waybills and untracked freight delivery statuses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-3xl bg-white text-slate-900 p-6 sm:p-7 space-y-3 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-sm">
                01
              </div>
              <h3 className="text-xl font-bold !text-[#0A1F66]">Lost Pallets &amp; Dead Space</h3>
              <p className="text-sm !text-slate-700 leading-relaxed">
                Forklift drivers drop pallets wherever space is open without logging aisle and bin coordinates, creating phantom stock and stranded warehouse capacity.
              </p>
            </div>

            <div className="rounded-3xl bg-white text-slate-900 p-6 sm:p-7 space-y-3 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-sm">
                02
              </div>
              <h3 className="text-xl font-bold !text-[#0A1F66]">Wasted Travel Picking Paths</h3>
              <p className="text-sm !text-slate-700 leading-relaxed">
                Pickers traverse warehouse aisles back and forth multiple times per order without algorithmic route grouping, causing loading dock congestion.
              </p>
            </div>

            <div className="rounded-3xl bg-white text-slate-900 p-6 sm:p-7 space-y-3 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-sm">
                03
              </div>
              <h3 className="text-xl font-bold !text-[#0A1F66]">Unverified Delivery Signoffs</h3>
              <p className="text-sm !text-slate-700 leading-relaxed">
                Drivers deliver cargo using paper consignment sheets that get stained or lost, creating multi-week disputes over missing goods and invoice payment delays.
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
            <span className="eyebrow">LOGISTICS WORKFLOW</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              High-velocity movement from dock door to <em className="italic font-normal text-[var(--bright-blue)]">destination</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)]">
              Digital coordination ensures every parcel and pallet is scanned, routed, and verified without paperwork bottlenecks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Dock Intake & Putaway',
                desc: 'Inbound trailers are scanned at receiving. The system dynamically assigns exact aisle and shelf bin coordinates based on weight and turnover velocity.',
              },
              {
                step: '02',
                title: 'Wave Route Optimization',
                desc: 'Orders are batched into picking waves. Forklift drivers follow the shortest algorithmic path, scanning barcodes at each rack stop.',
              },
              {
                step: '03',
                title: 'Cross-Dock Transshipment',
                desc: 'Direct-transfer cargo bypasses warehouse racking, moving immediately from inbound bays to outbound vehicle staging lanes.',
              },
              {
                step: '04',
                title: 'Digital Waybill & Signoff',
                desc: 'Drivers complete deliveries with digital glass signatures and GPS confirmation, automatically releasing billing invoices to client accounts.',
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
              Six modules engineered for logistics <em className="italic font-normal text-[var(--bright-blue)]">throughput</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)]">
              Equipped with wireless barcode scanning, weighbridge sensor connectivity, and multi-hub synchronization.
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
            Faster truck turnaround and 99.8% inventory <em className="italic font-normal text-[var(--bright-blue)]">accuracy</em>.
          </h2>
          <p className="text-xl sm:text-2xl font-light text-[var(--text-primary)] leading-relaxed">
            Optimized forklift travel routing reduced order picking times by 42%. Loading dock dwell times dropped from 3.5 hours down to 45 minutes per truck, and real-time barcode bin verification lifted overall inventory accuracy to 99.8% across three logistics hubs.
          </p>
        </div>
      </section>

      {/* ── Next Project Banner ── */}
      <section className="py-14 border-b border-[var(--border-subtle)] bg-[var(--bg)]">
        <div className="section-shell max-w-5xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-xs font-mono text-[var(--bright-blue)] uppercase font-semibold">Next Case Study</span>
            <h3 className="text-2xl font-bold text-[var(--text-primary)]">Building Materials Wholesale &amp; Trading System</h3>
            <p className="text-sm text-[var(--text-secondary)]">Bulk hardware, rebar and cement trading, contractor credit terms, and multi-yard stock.</p>
          </div>

          <Link
            href="/projects/building-materials-trading-system"
            className="btn-pill btn-primary text-sm font-bold flex items-center gap-2 px-6 py-3"
          >
            <span>View Trading System</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 md:py-28 bg-[#0B0F17] text-white text-center relative overflow-hidden">
        <div className="section-shell max-w-3xl space-y-6">
          <span className="eyebrow !text-[var(--bright-blue)] mx-auto">WORK WITH US</span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Scale your warehouse operations and logistics fleet.
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            We engineer enterprise warehouse management systems and freight tracking portals that eliminate paperwork, minimize dock congestion, and safeguard inventory accuracy.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link href="/#contact" className="btn-pill btn-primary text-sm px-8 py-3.5 font-bold">
              Discuss Your Logistics <ArrowUpRight className="w-4 h-4 ml-1 inline-block" />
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
