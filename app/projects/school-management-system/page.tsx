'use client'

import React from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Users,
  CreditCard,
  FileSpreadsheet,
  Calendar,
  MessageSquare,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Award,
} from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'
import { PageJsonLd } from '@/components/JsonLd'

export default function SchoolManagementCaseStudyPage() {
  const modules = [
    {
      num: '01',
      title: 'Student Information & Admissions',
      desc: 'Centralized student dossiers, guardian contacts, medical alerts, emergency details, and automated grade promotion tracks.',
      icon: Users,
    },
    {
      num: '02',
      title: 'Tuition & Fee Collection Engine',
      desc: 'Automates monthly tuition invoices, late-fee penalties, transport/lunch subscriptions, and reconciles bank/telebirr payments directly.',
      icon: CreditCard,
    },
    {
      num: '03',
      title: 'Academic Gradebook & Transcripts',
      desc: 'Teacher grading portal generating standardized term report cards with weighted averages, teacher remarks, and GPA calculations.',
      icon: FileSpreadsheet,
    },
    {
      num: '04',
      title: 'Timetable & Room Scheduler',
      desc: 'Conflict-free scheduling for subject periods, lab facilities, sports fields, and teacher workload allocations.',
      icon: Calendar,
    },
    {
      num: '05',
      title: 'Parent Portal & SMS Broadcasts',
      desc: 'Real-time parent access to attendance records, disciplinary notes, upcoming tests, and automated SMS alerts for unexcused absences.',
      icon: MessageSquare,
    },
    {
      num: '06',
      title: 'Executive School Analytics',
      desc: 'Institution-wide reporting on tuition collection rates, student-to-teacher ratios, grade distributions, and retention trends.',
      icon: Award,
    },
  ]

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] font-sans">
      <PageJsonLd path="/projects/school-management-system" />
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
            <span className="text-[var(--bright-blue)]">School Management</span>
          </div>

          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] text-xs font-mono text-[var(--bright-blue)] font-bold uppercase">
              <span>EDUCATION MANAGEMENT CASE STUDY</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] text-[#1237A6] dark:text-[#4D7CFF]">
              School Academic &amp; Financial <em className="italic font-normal text-[var(--bright-blue)]">System</em>.
            </h1>

            <p className="text-xl sm:text-2xl font-light text-[var(--text-secondary)]">
              Integrated Campus ERP for Student Records, Tuition Billing &amp; Academics
            </p>
          </div>

          <p className="text-lg text-[var(--text-secondary)] leading-relaxed max-w-3xl">
            A unified educational administration system engineered for private primary and secondary academies. It replaces chaotic paper ledger cards, long banking lines for fee payments, and manual report card compilation with an integrated digital workflow accessible by administrators, teachers, and parents.
          </p>

          <div className="flex flex-wrap gap-2.5 text-xs font-mono pt-1">
            <span className="px-3 py-1.5 rounded-full border border-[var(--border-blue)] text-[var(--bright-blue)] bg-[rgba(37,99,255,0.06)] font-semibold">
              K-12 Academy ERP
            </span>
            <span className="px-3 py-1.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)]">
              Automated Tuition Billing
            </span>
            <span className="px-3 py-1.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)]">
              Bilingual Report Cards (EN / አማርኛ)
            </span>
            <span className="px-3 py-1.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)]">
              SMS Absence Notifications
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
              Paper records and tuition <em className="italic font-normal text-[#4D7CFF]">delays</em>.
            </h2>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed font-normal">
              Managing 1,500+ students across multiple grade levels without centralized software leads to severe administrative bottlenecks. Finance staff spend weeks manually checking paper bank deposit slips, teachers spend late nights hand-calculating weighted averages, and parents receive critical performance alerts too late.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-3xl bg-white text-slate-900 p-6 sm:p-7 space-y-3 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-sm">
                01
              </div>
              <h3 className="text-xl font-bold !text-[#0A1F66]">Uncollected Tuition Arrears</h3>
              <p className="text-sm !text-slate-700 leading-relaxed">
                Parents paying via differing banks with paper receipts caused accounting discrepancies, leading to significant unpaid fees going unnoticed until end-of-term exams.
              </p>
            </div>

            <div className="rounded-3xl bg-white text-slate-900 p-6 sm:p-7 space-y-3 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-sm">
                02
              </div>
              <h3 className="text-xl font-bold !text-[#0A1F66]">Exhausting Report Card Prep</h3>
              <p className="text-sm !text-slate-700 leading-relaxed">
                Teachers spent over 40 hours per term calculating continuous assessments, subject ranks, and GPA curves by hand on paper master sheets.
              </p>
            </div>

            <div className="rounded-3xl bg-white text-slate-900 p-6 sm:p-7 space-y-3 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-sm">
                03
              </div>
              <h3 className="text-xl font-bold !text-[#0A1F66]">Communication Gaps</h3>
              <p className="text-sm !text-slate-700 leading-relaxed">
                Attendance logs remained in classroom paper binders. Parents rarely knew their child had missed morning classes until weeks later.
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
            <span className="eyebrow">ACADEMIC WORKFLOW</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Connected operations from registration to <em className="italic font-normal text-[var(--bright-blue)]">graduation</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)]">
              The school management system synchronizes every step of campus operations into a secure unified database.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Enrollment & Roster',
                desc: 'Students are registered with digital records and allocated to homerooms and subject sections with zero duplicate entries.',
              },
              {
                step: '02',
                title: 'Daily Attendance & SMS',
                desc: 'Teachers log attendance in under 2 minutes on classroom tablets. Absentee parents receive immediate automated SMS notifications.',
              },
              {
                step: '03',
                title: 'Bank & Mobile Payments',
                desc: 'Monthly tuition is invoiced automatically. Direct integration with telebirr and banking reconciles fee payments in real time.',
              },
              {
                step: '04',
                title: 'Instant Transcript Release',
                desc: 'Assessment scores compute automatically into Ministry-compliant report cards with one-click PDF generation and parent portal viewing.',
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
              Six modules managing the entire <em className="italic font-normal text-[var(--bright-blue)]">academy</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)]">
              Tailored for school administrators, teachers, accountants, and family guardians.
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
            Restoring hours to teaching and financial <em className="italic font-normal text-[var(--bright-blue)]">health</em>.
          </h2>
          <p className="text-xl sm:text-2xl font-light text-[var(--text-primary)] leading-relaxed">
            With automated tuition billing and telebirr reconciliation, unpaid fee balances drop by over 85%, eliminating financial uncertainty before term finals. Teachers recover more than 35 hours per term previously wasted on grading arithmetic, and parents praise the immediate visibility into student progress.
          </p>
        </div>
      </section>

      {/* ── Next Project Banner ── */}
      <section className="py-14 border-b border-[var(--border-subtle)] bg-[var(--bg)]">
        <div className="section-shell max-w-5xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-xs font-mono text-[var(--bright-blue)] uppercase font-semibold">Next Case Study</span>
            <h3 className="text-2xl font-bold text-[var(--text-primary)]">Restaurant POS &amp; Kitchen System</h3>
            <p className="text-sm text-[var(--text-secondary)]">Table billing, kitchen display terminals, and ingredient recipe costing.</p>
          </div>

          <Link
            href="/projects/restaurant-management-system"
            className="btn-pill btn-primary text-sm font-bold flex items-center gap-2 px-6 py-3"
          >
            <span>View Restaurant System</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 md:py-28 bg-[#0B0F17] text-white text-center relative overflow-hidden">
        <div className="section-shell max-w-3xl space-y-6">
          <span className="eyebrow !text-[var(--bright-blue)] mx-auto">WORK WITH US</span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Modernize your school or institution.
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            We build educational management systems that simplify administrative work, automate fee collections, and strengthen parent-teacher collaboration.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link href="/#contact" className="btn-pill btn-primary text-sm px-8 py-3.5 font-bold">
              Discuss Your Campus <ArrowUpRight className="w-4 h-4 ml-1 inline-block" />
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
