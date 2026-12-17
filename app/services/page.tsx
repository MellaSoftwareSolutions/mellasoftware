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
  Layers,
  Database,
  Workflow,
  Cpu,
  Menu,
  X,
  FileCheck,
  Check,
  HeartHandshake,
  Clock,
  Compass,
} from 'lucide-react'
import { PageJsonLd } from '@/components/JsonLd'

export default function ServicesPage() {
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
      if (
        !(e.target as HTMLElement).closest('.site-header') &&
        !(e.target as HTMLElement).closest('.mobile-nav-drawer')
      ) {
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
      source: 'Services Overview',
    })
    setIsSubmitting(false)
    if (result.ok) {
      setContactSubmitted(true)
    } else {
      setSubmitError(result.error || 'Could not send inquiry. Please email contact_us@mellasoftware.org directly.')
    }
  }

  // 02. Problem Highlights
  const problems = [
    {
      num: '01',
      title: 'Disconnected information',
      desc: 'Your business information lives in different places, making it difficult to get a complete picture.',
    },
    {
      num: '02',
      title: 'Repetitive work',
      desc: 'Your team spends valuable time entering information, managing tasks, and doing things that could be automated.',
    },
    {
      num: '03',
      title: "Software that doesn't fit",
      desc: 'Existing tools don’t fully support the way your business operates, forcing you to find workarounds.',
    },
    {
      num: '04',
      title: 'Growing complexity',
      desc: 'As your business expands, managing people, processes, and operations becomes increasingly difficult.',
    },
  ]

  // 04. Approach Steps
  const approachSteps = [
    {
      step: '01',
      title: 'UNDERSTAND',
      desc: "We learn about your business, your existing processes, and the challenges you're trying to solve.",
      detail: 'Discovery consultations, workflow mapping, and bottleneck analysis.',
      icon: Compass,
    },
    {
      step: '02',
      title: 'FIND THE RIGHT SOLUTION',
      desc: 'We identify what needs to change and define a practical solution that fits your goals and requirements.',
      detail: 'System architecture, technical scope, and pragmatic timeline planning.',
      icon: Layers,
    },
    {
      step: '03',
      title: 'BUILD & IMPLEMENT',
      desc: 'We develop, test, and refine the solution with you through agreed project milestones.',
      detail: 'Iterative sprint releases, regular demos, and quality assurance.',
      icon: Cpu,
    },
    {
      step: '04',
      title: 'SUPPORT YOUR TEAM',
      desc: 'We help your team get comfortable with the new system and provide support as your business continues to evolve.',
      detail: 'Hands-on staff training, documentation, and ongoing maintenance.',
      icon: HeartHandshake,
    },
  ]

  // 06. Industries
  const industriesList = [
    {
      name: 'Manufacturing & Industrial Operations',
      sub: 'Production scheduling, material yields, weighbridge tracking',
      image: '/images/industry-manufacturing.jpg',
    },
    {
      name: 'Healthcare',
      sub: 'Electronic health records, patient queues, clinic billing',
      image: '/images/industry-healthcare.jpg',
    },
    {
      name: 'Retail & Commerce',
      sub: 'Multi-store inventory, order routing, point of sale',
      image: '/images/industry-retail.jpg',
    },
    {
      name: 'Professional Services',
      sub: 'Client billing, contract milestones, workflow automation',
      image: '/images/industry-professional.jpg',
    },
    {
      name: 'Logistics & Operations',
      sub: 'Fleet dispatch, tracking, courier handshakes, escrow',
      image: '/images/industry-hospitality.jpg',
    },
  ]

  // 07. Why Work With Mella Points
  const whyPoints = [
    {
      num: '01',
      title: 'WE UNDERSTAND BEFORE WE BUILD',
      desc: 'We take time to understand your business instead of jumping straight into development.',
      icon: Users,
    },
    {
      num: '02',
      title: "YOU KNOW WHAT'S HAPPENING",
      desc: 'We work through agreed milestones and keep you involved as your project progresses.',
      icon: Clock,
    },
    {
      num: '03',
      title: 'YOU WORK WITH A DEDICATED PROJECT MANAGER',
      desc: 'You have a clear point of contact throughout your project.',
      icon: Headphones,
    },
    {
      num: '04',
      title: 'YOUR TEAM IS READY TO USE IT',
      desc: 'We provide training as part of every project, helping your team transition into the new system.',
      icon: FileCheck,
    },
    {
      num: '05',
      title: "WE'RE THERE AFTER DELIVERY",
      desc: 'We offer ongoing support through maintenance agreements to help keep your software working as your business evolves.',
      icon: ShieldCheck,
    },
  ]

  return (
    <main id="top" className="relative min-h-screen bg-[var(--bg)] text-[var(--text-primary)] transition-colors duration-300 overflow-hidden font-sans">
      <PageJsonLd path="/services" />
      {/* ── Sticky Island Header ── */}
      <header className="site-header">
        <Link href="/" className="brand-logo">
          <img src="/blue icon.svg" alt="Mella Emblem" className="brand-icon" />
          <span>Mella<span className="text-[#2563FF]">.</span></span>
        </Link>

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
              className="nav-link inline-flex items-center gap-1.5 px-3.5 py-1 text-xs sm:text-sm font-bold bg-[rgba(37,99,255,0.12)] border border-[var(--border-blue)] text-[var(--bright-blue)] rounded-full shadow-xs transition-colors"
            >
              <span>Services</span>
              <ChevronDown className={`w-3.5 h-3.5 text-[var(--bright-blue)] transition-transform duration-200 group-hover:rotate-180 ${activeDropdown === 'solutions' ? 'rotate-180' : ''}`} />
            </Link>

            {/* Dropdown Card */}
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

          <Link href="/projects" className="nav-link hover:text-[var(--text-primary)] transition-colors">
            Work
          </Link>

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

<a href="#approach" className="nav-link">How we work</a>
          <a href="#why-mella" className="nav-link">Why Mella</a>
          <Link href="/#faq" className="nav-link">FAQ</Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <Link href="/#contact" className="hidden sm:inline-flex btn-pill btn-md text-xs sm:text-sm px-4 sm:px-6 py-2 sm:py-2.5">
            Discuss Your Project <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 inline-block ml-0.5" />
          </Link>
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

          <div className="border-b border-[var(--border-subtle)] pb-3">
            <a
              href="#approach"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-[var(--text-primary)] hover:text-[var(--bright-blue)] transition-colors"
            >
              How we work
            </a>
          </div>

          <div className="border-b border-[var(--border-subtle)] pb-3">
            <a
              href="#why-mella"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-[var(--text-primary)] hover:text-[var(--bright-blue)] transition-colors"
            >
              Why Mella
            </a>
          </div>

          <div className="border-b border-[var(--border-subtle)] pb-3">
            <Link
              href="/#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-[var(--text-primary)] hover:text-[var(--bright-blue)] transition-colors"
            >
              FAQ
            </Link>
          </div>

          <div className="pt-2">
            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-pill btn-md w-full justify-center text-sm"
            >
              Discuss Your Project <ArrowUpRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════════════
          01. HERO SECTION (With Subtle Architectural Grid Background)
          ════════════════════════════════════════════════════════════════════ */}
      <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 border-b border-[var(--border-subtle)] overflow-hidden bg-white dark:bg-[var(--bg)] text-[var(--text-primary)]">
        {/* Background Design: Precision Engineering Grid & Ambient Blue Glows */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          {/* Ambient Radiant Glows */}
          <div className="absolute top-0 right-1/4 w-[700px] h-[550px] bg-[radial-gradient(ellipse_at_center,rgba(37,99,255,0.12)_0%,transparent_70%)] pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-[600px] h-[450px] bg-[radial-gradient(ellipse_at_center,rgba(37,99,255,0.08)_0%,transparent_70%)] pointer-events-none" />
          
          {/* Architectural Blueprint Grid Pattern */}
          <svg className="absolute inset-0 w-full h-full stroke-slate-900/[0.05] dark:stroke-white/[0.06] [mask-image:radial-gradient(ellipse_at_center,white,transparent_80%)]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="services-hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
                <path d="M 48 0 L 0 0 0 48" fill="none" strokeWidth="1" />
                <circle cx="48" cy="0" r="1.5" className="fill-[#2563FF]/25 dark:fill-[#4D7CFF]/35" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#services-hero-grid)" />
          </svg>
          
          {/* Geometric Accent Circles */}
          <div className="absolute top-1/4 right-8 w-80 h-80 border border-[#2563FF]/10 rounded-full pointer-events-none [mask-image:radial-gradient(circle,white,transparent_75%)]" />
          <div className="absolute top-1/3 right-16 w-64 h-64 border border-dashed border-[#2563FF]/15 rounded-full pointer-events-none [mask-image:radial-gradient(circle,white,transparent_75%)]" />
        </div>

        <div className="section-shell relative z-10 space-y-10">
          <div className="max-w-4xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] text-xs font-mono text-[var(--bright-blue)] font-bold">
              <span className="w-2 h-2 rounded-full bg-[var(--bright-blue)] animate-pulse" />
              <span>WHAT WE DO</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.06] text-[#1237A6] dark:text-[#4D7CFF]">
              Software that works the way you <em className="italic font-normal text-[var(--bright-blue)]">do</em>.
            </h1>

            <p className="text-lg sm:text-xl text-[var(--text-secondary)] leading-relaxed max-w-2xl font-normal">
              When your business grows, the way you manage things needs to grow with it. We build software that fits your operations, simplifies everyday work, and helps your business move forward.
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <a href="#contact" className="btn-pill btn-primary btn-lg text-sm sm:text-base font-bold shadow-lg">
                Discuss Your Project <ArrowRight className="w-4 h-4 inline-block ml-1" />
              </a>
              <a href="#selected-work" className="btn-pill btn-secondary btn-lg text-sm sm:text-base font-semibold">
                Explore Our Work <ArrowUpRight className="w-4 h-4 inline-block ml-1" />
              </a>
            </div>
          </div>

          {/* Visual Platform Showcase Banner */}
          <div className="relative rounded-[32px] border border-[var(--border-subtle)] bg-[var(--surface)] p-3 sm:p-5 shadow-2xl overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg)] p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono text-[var(--bright-blue)] font-bold uppercase">
                  <Database className="w-4 h-4" />
                  <span>Centralized Operations</span>
                </div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">Business Systems</h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Consolidate inventory, weighbridges, invoicing, and approvals into a single reliable platform.
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg)] p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono text-[var(--bright-blue)] font-bold uppercase">
                  <Cpu className="w-4 h-4" />
                  <span>Custom Applications</span>
                </div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">Tailored Software</h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Web and mobile digital products engineered specifically around your clients and workflows.
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg)] p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono text-[var(--bright-blue)] font-bold uppercase">
                  <Workflow className="w-4 h-4" />
                  <span>Automated Handoffs</span>
                </div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">System Integration</h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Connect scattered tools and remove duplicate manual re-entry across your departments.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          02. THE PROBLEM (Atmospheric Blueprint Dark Backdrop: 100% White Typography)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="problem" className="relative py-20 md:py-28 bg-[#091E68] !text-white overflow-hidden" style={{ color: '#ffffff' }}>
        {/* Dynamic Architectural Grid & Ambient Atmosphere */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_45%,#000_60%,transparent_100%)] pointer-events-none" />
        <div className="absolute -top-32 -left-32 w-[550px] h-[550px] bg-[#2563FF]/25 rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-[600px] h-[600px] bg-[#1237A6]/35 rounded-full blur-[140px] pointer-events-none" />

        <div className="section-shell relative z-10 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left Column: Problem Narrative */}
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-mono !text-white font-semibold shadow-sm w-fit" style={{ color: '#ffffff' }}>
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                <span>02 · THE REALITY OF GROWTH</span>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.14] !text-white" style={{ color: '#ffffff' }}>
                  Stop working around your <em className="italic font-normal opacity-95 !text-white" style={{ color: '#ffffff' }}>software</em>.
                </h2>

                <p className="text-sm sm:text-base !text-white/90 leading-relaxed font-normal" style={{ color: 'rgba(255,255,255,0.9)' }}>
                  As your business grows, managing everything becomes harder. Information gets scattered, processes become complicated, and your team spends more time managing work than actually doing it.
                </p>

                <p className="text-sm sm:text-base !text-white/85 leading-relaxed font-normal" style={{ color: 'rgba(255,255,255,0.85)' }}>
                  You might be using several tools that don&apos;t communicate, relying on spreadsheets to keep things organized, or adjusting your processes to fit software that was never designed for your business.
                </p>

                <p className="text-sm sm:text-base !text-white/80 leading-relaxed font-normal border-l-2 border-white/30 pl-4 italic" style={{ color: 'rgba(255,255,255,0.8)' }}>
                  These problems slow your team down and make it harder to see what&apos;s happening across your business.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 !text-white font-bold text-xs sm:text-sm shadow-sm transition-all hover:scale-105"
                  style={{ color: '#ffffff' }}
                >
                  Discuss your challenges <ArrowRight className="w-4 h-4 text-white" />
                </a>
              </div>
            </div>

            {/* Right Column: 4 Problem Highlight Cards */}
            <div className="lg:col-span-7 space-y-4">
              {problems.map((prob) => (
                <div
                  key={prob.num}
                  className="rounded-2xl bg-white p-5 sm:p-6 shadow-[0_4px_24px_rgba(0,0,0,0.08)] border border-white/90 relative overflow-hidden space-y-2.5"
                >
                  {/* Decorative Geometric Pattern on Right Side (Static) */}
                  <div className="absolute right-0 top-0 bottom-0 w-28 sm:w-36 overflow-hidden pointer-events-none flex items-center justify-end pr-3 opacity-60">
                    <svg className="w-24 h-24 text-[#0A1F66]/[0.08]" viewBox="0 0 100 100" fill="none" stroke="currentColor">
                      <circle cx="80" cy="50" r="22" strokeWidth="1" strokeDasharray="3 3" />
                      <circle cx="80" cy="50" r="12" strokeWidth="1" />
                      <circle cx="80" cy="50" r="3" fill="currentColor" />
                    </svg>
                  </div>

                  <div className="relative z-10 flex items-center justify-between text-xs font-mono">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#0A1F66]/[0.08] border border-[#0A1F66]/15 text-[11px] font-mono font-bold !text-[#0A1F66] tracking-wider uppercase">
                      CHALLENGE {prob.num}
                    </span>
                    <span className="text-[11px] font-mono !text-slate-500 font-semibold">
                      Operational Impact
                    </span>
                  </div>

                  <div className="relative z-10 space-y-1 max-w-lg">
                    <div className="w-5 h-0.5 bg-[#1237A6] rounded-full" />
                    <h3 className="text-base sm:text-lg font-bold !text-[#0A1F66] tracking-tight leading-snug">
                      {prob.title}
                    </h3>
                  </div>

                  <p className="relative z-10 text-xs sm:text-[13px] !text-slate-700 leading-relaxed font-normal max-w-lg">
                    {prob.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          03. OUR SERVICES
          ════════════════════════════════════════════════════════════════════ */}
      <section id="services" className="py-20 md:py-28 bg-[var(--surface)] border-b border-[var(--border-subtle)] relative">
        <div className="section-shell space-y-14">
          <div className="max-w-3xl space-y-3">
            <span className="eyebrow">OUR SERVICES</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              The right solution for your <em className="italic font-normal text-[var(--bright-blue)]">challenge</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)]">
              Whether you need to bring your operations together, build a new digital product, or make your existing systems work better, we help you find the right solution for your business.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {/* CARD 01: BUSINESS MANAGEMENT SYSTEMS */}
            <div id="service-bms" className="scroll-mt-28 rounded-[32px] border border-[var(--border-subtle)] hover:border-[var(--border-blue)] bg-[var(--bg)] p-6 sm:p-8 flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1 shadow-sm space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2 text-xs font-mono">
                  <span className="px-3 py-1 rounded-full bg-[rgba(37,99,255,0.1)] border border-[var(--border-blue)] text-[var(--bright-blue)] font-bold">
                    Core Platform
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--border-subtle)] text-[var(--text-muted)]">
                    ERP · Inventory · Visibility
                  </span>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono uppercase text-[var(--text-muted)]">CARD 01</span>
                  <h3 className="text-2xl font-extrabold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors leading-snug">
                    Bring your business operations together.
                  </h3>
                </div>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Managing your business across multiple spreadsheets, tools, and disconnected processes makes it harder to stay organized. We build business management systems that bring your essential operations into one place, giving you better control and visibility.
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
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* CARD 02: CUSTOM SOFTWARE DEVELOPMENT */}
            <div id="service-custom" className="scroll-mt-28 rounded-[32px] border border-[var(--border-subtle)] hover:border-[var(--border-blue)] bg-[var(--bg)] p-6 sm:p-8 flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1 shadow-sm space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2 text-xs font-mono">
                  <span className="px-3 py-1 rounded-full bg-[rgba(37,99,255,0.1)] border border-[var(--border-blue)] text-[var(--bright-blue)] font-bold">
                    Custom Engineering
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--border-subtle)] text-[var(--text-muted)]">
                    Web · Mobile · Scale
                  </span>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono uppercase text-[var(--text-muted)]">CARD 02</span>
                  <h3 className="text-2xl font-extrabold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors leading-snug">
                    Build what your business actually needs.
                  </h3>
                </div>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Sometimes existing software doesn&apos;t solve the problem you&apos;re trying to address. We design and develop web and mobile applications around your requirements, your users, and the way you want your business or product to work.
                </p>
              </div>

              {/* Real-Life Urban Commute & Delivery Photo */}
              <div className="h-48 w-full rounded-2xl overflow-hidden relative border border-white/10 group-hover:scale-[1.02] transition-transform duration-500 shadow-inner bg-slate-950">
                <img
                  src="/images/projects/egre-menged.jpg"
                  alt="Custom Software Development"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-[#0A1A4A]/40 to-transparent pointer-events-none" />
              </div>

              <Link href="/services/custom-software-development" className="pt-2 flex items-center justify-between text-xs font-semibold text-[var(--bright-blue)]">
                <span>Explore Custom Software Development</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* CARD 03: SYSTEM INTEGRATION & AUTOMATION */}
            <div id="service-integration" className="scroll-mt-28 rounded-[32px] border border-[var(--border-subtle)] hover:border-[var(--border-blue)] bg-[var(--bg)] p-6 sm:p-8 flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1 shadow-sm space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2 text-xs font-mono">
                  <span className="px-3 py-1 rounded-full bg-[rgba(37,99,255,0.1)] border border-[var(--border-blue)] text-[var(--bright-blue)] font-bold">
                    Automation &amp; Data
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--border-subtle)] text-[var(--text-muted)]">
                    APIs · Pipelines · Sync
                  </span>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono uppercase text-[var(--text-muted)]">CARD 03</span>
                  <h3 className="text-2xl font-extrabold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors leading-snug">
                    Make your existing tools work together.
                  </h3>
                </div>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  When your systems don&apos;t communicate, your team ends up doing the work manually. We connect your tools, streamline workflows, and automate repetitive processes so information moves where it needs to.
                </p>
              </div>

              {/* Real-Life Industrial Food & Beverage Automated Line Photo */}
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
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          04. HOW WE APPROACH YOUR PROBLEM
          ════════════════════════════════════════════════════════════════════ */}
      <section id="approach" className="py-20 md:py-28 bg-[var(--bg)] border-b border-[var(--border-subtle)] relative">
        <div className="section-shell space-y-14">
          <div className="max-w-3xl space-y-3">
            <span className="eyebrow">OUR APPROACH</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              We start with <em className="italic font-normal text-[var(--bright-blue)]">understanding</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)]">
              Before deciding what to build, we take the time to understand how your business works, what&apos;s slowing you down, and what you actually need to improve. From there, we work with you to find the right solution, build it carefully, and make sure it works for the people who will use it every day.
            </p>
          </div>

          {/* 4-Step Milestone Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {approachSteps.map((step) => {
              const Icon = step.icon
              return (
                <div
                  key={step.step}
                  className="rounded-3xl border border-[var(--border-subtle)] hover:border-[var(--border-blue)] bg-[var(--surface)] p-6 sm:p-7 flex flex-col justify-between space-y-6 transition-all duration-300 hover:-translate-y-1 shadow-sm group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="w-10 h-10 rounded-2xl bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] text-[var(--bright-blue)] flex items-center justify-center font-mono font-extrabold text-sm">
                        {step.step}
                      </span>
                      <Icon className="w-5 h-5 text-[var(--text-muted)] group-hover:text-[var(--bright-blue)] transition-colors" />
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-xs font-mono uppercase text-[var(--bright-blue)] font-bold">
                        STEP {step.step}
                      </span>
                      <h3 className="text-lg font-extrabold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors">
                        {step.title}
                      </h3>
                    </div>

                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)] flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>{step.detail}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          05. SELECTED WORK
          ════════════════════════════════════════════════════════════════════ */}
      <section id="selected-work" className="py-20 md:py-28 bg-[var(--surface)] border-b border-[var(--border-subtle)] relative">
        <div className="section-shell space-y-14">
          <div className="max-w-3xl space-y-3">
            <span className="eyebrow">WHAT WE&apos;VE BUILT</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Built around real business <em className="italic font-normal text-[var(--bright-blue)]">needs</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)]">
              Every business has different challenges. Here&apos;s a look at some of the solutions we&apos;ve built to help businesses manage their operations, improve their processes, and bring their ideas to life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {/* PROJECT CARD 01: Steel Operations Management System */}
            <Link
              href="/projects/steel-operations-management-system"
              className="rounded-3xl border border-[var(--border-subtle)] hover:border-[var(--border-blue)] bg-[var(--bg)] p-7 space-y-5 group flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-sm overflow-hidden"
            >
              <div className="space-y-4">
                <div className="h-52 w-full rounded-2xl overflow-hidden relative border border-white/10 group-hover:scale-[1.01] transition-transform duration-500 shadow-inner bg-slate-950">
                  <img
                    src="/images/projects/steel-operations.jpg"
                    alt="Steel Operations Management System"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-[#0A1A4A]/40 to-transparent pointer-events-none" />
                </div>
                
                <div className="flex items-center gap-2 text-xs font-mono text-[var(--bright-blue)] font-bold uppercase">
                  <span>Industrial Operations ERP</span>
                  <span className="text-[var(--text-muted)]">·</span>
                  <span className="text-[var(--text-muted)]">Metallurgy</span>
                </div>

                <h3 className="text-2xl font-extrabold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors">
                  Steel Operations Management System
                </h3>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  A system designed to bring steel business operations together and make everyday management more organized.
                </p>
              </div>

              <div className="pt-2 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--bright-blue)]">
                <span>View Project</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>

            {/* PROJECT CARD 02: Egremenged */}
            <Link
              href="/projects/egre-menged"
              className="rounded-3xl border border-[var(--border-subtle)] hover:border-[var(--border-blue)] bg-[var(--bg)] p-7 space-y-5 group flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-sm overflow-hidden"
            >
              <div className="space-y-4">
                <div className="h-52 w-full rounded-2xl overflow-hidden relative border border-white/10 group-hover:scale-[1.01] transition-transform duration-500 shadow-inner bg-slate-950">
                  <img
                    src="/images/projects/egre-menged.jpg"
                    alt="Egremenged Transit Courier"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-[#0A1A4A]/40 to-transparent pointer-events-none" />
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-[var(--bright-blue)] font-bold uppercase">
                  <span>Digital Platform</span>
                  <span className="text-[var(--text-muted)]">·</span>
                  <span className="text-[var(--text-muted)]">Transit Courier</span>
                </div>

                <h3 className="text-2xl font-extrabold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors">
                  Egremenged
                </h3>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  A digital platform built to make it easier for people to discover and access the services they need.
                </p>
              </div>

              <div className="pt-2 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--bright-blue)]">
                <span>View Project</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>

            {/* PROJECT CARD 03: Advouch */}
            <a
              href="https://advouch.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-3xl border border-[var(--border-subtle)] hover:border-[var(--border-blue)] bg-[var(--bg)] p-7 space-y-5 group flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-sm overflow-hidden"
            >
              <div className="space-y-4">
                <div className="h-52 w-full rounded-2xl overflow-hidden relative border border-white/10 group-hover:scale-[1.01] transition-transform duration-500 shadow-inner bg-slate-950">
                  <img
                    src="/images/projects/advouch.jpg"
                    alt="Advouch Escrow Platform"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-[#0A1A4A]/40 to-transparent pointer-events-none" />
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-[var(--bright-blue)] font-bold uppercase">
                  <span>Escrow &amp; Payments</span>
                  <span className="text-[var(--text-muted)]">·</span>
                  <span className="text-[var(--text-muted)]">Web Product</span>
                </div>

                <h3 className="text-2xl font-extrabold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors">
                  Advouch
                </h3>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  A digital product designed to address specific user needs through a streamlined software experience.
                </p>
              </div>

              <div className="pt-2 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--bright-blue)]">
                <span>View Project</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>

            {/* PROJECT CARD 04: Mella Clinic */}
            <Link
              href="/projects/clinic-management-system"
              className="rounded-3xl border border-[var(--border-subtle)] hover:border-[var(--border-blue)] bg-[var(--bg)] p-7 space-y-5 group flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-sm overflow-hidden"
            >
              <div className="space-y-4">
                <div className="h-52 w-full rounded-2xl overflow-hidden relative border border-white/10 group-hover:scale-[1.01] transition-transform duration-500 shadow-inner bg-slate-950">
                  <img
                    src="/images/projects/clinic-system.jpg"
                    alt="Clinic Management System"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-[#0A1A4A]/40 to-transparent pointer-events-none" />
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-[var(--bright-blue)] font-bold uppercase">
                  <span>Healthcare EHR</span>
                  <span className="text-[var(--text-muted)]">·</span>
                  <span className="text-[var(--text-muted)]">Clinical Operations</span>
                </div>

                <h3 className="text-2xl font-extrabold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors">
                  Mella Clinic
                </h3>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  A clinic management solution built to help healthcare providers manage their everyday operations.
                </p>
              </div>

              <div className="pt-2 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--bright-blue)]">
                <span>View Project</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          06. INDUSTRIES
          ════════════════════════════════════════════════════════════════════ */}
      <section id="industries" className="py-20 md:py-28 bg-[var(--bg)] border-b border-[var(--border-subtle)] relative">
        <div className="section-shell space-y-14">
          <div className="max-w-3xl space-y-3">
            <span className="eyebrow">WHO WE WORK WITH</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Solutions for every <em className="italic font-normal text-[var(--bright-blue)]">industry</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)]">
              We work with businesses across different industries, taking the time to understand their specific operations, challenges, and requirements before designing a solution.
            </p>
          </div>

          {/* Photographic Full-Bleed Vignette Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industriesList.map((ind, idx) => (
              <div
                key={idx}
                className="relative h-64 sm:h-72 rounded-[28px] overflow-hidden group shadow-[0_4px_20px_rgba(0,0,0,0.12)] hover:shadow-[0_16px_36px_rgba(0,0,0,0.32)] border border-white/15 hover:border-white/35 transition-all duration-500 bg-[#080B11] flex flex-col justify-end p-6 sm:p-7"
              >
                <img
                  src={ind.image}
                  alt={ind.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent pointer-events-none transition-opacity duration-300 group-hover:opacity-95" />
                <div className="absolute inset-0 bg-[#2563FF]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="relative z-10 space-y-1 overflow-hidden">
                  <div className="w-6 h-0.5 bg-[#2563FF] rounded-full group-hover:w-12 transition-all duration-300 mb-2" />
                  <h3
                    className="text-lg sm:text-xl font-extrabold tracking-tight !text-white drop-shadow-md truncate whitespace-nowrap block"
                    style={{ color: '#ffffff' }}
                    title={ind.name}
                  >
                    {ind.name}
                  </h3>
                  <p
                    className="text-xs sm:text-sm !text-white/90 font-normal leading-normal drop-shadow-sm truncate whitespace-nowrap block"
                    style={{ color: '#ffffff' }}
                    title={ind.sub}
                  >
                    {ind.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 text-center">
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[rgba(37,99,255,0.08)] hover:bg-[rgba(37,99,255,0.15)] border border-[var(--border-blue)] text-[var(--bright-blue)] font-bold text-sm transition-all hover:scale-105"
            >
              <span>Explore the Industries We Work With</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          07. WHY WORK WITH MELLA?
          ════════════════════════════════════════════════════════════════════ */}
      <section id="why-mella" className="py-20 md:py-28 bg-[var(--surface)] border-b border-[var(--border-subtle)] relative">
        <div className="section-shell space-y-14">
          <div className="max-w-3xl space-y-3">
            <span className="eyebrow">THE MELLA DIFFERENCE</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Engineering with <em className="italic font-normal text-[var(--bright-blue)]">purpose</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)]">
              The way a project is planned, communicated, and delivered matters just as much as the software itself. We want you to understand what&apos;s being built, why it&apos;s being built, and what to expect at every stage.
            </p>
          </div>

          {/* 5 Distinct Delivery Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyPoints.map((point) => {
              const Icon = point.icon
              return (
                <div
                  key={point.num}
                  className="rounded-3xl border border-[var(--border-subtle)] hover:border-[var(--border-blue)] bg-[var(--bg)] p-7 space-y-4 flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1 shadow-sm"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-[var(--bright-blue)] uppercase tracking-wider">
                        POINT {point.num}
                      </span>
                      <div className="w-10 h-10 rounded-2xl bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] text-[var(--bright-blue)] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <h3 className="text-lg font-extrabold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors leading-snug">
                      {point.title}
                    </h3>

                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {point.desc}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center gap-1.5 text-xs text-[var(--bright-blue)] font-mono font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Included in every engagement</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          08. FINAL CTA & CONTACT FORM
          ════════════════════════════════════════════════════════════════════ */}
      <section id="contact" className="relative py-24 md:py-36 bg-[#0B0F17] text-[#F5F7FA] overflow-hidden">
        {/* Ambient Dark Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-b from-[#2563FF]/15 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="section-shell relative z-10 max-w-5xl space-y-14">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-mono text-[#4D7CFF]">
              <Sparkles className="w-3.5 h-3.5" /> Start a conversation
            </div>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.02]">
              Ready to start a <em className="italic font-normal text-[var(--bright-blue)]">conversation</em>?
            </h2>
            <p className="text-base sm:text-xl text-slate-300 leading-relaxed max-w-2xl font-normal">
              Whether you&apos;re trying to improve existing operations, replace manual processes, or build something entirely new, let&apos;s start by understanding what your business needs.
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
                    <span className="text-xs font-mono text-slate-400 block">Email us directly</span>
                    <span className="font-semibold text-white group-hover:text-[#4D7CFF]">contact_us@mellasoftware.org</span>
                  </div>
                </a>

                <a
                  href="tel:+251944741857"
                  className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-[#2563FF] transition-colors text-white group"
                >
                  <Phone className="w-5 h-5 text-[#4D7CFF] shrink-0" />
                  <div>
                    <span className="text-xs font-mono text-slate-400 block">Call our office</span>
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
                    Thank you for reaching out. We&apos;ve received your request and will be in touch to arrange an introductory consultation about your business needs.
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
                      Name or Company
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Your name or business name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 focus:border-[#2563FF] focus:outline-none text-white text-sm"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="contact-email" className="block text-xs font-mono uppercase text-slate-400">
                      Email or Phone
                    </label>
                    <input
                      id="contact-email"
                      type="text"
                      required
                      placeholder="email@company.com or +251..."
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 focus:border-[#2563FF] focus:outline-none text-white text-sm"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="contact-message" className="block text-xs font-mono uppercase text-slate-400">
                      What is your business trying to solve?
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      placeholder="Briefly describe what's slowing your operations down or what you want to build..."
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

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-pill btn-md bg-[#2563FF] text-white hover:bg-[#1237A6] justify-center text-sm font-bold w-full sm:w-auto disabled:opacity-60"
                    >
                      {isSubmitting ? 'Sending...' : 'Discuss Your Project'} <ArrowRight className="w-4 h-4 ml-1" />
                    </button>
                    <a
                      href="mailto:contact_us@mellasoftware.org"
                      className="inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-white/20 text-white hover:bg-white/10 text-sm font-medium transition-colors"
                    >
                      Contact Us Directly
                    </a>
                  </div>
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
              <Link href="/" className="brand-logo text-xl">
                <img src="/blue icon.svg" alt="Mella Emblem" className="brand-icon" />
                <span>Mella<span className="text-[#2563FF]">.</span></span>
              </Link>
              <p className="text-[var(--text-muted)] text-sm">
                Software built around how your business works.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2 font-mono">
              <span className="text-xs uppercase text-[var(--bright-blue)] font-bold">Services Navigation</span>
              <nav className="flex flex-col space-y-1.5 font-sans text-sm">
                <Link href="/" className="hover:text-[var(--text-primary)] transition-colors">Home</Link>
                <Link href="/services/business-management-systems" className="hover:text-[var(--bright-blue)] transition-colors">Business Management Systems</Link>
                <Link href="/services/custom-software-development" className="hover:text-[var(--bright-blue)] transition-colors">Custom Software Development</Link>
                <Link href="/services/system-integration-automation" className="hover:text-[var(--bright-blue)] transition-colors">System Integration &amp; Automation</Link>
                <a href="#services" className="hover:text-[var(--text-primary)] transition-colors">All Services</a>
                <a href="#approach" className="hover:text-[var(--text-primary)] transition-colors">Our Approach</a>
                <a href="#selected-work" className="hover:text-[var(--text-primary)] transition-colors">Selected Work</a>
                <Link href="/industries" className="hover:text-[var(--text-primary)] transition-colors">Industries</Link>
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
