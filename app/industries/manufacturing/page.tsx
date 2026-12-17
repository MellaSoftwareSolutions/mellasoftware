'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { ThemeToggle } from '@/components/ThemeToggle'
import { submitContactForm } from '@/lib/contact'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Mail,
  Phone,
  MapPin,
  Menu,
  X,
  Factory,
  Cpu,
  Layers,
  Workflow,
  ShieldCheck,
  Scale,
  Truck,
  Activity,
  FileText,
  Clock,
  Gauge,
  ArrowLeft,
} from 'lucide-react'
import { PageJsonLd } from '@/components/JsonLd'

export default function ManufacturingIndustryPage() {
  const [activeDropdown, setActiveDropdown] = useState<'solutions' | 'industries' | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState<'solutions' | 'industries' | null>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [contactSubmitted, setContactSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    message: '',
  })

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null)
        setMobileMenuOpen(false)
      }
    }
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (!target.closest('.site-header') && !target.closest('.mobile-nav-drawer')) {
        setActiveDropdown(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    document.addEventListener('click', handleClickOutside)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('click', handleClickOutside)
    }
  }, [])

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.contact.trim() || isSubmitting) return
    setIsSubmitting(true)
    setSubmitError(null)
    const result = await submitContactForm({
      name: formData.name,
      contact: formData.contact,
      message: formData.message,
      source: 'Industries - Manufacturing',
    })
    setIsSubmitting(false)
    if (result.ok) {
      setContactSubmitted(true)
    } else {
      setSubmitError(result.error || 'Could not send inquiry. Please email contact_us@mellasoftware.org directly.')
    }
  }

  return (
    <main id="top" className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] transition-colors duration-300 relative selection:bg-[#2563FF] selection:text-white">
      <PageJsonLd path="/industries/manufacturing" />
      {/* ── Sticky Island Header ── */}
      <header className="site-header">
        <div className="flex items-center gap-2.5 sm:gap-4">
          <Link href="/" className="brand-logo">
            <img src="/blue icon.svg" alt="Mella Emblem" className="brand-icon" />
            <span>Mella<span className="text-[#2563FF]">.</span></span>
          </Link>
          <Link
            href="/industries"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 rounded-full bg-[rgba(37,99,255,0.08)] hover:bg-[rgba(37,99,255,0.16)] border border-[var(--border-blue)] text-[var(--bright-blue)] font-bold text-xs sm:text-sm transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>All Sectors</span>
          </Link>
        </div>

        {/* Desktop Primary Navigation */}
        <nav className="nav-links" aria-label="Primary Navigation">
          <div
            className="relative group py-2"
            onMouseEnter={() => setActiveDropdown('solutions')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <Link
              href="/services"
              className="nav-link inline-flex items-center gap-1.5 py-1 text-sm font-medium transition-colors hover:text-[var(--text-primary)]"
            >
              <span>Services</span>
              <ChevronDown className={`w-3.5 h-3.5 text-[var(--text-muted)] transition-transform duration-200 group-hover:rotate-180 ${activeDropdown === 'solutions' ? 'rotate-180 text-[var(--bright-blue)]' : ''}`} />
            </Link>

            <div
              className={`absolute top-full left-0 pt-2 transition-all duration-200 z-50 ${
                activeDropdown === 'solutions'
                  ? 'opacity-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 -translate-y-1 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto'
              }`}
            >
              <div className="w-72 rounded-2xl bg-[var(--surface)]/95 backdrop-blur-2xl border border-[var(--border-subtle)] p-2 shadow-[0_20px_50px_rgba(0,0,0,0.22)]">
                <div className="space-y-0.5">
                  <Link
                    href="/services/business-management-systems"
                    onClick={() => setActiveDropdown(null)}
                    className="block px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--elevated)] hover:text-[var(--bright-blue)] transition-colors"
                  >
                    Business Management Systems
                  </Link>
                  <Link
                    href="/services/custom-software-development"
                    onClick={() => setActiveDropdown(null)}
                    className="block px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--elevated)] hover:text-[var(--bright-blue)] transition-colors"
                  >
                    Custom Software Development
                  </Link>
                  <Link
                    href="/services/system-integration-automation"
                    onClick={() => setActiveDropdown(null)}
                    className="block px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--elevated)] hover:text-[var(--bright-blue)] transition-colors"
                  >
                    System Integration &amp; Automation
                  </Link>
                </div>
                <div className="mt-1.5 pt-1.5 border-t border-[var(--border-subtle)]">
                  <Link
                    href="/services"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-semibold text-[var(--bright-blue)] hover:bg-[var(--elevated)] transition-colors"
                  >
                    <span>View all services</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <Link href="/projects" className="nav-link">
            Work
          </Link>

          {/* Industries Dropdown (ACTIVE) */}
          <div
            className="relative group py-2"
            onMouseEnter={() => setActiveDropdown('industries')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <Link
              href="/industries"
              className="nav-link inline-flex items-center gap-1.5 px-3.5 py-1 text-xs sm:text-sm font-bold bg-[rgba(37,99,255,0.12)] border border-[var(--border-blue)] text-[var(--bright-blue)] rounded-full shadow-xs transition-colors"
            >
              <span>Industries</span>
              <ChevronDown className={`w-3.5 h-3.5 text-[var(--bright-blue)] transition-transform duration-200 group-hover:rotate-180 ${activeDropdown === 'industries' ? 'rotate-180' : ''}`} />
            </Link>

            <div
              className={`absolute top-full left-0 pt-2 transition-all duration-200 z-50 ${
                activeDropdown === 'industries'
                  ? 'opacity-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 -translate-y-1 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto'
              }`}
            >
              <div className="w-72 rounded-2xl bg-[var(--surface)]/95 backdrop-blur-2xl border border-[var(--border-subtle)] p-2 shadow-[0_20px_50px_rgba(0,0,0,0.22)]">
                <div className="space-y-0.5">
                  <Link
                    href="/industries/manufacturing"
                    onClick={() => setActiveDropdown(null)}
                    className="block px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-[var(--bright-blue)] bg-[var(--elevated)] transition-colors"
                  >
                    Manufacturing
                  </Link>
                  <Link
                    href="/industries/healthcare"
                    onClick={() => setActiveDropdown(null)}
                    className="block px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--elevated)] hover:text-[var(--bright-blue)] transition-colors"
                  >
                    Healthcare
                  </Link>
                  <Link
                    href="/industries/retail-distribution"
                    onClick={() => setActiveDropdown(null)}
                    className="block px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--elevated)] hover:text-[var(--bright-blue)] transition-colors"
                  >
                    Retail &amp; Distribution
                  </Link>
                  <Link
                    href="/industries/logistics"
                    onClick={() => setActiveDropdown(null)}
                    className="block px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--elevated)] hover:text-[var(--bright-blue)] transition-colors"
                  >
                    Logistics
                  </Link>
                  <Link
                    href="/industries/hospitality"
                    onClick={() => setActiveDropdown(null)}
                    className="block px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--elevated)] hover:text-[var(--bright-blue)] transition-colors"
                  >
                    Hospitality
                  </Link>
                  <Link
                    href="/industries/education"
                    onClick={() => setActiveDropdown(null)}
                    className="block px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--elevated)] hover:text-[var(--bright-blue)] transition-colors"
                  >
                    Education
                  </Link>
                  <Link
                    href="/industries/professional-services"
                    onClick={() => setActiveDropdown(null)}
                    className="block px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--elevated)] hover:text-[var(--bright-blue)] transition-colors"
                  >
                    Professional Services
                  </Link>
                </div>
                <div className="mt-1.5 pt-1.5 border-t border-[var(--border-subtle)]">
                  <Link
                    href="/industries"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-semibold text-[var(--bright-blue)] hover:bg-[var(--elevated)] transition-colors"
                  >
                    <span>View all industries</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <Link href="/services#approach" className="nav-link">
            How we work
          </Link>
          <Link href="/services#why-mella" className="nav-link">
            Why Mella
          </Link>
          <Link href="/#faq" className="nav-link">
            FAQ
          </Link>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a href="#contact" className="btn-pill btn-primary text-xs sm:text-sm px-4 sm:px-6 py-2 sm:py-2.5">
            Discuss Plant Operations →
          </a>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-primary)]"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[var(--bright-blue)]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* ── Mobile Floating Navigation Drawer ── */}
      {mobileMenuOpen && (
        <div className="mobile-nav-drawer md:hidden fixed top-[74px] left-3 right-3 z-[99] rounded-3xl bg-[var(--surface)]/98 backdrop-blur-2xl border border-[var(--border-subtle)] shadow-[0_20px_50px_rgba(0,0,0,0.3)] p-5 space-y-4 max-h-[82vh] overflow-y-auto animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="border-b border-[var(--border-subtle)] pb-3">
            <Link
              href="/industries"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-[var(--bright-blue)]"
            >
              ← Back to All Industries
            </Link>
          </div>

          <div className="border-b border-[var(--border-subtle)] pb-3">
            <Link
              href="/projects"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-[var(--text-primary)] hover:text-[var(--bright-blue)] transition-colors"
            >
              Work
            </Link>
          </div>

          <div className="border-b border-[var(--border-subtle)] pb-3">
            <Link
              href="/services"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-[var(--text-primary)] hover:text-[var(--bright-blue)] transition-colors"
            >
              Services
            </Link>
          </div>

          <div className="pt-2">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-pill btn-primary w-full text-center block py-3 text-sm font-semibold"
            >
              Discuss Plant Operations →
            </a>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════════════
          01. HERO SECTION (White Background: Short Bold Title)
          ════════════════════════════════════════════════════════════════════ */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28 border-b border-[var(--border-subtle)] relative overflow-hidden bg-white dark:bg-[var(--bg)] text-[var(--text-primary)]">
        <div className="section-shell relative z-10 space-y-12">
          <div className="max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] text-xs font-mono text-[var(--bright-blue)] font-bold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-[var(--bright-blue)] animate-pulse" />
              <span>MANUFACTURING &amp; INDUSTRIAL OPERATIONS</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.06] text-[#1237A6] dark:text-[#4D7CFF]">
              Software engineered for industrial <em className="italic font-normal text-[var(--bright-blue)]">manufacturing</em>.
            </h1>

            <p className="text-lg sm:text-xl text-[var(--text-secondary)] font-light leading-relaxed max-w-3xl">
              From billet melting and rebar rolling to food processing and packaging lines, we engineer custom software that unifies shop floor orders, bill of materials yields, automated weighbridges, and dispatch gate passes.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a href="#capabilities" className="btn-pill btn-primary text-sm px-7 py-3.5 shadow-lg">
                View Plant Capabilities ↓
              </a>
              <Link href="/projects/steel-operations-management-system" className="btn-pill btn-secondary text-sm px-7 py-3.5">
                Explore Steel Case Study →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          02. THE CHALLENGE (Blue Background with Pattern)
          ════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-[#0B1536] text-white relative overflow-hidden border-b border-white/10">
        <div
          className="absolute inset-0 pointer-events-none opacity-15"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.2) 1px, transparent 0)`,
            backgroundSize: '32px 32px',
          }}
        />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[var(--bright-blue)]/20 rounded-full blur-[120px] pointer-events-none" />

        <div className="section-shell relative z-10 space-y-14">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-[var(--bright-blue)]">
              PLANT BOTTLENECKS
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-white">
              Manual shop floors leak material and <em className="italic font-normal text-[var(--bright-blue)]">margin</em>.
            </h2>
            <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed">
              When production handoffs happen on paper clipboards and weighbridge receipts are typed manually, management loses real visibility into yield losses and production scrap.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: '01',
                title: 'Scrap & melt loss discrepancies',
                desc: 'Without automated tare and gross logging, actual yield diverges from theoretical formulas, concealing costly material shrinkage.',
              },
              {
                num: '02',
                title: 'Multi-stage BOM disconnects',
                desc: 'Raw materials consumed in phase one do not deduct automatically from inventory until end-of-month reconciliations.',
              },
              {
                num: '03',
                title: 'Weighbridge scale ticket fraud',
                desc: 'Manual operator entry at scale houses leaves room for weight tampering, phantom truck entries, and gatepass mismatches.',
              },
              {
                num: '04',
                title: 'Preventive downtime blind spots',
                desc: 'Machines break down unexpectedly because operating hours, heat cycles, and maintenance logs are tracked informally.',
              },
            ].map((p, idx) => (
              <div
                key={idx}
                className="rounded-3xl p-7 bg-white/5 border border-white/10 hover:border-[var(--bright-blue)] transition-all space-y-3"
              >
                <span className="text-xs font-mono text-[var(--bright-blue)] font-bold">{p.num}</span>
                <h3 className="text-lg font-bold text-white leading-snug">
                  {p.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed font-light">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          03. CAPABILITIES (Light Blue Background: White Cards)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="capabilities" className="py-20 md:py-32 bg-[rgba(37,99,255,0.03)] border-b border-[var(--border-subtle)] relative">
        <div className="section-shell space-y-16">
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow">SYSTEM CAPABILITIES</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Engineered modules for shop floor <em className="italic font-normal text-[var(--bright-blue)]">control</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] font-light leading-relaxed">
              Every module is designed to withstand harsh industrial operating conditions, featuring offline local support and direct hardware integration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Multi-stage bill of materials',
                highlight: 'materials',
                icon: Layers,
                desc: 'Track recipes, alloys, and compound ratios across induction melting, continuous casting, reheating, and rolling mills.',
              },
              {
                title: 'Automated weighbridge scale integration',
                highlight: 'integration',
                icon: Scale,
                desc: 'Direct RS-232 / TCP serial connection reading scale indicators automatically, locking gross and tare values to eliminate tampering.',
              },
              {
                title: 'Real-time production floor tracking',
                highlight: 'tracking',
                icon: Activity,
                desc: 'Shift logging for furnace teams, billet count validation, rolling speed telemetry, and finished bundle tagging.',
              },
              {
                title: 'Batch quality and scrap monitoring',
                highlight: 'monitoring',
                icon: Gauge,
                desc: 'Record spectrometer chemical assays, tensile test results, and scrap recirculation rates per heat batch.',
              },
              {
                title: 'Preventive machine maintenance',
                highlight: 'maintenance',
                icon: Workflow,
                desc: 'Trigger automatic maintenance tasks based on motor run hours, tonnage processed, or thermal cycle thresholds.',
              },
              {
                title: 'Multi-truck dispatch and gatepasses',
                highlight: 'gatepasses',
                icon: Truck,
                desc: 'Split large enterprise contracts into multi-truck orders with automated gate passes, driver photo IDs, and axle limits.',
              },
            ].map((col, idx) => {
              const IconComponent = col.icon
              return (
                <div
                  key={idx}
                  className="rounded-3xl p-8 bg-white dark:bg-[var(--surface)] border border-[var(--border-subtle)] hover:border-[var(--border-blue)] transition-all shadow-md space-y-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] flex items-center justify-center text-[var(--bright-blue)]">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1237A6] dark:text-[#4D7CFF]">
                    {col.title.split(' ')[0]} {col.title.split(' ').slice(1, -1).join(' ')}{' '}
                    <em className="italic font-normal text-[var(--bright-blue)]">
                      {col.title.split(' ').slice(-1)[0]}
                    </em>
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed font-light">
                    {col.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          04. CASE STUDIES (Deep Architectural Background)
          ════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-[var(--bg)] border-b border-[var(--border-subtle)] relative">
        <div className="section-shell space-y-14">
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow">PROVEN DEPLOYMENTS</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Real manufacturing platforms in <em className="italic font-normal text-[var(--bright-blue)]">operation</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] font-light leading-relaxed">
              Explore operational case studies demonstrating how our software transformed heavy manufacturing plants.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link
              href="/projects/steel-operations-management-system"
              className="rounded-3xl overflow-hidden bg-[var(--surface)] border border-[var(--border-subtle)] hover:border-[var(--border-blue)] transition-all group shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="h-64 w-full relative overflow-hidden bg-slate-950">
                  <img
                    src="/images/projects/steel-operations.jpg"
                    alt="Steel Operations Management System"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-[#0A1A4A]/40 to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-xs font-mono text-[var(--bright-blue)] font-bold">
                    HEAVY INDUSTRY ERP
                  </div>
                </div>
                <div className="p-8 space-y-3">
                  <h3 className="text-2xl font-bold text-[#1237A6] dark:text-[#4D7CFF] group-hover:text-[var(--bright-blue)] transition-colors">
                    Steel Operations Management <em className="italic font-normal text-[var(--bright-blue)]">System</em>
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed font-light">
                    End-to-end plant management for a 200,000-tonne rolling mill in Dukem, Ethiopia. Unifies scrap intake, weighbridge capture, billet furnaces, rolling mill shifts, and gate dispatch.
                  </p>
                </div>
              </div>
              <div className="p-8 pt-0 flex items-center justify-between text-xs font-semibold text-[var(--bright-blue)]">
                <span>Explore Full Case Study</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>

            <Link
              href="/projects/food-beverage-manufacturing-system"
              className="rounded-3xl overflow-hidden bg-[var(--surface)] border border-[var(--border-subtle)] hover:border-[var(--border-blue)] transition-all group shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="h-64 w-full relative overflow-hidden bg-slate-950">
                  <img
                    src="/images/projects/food-beverage.jpg"
                    alt="Food & Beverage Manufacturing System"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-[#0A1A4A]/40 to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-xs font-mono text-[var(--bright-blue)] font-bold">
                    F&amp;B AUTOMATED LINES
                  </div>
                </div>
                <div className="p-8 space-y-3">
                  <h3 className="text-2xl font-bold text-[#1237A6] dark:text-[#4D7CFF] group-hover:text-[var(--bright-blue)] transition-colors">
                    Food &amp; Beverage Processing <em className="italic font-normal text-[var(--bright-blue)]">System</em>
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed font-light">
                    High-speed batch recipe management, sanitation cleaning logs, expiration date serialization, and finished pallet warehouse logistics for FMCG processing plants.
                  </p>
                </div>
              </div>
              <div className="p-8 pt-0 flex items-center justify-between text-xs font-semibold text-[var(--bright-blue)]">
                <span>Explore Full Case Study</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          05. FAQ SECTION (Subtle Background)
          ════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-[rgba(37,99,255,0.02)] border-b border-[var(--border-subtle)] relative">
        <div className="section-shell space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow">MANUFACTURING FAQ</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Frequently asked plant <em className="italic font-normal text-[var(--bright-blue)]">questions</em>.
            </h2>
          </div>

          <div className="max-w-3xl space-y-4">
            {[
              {
                q: 'How does the weighbridge integration prevent operator weight tampering?',
                a: 'The system reads weight data directly through serial (RS-232/485) or Ethernet connections to the weighbridge indicator. The gross and tare fields are read-only for operators and locked cryptographically with timestamped scale logs and optical license plate captures.',
              },
              {
                q: 'Can the software run locally if plant internet fails?',
                a: 'Yes. We install localized industrial server nodes at the plant with automatic failover. Floor terminals and scale houses continue recording production, logging shifts, and printing gatepasses uninterrupted during network drops.',
              },
              {
                q: 'How do you handle complex multi-stage Bill of Materials?',
                a: 'Our BOM architecture supports infinite recursive component levels, allowing scrap deductions, intermediate heat stages, moisture loss coefficients, and by-product allocations to update inventory ledgers automatically.',
              },
              {
                q: 'Can our existing accounting team use the data for VAT and tax filing?',
                a: 'Yes. The system automatically reconciles raw purchases, production yields, finished goods sales, proforma invoices, and official VAT sales registers, generating export-ready ledgers compatible with local accounting software.',
              },
            ].map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[var(--border-subtle)] bg-white dark:bg-[var(--surface)] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full text-left p-6 font-bold text-base sm:text-lg flex items-center justify-between gap-4 text-[var(--text-primary)] hover:text-[var(--bright-blue)] transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-[var(--bright-blue)] shrink-0 transition-transform duration-200 ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-6 text-sm text-[var(--text-secondary)] leading-relaxed font-light border-t border-[var(--border-subtle)] pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          06. CONTACT SECTION
          ════════════════════════════════════════════════════════════════════ */}
      <section id="contact" className="py-20 md:py-32 bg-[var(--bg)] relative overflow-hidden">
        <div className="section-shell space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <span className="eyebrow">PLANT CONSULTATION</span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
                Schedule an on-site plant <em className="italic font-normal text-[var(--bright-blue)]">discovery</em>.
              </h2>
              <p className="text-base sm:text-lg text-[var(--text-secondary)] font-light leading-relaxed">
                Our manufacturing systems engineers will visit your plant, review your current scale houses, inspect production records, and present a custom operational blueprint.
              </p>

              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
                  <Mail className="w-4 h-4 text-[var(--bright-blue)]" />
                  <span>contact_us@mellasoftware.org</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
                  <Phone className="w-4 h-4 text-[var(--bright-blue)]" />
                  <span>+251 911 234 567 / +251 922 345 678</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
                  <MapPin className="w-4 h-4 text-[var(--bright-blue)]" />
                  <span>Bole Sub-City, Addis Ababa, Ethiopia</span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl p-8 sm:p-10 bg-[var(--surface)] border border-[var(--border-subtle)] shadow-xl relative">
              {contactSubmitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[rgba(37,99,255,0.12)] border border-[var(--border-blue)] flex items-center justify-center mx-auto text-[var(--bright-blue)]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-[var(--text-primary)]">Discovery Request Received</h3>
                  <p className="text-sm text-[var(--text-secondary)] max-w-sm mx-auto">
                    Our lead industrial architect will contact you within 24 hours to coordinate an on-site visit.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="text-xl font-bold text-[var(--text-primary)]">Request a Plant Assessment</h3>
                  <div>
                    <label className="text-xs font-semibold text-[var(--text-secondary)] block mb-1.5">
                      Your Name &amp; Factory Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Abebe Kebede, Ethio Steel Rolling Mill"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[var(--bg)] border border-[var(--border-subtle)] focus:border-[var(--bright-blue)] text-sm text-[var(--text-primary)] outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-[var(--text-secondary)] block mb-1.5">
                      Phone Number or Email
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. +251 911 000 000"
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[var(--bg)] border border-[var(--border-subtle)] focus:border-[var(--bright-blue)] text-sm text-[var(--text-primary)] outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-[var(--text-secondary)] block mb-1.5">
                      Production Type &amp; Operational Friction
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Describe your manufacturing processes (e.g., steel rolling, bottling, packaging) and where information gets delayed..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[var(--bg)] border border-[var(--border-subtle)] focus:border-[var(--bright-blue)] text-sm text-[var(--text-primary)] outline-none"
                    />
                  </div>

                  {submitError && (
                    <p className="text-xs text-red-500 bg-red-500/10 border border-red-500/30 rounded-xl px-3.5 py-2.5">
                      {submitError}
                    </p>
                  )}

                  <button type="submit" disabled={isSubmitting} className="btn-pill btn-primary w-full py-3.5 text-sm font-semibold shadow-lg disabled:opacity-60">
                    Book Plant Discovery Session →
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-[var(--border-subtle)] py-12 bg-[var(--surface)] text-xs text-[var(--text-secondary)]">
        <div className="section-shell flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src="/blue icon.svg" alt="Mella" className="w-5 h-5" />
            <span className="font-bold text-[var(--text-primary)]">Mella Software Solutions PLC</span>
            <span>Manufacturing Systems Practice</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/industries" className="hover:text-[var(--bright-blue)] transition-colors">All Sectors</Link>
            <Link href="/projects" className="hover:text-[var(--bright-blue)] transition-colors">Projects</Link>
            <a href="#top" className="hover:text-[var(--text-primary)] transition-colors">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
