import type { Metadata } from 'next'
import Link from 'next/link'
import { ThemeToggle } from '@/components/ThemeToggle'
import {
  ArrowLeft,
  ArrowUpRight,
  Stethoscope,
  Activity,
  FileText,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Users,
  Building2,
  Pill,
  CreditCard,
  BarChart3,
  Quote,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Clinic Management System — Healthcare EHR Platform | Mella Software',
  description:
    'Helping healthcare providers manage patient records, consultation queues, pharmacy dispensing, and clinic billing in one seamless, confidential workflow.',
  openGraph: {
    title: 'Clinic Management System — Healthcare Platform',
    description:
      'Electronic Health Records, outpatient triage queues, pharmacy stock, and automated billing built for modern clinics.',
    url: 'https://mellasoftware.org/projects/clinic-management-system',
    siteName: 'Mella Software',
    type: 'website',
  },
}

export default function ClinicManagementPage() {
  const modules = [
    {
      num: '01',
      title: 'Patient Registration & Triage',
      desc: 'Instant patient lookup with unique MRN, vital signs logging (BP, SpO2, Pulse, Temp), and dynamic priority queues.',
      icon: Users,
    },
    {
      num: '02',
      title: 'Electronic Health Records (EHR)',
      desc: 'Structured consultation notes, ICD-11 diagnostic coding, past medical history, allergy alerts, and prescription writing.',
      icon: FileText,
    },
    {
      num: '03',
      title: 'Pharmacy & Drug Dispensing',
      desc: 'Real-time stock deduction, batch expiry tracking, prescription fulfillment verification, and unit cost margins.',
      icon: Pill,
    },
    {
      num: '04',
      title: 'Laboratory Order Management',
      desc: 'Direct electronic lab test requisitions, specimen tracking, digital result entry, and physician approval workflow.',
      icon: Activity,
    },
    {
      num: '05',
      title: 'Automated Billing & Insurance',
      desc: 'Unified invoicing across consultations, lab tests, and pharmacy with receipt generation and credit insurer reports.',
      icon: CreditCard,
    },
    {
      num: '06',
      title: 'Executive Healthcare Analytics',
      desc: 'Daily patient volume, practitioner caseloads, bed occupancy rates, revenue breakdown, and inventory audit logs.',
      icon: BarChart3,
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
          <a href="#challenge" className="nav-link">The Challenge</a>
          <a href="#approach" className="nav-link">Our Approach</a>
          <a href="#modules" className="nav-link">What We Built</a>
          <a href="#results" className="nav-link">Results</a>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link href="/#contact" className="btn-pill btn-md text-xs sm:text-sm px-4 sm:px-6 py-2 sm:py-2.5">
            Discuss a project <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </Link>
        </div>
      </header>

      {/* ── Hero Section ── */}
      <section className="relative py-16 sm:py-24 border-b border-[var(--border-subtle)] overflow-hidden">
        <div className="section-shell space-y-8">
          <div className="space-y-4 max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] text-xs font-mono text-[var(--bright-blue)] font-bold">
              <Stethoscope className="w-3.5 h-3.5" />
              <span>HEALTHCARE ERP · CLINICAL OPERATIONS</span>
            </div>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.05] text-[#1237A6] dark:text-[#4D7CFF]">
              Clinic Management <em className="italic font-normal text-[var(--bright-blue)]">System</em>.
            </h1>
            <p className="text-lg sm:text-xl text-[var(--text-secondary)] leading-relaxed max-w-2xl">
              Helping healthcare providers manage electronic health records, outpatient queues, pharmacy dispensing, and clinic billing in one seamless, confidential platform.
            </p>
          </div>
        </div>
      </section>

      {/* ── The Challenge & What Customer Needed ── */}
      <section id="challenge" className="py-20 md:py-28 border-b border-[var(--border-subtle)] bg-[var(--surface)]">
        <div className="section-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="eyebrow">The Challenge</span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
                Disjointed records slowing down <em className="italic font-normal text-[var(--bright-blue)]">care</em>.
              </h2>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                Before implementing Mella&apos;s system, outpatient departments relied on physical paper files and manual ledger books. High daily patient volume created significant friction across the care continuum.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="p-6 sm:p-8 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg)] space-y-4">
                <h3 className="text-xl font-bold text-[var(--text-primary)]">Key Operational Bottlenecks:</h3>
                <ul className="space-y-3 text-sm sm:text-base text-[var(--text-secondary)]">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-2 shrink-0" />
                    <span><strong>Lengthy Record Retrieval:</strong> Physical paper files took up to 25 minutes to locate, causing long waiting queues at the triage and consultation rooms.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-2 shrink-0" />
                    <span><strong>Unsynchronized Pharmacy &amp; Billing:</strong> Medication prescribed in consultation rooms had to be manually re-entered at the cashier, resulting in billing mismatches and inventory leakage.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-2 shrink-0" />
                    <span><strong>Disconnected Laboratory Handoffs:</strong> Doctors had to wait for hand-delivered paper lab slips, delaying urgent clinical decisions.</span>
                  </li>
                </ul>
              </div>

              <div className="p-6 sm:p-8 rounded-3xl border border-[var(--border-blue)] bg-[rgba(37,99,255,0.03)] space-y-3">
                <h4 className="text-lg font-bold text-[var(--text-primary)]">What the Customer Needed:</h4>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  A centralized, HIPAA-aligned healthcare platform that doctors, triage nurses, lab technicians, and cashiers could use simultaneously without training friction or complex hardware.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── How Mella Approached It ── */}
      <section id="approach" className="py-20 md:py-28 border-b border-[var(--border-subtle)]">
        <div className="section-shell space-y-12">
          <div className="max-w-3xl space-y-3">
            <span className="eyebrow">How Mella Approached It</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Clinical workflows built around <em className="italic font-normal text-[var(--bright-blue)]">practice</em>.
            </h2>
            <p className="text-base text-[var(--text-secondary)]">
              We spent time shadowing physicians, triage staff, and pharmacists to build software that respects clinical urgency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 sm:p-8 rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface)] space-y-4">
              <div className="w-10 h-10 rounded-xl bg-[rgba(37,99,255,0.1)] border border-[var(--border-blue)] flex items-center justify-center text-[var(--bright-blue)] font-bold font-mono">
                01
              </div>
              <h3 className="text-xl font-bold text-[var(--text-primary)]">Sub-Second Patient Lookup</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Designed a lightning-fast indexing system supporting patient search by phone number, National ID, or Medical Record Number (MRN) with instant allergy flags.
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface)] space-y-4">
              <div className="w-10 h-10 rounded-xl bg-[rgba(37,99,255,0.1)] border border-[var(--border-blue)] flex items-center justify-center text-[var(--bright-blue)] font-bold font-mono">
                02
              </div>
              <h3 className="text-xl font-bold text-[var(--text-primary)]">Unified Cross-Department Bus</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                When a doctor prescribes a drug or orders a panel, the pharmacy and lab receive instant notifications with pre-calculated billing line items.
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface)] space-y-4">
              <div className="w-10 h-10 rounded-xl bg-[rgba(37,99,255,0.1)] border border-[var(--border-blue)] flex items-center justify-center text-[var(--bright-blue)] font-bold font-mono">
                03
              </div>
              <h3 className="text-xl font-bold text-[var(--text-primary)]">Hands-on Staff Training</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Every department received dedicated, interactive shift training with cheat sheets, ensuring 100% staff adoption within 48 hours of go-live.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── What We Built (6 Core Modules) ── */}
      <section id="modules" className="py-20 md:py-28 border-b border-[var(--border-subtle)] bg-[var(--surface)]">
        <div className="section-shell space-y-12">
          <div className="max-w-3xl space-y-3">
            <span className="eyebrow">What We Built</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              An integrated platform powering <em className="italic font-normal text-[var(--bright-blue)]">care</em>.
            </h2>
            <p className="text-base text-[var(--text-secondary)]">
              Six dedicated modules covering patient arrival to pharmacy dispatch and executive oversight.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((m) => {
              const Icon = m.icon
              return (
                <div
                  key={m.num}
                  className="p-6 sm:p-7 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg)] hover:border-[var(--border-blue)] transition-all duration-300 group space-y-4 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[var(--bright-blue)] px-2.5 py-1 rounded bg-[rgba(37,99,255,0.08)]">
                      MODULE {m.num}
                    </span>
                    <Icon className="w-5 h-5 text-[var(--bright-blue)] group-hover:scale-110 transition-transform" />
                  </div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">{m.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{m.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Results & Customer Feedback ── */}
      <section id="results" className="py-20 md:py-28 border-b border-[var(--border-subtle)]">
        <div className="section-shell space-y-16">
          <div className="max-w-3xl space-y-3">
            <span className="eyebrow">Results &amp; Impact</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Measurable operational gains from week <em className="italic font-normal text-[var(--bright-blue)]">one</em>.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-7 rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface)] space-y-2 text-center">
              <span className="text-4xl sm:text-5xl font-extrabold text-[var(--bright-blue)] font-mono block">-42%</span>
              <h3 className="text-base font-bold text-[var(--text-primary)]">Patient Wait Time</h3>
              <p className="text-xs text-[var(--text-secondary)]">Average waiting duration reduced from 45 mins to under 18 mins.</p>
            </div>

            <div className="p-7 rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface)] space-y-2 text-center">
              <span className="text-4xl sm:text-5xl font-extrabold text-emerald-500 font-mono block">0</span>
              <h3 className="text-base font-bold text-[var(--text-primary)]">Lost Patient Files</h3>
              <p className="text-xs text-[var(--text-secondary)]">Zero misplaced records with secure digital history accessible instantly.</p>
            </div>

            <div className="p-7 rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface)] space-y-2 text-center">
              <span className="text-4xl sm:text-5xl font-extrabold text-[var(--bright-blue)] font-mono block">100%</span>
              <h3 className="text-base font-bold text-[var(--text-primary)]">Billing Accuracy</h3>
              <p className="text-xs text-[var(--text-secondary)]">Complete synchronization between consultations, tests, and cashier.</p>
            </div>
          </div>

          {/* Featured Client Video Testimonial */}
          <div className="rounded-3xl border border-[var(--border-blue)] bg-[var(--surface)] overflow-hidden shadow-lg max-w-4xl mx-auto">
            <div className="p-6 sm:p-8 border-b border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--bright-blue)]">
                  Client Video Testimonial
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)] mt-1">
                  Hear directly from our clinic <em className="italic font-normal text-[var(--bright-blue)]">partner</em>.
                </h3>
              </div>
              <a
                href="https://youtu.be/kHC7ZxRaT8E"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[var(--bright-blue)] hover:underline shrink-0"
              >
                Watch on YouTube <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src="https://www.youtube.com/embed/kHC7ZxRaT8E"
                title="Clinic Management System Client Testimonial"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
                className="w-full h-full border-0"
              />
            </div>
          </div>

          {/* Testimonial Quote */}
          <div className="p-8 sm:p-10 rounded-3xl border border-[var(--border-blue)] bg-[rgba(37,99,255,0.04)] space-y-6 max-w-4xl mx-auto">
            <Quote className="w-10 h-10 text-[var(--bright-blue)] opacity-30" />
            <blockquote className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)] leading-relaxed italic">
              &ldquo;Our clinic moved from disorganized paper files to a fast electronic health record system without disrupting patient consultations. Staff training was thorough, and support has been dependable.&rdquo;
            </blockquote>
            <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-6">
              <div>
                <div className="font-bold text-[var(--text-primary)]">Dr. Selamawit Bekele</div>
                <div className="text-xs text-[var(--text-secondary)] font-mono">Medical Director · Bethel Specialized Clinic</div>
              </div>
              <span className="text-xs font-mono text-emerald-500 font-bold px-3 py-1 rounded-full bg-emerald-500/10">
                Verified Client
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-20 bg-[#0B0F17] text-white">
        <div className="section-shell max-w-4xl text-center space-y-6">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Ready to modernize your healthcare operations?
          </h2>
          <p className="text-base text-slate-300 max-w-xl mx-auto">
            Let&apos;s discuss how a custom clinical management system can streamline your records, triage, and pharmacy.
          </p>
          <div className="pt-2">
            <Link href="/#contact" className="btn-primary btn-lg text-sm font-bold inline-flex items-center gap-2">
              Discuss your clinic&apos;s needs <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
