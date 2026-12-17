'use client'

import React from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  Lock,
  DollarSign,
  FileCheck,
  Users,
  AlertCircle,
  ExternalLink,
  Layers,
  Sparkles,
  Scale,
} from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'
import { PageJsonLd } from '@/components/JsonLd'

export default function AdVouchCaseStudyPage() {
  const modules = [
    {
      num: '01',
      title: 'Milestone Escrow Vaults',
      desc: 'Smart fund reservation where advertiser budget is locked securely before creators produce deliverables, guaranteeing payment certainty.',
      icon: Lock,
    },
    {
      num: '02',
      title: 'Creator Verification & Identity',
      desc: 'Comprehensive KYC onboarding verifying phone numbers, channel ownership, social engagement metrics, and payment routing.',
      icon: Users,
    },
    {
      num: '03',
      title: 'Deliverable Inspection Portal',
      desc: 'In-app media review workspace where drafts, video cuts, and analytics screenshots are submitted, reviewed, and approved.',
      icon: FileCheck,
    },
    {
      num: '04',
      title: 'Automated Payout Disbursal',
      desc: 'Instant release of funds to verified bank accounts or telebirr wallets immediately upon advertiser sign-off or milestone timer.',
      icon: DollarSign,
    },
    {
      num: '05',
      title: 'Dispute Resolution Protocol',
      desc: 'Structured arbitration mechanism with evidence submission, milestone revisions, and partial release terms for conflicting parties.',
      icon: Scale,
    },
    {
      num: '06',
      title: 'Campaign Financial Ledger',
      desc: 'Full tax invoicing with 15% VAT calculation, withholding certificates, agency commission splits, and exportable statements.',
      icon: Layers,
    },
  ]

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] font-sans">
      <PageJsonLd path="/projects/advouch" />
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
            <span className="text-[var(--bright-blue)]">AdVouch</span>
          </div>

          <div className="space-y-4 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <div className="w-14 h-14 rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[#092329] shadow-sm shrink-0">
                <img src="/images/projects/advouch-logo.jpg" alt="AdVouch Logo" className="w-full h-full object-cover" />
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(37,99,255,0.12)] border border-[var(--border-blue)] text-xs font-mono text-[var(--bright-blue)] font-bold uppercase">
                <span>IN-HOUSE PROJECT</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(37,99,255,0.06)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-secondary)] font-bold uppercase">
                <span>DIGITAL PRODUCT CASE STUDY</span>
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] text-[#1237A6] dark:text-[#4D7CFF]">
              AdVouch Campaign Escrow <em className="italic font-normal text-[var(--bright-blue)]">Platform</em>.
            </h1>

            <p className="text-xl sm:text-2xl font-light text-[var(--text-secondary)]">
              Trust-Engineered Milestone Escrow for Digital Marketing &amp; Creators
            </p>
          </div>

          <p className="text-lg text-[var(--text-secondary)] leading-relaxed max-w-3xl">
            AdVouch is an escrow transaction engine designed to eliminate trust deficits in the creator marketing ecosystem. By holding project budgets in dedicated milestone vaults, advertisers only pay for verified performance, and content creators are guaranteed prompt payout without payment delays or contract defaults.
          </p>

          <div className="flex flex-wrap gap-2.5 text-xs font-mono pt-1">
            <span className="px-3 py-1.5 rounded-full border border-[var(--border-blue)] text-[var(--bright-blue)] bg-[rgba(37,99,255,0.06)] font-semibold">
              Escrow Architecture
            </span>
            <span className="px-3 py-1.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)]">
              Milestone Governance
            </span>
            <span className="px-3 py-1.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)]">
              telebirr &amp; Bank Settlement
            </span>
            <span className="px-3 py-1.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)]">
              Multi-Party Dispute Arbiter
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
              Trust deficits in influencer <em className="italic font-normal text-[#4D7CFF]">contracts</em>.
            </h2>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed font-normal">
              Digital marketing partnerships between brands and content creators frequently stall due to mutual financial uncertainty. Brands fear paying upfront without guarantee of quality deliverables, while creators fear delivering polished work only to experience ghosting, late payments, or arbitrary scope revisions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-3xl bg-white text-slate-900 p-6 sm:p-7 space-y-3 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-sm">
                01
              </div>
              <h3 className="text-xl font-bold !text-[#0A1F66]">Unsecured Creator Risk</h3>
              <p className="text-sm !text-slate-700 leading-relaxed">
                Creators commit production costs, talent time, and scriptwriting upfront with zero legal or financial guarantee of prompt compensation.
              </p>
            </div>

            <div className="rounded-3xl bg-white text-slate-900 p-6 sm:p-7 space-y-3 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-sm">
                02
              </div>
              <h3 className="text-xl font-bold !text-[#0A1F66]">Brand Delivery Risk</h3>
              <p className="text-sm !text-slate-700 leading-relaxed">
                Brands paying advance retainers have limited leverage if videos are posted late, content violates brand guidelines, or campaigns fail to run.
              </p>
            </div>

            <div className="rounded-3xl bg-white text-slate-900 p-6 sm:p-7 space-y-3 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-sm">
                03
              </div>
              <h3 className="text-xl font-bold !text-[#0A1F66]">No Objective Arbiter</h3>
              <p className="text-sm !text-slate-700 leading-relaxed">
                When disagreements arise over subjective edits or publication timing, informal chats devolve into acrimonious public disputes without structured resolution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          03. HOW IT WORKS (4-Stage Workflow)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="how-it-works" className="py-20 md:py-28 border-b border-[var(--border-subtle)] bg-[#F0F5FF] dark:bg-[rgba(37,99,255,0.06)]">
        <div className="section-shell max-w-5xl space-y-14">
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow">THE ESCROW WORKFLOW</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Milestone protection from brief to <em className="italic font-normal text-[var(--bright-blue)]">payout</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)]">
              AdVouch structures every sponsorship engagement into verifiable milestones with automated fund handling.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Brief & Vault Funding',
                desc: 'Brand drafts campaign deliverables and deposits 100% of agreed budget into an encrypted AdVouch escrow vault.',
              },
              {
                step: '02',
                title: 'Draft & Inspection',
                desc: 'Creator confirms reserved funds and uploads content cuts or script drafts to the inspection portal for brand approval.',
              },
              {
                step: '03',
                title: 'Publish & Verification',
                desc: 'Once approved, content goes live on social channels. The system verifies live URLs and reach parameters automatically.',
              },
              {
                step: '04',
                title: 'Instant Disbursal',
                desc: 'Milestone escrow triggers immediate payout to the creator’s bank account or telebirr wallet with full tax records.',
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
                  Step {st.step} of 04
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          04. SYSTEM ARCHITECTURE (6 Modules)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="modules" className="py-20 md:py-28 border-b border-[var(--border-subtle)] bg-[var(--bg)]">
        <div className="section-shell max-w-5xl space-y-14">
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow">SYSTEM ARCHITECTURE</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Six core modules powering the <em className="italic font-normal text-[var(--bright-blue)]">platform</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)]">
              Engineered with zero technical shortcuts to meet financial institution compliance and consumer-grade speed.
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
            Eliminating transaction friction across <em className="italic font-normal text-[var(--bright-blue)]">campaigns</em>.
          </h2>
          <p className="text-xl sm:text-2xl font-light text-[var(--text-primary)] leading-relaxed">
            AdVouch provides advertisers and digital creators with absolute financial certainty. By making payment contingent solely on verified milestone completion, contract defaults fall to zero, payment disputes resolve within 24 hours, and campaign turnaround accelerates by over 40%.
          </p>
        </div>
      </section>

      {/* ── Next Project Banner ── */}
      <section className="py-14 border-b border-[var(--border-subtle)] bg-[var(--bg)]">
        <div className="section-shell max-w-5xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-xs font-mono text-[var(--bright-blue)] uppercase font-semibold">Next Case Study</span>
            <h3 className="text-2xl font-bold text-[var(--text-primary)]">Mizan Net Jurisprudence Engine</h3>
            <p className="text-sm text-[var(--text-secondary)]">Searchable precedent catalog for Ethiopian Supreme Court Cassation rulings.</p>
          </div>

          <Link
            href="/projects/mizan-net"
            className="btn-pill btn-primary text-sm font-bold flex items-center gap-2 px-6 py-3"
          >
            <span>View Mizan Net</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 md:py-28 bg-[#0B0F17] text-white text-center relative overflow-hidden">
        <div className="section-shell max-w-3xl space-y-6">
          <span className="eyebrow !text-[var(--bright-blue)] mx-auto">WORK WITH US</span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Have a digital product idea?
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            From financial escrow platforms to complex multi-sided marketplaces, we engineer scalable digital products that solve real trust and transaction challenges.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link href="/#contact" className="btn-pill btn-primary text-sm px-8 py-3.5 font-bold">
              Discuss Your Product <ArrowUpRight className="w-4 h-4 ml-1 inline-block" />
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
