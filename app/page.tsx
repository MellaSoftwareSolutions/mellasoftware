'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { ThemeToggle } from '@/components/ThemeToggle'
import { submitContactForm } from '@/lib/contact'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Users,
  ShieldCheck,
  Headphones,
  Award,
  ChevronDown,
  Mail,
  Phone,
  MapPin,
  Sparkles,
  Quote,
  Menu,
  X,
} from 'lucide-react'

export default function Page() {
  const [isLoading, setIsLoading] = useState(true)
  const [contactSubmitted, setContactSubmitted] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<'solutions' | 'industries' | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState<'solutions' | 'industries' | null>(null)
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
      if (!(e.target as HTMLElement).closest('.site-header') && !(e.target as HTMLElement).closest('.mobile-nav-drawer')) {
        setActiveDropdown(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('click', handleClickOutside)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('click', handleClickOutside)
    }
  }, [])

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('mella-theme')
      if (savedTheme === 'dark' || savedTheme === 'light') {
        document.documentElement.setAttribute('data-theme', savedTheme)
      } else {
        document.documentElement.setAttribute('data-theme', 'light')
      }
    } catch {
      document.documentElement.setAttribute('data-theme', 'light')
    }

    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.contact.trim() || isSubmitting) return
    setIsSubmitting(true)
    setSubmitError(null)
    const result = await submitContactForm({
      name: formData.name,
      contact: formData.contact,
      message: formData.message,
      source: 'Homepage',
    })
    setIsSubmitting(false)
    if (result.ok) {
      setContactSubmitted(true)
    } else {
      setSubmitError(result.error || 'Could not send inquiry. Please email contact_us@mellasoftware.org directly.')
    }
  }

  // 02. What We Help You Solve (Detailed descriptions)
  const solveChallenges = [
    {
      num: '01',
      problem: 'Too much time spent on manual work',
      solution:
        'We identify repetitive daily handoffs, manual data re-entry, and paper bottlenecks, then build automated software workflows so your team can focus on higher-value business tasks.',
    },
    {
      num: '02',
      problem: 'Business operations are difficult to manage',
      solution:
        'As teams and transactions grow, tracking orders, inventory, and staff tasks gets fragmented. We bring your daily operations together into one centralized system that makes management straightforward.',
    },
    {
      num: '03',
      problem: 'Your business information is scattered',
      solution:
        'When critical records live across chat messages, paper files, and disconnected spreadsheets, decisions slow down. We organize your data into a unified, fast, and searchable system.',
    },
    {
      num: '04',
      problem: 'Existing software no longer meets your needs',
      solution:
        'Off-the-shelf tools often force your business to compromise on how you work. We upgrade or replace inflexible systems with software built specifically around your actual operations.',
    },
    {
      num: '05',
      problem: 'You have an idea but need help bringing it to life',
      solution:
        'From initial concept discovery and system architecture to deployment and user onboarding, we work closely with you to transform your vision into a dependable digital product.',
    },
  ]

  // 05. Industries We Serve (Cinematic Full-Bleed Tiles)
  const industries = [
    {
      name: 'Manufacturing & Industry',
      slug: '/industries/manufacturing',
      sub: 'Production scheduling, material yields, weighbridge tracking',
      image: '/images/industry-manufacturing.jpg',
    },
    {
      name: 'Healthcare',
      slug: '/industries/healthcare',
      sub: 'Electronic health records, patient queues, clinic billing',
      image: '/images/industry-healthcare.jpg',
    },
    {
      name: 'Retail & Distribution',
      slug: '/industries/retail-distribution',
      sub: 'Multi-store inventory, order routing, point of sale',
      image: '/images/industry-retail.jpg',
    },
    {
      name: 'Logistics & 3PL',
      slug: '/industries/logistics',
      sub: 'Bin aisle storage, 3PL cargo handling, fleet waybills',
      image: '/images/projects/warehouse-logistics.jpg',
    },
    {
      name: 'Hospitality',
      slug: '/industries/hospitality',
      sub: 'Table management, kitchen order tickets, split billing',
      image: '/images/industry-hospitality.jpg',
    },
    {
      name: 'Education',
      slug: '/industries/education',
      sub: 'Student registries, grading transcripts, fee collection',
      image: '/images/industry-education.jpg',
    },
    {
      name: 'Professional Services',
      slug: '/industries/professional-services',
      sub: 'Client billing, contract milestones, workflow automation',
      image: '/images/industry-professional.jpg',
    },
  ]

  // 06. How We Work (5-Step Roadmap)
  const workflowSteps = [
    {
      num: '01',
      title: 'First, we listen.',
      summary: 'We learn your business, pain points, and goals. You don’t need a technical spec — we help you map it out.',
    },
    {
      num: '02',
      title: 'We plan it together.',
      summary: 'We agree on clear scope, realistic timelines, and transparent costs before writing code.',
    },
    {
      num: '03',
      title: 'We keep you involved.',
      summary: 'A dedicated project manager shares milestone builds so you can test progress and give feedback.',
    },
    {
      num: '04',
      title: 'We make sure you’re ready.',
      summary: 'Every build includes hands-on team training so everyone is confident using the system from day one.',
    },
    {
      num: '05',
      title: 'We’re here when you need us.',
      summary: 'Ongoing maintenance agreements to keep systems running smoothly and adapt as you grow.',
    },
  ]

  // 07. Why Work With Mella? (Pillars)
  const whyMellaPillars = [
    {
      title: 'We listen before we build.',
      desc: 'No cookie-cutter templates. We study your real workflow first.',
      icon: Users,
    },
    {
      title: 'You work with a team that knows your project.',
      desc: 'A dedicated project manager and direct access to senior developers.',
      icon: Headphones,
    },
    {
      title: 'We care about the details.',
      desc: 'Engineered for reliability, data integrity, and fast daily use.',
      icon: ShieldCheck,
    },
    {
      title: 'We build lasting relationships.',
      desc: 'We remain available through ongoing maintenance and system updates.',
      icon: Award,
    },
  ]

  // 08. Customer Stories (Real-world businesses, no famous brand names)
  const stories = [
    {
      quote:
        'Mella took the time to understand our plant operations before writing code. The operations system unified our weighbridge, furnace lines, and sales billing seamlessly.',
      author: 'Dawit T.',
      role: 'Operations Director',
      company: 'Industrial Manufacturing & Metallurgy Plant',
      project: 'Steel Operations ERP',
    },
    {
      quote:
        'Our clinic moved from disorganized paper files to a fast electronic health record system without disrupting patient consultations. Staff training was thorough, and support has been dependable.',
      author: 'Dr. Selamawit B.',
      role: 'Medical Director',
      company: 'Private Ambulatory & Diagnostic Clinic',
      project: 'Clinic Management System',
    },
    {
      quote:
        'Building a reliable transaction platform required strict escrow mechanics and verified business identity. Mella delivered a rock-solid platform that users trust every day.',
      author: 'Yared A.',
      role: 'Product Lead',
      company: 'Digital Media & Ad Escrow Platform',
      project: 'Escrow Transaction Platform',
    },
    {
      quote:
        'The platform turned daily urban commuter journeys into a dependable delivery network. Verified identity and dynamic QR handshakes created trust from day one.',
      author: 'Kidus Y.',
      role: 'Operations Manager',
      company: 'Urban Transit & Courier Network',
      project: 'Peer Delivery Platform',
    },
    {
      quote:
        'Managing tuition billing, exam records, and student attendance used to consume weeks of staff time. The automated portal streamlined our everyday administration.',
      author: 'Abebech T.',
      role: 'Academic Director',
      company: 'Primary & Secondary Education Academy',
      project: 'School Management System',
    },
    {
      quote:
        'Order errors between tables and the kitchen plummeted to zero. The split-billing and kitchen display system boosted table turnover during rush hours.',
      author: 'Henok G.',
      role: 'General Manager',
      company: 'Multi-Location Restaurant & Bistro',
      project: 'Restaurant POS System',
    },
  ]

  // 09. FAQs (Short, direct answers)
  const faqs = [
    {
      q: 'What kind of software does Mella build?',
      a: 'We build internal business systems (ERP, inventory, operations), customer-facing web and mobile applications, and system integrations.',
    },
    {
      q: 'What if I don’t know exactly what I need?',
      a: 'That is completely normal. Tell us what your business does and where things get stuck — we will help scope the right solution.',
    },
    {
      q: 'Can you work with our existing systems?',
      a: 'Yes. We connect existing databases and tools, rebuild outdated bottlenecks, or replace legacy software cleanly.',
    },
    {
      q: 'Will I be involved during development?',
      a: 'Yes. You have a dedicated project manager and regular milestone demos to review working software and share feedback.',
    },
    {
      q: 'Do you provide training?',
      a: 'Yes. Every project includes structured customer training for your staff before handover.',
    },
    {
      q: 'What happens after delivery?',
      a: 'We offer maintenance agreements for ongoing uptime, bug fixes, security updates, and new feature additions.',
    },
    {
      q: 'How much does a project cost?',
      a: 'Costs depend on scope. We offer fixed packages for common requirements and custom quotes for specific operational systems.',
    },
    {
      q: 'Do you work with international clients?',
      a: 'Yes. Headquartered in Addis Ababa, we collaborate effectively with clients across Africa, Europe, and North America.',
    },
    {
      q: 'Can I add features after development starts?',
      a: 'Yes. We will discuss the addition, adjust scope or timeline transparently, and proceed together.',
    },
  ]

  return (
    <main id="top" className="relative min-h-screen bg-[var(--bg)] text-[var(--text-primary)] transition-colors duration-300 overflow-hidden font-sans">
      {/* ── Splash Loader ── */}
      <div
        aria-hidden={!isLoading}
        className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[var(--bg)] transition-opacity duration-700 pointer-events-none ${
          isLoading ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="flex flex-col items-center justify-center space-y-4 animate-opacity-pulse">
          <img
            src="/blue icon.svg"
            alt="Mella Emblem"
            className="w-14 h-14 sm:w-16 sm:h-16 object-contain"
          />
          <h2 className="text-base sm:text-lg font-bold font-sans tracking-wide text-[var(--text-primary)]">
            Mella Software Solutions
          </h2>
        </div>
      </div>

      {/* ── Sticky Island Header ── */}
      <header className="site-header">
        <a href="#top" className="brand-logo">
          <img src="/blue icon.svg" alt="Mella Emblem" className="brand-icon" />
          <span>Mella<span className="text-[#2563FF]">.</span></span>
        </a>

        {/* Desktop Primary Navigation */}
        <nav className="nav-links" aria-label="Primary Navigation">
          {/* Solutions Dropdown */}
          <div
            className="relative group py-2"
            onMouseEnter={() => setActiveDropdown('solutions')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <Link
              href="/services"
              onClick={(e) => {
                if ('ontouchstart' in window) {
                  e.preventDefault()
                  setActiveDropdown(activeDropdown === 'solutions' ? null : 'solutions')
                }
              }}
              className="nav-link inline-flex items-center gap-1.5 py-1 text-sm font-medium transition-colors hover:text-[var(--text-primary)]"
            >
              <span>Services</span>
              <ChevronDown className={`w-3.5 h-3.5 text-[var(--text-muted)] transition-transform duration-200 group-hover:rotate-180 group-hover:text-[var(--bright-blue)] ${activeDropdown === 'solutions' ? 'rotate-180 text-[var(--bright-blue)]' : ''}`} />
            </Link>

            {/* Solutions Dropdown Menu */}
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
                    Custom Software
                  </Link>
                  <Link
                    href="/services/system-integration-automation"
                    onClick={() => setActiveDropdown(null)}
                    className="block px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--elevated)] hover:text-[var(--bright-blue)] transition-colors"
                  >
                    System Integration
                  </Link>
                </div>

                <div className="mt-1.5 pt-1.5 border-t border-[var(--border-subtle)]">
                  <Link
                    href="/services"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-semibold text-[var(--bright-blue)] hover:bg-[var(--elevated)] transition-colors"
                  >
                    <span>View all services overview</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Work */}
          <Link href="/projects" className="nav-link">Work</Link>

          {/* Industries Dropdown */}
          <div
            className="relative group py-2"
            onMouseEnter={() => setActiveDropdown('industries')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <Link
              href="/industries"
              className="nav-link inline-flex items-center gap-1.5 py-1 text-sm font-medium transition-colors hover:text-[var(--text-primary)]"
            >
              <span>Industries</span>
              <ChevronDown className={`w-3.5 h-3.5 text-[var(--text-muted)] transition-transform duration-200 group-hover:rotate-180 group-hover:text-[var(--bright-blue)] ${activeDropdown === 'industries' ? 'rotate-180 text-[var(--bright-blue)]' : ''}`} />
            </Link>

            {/* Industries Dropdown Menu */}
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

          {/* How we work */}
          <a href="#how-we-work" className="nav-link">How we work</a>

          {/* Why Mella */}
          <a href="#why-mella" className="nav-link">Why Mella</a>

          {/* FAQ */}
          <a href="#faq" className="nav-link">FAQ</a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <a href="#contact" className="hidden sm:inline-flex btn-pill btn-md text-xs sm:text-sm px-4 sm:px-6 py-2 sm:py-2.5">
            Discuss a project <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 inline-block ml-0.5" />
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--primary-blue)] transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* ── Mobile Navigation Drawer ── */}
      {mobileMenuOpen && (
        <div className="mobile-nav-drawer md:hidden fixed top-[74px] left-3 right-3 z-[99] rounded-3xl bg-[var(--surface)]/98 backdrop-blur-2xl border border-[var(--border-subtle)] shadow-[0_20px_50px_rgba(0,0,0,0.3)] p-5 space-y-4 max-h-[82vh] overflow-y-auto animate-in fade-in slide-in-from-top-4 duration-200">
          {/* Mobile Solutions Accordion */}
          <div className="border-b border-[var(--border-subtle)] pb-3">
            <button
              type="button"
              onClick={() => setMobileExpanded(mobileExpanded === 'solutions' ? null : 'solutions')}
              className="w-full flex items-center justify-between py-2 text-base font-semibold text-[var(--text-primary)]"
            >
              <span>Services</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileExpanded === 'solutions' ? 'rotate-180 text-[var(--bright-blue)]' : 'text-[var(--text-muted)]'}`} />
            </button>
            {mobileExpanded === 'solutions' && (
              <div className="pl-3 pt-2 space-y-2 text-sm text-[var(--text-secondary)]">
                <Link
                  href="/services/business-management-systems"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 hover:text-[var(--bright-blue)] transition-colors"
                >
                  Business Management Systems
                </Link>
                <Link
                  href="/services/custom-software-development"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 hover:text-[var(--bright-blue)] transition-colors"
                >
                  Custom Software
                </Link>
                <Link
                  href="/services/system-integration-automation"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 hover:text-[var(--bright-blue)] transition-colors"
                >
                  System Integration
                </Link>
                <Link
                  href="/services"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center gap-1 font-semibold text-[var(--bright-blue)] pt-1"
                >
                  <span>View all services overview</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Work */}
          <div className="border-b border-[var(--border-subtle)] pb-3">
            <Link
              href="/projects"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-[var(--text-primary)] hover:text-[var(--bright-blue)] transition-colors"
            >
              Work
            </Link>
          </div>

          {/* Mobile Industries Accordion */}
          <div className="border-b border-[var(--border-subtle)] pb-3">
            <button
              type="button"
              onClick={() => setMobileExpanded(mobileExpanded === 'industries' ? null : 'industries')}
              className="w-full flex items-center justify-between py-2 text-base font-semibold text-[var(--text-primary)]"
            >
              <span>Industries</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileExpanded === 'industries' ? 'rotate-180 text-[var(--bright-blue)]' : 'text-[var(--text-muted)]'}`} />
            </button>
            {mobileExpanded === 'industries' && (
              <div className="pl-3 pt-2 space-y-2 text-sm text-[var(--text-secondary)]">
                <Link
                  href="/industries/manufacturing"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 hover:text-[var(--bright-blue)] transition-colors"
                >
                  Manufacturing
                </Link>
                <Link
                  href="/industries/healthcare"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 hover:text-[var(--bright-blue)] transition-colors"
                >
                  Healthcare
                </Link>
                <Link
                  href="/industries/retail-distribution"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 hover:text-[var(--bright-blue)] transition-colors"
                >
                  Retail &amp; Distribution
                </Link>
                <Link
                  href="/industries/logistics"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 hover:text-[var(--bright-blue)] transition-colors"
                >
                  Logistics
                </Link>
                <Link
                  href="/industries/hospitality"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 hover:text-[var(--bright-blue)] transition-colors"
                >
                  Hospitality
                </Link>
                <Link
                  href="/industries/education"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 hover:text-[var(--bright-blue)] transition-colors"
                >
                  Education
                </Link>
                <Link
                  href="/industries/professional-services"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 hover:text-[var(--bright-blue)] transition-colors"
                >
                  Professional Services
                </Link>
                <Link
                  href="/industries"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center gap-1 font-semibold text-[var(--bright-blue)] pt-1"
                >
                  <span>View all industries</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </div>

          {/* Mobile How we work */}
          <div className="border-b border-[var(--border-subtle)] pb-3">
            <a
              href="#how-we-work"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-[var(--text-primary)] hover:text-[var(--bright-blue)] transition-colors"
            >
              How we work
            </a>
          </div>

          {/* Mobile Why Mella */}
          <div className="border-b border-[var(--border-subtle)] pb-3">
            <a
              href="#why-mella"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-[var(--text-primary)] hover:text-[var(--bright-blue)] transition-colors"
            >
              Why Mella
            </a>
          </div>

          {/* Mobile FAQ */}
          <div className="border-b border-[var(--border-subtle)] pb-3">
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-[var(--text-primary)] hover:text-[var(--bright-blue)] transition-colors"
            >
              FAQ
            </a>
          </div>

          {/* Mobile CTA */}
          <div className="pt-2">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-pill btn-md w-full justify-center text-sm"
            >
              Discuss a project <ArrowUpRight className="w-4 h-4 ml-1" />
            </a>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════════════
          01. HERO (Centered Floating Glass Card with Animated Orbs)
          ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative w-full min-h-[820px] md:min-h-[920px] flex items-center justify-center overflow-hidden bg-cover bg-center pt-24 pb-12 md:pt-32 md:pb-16"
        style={{ backgroundImage: "url('/aa-skyline.jpeg')" }}
      >
        <div className="glow-hero-bg" />

        <div className="section-shell relative z-10 w-full">
          {/* Decoupled Hero Card Container */}
          <div className="card-base rounded-[28px] sm:rounded-[36px] md:rounded-[40px] px-5 py-10 sm:px-8 sm:py-14 md:px-12 md:py-16 lg:px-16 lg:py-20 min-h-[480px] sm:min-h-[530px] md:min-h-[570px] flex items-center justify-center relative overflow-hidden transition-colors duration-300 backdrop-blur-md bg-[var(--surface)]/90 border border-[var(--border-subtle)] shadow-2xl">
            {/* Animated Moving Background Orbs */}
            <div className="hero-moving-orb-1 absolute -top-32 -left-16 w-[360px] h-[360px] bg-[#2563FF] opacity-30 filter blur-[70px] pointer-events-none rounded-full" />
            <div className="hero-moving-orb-2 absolute -bottom-32 -right-16 w-[380px] h-[380px] bg-[#1237A6] opacity-35 filter blur-[70px] pointer-events-none rounded-full" />

            {/* Simplistic Centered Content */}
            <div className="relative z-10 text-center flex flex-col items-center justify-center max-w-4xl mx-auto space-y-6 sm:space-y-8 py-2 sm:py-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--border-blue)] text-xs font-mono text-[var(--bright-blue)] shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#2563FF] animate-pulse" />
                <span>Addis Ababa, Ethiopia</span>
              </div>

              {/* Title: Scaled to finish strictly in 2 lines with balanced hierarchy */}
              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight uppercase leading-[1.04] text-[var(--text-primary)] max-w-3xl mx-auto">
                <span className="block">SOFTWARE THAT WORKS</span>
                <span className="block">FOR YOUR <span className="text-[#2563FF]">BUSINESS</span><span className="text-[#2563FF]">.</span></span>
              </h1>

              {/* Refined compact editorial description */}
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-normal leading-relaxed max-w-lg mx-auto">
                We help businesses work better through technology. From everyday operations to new digital products, we build solutions around your needs.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-1">
                <a href="#contact" className="btn-primary btn-md sm:btn-lg text-xs sm:text-sm md:text-base px-6 sm:px-8 py-3 sm:py-3.5 shadow-lg shadow-[#2563FF]/20">
                  Discuss a project <ArrowUpRight className="w-4 h-4 inline-block ml-0.5" />
                </a>
                <a href="#work" className="btn-ghost btn-md sm:btn-lg text-xs sm:text-sm md:text-base px-6 sm:px-8 py-3 sm:py-3.5 bg-[var(--surface)]/80">
                  Explore our work <ArrowRight className="w-4 h-4 inline-block ml-0.5" />
                </a>
              </div>

              {/* High-Contrast Ticker Strip */}
              <div className="pt-6 sm:pt-8 border-t border-[var(--border-subtle)] w-full max-w-xl mx-auto flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-[0.7rem] sm:text-xs font-mono uppercase text-[var(--bright-blue)] font-semibold tracking-wider">
                <span>Business Systems</span>
                <span className="text-[var(--text-muted)]">·</span>
                <span>Digital Products</span>
                <span className="text-[var(--text-muted)]">·</span>
                <span>Software Solutions</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          02. WHAT WE HELP YOU SOLVE (Architectural Ambient Background, Side-by-Side Cards, 5th Full-Span)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="services" className="relative py-20 md:py-28 bg-[#091E68] !text-white overflow-hidden" style={{ color: '#ffffff' }}>
        {/* Dynamic Architectural Grid & Ambient Atmosphere */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_45%,#000_60%,transparent_100%)] pointer-events-none" />
        
        {/* Ambient Glowing Orbs */}
        <div className="absolute -top-32 -left-32 w-[550px] h-[550px] bg-[#2563FF]/25 rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-[600px] h-[600px] bg-[#1237A6]/35 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#4D7CFF]/10 rounded-full blur-[90px] pointer-events-none" />

        {/* Faint Architectural Coordinate Accents */}
        <svg className="absolute -top-20 -right-20 w-80 h-80 text-white/[0.04] pointer-events-none" viewBox="0 0 200 200" fill="none" stroke="currentColor">
          <circle cx="100" cy="100" r="40" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="100" cy="100" r="75" strokeWidth="1" />
          <circle cx="100" cy="100" r="110" strokeWidth="1" strokeDasharray="2 6" />
          <line x1="100" y1="0" x2="100" y2="200" strokeWidth="0.5" strokeDasharray="3 3" />
          <line x1="0" y1="100" x2="200" y2="100" strokeWidth="0.5" strokeDasharray="3 3" />
        </svg>
        <svg className="absolute -bottom-20 -left-20 w-80 h-80 text-white/[0.04] pointer-events-none" viewBox="0 0 200 200" fill="none" stroke="currentColor">
          <circle cx="100" cy="100" r="40" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="100" cy="100" r="75" strokeWidth="1" />
          <circle cx="100" cy="100" r="110" strokeWidth="1" strokeDasharray="2 6" />
        </svg>

        <div className="section-shell relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left Column: Title, Description & CTA (Sticky on Desktop) */}
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-mono !text-white font-semibold shadow-sm w-fit"
                style={{ color: '#ffffff' }}
              >
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                <span>02 · WHAT WE HELP YOU SOLVE</span>
              </div>

              <div className="space-y-4">
                <h2
                  className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.12] !text-white"
                  style={{ color: '#ffffff' }}
                >
                  Your software shouldn&apos;t be a <em className="italic font-normal opacity-95 !text-white" style={{ color: '#ffffff' }}>hurdle</em>.
                </h2>
                <p
                  className="text-base sm:text-lg !text-white/90 leading-relaxed font-normal"
                  style={{ color: 'rgba(255,255,255,0.9)' }}
                >
                  As your business grows, managing everyday work can become more complicated. We help you find better ways to handle those challenges.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 !text-white font-bold text-sm shadow-sm transition-all hover:scale-105"
                  style={{ color: '#ffffff' }}
                >
                  Discuss a project <ArrowRight className="w-4 h-4 text-white" />
                </a>
              </div>
            </div>

            {/* Right Column: Structured Challenges Cards */}
            <div className="lg:col-span-7 space-y-4">
              {solveChallenges.map((item) => (
                <div
                  key={item.num}
                  className="rounded-2xl bg-white p-5 sm:p-6 shadow-[0_4px_24px_rgba(0,0,0,0.08)] border border-white/90 relative overflow-hidden space-y-2.5"
                >
                  {/* Decorative Geometric Pattern on Right Side (Static, no hover) */}
                  <div className="absolute right-0 top-0 bottom-0 w-28 sm:w-40 overflow-hidden pointer-events-none flex items-center justify-end pr-3 opacity-60">
                    <svg
                      className="w-24 sm:w-28 h-24 sm:h-28 text-[#0A1F66]/[0.08]"
                      viewBox="0 0 100 100"
                      fill="none"
                      stroke="currentColor"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <defs>
                        <pattern id={`dot-pattern-${item.num}`} width="14" height="14" patternUnits="userSpaceOnUse">
                          <circle cx="2" cy="2" r="1.3" fill="currentColor" />
                        </pattern>
                        <linearGradient id={`fade-mask-${item.num}`} x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="white" stopOpacity="0" />
                          <stop offset="100%" stopColor="white" stopOpacity="1" />
                        </linearGradient>
                        <mask id={`mask-${item.num}`}>
                          <rect width="100" height="100" fill={`url(#fade-mask-${item.num})`} />
                        </mask>
                      </defs>
                      <rect width="100" height="100" fill={`url(#dot-pattern-${item.num})`} mask={`url(#mask-${item.num})`} />
                      <circle cx="80" cy="50" r="22" strokeWidth="1" strokeDasharray="3 3" />
                      <circle cx="80" cy="50" r="12" strokeWidth="1" />
                      <circle cx="80" cy="50" r="3" fill="currentColor" />
                    </svg>
                  </div>

                  {/* Header Row: Challenge Pill + Micro Indicator */}
                  <div className="relative z-10 flex items-center justify-between text-xs font-mono">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#0A1F66]/[0.08] border border-[#0A1F66]/15 text-[11px] font-mono font-bold !text-[#0A1F66] tracking-wider uppercase">
                      CHALLENGE {item.num}
                    </span>
                    <span className="text-[11px] font-mono !text-slate-500 font-semibold">
                      Mella Solution
                    </span>
                  </div>

                  {/* Problem Title & Static Accent Line */}
                  <div className="relative z-10 space-y-1.5 max-w-lg">
                    <div className="w-5 h-0.5 bg-[#1237A6] rounded-full" />
                    <h3 className="text-base sm:text-lg font-bold !text-[#0A1F66] tracking-tight leading-snug">
                      {item.problem}
                    </h3>
                  </div>

                  {/* Detailed Description */}
                  <p className="relative z-10 text-xs sm:text-[13px] !text-slate-700 leading-relaxed font-normal max-w-lg">
                    {item.solution}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          03. OUR SERVICES (Balanced 3-Column Grid with Tech Gradients)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="services" className="scroll-mt-24 py-20 md:py-28 bg-[var(--surface)] border-b border-[var(--border-subtle)] relative">
        <div className="section-shell space-y-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
            <div className="max-w-3xl space-y-3">
              <span className="eyebrow">Our services</span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
                Services built for your <em className="italic font-normal text-[var(--bright-blue)]">business</em>.
              </h2>
              <p className="text-base sm:text-lg text-[var(--text-secondary)]">
                We take time to study your workflows and build software that fits the way your business actually runs.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--border-blue)] text-xs font-mono font-bold text-[var(--bright-blue)] bg-[rgba(37,99,255,0.06)] hover:bg-[rgba(37,99,255,0.14)] transition-all hover:scale-105 shrink-0"
            >
              <span>Explore services overview</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Balanced 3-Column Symmetrical Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {/* Card 1: Business Management Systems */}
            <div id="solutions-bms" className="scroll-mt-28 rounded-[32px] border border-[var(--border-subtle)] hover:border-[var(--border-blue)] bg-[var(--bg)] p-6 sm:p-8 flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1 shadow-sm space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2 text-xs font-mono">
                  <span className="px-3 py-1 rounded-full bg-[rgba(37,99,255,0.1)] border border-[var(--border-blue)] text-[var(--bright-blue)] font-bold">
                    Core Platform
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--border-subtle)] text-[var(--text-muted)]">
                    ERP · Inventory · Operations
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors">
                  Business Management Systems
                </h3>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Manage operations, stock, finances, team permissions, and daily orders in one unified system. Built for speed, clarity, and dependable control.
                </p>
              </div>

              {/* Real-Life Facility Operations Photo */}
              <div className="h-48 w-full rounded-2xl overflow-hidden relative border border-white/10 group-hover:scale-[1.02] transition-transform duration-500 shadow-inner bg-slate-950">
                <img
                  src="/images/projects/warehouse-logistics.jpg"
                  alt="Business Management Systems"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-[#0A1A4A]/40 to-transparent pointer-events-none" />
              </div>

              <Link href="/services/business-management-systems" className="pt-2 flex items-center justify-between text-xs font-semibold text-[var(--bright-blue)]">
                <span>Explore Business Management Systems</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>

            {/* Card 2: Web & Mobile Applications */}
            <div id="solutions-custom" className="scroll-mt-28 rounded-[32px] border border-[var(--border-subtle)] hover:border-[var(--border-blue)] bg-[var(--bg)] p-6 sm:p-8 flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1 shadow-sm space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2 text-xs font-mono">
                  <span className="px-3 py-1 rounded-full bg-[rgba(37,99,255,0.1)] border border-[var(--border-blue)] text-[var(--bright-blue)] font-bold">
                    Digital Products
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--border-subtle)] text-[var(--text-muted)]">
                    Web · iOS · Android
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors">
                  Web &amp; Mobile Applications
                </h3>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Build digital products that help you serve customers, reach new markets, and bring your ideas to life with high responsiveness.
                </p>
              </div>

              {/* Real-Life Urban Commute & Delivery Photo */}
              <div className="h-48 w-full rounded-2xl overflow-hidden relative border border-white/10 group-hover:scale-[1.02] transition-transform duration-500 shadow-inner bg-slate-950">
                <img
                  src="/images/projects/egre-menged.jpg"
                  alt="Web and Mobile Applications"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-[#0A1A4A]/40 to-transparent pointer-events-none" />
              </div>

              <Link href="/services/custom-software-development" className="pt-2 flex items-center justify-between text-xs font-semibold text-[var(--bright-blue)]">
                <span>Explore Custom Software</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>

            {/* Card 3: System Integration & Automation */}
            <div id="solutions-integration" className="scroll-mt-28 rounded-[32px] border border-[var(--border-subtle)] hover:border-[var(--border-blue)] bg-[var(--bg)] p-6 sm:p-8 flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1 shadow-sm space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2 text-xs font-mono">
                  <span className="px-3 py-1 rounded-full bg-[rgba(37,99,255,0.1)] border border-[var(--border-blue)] text-[var(--bright-blue)] font-bold">
                    Connected Workflows
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--border-subtle)] text-[var(--text-muted)]">
                    API · Automation · Data
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors">
                  System Integration &amp; Automation
                </h3>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Connect your existing tools, simplify repetitive handoffs, eliminate double entry, and help your systems work better together.
                </p>
              </div>

              {/* Real-Life Food & Beverage Automated Line Photo */}
              <div className="h-48 w-full rounded-2xl overflow-hidden relative border border-white/10 group-hover:scale-[1.02] transition-transform duration-500 shadow-inner bg-slate-950">
                <img
                  src="/images/projects/food-beverage.jpg"
                  alt="System Integration and Automation"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-[#0A1A4A]/40 to-transparent pointer-events-none" />
              </div>

              <Link href="/services/system-integration-automation" className="pt-2 flex items-center justify-between text-xs font-semibold text-[var(--bright-blue)]">
                <span>Explore Integration &amp; Automation</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>

            {/* View All Services Button */}
            <div className="pt-8 text-center">
              <Link
                href="/services"
                className="btn-pill btn-secondary inline-flex items-center gap-2 text-sm px-8 py-3.5 hover:border-[var(--border-blue)] transition-all"
              >
                <span>Explore All Services &amp; Capabilities</span>
                <ArrowRight className="w-4 h-4 text-[var(--bright-blue)]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          04. INDUSTRIES WE SERVE (Photographic Overlay Tiles — Whitish Typography)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="industries" className="py-20 md:py-28 bg-[var(--bg)] border-b border-[var(--border-subtle)] relative">
        <div className="section-shell space-y-12">
          <div className="max-w-3xl space-y-3">
            <span className="eyebrow">Industries we serve</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Software for your <em className="italic font-normal text-[var(--bright-blue)]">industry</em>.
            </h2>
            <p className="text-base text-[var(--text-secondary)]">
              Every industry has distinct processes. We take time to learn yours and build solutions that fit.
            </p>
          </div>

          {/* Photographic Vignette Tiles — High Contrast Pure White Typography */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind, idx) => (
              <Link
                key={idx}
                href={ind.slug}
                className="relative h-64 sm:h-72 rounded-[28px] overflow-hidden group shadow-[0_4px_20px_rgba(0,0,0,0.12)] hover:shadow-[0_16px_36px_rgba(0,0,0,0.32)] border border-white/15 hover:border-white/35 transition-all duration-500 bg-[#080B11] flex flex-col justify-end p-6 sm:p-7 block"
              >
                {/* Photo Background with subtle zoom on hover */}
                <img
                  src={ind.image}
                  alt={ind.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />
                {/* Deep Gradient Overlay for 100% Text Legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent pointer-events-none transition-opacity duration-300 group-hover:opacity-95" />
                {/* Blue Hover Accent Glow */}
                <div className="absolute inset-0 bg-[#2563FF]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Bottom Bar: Single-Line Title & Subtitle with Pure White Styling */}
                <div className="relative z-10 space-y-1 overflow-hidden">
                  <div className="w-6 h-0.5 bg-[#2563FF] rounded-full group-hover:w-12 transition-all duration-300 mb-2" />
                  <h3
                    className="text-lg sm:text-xl font-extrabold tracking-tight !text-white drop-shadow-md truncate whitespace-nowrap flex items-center justify-between"
                    style={{ color: '#ffffff' }}
                    title={ind.name}
                  >
                    <span>{ind.name}</span>
                    <ArrowUpRight className="w-4 h-4 text-[var(--bright-blue)] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p
                    className="text-xs sm:text-sm !text-white/90 font-normal leading-normal drop-shadow-sm truncate whitespace-nowrap block"
                    style={{ color: '#ffffff' }}
                    title={ind.sub}
                  >
                    {ind.sub}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* View Full Industries Directory Button */}
          <div className="pt-4 text-center">
            <Link
              href="/industries"
              className="btn-pill btn-secondary inline-flex items-center gap-2 text-sm px-8 py-3.5 hover:border-[var(--border-blue)] transition-all"
            >
              <span>Explore Full Industries Directory (7 Sectors)</span>
              <ArrowRight className="w-4 h-4 text-[var(--bright-blue)]" />
            </Link>
          </div>

          <div className="text-center text-xs sm:text-sm font-mono text-[var(--text-muted)]">
            We adapt our engineering capabilities to any industry whose needs match our technical scope.
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          05. SELECTED WORK (Editorial Rhythm Showcase)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="work" className="py-20 md:py-28 bg-[var(--surface)] border-b border-[var(--border-subtle)] relative">
        <div className="section-shell space-y-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[var(--border-subtle)]">
            <div className="space-y-3">
              <span className="eyebrow">Selected work</span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
                Real products for real <em className="italic font-normal text-[var(--bright-blue)]">businesses</em>.
              </h2>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-sm">
                Recent custom software platforms engineered for actual everyday operations.
              </p>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--border-blue)] text-xs font-mono font-bold text-[var(--bright-blue)] bg-[rgba(37,99,255,0.06)] hover:bg-[rgba(37,99,255,0.14)] transition-all hover:scale-105 shrink-0"
              >
                <span>View all 12 projects</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="space-y-8">
            {/* Flagship 1: Steel Operations Management System */}
            <Link
              href="/projects/steel-operations-management-system"
              className="block rounded-[32px] border border-[var(--border-subtle)] hover:border-[var(--border-blue)] transition-all duration-300 bg-[var(--surface)] p-7 sm:p-10 group overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-4">
                  <div className="flex items-center gap-3 text-xs font-mono">
                    <span className="px-3 py-1 rounded-full bg-[rgba(37,99,255,0.1)] border border-[var(--border-blue)] text-[var(--bright-blue)] font-bold">
                      Industrial ERP · Metallurgy
                    </span>
                    <span className="text-[var(--text-muted)]">8 Modules</span>
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors">
                    Steel Operations Management System
                  </h3>
                  <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                    Bringing manufacturing and business operations together in one system — managing raw billets, melting lines, multi-truck weighbridge dispatch, and real-time cost per tonne.
                  </p>
                  <div className="pt-2 inline-flex items-center gap-2 text-sm font-semibold text-[var(--bright-blue)]">
                    <span>Explore Case Study</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </div>

                {/* Real-Life Metallurgy Rolling Mill Photo */}
                <div className="lg:col-span-6 h-64 sm:h-72 w-full rounded-2xl overflow-hidden relative border border-white/10 group-hover:scale-[1.01] transition-transform duration-500 shadow-inner bg-slate-950">
                  <img
                    src="/images/projects/steel-operations.jpg"
                    alt="Steel Operations Management System"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-[#0A1A4A]/40 to-transparent pointer-events-none" />
                </div>
              </div>
            </Link>

            {/* Flagship 2: Clinic Management System (Swapped with Egre Menged) */}
            <Link
              href="/projects/clinic-management-system"
              className="block rounded-[32px] border border-[var(--border-subtle)] hover:border-[var(--border-blue)] transition-all duration-300 bg-[var(--surface)] p-7 sm:p-10 group overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-4">
                  <div className="flex items-center gap-3 text-xs font-mono">
                    <span className="px-3 py-1 rounded-full bg-[rgba(37,99,255,0.1)] border border-[var(--border-blue)] text-[var(--bright-blue)] font-bold">
                      Healthcare ERP · Clinical Operations
                    </span>
                    <span className="text-[var(--text-muted)]">EHR &amp; Billing</span>
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors">
                    Clinic Management System
                  </h3>
                  <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                    Helping healthcare clinics manage electronic health records, practitioner consultation queues, pharmacy inventory, and patient billing in one seamless, confidential workflow.
                  </p>
                  <div className="pt-2 inline-flex items-center gap-2 text-sm font-semibold text-[var(--bright-blue)]">
                    <span>Explore Case Study</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </div>

                {/* Real-Life Clinic & Healthcare Hallway Photo */}
                <div className="lg:col-span-6 h-64 sm:h-72 w-full rounded-2xl overflow-hidden relative border border-white/10 group-hover:scale-[1.01] transition-transform duration-500 shadow-inner bg-slate-950">
                  <img
                    src="/images/projects/clinic-system.jpg"
                    alt="Clinic Management System"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-[#0A1A4A]/40 to-transparent pointer-events-none" />
                </div>
              </div>
            </Link>

            {/* Grid of Other Projects: AdVouch, Egre Menged, Mizan Net, School ERP, Restaurant POS */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
              {/* AdVouch (In-House Project — With Own Logo) */}
              <a
                href="https://advouch.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-3xl border border-[var(--border-subtle)] hover:border-[var(--border-blue)] transition-all duration-300 bg-[var(--surface)] p-6 space-y-4 group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* AdVouch Brand Logo */}
                  <div className="h-44 w-full rounded-xl overflow-hidden relative border border-[var(--border-subtle)] group-hover:scale-[1.02] transition-transform duration-500 shadow-inner bg-[#092329]">
                    <img
                      src="/images/projects/advouch-logo.jpg"
                      alt="AdVouch Official Logo"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[rgba(37,99,255,0.12)] border border-[var(--border-blue)] text-[10px] font-mono font-bold text-[var(--bright-blue)] uppercase tracking-wider">
                      In-House Project
                    </span>
                    <span className="text-xs font-mono text-[var(--bright-blue)] font-semibold uppercase">Advertising Escrow</span>
                  </div>
                  <h4 className="text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors">
                    AdVouch
                  </h4>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    Helping advertisers and service providers manage campaign transactions with greater confidence and held escrow.
                  </p>
                </div>
                <div className="pt-2 text-xs font-semibold text-[var(--bright-blue)] flex items-center gap-1">
                  Visit advouch.com <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </a>

              {/* Egre Menged (In-House Project — With Own Logo) */}
              <Link
                href="/projects/egre-menged"
                className="rounded-3xl border border-[var(--border-subtle)] hover:border-[var(--border-blue)] transition-all duration-300 bg-[var(--surface)] p-6 space-y-4 group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="h-44 w-full rounded-xl overflow-hidden relative border border-[var(--border-subtle)] group-hover:scale-[1.02] transition-transform duration-500 shadow-inner bg-[#FAF7F0]">
                    <img
                      src="/images/projects/egre-menged-logo.jpg"
                      alt="Egre Menged Official Logo"
                      className="w-full h-full object-contain p-2 transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[rgba(37,99,255,0.12)] border border-[var(--border-blue)] text-[10px] font-mono font-bold text-[var(--bright-blue)] uppercase tracking-wider">
                      In-House Project
                    </span>
                    <span className="text-xs font-mono text-[var(--bright-blue)] font-semibold uppercase">Crowd Logistics</span>
                  </div>
                  <h4 className="text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors">
                    Egre Menged
                  </h4>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    Making parcel delivery more accessible through everyday urban journeys. Matches verified commuters with packages heading in the same direction.
                  </p>
                </div>
                <div className="pt-2 text-xs font-semibold text-[var(--bright-blue)] flex items-center gap-1">
                  Explore Case Study <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </Link>

              {/* Mizan Net (With Real-Life Legal Library Photo) */}
              <Link
                href="/projects/mizan-net"
                className="rounded-3xl border border-[var(--border-subtle)] hover:border-[var(--border-blue)] transition-all duration-300 bg-[var(--surface)] p-6 space-y-4 group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="h-44 w-full rounded-xl overflow-hidden relative border border-white/10 group-hover:scale-[1.02] transition-transform duration-500 shadow-inner bg-slate-950">
                    <img
                      src="/images/projects/mizan-net.jpg"
                      alt="Mizan Net Legal Platform"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-[#0A1A4A]/40 to-transparent pointer-events-none" />
                  </div>
                  <span className="text-xs font-mono text-[var(--bright-blue)] font-semibold uppercase">Legal Intelligence</span>
                  <h4 className="text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors">
                    Mizan Net
                  </h4>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    Making Ethiopian proclamations, regulations, and Supreme Court precedent cases structured and fast to search.
                  </p>
                </div>
                <div className="pt-2 text-xs font-semibold text-[var(--bright-blue)] flex items-center gap-1">
                  Explore Case Study <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </Link>

              {/* School Management System (With Real-Life Classroom Photo) */}
              <Link
                href="/projects/school-management-system"
                className="rounded-3xl border border-[var(--border-subtle)] hover:border-[var(--border-blue)] transition-all duration-300 bg-[var(--surface)] p-6 space-y-4 group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="h-44 w-full rounded-xl overflow-hidden relative border border-white/10 group-hover:scale-[1.02] transition-transform duration-500 shadow-inner bg-slate-950">
                    <img
                      src="/images/projects/school-system.jpg"
                      alt="School Management System"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-[#0A1A4A]/40 to-transparent pointer-events-none" />
                  </div>

                  <span className="text-xs font-mono text-[var(--bright-blue)] font-semibold uppercase">Education Tech</span>
                  <h4 className="text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors">
                    School Management System
                  </h4>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    Helping schools manage students, academic records, attendance, report cards, and tuition fees in one centralized system.
                  </p>
                </div>
                <div className="pt-2 text-xs font-semibold text-[var(--bright-blue)] flex items-center gap-1">
                  Explore Case Study <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </Link>

              {/* Restaurant Management System (With Real-Life Kitchen Photo) */}
              <Link
                href="/projects/restaurant-management-system"
                className="rounded-3xl border border-[var(--border-subtle)] hover:border-[var(--border-blue)] transition-all duration-300 bg-[var(--surface)] p-6 space-y-4 group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="h-44 w-full rounded-xl overflow-hidden relative border border-white/10 group-hover:scale-[1.02] transition-transform duration-500 shadow-inner bg-slate-950">
                    <img
                      src="/images/projects/restaurant-system.jpg"
                      alt="Restaurant Management System"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-[#0A1A4A]/40 to-transparent pointer-events-none" />
                  </div>

                  <span className="text-xs font-mono text-[var(--bright-blue)] font-semibold uppercase">Hospitality POS</span>
                  <h4 className="text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors">
                    Restaurant Management System
                  </h4>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    Making table orders, billing, kitchen display handoffs, and inventory tracking easier to manage during peak hours.
                  </p>
                </div>
                <div className="pt-2 text-xs font-semibold text-[var(--bright-blue)] flex items-center gap-1">
                  Explore Case Study <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            </div>

            {/* View Full Projects Directory Button */}
            <div className="pt-8 text-center">
              <Link
                href="/projects"
                className="btn-pill btn-secondary inline-flex items-center gap-2 text-sm px-8 py-3.5 hover:border-[var(--border-blue)] transition-all"
              >
                <span>Explore Full Projects Directory (12 Case Studies)</span>
                <ArrowRight className="w-4 h-4 text-[var(--bright-blue)]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          06. HOW WE WORK (Restructured 5-Step Milestone Roadmap)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="how-we-work" className="py-20 md:py-28 bg-[var(--bg)] border-b border-[var(--border-subtle)] relative">
        <div className="section-shell space-y-14">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-2">
              <span className="eyebrow">How we work</span>
              <span className="text-xs font-mono text-[var(--bright-blue)] font-bold uppercase px-2.5 py-0.5 rounded-full bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)]">
                Our Differentiator
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              A straightforward way of <em className="italic font-normal text-[var(--bright-blue)]">working</em>.
            </h2>
            <p className="text-base text-[var(--text-secondary)]">
              We work closely with you from the first conversation to long after your software is running in production.
            </p>
          </div>

          {/* Restructured 5-Step Process Roadmap with Milestone Deliverables */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Step 01 */}
            <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6 sm:p-7 flex flex-col justify-between hover:border-[var(--border-blue)] transition-all duration-300 group shadow-sm hover:shadow-md hover:-translate-y-1 relative overflow-hidden space-y-6">
              <span className="text-6xl font-extrabold text-[var(--bright-blue)]/5 absolute top-3 right-4 font-mono select-none pointer-events-none">
                01
              </span>
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] text-xs font-mono font-bold text-[var(--bright-blue)]">
                  <span>STEP 01 · DISCOVERY</span>
                </div>
                <h3 className="text-xl font-extrabold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors">
                  First, we listen.
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  We start by learning about your business, the challenges you&apos;re facing, and what you want to achieve. You don&apos;t need to know exactly what software you need. We&apos;ll help you figure it out.
                </p>
              </div>
              <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
                <span>Deliverable:</span>
                <span className="font-semibold text-[var(--bright-blue)]">Scope &amp; Goals Map</span>
              </div>
            </div>

            {/* Step 02 */}
            <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6 sm:p-7 flex flex-col justify-between hover:border-[var(--border-blue)] transition-all duration-300 group shadow-sm hover:shadow-md hover:-translate-y-1 relative overflow-hidden space-y-6">
              <span className="text-6xl font-extrabold text-[var(--bright-blue)]/5 absolute top-3 right-4 font-mono select-none pointer-events-none">
                02
              </span>
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] text-xs font-mono font-bold text-[var(--bright-blue)]">
                  <span>STEP 02 · ARCHITECTURE</span>
                </div>
                <h3 className="text-xl font-extrabold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors">
                  We plan it together.
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  We discuss your needs, recommend possible solutions, and agree on what works best for you. We&apos;ll make sure you understand the plan, timeline, and costs before we begin.
                </p>
              </div>
              <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
                <span>Deliverable:</span>
                <span className="font-semibold text-[var(--bright-blue)]">Roadmap &amp; Milestones</span>
              </div>
            </div>

            {/* Step 03 */}
            <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6 sm:p-7 flex flex-col justify-between hover:border-[var(--border-blue)] transition-all duration-300 group shadow-sm hover:shadow-md hover:-translate-y-1 relative overflow-hidden space-y-6">
              <span className="text-6xl font-extrabold text-[var(--bright-blue)]/5 absolute top-3 right-4 font-mono select-none pointer-events-none">
                03
              </span>
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] text-xs font-mono font-bold text-[var(--bright-blue)]">
                  <span>STEP 03 · DEVELOPMENT</span>
                </div>
                <h3 className="text-xl font-extrabold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors">
                  We keep you involved.
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  You&apos;ll have a dedicated project manager who keeps you informed and makes communication easy. We arrange meetings at agreed milestones so you can review progress and share feedback.
                </p>
              </div>
              <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
                <span>Deliverable:</span>
                <span className="font-semibold text-[var(--bright-blue)]">Sprint Demos &amp; Previews</span>
              </div>
            </div>

            {/* Step 04 */}
            <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6 sm:p-7 flex flex-col justify-between hover:border-[var(--border-blue)] transition-all duration-300 group shadow-sm hover:shadow-md hover:-translate-y-1 relative overflow-hidden space-y-6">
              <span className="text-6xl font-extrabold text-[var(--bright-blue)]/5 absolute top-3 right-4 font-mono select-none pointer-events-none">
                04
              </span>
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] text-xs font-mono font-bold text-[var(--bright-blue)]">
                  <span>STEP 04 · TRAINING</span>
                </div>
                <h3 className="text-xl font-extrabold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors">
                  We make sure you&apos;re ready.
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Before handing over your software, we help you get comfortable using it. Every project includes customer training so you and your team know how to use what we&apos;ve built.
                </p>
              </div>
              <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
                <span>Deliverable:</span>
                <span className="font-semibold text-[var(--bright-blue)]">Hands-on Staff Training</span>
              </div>
            </div>

            {/* Step 05 */}
            <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6 sm:p-7 flex flex-col justify-between hover:border-[var(--border-blue)] transition-all duration-300 group shadow-sm hover:shadow-md hover:-translate-y-1 relative overflow-hidden space-y-6 md:col-span-2 lg:col-span-1">
              <span className="text-6xl font-extrabold text-[var(--bright-blue)]/5 absolute top-3 right-4 font-mono select-none pointer-events-none">
                05
              </span>
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] text-xs font-mono font-bold text-[var(--bright-blue)]">
                  <span>STEP 05 · SUPPORT</span>
                </div>
                <h3 className="text-xl font-extrabold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors">
                  We&apos;re here when you need us.
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Our relationship doesn&apos;t end at delivery. Through an ongoing maintenance agreement, we remain available to maintain your software, address issues, and help improve it as your business grows.
                </p>
              </div>
              <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
                <span>Deliverable:</span>
                <span className="font-semibold text-[var(--bright-blue)]">Maintenance SLA &amp; Support</span>
              </div>
            </div>

            {/* Customer Feedback Guarantee Card (Filling 6th grid slot) */}
            <div className="rounded-3xl border border-[var(--border-blue)] bg-[rgba(37,99,255,0.04)] p-6 sm:p-7 flex flex-col justify-between space-y-6 md:col-span-2 lg:col-span-1">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[rgba(37,99,255,0.1)] text-xs font-mono font-bold text-[var(--bright-blue)]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>CLIENT GUARANTEE</span>
                </div>
                <h3 className="text-xl font-extrabold text-[var(--text-primary)]">
                  Your feedback is always welcome.
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  If something isn&apos;t working as expected, we&apos;ll listen, understand your concern, and work with you on the next steps. If your needs change, we&apos;ll adapt together.
                </p>
              </div>
              <a href="#contact" className="btn-primary btn-md text-xs font-bold w-fit">
                Start with Step 01 <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          07. WHY WORK WITH MELLA? (Typographic Manifesto — No Boxes)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="why-mella" className="py-20 md:py-28 bg-[var(--surface)] border-b border-[var(--border-subtle)] relative">
        <div className="section-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="eyebrow">Why work with Mella?</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
                Why businesses choose <em className="italic font-normal text-[var(--bright-blue)]">Mella</em>.
              </h2>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                Choosing a software partner is an important decision. We want you to feel confident that you have a dedicated engineering team that understands your goals.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {whyMellaPillars.map((p, idx) => {
                const Icon = p.icon
                return (
                  <div key={idx} className="space-y-2.5">
                    <div className="w-10 h-10 rounded-xl bg-[rgba(37,99,255,0.1)] border border-[var(--border-blue)] flex items-center justify-center text-[var(--bright-blue)]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-[var(--text-primary)]">{p.title}</h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{p.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          08. CUSTOMER STORIES (Infinite Right-to-Left Continuous Marquee)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="testimonials" className="py-20 md:py-28 bg-[var(--bg)] border-b border-[var(--border-subtle)] relative overflow-hidden">
        <div className="section-shell space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[var(--border-subtle)]">
            <div className="space-y-3">
              <span className="eyebrow">Customer stories</span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
                Stories from our <em className="italic font-normal text-[var(--bright-blue)]">clients</em>.
              </h2>
            </div>
            <div className="text-xs sm:text-sm font-mono text-[var(--text-muted)] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Hover to pause · Moving right to left</span>
            </div>
          </div>
        </div>

        {/* Featured Clinic Video Testimonial Spotlight */}
        <div className="section-shell pt-10">
          <div className="rounded-3xl border border-[var(--border-blue)] bg-[var(--surface)] overflow-hidden shadow-lg grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 aspect-video w-full bg-black">
              <iframe
                src="https://www.youtube.com/embed/kHC7ZxRaT8E"
                title="Clinic Management System Client Testimonial"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
                className="w-full h-full border-0"
              />
            </div>
            <div className="lg:col-span-5 p-7 sm:p-9 space-y-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(37,99,255,0.1)] border border-[var(--border-blue)] text-xs font-mono font-bold text-[var(--bright-blue)] uppercase tracking-wider">
                Featured Video Testimonial
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1237A6] dark:text-[#4D7CFF]">
                Clinic Management System in <em className="italic font-normal text-[var(--bright-blue)]">practice</em>.
              </h3>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                Watch how our Clinic Management System streamlined patient records, outpatient queues, and daily clinical workflows.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/projects/clinic-management-system"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[var(--bright-blue)] hover:underline"
                >
                  <span>Explore Clinic Case Study</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href="https://youtu.be/kHC7ZxRaT8E"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)] hover:text-[var(--bright-blue)] transition-colors"
                >
                  <span>Watch on YouTube</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Continuous Right-to-Left Infinite Marquee Track with Edge Fades */}
        <div className="relative w-full overflow-hidden pt-8 pb-4">
          {/* Edge Gradient Masks for Smooth Infinite Look */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[var(--bg)] to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[var(--bg)] to-transparent z-10" />

          {/* Marquee Flex Container */}
          <div className="animate-marquee-left gap-6 px-4">
            {[...stories, ...stories].map((story, i) => (
              <div
                key={i}
                className="w-[460px] sm:w-[560px] lg:w-[620px] shrink-0 rounded-3xl border border-[var(--border-subtle)] hover:border-[var(--border-blue)] bg-[var(--surface)] p-7 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300 space-y-5 group"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-[var(--bright-blue)] font-bold px-3 py-1 rounded-full bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)]">
                      {story.project}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <div className="flex items-center text-amber-500 dark:text-amber-400 text-xs tracking-widest">
                        ★★★★★
                      </div>
                      <Quote className="w-4 h-4 text-[var(--bright-blue)]/40 shrink-0" />
                    </div>
                  </div>
                  <p className="text-sm sm:text-base text-[var(--text-primary)] font-medium leading-relaxed italic">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between">
                  <div>
                    <div className="text-sm font-bold text-[var(--text-primary)]">{story.author}</div>
                    <div className="text-xs text-[var(--text-secondary)] font-mono">
                      {story.role} · {story.company}
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[rgba(37,99,255,0.1)] border border-[var(--border-blue)] flex items-center justify-center text-[var(--bright-blue)] font-bold text-xs font-mono">
                    {story.author.charAt(0)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          09. FREQUENTLY ASKED QUESTIONS (Minimalist Line Accordions)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="faq" className="py-20 md:py-28 bg-[var(--surface)] border-b border-[var(--border-subtle)] relative">
        <div className="section-shell max-w-4xl space-y-12">
          <div className="space-y-3">
            <span className="eyebrow">Frequently asked</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Frequently asked <em className="italic font-normal text-[var(--bright-blue)]">questions</em>.
            </h2>
          </div>

          <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {faqs.map((faq, idx) => (
              <details key={idx} className="group py-5 transition-colors cursor-pointer" open={idx === 0}>
                <summary className="flex items-center justify-between text-base sm:text-lg font-bold text-[var(--text-primary)] list-none">
                  <span>{faq.q}</span>
                  <ChevronDown className="w-4 h-4 text-[var(--bright-blue)] transition-transform group-open:rotate-180 shrink-0 ml-4" />
                </summary>
                <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          10. CONTACT (Deep Dark Anchor Climax Section — Rich Contrast)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="contact" className="relative py-24 md:py-36 bg-[#0B0F17] text-[#F5F7FA] overflow-hidden">
        {/* Ambient Dark Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-radial-gradient from-[#2563FF]/15 to-transparent pointer-events-none" />

        <div className="section-shell relative z-10 max-w-5xl space-y-14">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-mono text-[#4D7CFF]">
              <Sparkles className="w-3.5 h-3.5" /> Start a conversation
            </div>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.02]">
              Let&apos;s build something <em className="italic font-normal text-[var(--bright-blue)]">together</em>.
            </h2>
            <p className="text-base sm:text-xl text-slate-300 leading-relaxed max-w-2xl">
              Tell us what you need. We&apos;ll help you figure out the rest. Whether you want to automate operations, build a new product, or improve existing tools, we&apos;d love to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Direct Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-4">
                <a
                  href="mailto:contact_us@mellasoftware.org"
                  className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-[#2563FF] transition-colors text-white group"
                >
                  <Mail className="w-5 h-5 text-[#4D7CFF] shrink-0" />
                  <div>
                    <span className="text-xs font-mono text-slate-400 block">Email us</span>
                    <span className="font-semibold text-white group-hover:text-[#4D7CFF]">contact_us@mellasoftware.org</span>
                  </div>
                </a>

                <a
                  href="tel:+251944741857"
                  className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-[#2563FF] transition-colors text-white group"
                >
                  <Phone className="w-5 h-5 text-[#4D7CFF] shrink-0" />
                  <div>
                    <span className="text-xs font-mono text-slate-400 block">Call us</span>
                    <span className="font-semibold text-white group-hover:text-[#4D7CFF]">+251 944 741 857</span>
                  </div>
                </a>

                <div className="flex items-start gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 text-slate-300 text-sm">
                  <MapPin className="w-5 h-5 text-[#4D7CFF] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-mono text-slate-400 block">Location</span>
                    <span>Addis Ababa, Ethiopia · Working with clients internationally</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick 3-Field Contact Form */}
            <div className="lg:col-span-7 rounded-3xl bg-white/5 border border-white/10 p-7 sm:p-9 backdrop-blur-md">
              {contactSubmitted ? (
                <div className="py-10 text-center space-y-4 animate-fadeIn">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="text-2xl font-bold text-white">Message Received</h4>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-md mx-auto">
                    Thank you for reaching out. We&apos;ve received your message and will be in touch to arrange a conversation about your needs.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setContactSubmitted(false)
                      setFormData({ name: '', contact: '', message: '' })
                    }}
                    className="text-xs font-mono text-[#4D7CFF] uppercase hover:underline mt-4 inline-block"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <label htmlFor="contact-name" className="block text-xs font-mono uppercase text-slate-400">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Your name or company"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 focus:border-[#2563FF] focus:outline-none text-white text-sm"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="contact-email" className="block text-xs font-mono uppercase text-slate-400">
                      Email or phone
                    </label>
                    <input
                      id="contact-email"
                      type="text"
                      required
                      placeholder="name@company.com or +251 911 ..."
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 focus:border-[#2563FF] focus:outline-none text-white text-sm"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="contact-message" className="block text-xs font-mono uppercase text-slate-400">
                      How can we help?
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      required
                      placeholder="Tell us what you're working on or trying to fix..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 focus:border-[#2563FF] focus:outline-none text-white text-sm resize-none"
                    />
                  </div>

                  {submitError && (
                    <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/30 rounded-xl px-3.5 py-2.5">
                      {submitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-primary btn-lg text-base font-bold flex items-center justify-center gap-2 py-3.5 mt-2 disabled:opacity-60"
                  >
                    <span>{isSubmitting ? 'Sending...' : 'Discuss a project'}</span>
                    <ArrowUpRight className="w-5 h-5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          FOOTER
          ════════════════════════════════════════════════════════════════════ */}
      <footer className="border-t border-[var(--border-subtle)] py-12 bg-[var(--bg)] text-xs text-[var(--text-secondary)]">
        <div className="section-shell space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 justify-between items-start">
            <div className="md:col-span-5 space-y-2">
              <a href="#top" className="brand-logo text-xl">
                <img src="/blue icon.svg" alt="Mella Emblem" className="brand-icon" />
                <span>Mella<span className="text-[#2563FF]">.</span></span>
              </a>
              <p className="text-[var(--text-muted)] text-sm">
                Software that works the way your business does.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2 font-mono">
              <span className="text-xs uppercase text-[var(--bright-blue)] font-bold">Services</span>
              <nav className="flex flex-col space-y-1.5 font-sans text-sm">
                <Link href="/services" className="hover:text-[var(--bright-blue)] transition-colors">Services Overview</Link>
                <Link href="/services/business-management-systems" className="hover:text-[var(--bright-blue)] transition-colors">Business Management Systems</Link>
                <Link href="/services/custom-software-development" className="hover:text-[var(--bright-blue)] transition-colors">Custom Software Development</Link>
                <Link href="/services/system-integration-automation" className="hover:text-[var(--bright-blue)] transition-colors">System Integration &amp; Automation</Link>
                <a href="#work" className="hover:text-[var(--text-primary)] transition-colors">Selected Work</a>
                <Link href="/industries" className="hover:text-[var(--text-primary)] transition-colors">Industries</Link>
                <a href="#how-we-work" className="hover:text-[var(--text-primary)] transition-colors">How we work</a>
                <a href="#why-mella" className="hover:text-[var(--text-primary)] transition-colors">Why Mella</a>
              </nav>
            </div>

            <div className="md:col-span-4 space-y-2 font-mono">
              <span className="text-xs uppercase text-[var(--bright-blue)] font-bold">Get in touch</span>
              <div className="space-y-1.5 font-sans text-sm">
                <a href="#contact" className="hover:text-[var(--text-primary)] transition-colors block">
                  Discuss a project ↗
                </a>
                <a href="mailto:contact_us@mellasoftware.org" className="hover:text-[var(--text-primary)] transition-colors block">
                  contact_us@mellasoftware.org
                </a>
                <div className="text-xs text-[var(--text-muted)] pt-1">
                  Addis Ababa, Ethiopia · Working internationally
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3 text-[var(--text-muted)]">
            <div>© 2026 Mella Software Solutions PLC. All rights reserved.</div>
            <a href="#top" className="hover:text-[var(--text-primary)] transition-colors">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
