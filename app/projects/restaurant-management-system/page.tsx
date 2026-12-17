'use client'

import React from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  UtensilsCrossed,
  ChefHat,
  Receipt,
  LayoutGrid,
  TrendingDown,
  Clock,
  CheckCircle2,
  DollarSign,
  Coffee,
} from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'
import { PageJsonLd } from '@/components/JsonLd'

export default function RestaurantManagementCaseStudyPage() {
  const modules = [
    {
      num: '01',
      title: 'Interactive Floor & Table Manager',
      desc: 'Visual table layout with live color-coded statuses (Available, Seated, Order Placed, Billed) across dining rooms, terraces, and VIP lounges.',
      icon: LayoutGrid,
    },
    {
      num: '02',
      title: 'Mobile Waiter Tablet Ordering',
      desc: 'Waiters record orders tableside with modifier notes (e.g., meat temperatures, allergies) firing orders directly to the kitchen in seconds.',
      icon: Coffee,
    },
    {
      num: '03',
      title: 'Kitchen Display System (KDS)',
      desc: 'Replaces messy paper tickets with high-visibility color touchscreens in the kitchen and bar, prioritizing orders by elapsed preparation time.',
      icon: ChefHat,
    },
    {
      num: '04',
      title: 'Recipe Ingredient Stock Depletion',
      desc: 'Every dish sold automatically decrements raw ingredients (e.g. beef, olive oil, cheese) from warehouse stock to expose theft and waste.',
      icon: TrendingDown,
    },
    {
      num: '05',
      title: 'Split-Bill & Multi-Pay Settlement',
      desc: 'Supports split billing by seat, item, or equal fractions with cash, cards, and telebirr QR codes, generating official fiscal receipts.',
      icon: Receipt,
    },
    {
      num: '06',
      title: 'Shift Cash & Revenue Balancing',
      desc: 'End-of-shift cash drawer audits, waiter tip distributions, hourly rush turnover reports, and menu gross profit margin tracking.',
      icon: DollarSign,
    },
  ]

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] font-sans">
      <PageJsonLd path="/projects/restaurant-management-system" />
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
            <span className="text-[var(--bright-blue)]">Restaurant POS</span>
          </div>

          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] text-xs font-mono text-[var(--bright-blue)] font-bold uppercase">
              <span>HOSPITALITY OPERATIONS CASE STUDY</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] text-[#1237A6] dark:text-[#4D7CFF]">
              Restaurant POS &amp; Kitchen <em className="italic font-normal text-[var(--bright-blue)]">System</em>.
            </h1>

            <p className="text-xl sm:text-2xl font-light text-[var(--text-secondary)]">
              Point of Sale, Kitchen Display Screens, Recipe Costing &amp; Multi-Branch Control
            </p>
          </div>

          <p className="text-lg text-[var(--text-secondary)] leading-relaxed max-w-3xl">
            A fast, resilient operations suite built for high-volume bistros, restaurants, and lounges. It coordinates waiter orders, kitchen line prep, and inventory consumption in real time. It eliminates handwritten kitchen slips, order mix-ups, and ingredient shrinkage while accelerating table turnover.
          </p>

          <div className="flex flex-wrap gap-2.5 text-xs font-mono pt-1">
            <span className="px-3 py-1.5 rounded-full border border-[var(--border-blue)] text-[var(--bright-blue)] bg-[rgba(37,99,255,0.06)] font-semibold">
              Split-Bill Touch POS
            </span>
            <span className="px-3 py-1.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)]">
              Kitchen Display Terminals (KDS)
            </span>
            <span className="px-3 py-1.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)]">
              Recipe Ingredient Tracking
            </span>
            <span className="px-3 py-1.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)]">
              Offline Mesh Resilience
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
              Kitchen bottlenecks and unmonitored <em className="italic font-normal text-[#4D7CFF]">wastage</em>.
            </h2>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed font-normal">
              During peak dinner hours, communication between the dining floor and the kitchen line breaks down quickly. Paper tickets get misplaced, chefs misinterpret handwritten alterations, tables wait 40+ minutes for entrees, and restaurant managers have no real-time audit of inventory discrepancies or cash drawer shortages.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-3xl bg-white text-slate-900 p-6 sm:p-7 space-y-3 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-sm">
                01
              </div>
              <h3 className="text-xl font-bold !text-[#0A1F66]">Ticket Loss &amp; Delays</h3>
              <p className="text-sm !text-slate-700 leading-relaxed">
                Handwritten order slips get lost on the rail, leading to wrong items prepared, duplicate dishes, and furious guests walking out.
              </p>
            </div>

            <div className="rounded-3xl bg-white text-slate-900 p-6 sm:p-7 space-y-3 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-sm">
                02
              </div>
              <h3 className="text-xl font-bold !text-[#0A1F66]">Severe Ingredient Shrinkage</h3>
              <p className="text-sm !text-slate-700 leading-relaxed">
                Without automated recipe deduction, expensive proteins, dairy, and beverages disappear with no way to isolate theft versus natural kitchen waste.
              </p>
            </div>

            <div className="rounded-3xl bg-white text-slate-900 p-6 sm:p-7 space-y-3 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-sm">
                03
              </div>
              <h3 className="text-xl font-bold !text-[#0A1F66]">Bill-Splitting Paralyzation</h3>
              <p className="text-sm !text-slate-700 leading-relaxed">
                Large groups requesting split checks tie up cashiers for 15 minutes, creating long queues at the counter and delaying subsequent seatings.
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
            <span className="eyebrow">HOSPITALITY WORKFLOW</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Speed from table seating to kitchen <em className="italic font-normal text-[var(--bright-blue)]">dispatch</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)]">
              Orders flow instantaneously between dining areas, kitchen stations, and the accounting register.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Tableside Ordering',
                desc: 'Waiters tap orders on mobile tablets. Drink items route to the bar display while food items dispatch to kitchen screens.',
              },
              {
                step: '02',
                title: 'Kitchen Line Timing',
                desc: 'Cooks view tickets ordered by prep time. Color banners alert chefs when a ticket exceeds target preparation windows.',
              },
              {
                step: '03',
                title: 'Ingredient Depletion',
                desc: 'As courses are marked prepared, the system deducts gram-level ingredients from walk-in inventory automatically.',
              },
              {
                step: '04',
                title: 'Instant Split Settlement',
                desc: 'Guests split payments seamlessly by seat or item via cash, cards, or telebirr QR codes with instant printed receipts.',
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
              Six modules engineered for restaurant <em className="italic font-normal text-[var(--bright-blue)]">velocity</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)]">
              Built with local offline mesh failover so your restaurant never stops taking orders even if internet cuts out.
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
            Faster table turns and eliminated kitchen <em className="italic font-normal text-[var(--bright-blue)]">shrinkage</em>.
          </h2>
          <p className="text-xl sm:text-2xl font-light text-[var(--text-primary)] leading-relaxed">
            By eliminating paper tickets, order preparation times drop by an average of 9 minutes per ticket. Table turnover during dinner rush surges by 24%, ingredient shrinkage falls below 2%, and daily register reconciliations finish accurately in under 10 minutes.
          </p>
        </div>
      </section>

      {/* ── Next Project Banner ── */}
      <section className="py-14 border-b border-[var(--border-subtle)] bg-[var(--bg)]">
        <div className="section-shell max-w-5xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-xs font-mono text-[var(--bright-blue)] uppercase font-semibold">Next Case Study</span>
            <h3 className="text-2xl font-bold text-[var(--text-primary)]">Pharma Distribution System</h3>
            <p className="text-sm text-[var(--text-secondary)]">Wholesale pharmaceutical inventory, batch expiry tracking, and EFDA compliance.</p>
          </div>

          <Link
            href="/projects/pharma-distribution-system"
            className="btn-pill btn-primary text-sm font-bold flex items-center gap-2 px-6 py-3"
          >
            <span>View Pharma System</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 md:py-28 bg-[#0B0F17] text-white text-center relative overflow-hidden">
        <div className="section-shell max-w-3xl space-y-6">
          <span className="eyebrow !text-[var(--bright-blue)] mx-auto">WORK WITH US</span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Upgrade your restaurant or hospitality venue.
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            We build point-of-sale and kitchen automation systems designed specifically for high-speed service, reliable offline operation, and clear inventory costing.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link href="/#contact" className="btn-pill btn-primary text-sm px-8 py-3.5 font-bold">
              Discuss Your Venue <ArrowUpRight className="w-4 h-4 ml-1 inline-block" />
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
