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
  Briefcase,
  Building2,
  Layers,
  Workflow,
  ShieldCheck,
  Receipt,
  FileCheck,
  Zap,
  Wrench,
  ArrowLeft,
  Lock,
} from 'lucide-react'
import { PageJsonLd } from '@/components/JsonLd'

export default function ProfessionalServicesIndustryPage() {
  const [activeDropdown, setActiveDropdown] = useState<'solutions' | 'industries' | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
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
      source: 'Industries - Professional-Services',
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
      <PageJsonLd path="/industries/professional-services" />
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
                    className="block px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--elevated)] hover:text-[var(--bright-blue)] transition-colors"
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
                    className="block px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-[var(--bright-blue)] bg-[var(--elevated)] transition-colors"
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
            Discuss Lease Stack →
          </a>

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
              Discuss Lease Stack →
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
              <span>PROFESSIONAL SERVICES &amp; REAL ESTATE</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.06] text-[#1237A6] dark:text-[#4D7CFF]">
              Software engineered for enterprise <em className="italic font-normal text-[var(--bright-blue)]">contracts</em>.
            </h1>

            <p className="text-lg sm:text-xl text-[var(--text-secondary)] font-light leading-relaxed max-w-3xl">
              From commercial property lease contracts and automated rent invoicing to shared sub-meter utility formulas, milestone escrow disbursements, and tenant maintenance ticketing.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a href="#capabilities" className="btn-pill btn-primary text-sm px-7 py-3.5 shadow-lg">
                View Property Features ↓
              </a>
              <Link href="/projects/property-rental-management-system" className="btn-pill btn-secondary text-sm px-7 py-3.5">
                Explore Property Case Study →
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
              REAL ESTATE FRICTION
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-white">
              Manual leases create uncollected rent and contract <em className="italic font-normal text-[var(--bright-blue)]">drift</em>.
            </h2>
            <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed">
              When commercial properties track dozens of tenant leases across separate spreadsheets, rent escalation clauses get missed, shared generator fuel splits trigger tenant disputes, and maintenance tickets languish.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: '01',
                title: 'Overlooked lease escalation dates',
                desc: 'Annual rent increase percentages (e.g. 10% after year 2) slip through the cracks, sacrificing substantial commercial building rental yield.',
              },
              {
                num: '02',
                title: 'Delayed monthly rent invoices',
                desc: 'Accountants spend the first two weeks of every month manually generating individual Word or Excel rent bills, delaying tenant payments.',
              },
              {
                num: '03',
                title: 'Shared utility surcharge disputes',
                desc: 'Tenants dispute diesel generator fuel, elevator power, and water utility surcharge bills because consumption formulas lack transparent logs.',
              },
              {
                num: '04',
                title: 'Unmonitored maintenance repairs',
                desc: 'Plumbing leaks and HVAC repair requests submitted informally via phone calls lead to property damage and tenant dissatisfaction.',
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
            <span className="eyebrow">PROPERTY &amp; ENTERPRISE SUITE</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Automate commercial leasing and contract <em className="italic font-normal text-[var(--bright-blue)]">milestones</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] font-light leading-relaxed">
              Designed for commercial property owners, mixed-use developments, and professional service firms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Commercial property lease and unit maps',
                highlight: 'maps',
                icon: Building2,
                desc: 'Visual multi-story building floor map showing tenant names, square meterage, lease expiry dates, and current vacancy status.',
              },
              {
                title: 'Automated monthly rent and penalty invoicing',
                highlight: 'invoicing',
                icon: Receipt,
                desc: 'One-click generation of recurring monthly rent invoices on the 1st of each month with automatic grace period late penalty calculations.',
              },
              {
                title: 'Shared sub-meter utility formula splits',
                highlight: 'splits',
                icon: Zap,
                desc: 'Apportion generator diesel fuel, commercial water meters, and common area lighting accurately based on tenant square meter ratios.',
              },
              {
                title: 'Client milestone contract and escrow',
                highlight: 'escrow',
                icon: Lock,
                desc: 'Multi-stage contract milestones requiring client inspection sign-off before funds release, complete with digital vouchers.',
              },
              {
                title: 'Maintenance request ticketing and dispatch',
                highlight: 'dispatch',
                icon: Wrench,
                desc: 'Tenants log repair requests directly via web portal with photo attachments; managers dispatch external maintenance contractors.',
              },
              {
                title: 'Official VAT withholding and commercial ledgers',
                highlight: 'ledgers',
                icon: FileCheck,
                desc: 'Complete automated accounting ledgers with 15% VAT, 2% or 30% withholding tax reconciliation, and security deposit escrow holding.',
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
            <span className="eyebrow">ENTERPRISE CASE STUDIES</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Live property and digital escrow in <em className="italic font-normal text-[var(--bright-blue)]">operation</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] font-light leading-relaxed">
              Explore how commercial building operators and digital voucher marketplaces automated transactions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link
              href="/projects/property-rental-management-system"
              className="rounded-3xl overflow-hidden bg-[var(--surface)] border border-[var(--border-subtle)] hover:border-[var(--border-blue)] transition-all group shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="h-64 w-full relative overflow-hidden bg-slate-950">
                  <img
                    src="/images/projects/property-rental.jpg"
                    alt="Property Rental Management System"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-[#0A1A4A]/40 to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-xs font-mono text-[var(--bright-blue)] font-bold">
                    COMMERCIAL REAL ESTATE
                  </div>
                </div>
                <div className="p-8 space-y-3">
                  <h3 className="text-2xl font-bold text-[#1237A6] dark:text-[#4D7CFF] group-hover:text-[var(--bright-blue)] transition-colors">
                    Commercial Property &amp; Tenant <em className="italic font-normal text-[var(--bright-blue)]">Leases</em>
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed font-light">
                    Automated rental management platform managing 68 commercial tenant units in Bole, Addis Ababa. Eliminates invoice delays, tracks utility surcharges, and enforces lease escalation terms.
                  </p>
                </div>
              </div>
              <div className="p-8 pt-0 flex items-center justify-between text-xs font-semibold text-[var(--bright-blue)]">
                <span>Explore Full Case Study</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>

            <Link
              href="/projects/advouch"
              className="rounded-3xl overflow-hidden bg-[var(--surface)] border border-[var(--border-subtle)] hover:border-[var(--border-blue)] transition-all group shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="h-64 w-full relative overflow-hidden bg-[#092329]">
                  <img
                    src="/images/projects/advouch-logo.jpg"
                    alt="AdVouch Official Logo"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#2563FF] text-white text-xs font-mono font-bold shadow-sm">
                      IN-HOUSE PROJECT
                    </span>
                    <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-xs font-mono text-white font-bold">
                      DIGITAL ESCROW
                    </span>
                  </div>
                </div>
                <div className="p-8 space-y-3">
                  <h3 className="text-2xl font-bold text-[#1237A6] dark:text-[#4D7CFF] group-hover:text-[var(--bright-blue)] transition-colors">
                    AdVouch Identity &amp; Digital <em className="italic font-normal text-[var(--bright-blue)]">Escrow</em>
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed font-light">
                    Enterprise escrow protocol powering advertising voucher agreements and milestone deliverables with cryptographic verification and automated contractor payout clearance.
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
          05. FAQ SECTION
          ════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-[rgba(37,99,255,0.02)] border-b border-[var(--border-subtle)] relative">
        <div className="section-shell space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow">PROPERTY FAQ</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Frequently asked property <em className="italic font-normal text-[var(--bright-blue)]">questions</em>.
            </h2>
          </div>

          <div className="max-w-3xl space-y-4">
            {[
              {
                q: 'How does the system calculate variable monthly shared utility surcharges?',
                a: 'Building managers record the monthly master electricity, generator fuel, or municipal water bill. The system automatically divides costs across active tenants based on contracted square meters or individual sub-meter readings, adding the utility charge to the monthly rent invoice.',
              },
              {
                q: 'Can the platform automatically send invoices and payment receipts via SMS or Email?',
                a: 'Yes. Invoices are generated automatically on your preferred billing cycle and delivered as digital PDF links to tenant finance managers via SMS and Email. Once payment is recorded, an official withholding-tax compliant receipt is generated instantly.',
              },
              {
                q: 'How are security deposits and lease terminations managed?',
                a: 'Security deposits are tracked in a dedicated holding ledger. Upon lease termination, managers can record repair deductions or outstanding utility offsets before issuing the final deposit refund voucher.',
              },
              {
                q: 'Can we manage multiple commercial buildings or plazas under one central account?',
                a: 'Yes. The system supports multi-property portfolios, allowing property asset managers to compare occupancy rates, rental yields, maintenance costs, and net operating income across multiple buildings.',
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
              <span className="eyebrow">PROPERTY CONSULTATION</span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
                Modernize your commercial property <em className="italic font-normal text-[var(--bright-blue)]">leases</em>.
              </h2>
              <p className="text-base sm:text-lg text-[var(--text-secondary)] font-light leading-relaxed">
                Connect your tenant leases, automate recurring rent bills, and streamline shared utility calculations.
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
                  <h3 className="text-2xl font-bold text-[var(--text-primary)]">Inquiry Received</h3>
                  <p className="text-sm text-[var(--text-secondary)] max-w-sm mx-auto">
                    Our real estate systems specialist will contact you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="text-xl font-bold text-[var(--text-primary)]">Schedule a Property System Demo</h3>
                  <div>
                    <label className="text-xs font-semibold text-[var(--text-secondary)] block mb-1.5">
                      Your Name &amp; Building / Firm Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Solomon Wolde, Bole Plaza Towers"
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
                      Number of Leased Units &amp; Key Challenges
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="e.g. 50 commercial office & retail units. We need automated rent invoicing, sub-meter utility splits, and lease escalation tracking..."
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
                    Book Property Demo →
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
            <span>Real Estate &amp; Enterprise Practice</span>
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
