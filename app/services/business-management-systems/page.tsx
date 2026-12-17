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
  Check,
  Package,
  ShoppingCart,
  Briefcase,
  KeyRound,
  LineChart,
  Building2,
  Truck,
  Factory,
  Store,
  TrendingUp,
  XCircle,
  Plus,
  Minus,
  AlertCircle,
  BarChart3,
  SlidersHorizontal,
  Compass,
} from 'lucide-react'
import { PageJsonLd } from '@/components/JsonLd'

export default function BusinessManagementSystemsPage() {
  const [contactSubmitted, setContactSubmitted] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<'solutions' | 'industries' | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState<'solutions' | 'industries' | null>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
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
      source: 'Business Management Systems',
    })
    setIsSubmitting(false)
    if (result.ok) {
      setContactSubmitted(true)
    } else {
      setSubmitError(result.error || 'Could not send inquiry. Please email contact_us@mellasoftware.org directly.')
    }
  }

  // 02. The 5 Real Problems
  const problemPoints = [
    {
      num: '01',
      title: "You don't have a clear picture of your business",
      desc: 'Information is spread across different tools, departments, and records. Getting accurate answers often means checking several places.',
    },
    {
      num: '02',
      title: 'Too much work happens manually',
      desc: 'Your team spends time updating records, transferring information, preparing reports, and repeating tasks that could be handled more efficiently.',
    },
    {
      num: '03',
      title: 'Things are harder to keep track of',
      desc: 'Stock, orders, transactions, employees, and daily activities become increasingly difficult to manage when there is no central system.',
    },
    {
      num: '04',
      title: 'Small mistakes create bigger problems',
      desc: 'When information is entered manually or maintained in different places, inconsistencies become harder to identify and resolve.',
    },
    {
      num: '05',
      title: 'Growth makes everything more complicated',
      desc: 'Processes that worked when your business was smaller may no longer be enough as you add employees, products, locations, or customers.',
    },
  ]

  // 04. What Can You Manage? (6 Capabilities)
  const capabilities = [
    {
      num: '01',
      title: 'Inventory & Stock',
      summary: "Know what you have, what's moving, and what needs attention without manually checking multiple records.",
      icon: Package,
      features: [
        'Stock tracking',
        'Stock movements',
        'Product management',
        'Low-stock alerts',
        'Multiple warehouse or location management',
      ],
    },
    {
      num: '02',
      title: 'Sales & Orders',
      summary: 'Keep sales activities, orders, and customer transactions organized in one place.',
      icon: ShoppingCart,
      features: [
        'Sales records',
        'Order management',
        'Customer records',
        'Sales tracking',
        'Transaction history',
      ],
    },
    {
      num: '03',
      title: 'Business Operations',
      summary: 'Manage the everyday processes that keep your business running.',
      icon: Briefcase,
      features: [
        'Operational workflows',
        'Task management',
        'Process tracking',
        'Department coordination',
        'Activity records',
      ],
    },
    {
      num: '04',
      title: 'Employees & Permissions',
      summary: 'Give your team access to the information and tools they need while maintaining control over who can do what.',
      icon: KeyRound,
      features: [
        'Employee accounts',
        'Role-based permissions',
        'Department access',
        'Activity tracking',
      ],
    },
    {
      num: '05',
      title: 'Reports & Business Insights',
      summary: 'Make it easier to understand your business performance without manually collecting information from different sources.',
      icon: LineChart,
      features: [
        'Business dashboards',
        'Sales reports',
        'Inventory reports',
        'Operational summaries',
        'Custom reports',
      ],
    },
    {
      num: '06',
      title: 'Multiple Branches & Locations',
      summary: 'If your business operates in multiple locations, manage them through a system that gives you the visibility you need.',
      icon: Building2,
      features: [
        'Branch management',
        'Location-based inventory',
        'Centralized reporting',
        'Cross-branch visibility',
      ],
    },
  ]

  // 08. Who Needs It
  const whoNeedsIt = [
    {
      title: 'Manufacturing & Industrial Businesses',
      desc: 'Managing production, materials, stock, sales, and operations across multiple processes.',
      icon: Factory,
    },
    {
      title: 'Distribution & Trading Businesses',
      desc: 'Keeping track of products, stock movements, orders, customers, and transactions.',
      icon: Truck,
    },
    {
      title: 'Retail Businesses',
      desc: 'Managing inventory, sales, products, branches, and business performance.',
      icon: Store,
    },
    {
      title: 'Growing Businesses',
      desc: 'Bringing information and processes together as the business expands and existing tools become harder to manage.',
      icon: TrendingUp,
    },
  ]

  // 09. How We Build Your System (5 Steps)
  const processSteps = [
    {
      step: '01',
      title: 'Understand your business',
      desc: 'We learn how your business operates, how your team works, and what challenges you’re facing.',
    },
    {
      step: '02',
      title: 'Define what you need',
      desc: 'We identify the essential features, workflows, priorities, and requirements for your system.',
    },
    {
      step: '03',
      title: 'Design & develop',
      desc: 'We build the system around the agreed requirements and review progress with you at key milestones.',
    },
    {
      step: '04',
      title: 'Test & implement',
      desc: 'We test the system, prepare it for deployment, and help your team transition to it.',
    },
    {
      step: '05',
      title: 'Train & support',
      desc: 'We train your employees and provide ongoing support based on your maintenance agreement.',
    },
  ]

  // 10. FAQs
  const faqs = [
    {
      q: 'What is a business management system?',
      a: "It's software that helps a business manage its important operations in one place. Depending on your needs, it can include inventory, sales, employees, operations, reporting, and other business processes.",
    },
    {
      q: 'Is this the same as ERP software?',
      a: 'Business management systems and ERP software overlap. ERP systems typically integrate several core business functions into a unified platform. We help determine the type and scope of system that best fits your business.',
    },
    {
      q: 'Can you build a system specifically for our business?',
      a: 'Yes. We design systems around your requirements, processes, and operational needs rather than forcing your business into a predefined workflow.',
    },
    {
      q: 'Can we start with only a few features?',
      a: 'Yes. The system can be planned around your priorities, with room to expand as your needs evolve.',
    },
    {
      q: 'Can you migrate our existing data?',
      a: 'Data migration can be included depending on your existing systems, data structure, and project requirements. We assess this during project planning.',
    },
    {
      q: 'Can employees have different access levels?',
      a: 'Yes. We can implement roles and permissions so employees access the functionality and information relevant to their responsibilities.',
    },
    {
      q: 'How much does a business management system cost?',
      a: 'The cost depends on the complexity of your operations, the features required, integrations, and project scope. After understanding your requirements, we can provide an appropriate estimate or proposal.',
    },
    {
      q: 'Do you provide training and support?',
      a: 'Yes. Training is included as part of every project, and ongoing support is available through maintenance agreements.',
    },
  ]

  return (
    <main id="top" className="relative min-h-screen bg-[var(--bg)] text-[var(--text-primary)] transition-colors duration-300 overflow-hidden font-sans">
      <PageJsonLd path="/services/business-management-systems" faqs={faqs} />
      {/* ── Sticky Island Header ── */}
      <header className="site-header">
        <Link href="/" className="brand-logo">
          <img src="/blue icon.svg" alt="Mella Emblem" className="brand-icon" />
          <span>Mella<span className="text-[#2563FF]">.</span></span>
        </Link>

        {/* Desktop Primary Navigation */}
        <nav className="nav-links" aria-label="Primary Navigation">
          {/* Services Dropdown */}
          <div
            className="relative group py-2"
            onMouseEnter={() => setActiveDropdown('solutions')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <Link
              href="/services"
              className="nav-link inline-flex items-center gap-1.5 px-3.5 py-1 text-xs sm:text-sm font-bold bg-[rgba(37,99,255,0.12)] border border-[var(--border-blue)] text-[var(--bright-blue)] rounded-full shadow-xs transition-colors"
            >
              <span>Services</span>
              <ChevronDown className={`w-3.5 h-3.5 text-[var(--bright-blue)] transition-transform duration-200 group-hover:rotate-180 ${activeDropdown === 'solutions' ? 'rotate-180' : ''}`} />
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
                    className="block px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-[var(--elevated)] text-[var(--bright-blue)] transition-colors font-semibold"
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

<a href="/services#approach" className="nav-link">How we work</a>
          <a href="/services#why-mella" className="nav-link">Why Mella</a>
          <Link href="/#faq" className="nav-link">FAQ</Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <a href="#contact" className="hidden sm:inline-flex btn-pill btn-md text-xs sm:text-sm px-4 sm:px-6 py-2 sm:py-2.5">
            Discuss Your Business Needs <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 inline-block ml-0.5" />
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
                  className="block py-1.5 text-[var(--bright-blue)] font-semibold transition-colors"
                >
                  Business Management Systems
                </Link>
                <Link
                  href="/services/custom-software-development"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 hover:text-[var(--bright-blue)] transition-colors"
                >
                  Custom Software Development
                </Link>
                <Link
                  href="/services/system-integration-automation"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 hover:text-[var(--bright-blue)] transition-colors"
                >
                  System Integration &amp; Automation
                </Link>
                <Link
                  href="/services"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center gap-1 font-semibold text-[var(--bright-blue)] pt-1"
                >
                  <span>View all services</span>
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
              href="/services#approach"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-[var(--text-primary)] hover:text-[var(--bright-blue)] transition-colors"
            >
              How we work
            </a>
          </div>

          <div className="border-b border-[var(--border-subtle)] pb-3">
            <a
              href="/services#why-mella"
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
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-pill btn-primary w-full text-center block py-3 text-sm font-semibold"
            >
              Discuss Your Business Needs →
            </a>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════════════
          01. HERO SECTION (White Background: Clean & Typographic, No Hero Image)
          ════════════════════════════════════════════════════════════════════ */}
      <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 border-b border-[var(--border-subtle)] overflow-hidden bg-white dark:bg-[var(--bg)] text-[var(--text-primary)]">
        {/* Subtle Ambient Background Flare */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-[#2563FF]/10 via-[#1237A6]/5 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="section-shell relative z-10 space-y-8">
          {/* Header Texts */}
          <div className="max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] text-xs font-mono text-[var(--bright-blue)] font-bold">
              <span className="w-2 h-2 rounded-full bg-[var(--bright-blue)] animate-pulse" />
              <span>BUSINESS MANAGEMENT SYSTEMS</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] text-[#1237A6] dark:text-[#4D7CFF]">
              Manage your operations in <em className="italic font-normal text-[var(--bright-blue)]">one</em> place.
            </h1>

            <p className="text-lg sm:text-xl text-[var(--text-secondary)] leading-relaxed max-w-3xl font-normal">
              When your stock is counted in one notebook, customer orders written on paper slips, and updates require calling staff across warehouses, things get lost. We build practical management systems that give you one clear view of what you have in stock, what was sold, and where your money is right now.
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <a href="#contact" className="btn-pill btn-primary text-sm sm:text-base font-bold shadow-lg shadow-blue-500/20">
                Discuss Your Business Needs <ArrowRight className="w-4 h-4 inline-block ml-1" />
              </a>
              <a href="#featured-project" className="btn-pill btn-secondary text-sm sm:text-base font-semibold">
                See Our Work <ArrowUpRight className="w-4 h-4 inline-block ml-1" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          02. THE PROBLEM (Atmospheric Blueprint Dark Backdrop: 100% White Typography)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="problem" className="relative py-20 md:py-28 bg-[#091E68] !text-white overflow-hidden" style={{ color: '#ffffff' }}>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_45%,#000_60%,transparent_100%)] pointer-events-none" />
        <div className="absolute -top-32 -left-32 w-[550px] h-[550px] bg-[#2563FF]/25 rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-[600px] h-[600px] bg-[#1237A6]/35 rounded-full blur-[140px] pointer-events-none" />

        <div className="section-shell relative z-10 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left Column: Narrative */}
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-mono !text-white font-semibold shadow-sm w-fit" style={{ color: '#ffffff' }}>
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                <span>THE CHALLENGE</span>
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.12] !text-white" style={{ color: '#ffffff' }}>
                  Running a business shouldn&apos;t be <em className="italic font-normal opacity-95 !text-white" style={{ color: '#ffffff' }}>chaotic</em>.
                </h2>

                <p className="text-sm sm:text-base !text-white/90 leading-relaxed font-normal" style={{ color: 'rgba(255,255,255,0.9)' }}>
                  When different parts of your business operate separately, getting a clear picture of what&apos;s happening takes more effort than it should.
                </p>

                <p className="text-sm sm:text-base !text-white/85 leading-relaxed font-normal" style={{ color: 'rgba(255,255,255,0.85)' }}>
                  You might be checking one spreadsheet for inventory, another for sales, asking employees for updates, and manually bringing information together just to understand how your business is performing.
                </p>

                <p className="text-sm sm:text-base !text-white/80 leading-relaxed font-normal border-l-2 border-white/30 pl-4 italic" style={{ color: 'rgba(255,255,255,0.8)' }}>
                  As your business grows, these disconnected processes become harder to manage.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 !text-white font-bold text-xs sm:text-sm shadow-sm transition-all hover:scale-105"
                  style={{ color: '#ffffff' }}
                >
                  Discuss your operational bottlenecks <ArrowRight className="w-4 h-4 text-white" />
                </a>
              </div>
            </div>

            {/* Right Column: 5 Real Pain Points */}
            <div className="lg:col-span-7 space-y-4">
              {problemPoints.map((prob) => (
                <div
                  key={prob.num}
                  className="rounded-2xl bg-white p-5 sm:p-6 shadow-[0_4px_24px_rgba(0,0,0,0.08)] border border-white/90 relative overflow-hidden space-y-2.5"
                >
                  <div className="absolute right-0 top-0 bottom-0 w-28 sm:w-36 overflow-hidden pointer-events-none flex items-center justify-end pr-3 opacity-60">
                    <svg className="w-24 h-24 text-[#0A1F66]/[0.08]" viewBox="0 0 100 100" fill="none" stroke="currentColor">
                      <circle cx="80" cy="50" r="22" strokeWidth="1" strokeDasharray="3 3" />
                      <circle cx="80" cy="50" r="12" strokeWidth="1" />
                      <circle cx="80" cy="50" r="3" fill="currentColor" />
                    </svg>
                  </div>

                  <div className="relative z-10 flex items-center justify-between text-xs font-mono">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#0A1F66]/[0.08] border border-[#0A1F66]/15 text-[11px] font-mono font-bold !text-[#0A1F66] tracking-wider uppercase">
                      PROBLEM {prob.num}
                    </span>
                    <span className="text-[11px] font-mono !text-slate-500 font-semibold">
                      Operational Friction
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
          03. THE SOLUTION (Light Blue Background: White Cards)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="solution" className="py-20 md:py-28 bg-[#F0F5FF] dark:bg-[rgba(37,99,255,0.06)] border-b border-[var(--border-subtle)] relative">
        <div className="section-shell space-y-14">
          <div className="max-w-3xl space-y-3">
            <span className="eyebrow">A BETTER WAY TO MANAGE</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Bring your operations <em className="italic font-normal text-[var(--bright-blue)]">together</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)]">
              A business management system gives you a central place to manage the operations that keep your business running. Instead of working across disconnected tools and relying on manual updates, your team can work within a system designed around your business processes.
            </p>
            <p className="text-sm sm:text-base font-semibold text-[var(--bright-blue)]">
              The system is built around what your business actually needs, not a predefined set of features you have to adapt to.
            </p>
          </div>

          {/* Connected Architecture Visualization (Crisp White Card) */}
          <div className="rounded-[32px] border border-slate-200/80 bg-white dark:bg-[var(--surface)] p-6 sm:p-10 shadow-xl relative overflow-hidden">
            <div className="text-center max-w-2xl mx-auto space-y-2 mb-8">
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--bright-blue)] font-bold">
                CONNECTED ENTERPRISE ARCHITECTURE
              </span>
              <h3 className="text-2xl font-extrabold text-[var(--text-primary)]">
                One System. Seamless Departments.
              </h3>
            </div>

            {/* Central Connected Hub */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { title: 'Inventory', sub: 'Real-time stock & raw materials', icon: Package },
                { title: 'Sales', sub: 'Customer orders & billing history', icon: ShoppingCart },
                { title: 'Operations', sub: 'Production stages & dispatch', icon: Briefcase },
                { title: 'Reports', sub: 'Live analytics & margins', icon: LineChart },
                { title: 'Employees', sub: 'Role permissions & activity', icon: KeyRound },
                { title: 'Customers', sub: 'Accounts & credit balances', icon: Users },
              ].map((item, idx) => {
                const Icon = item.icon
                return (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-200/70 bg-slate-50/80 dark:bg-[var(--elevated)] p-5 text-center flex flex-col items-center justify-between space-y-3 group hover:border-[var(--border-blue)] transition-all duration-300 shadow-sm"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] text-[var(--bright-blue)] flex items-center justify-center transition-transform group-hover:scale-110">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-xs text-[var(--text-secondary)] leading-tight">
                        {item.sub}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          04. WHAT CAN YOU MANAGE? (6 Capability Areas)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="capabilities" className="py-20 md:py-28 bg-[var(--bg)] border-b border-[var(--border-subtle)] relative">
        <div className="section-shell space-y-14">
          <div className="max-w-3xl space-y-3">
            <span className="eyebrow">BUILT AROUND YOUR OPERATIONS</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Total control over daily <em className="italic font-normal text-[var(--bright-blue)]">work</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)]">
              Every business operates differently. We identify the processes that matter most to you and bring them into a system that makes managing your day-to-day work easier.
            </p>
          </div>

          {/* 6 Capabilities Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {capabilities.map((cap) => {
              const Icon = cap.icon
              return (
                <div
                  key={cap.num}
                  className="rounded-[32px] border border-[var(--border-subtle)] hover:border-[var(--border-blue)] bg-[var(--surface)] p-6 sm:p-8 flex flex-col justify-between space-y-6 transition-all duration-300 hover:-translate-y-1 shadow-sm group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-[var(--bright-blue)] uppercase tracking-wider">
                        MODULE {cap.num}
                      </span>
                      <div className="w-10 h-10 rounded-2xl bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] text-[var(--bright-blue)] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <h3 className="text-2xl font-extrabold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors leading-snug">
                      {cap.title}
                    </h3>

                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {cap.summary}
                    </p>

                    <div className="pt-2 border-t border-[var(--border-subtle)] space-y-2">
                      <span className="text-[11px] font-mono uppercase text-[var(--text-muted)] font-semibold block">
                        Capabilities we can implement:
                      </span>
                      <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                        {cap.features.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--bright-blue)] shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <a href="#contact" className="pt-2 flex items-center justify-between text-xs font-semibold text-[var(--bright-blue)]">
                    <span>Discuss this module</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              )
            })}
          </div>

          <div className="p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] text-xs text-[var(--text-muted)] font-mono text-center max-w-3xl mx-auto">
            Note: We implement capabilities based on your verified project requirements. You only get what your business needs: nothing forced, nothing superfluous.
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          05. YOUR BUSINESS, NOT A PREDEFINED SYSTEM
          ════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-[#F0F5FF] dark:bg-[rgba(37,99,255,0.06)] border-b border-[var(--border-subtle)] relative">
        <div className="section-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="eyebrow">DESIGNED AROUND YOUR REQUIREMENTS</span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
                Tailored to your exact <em className="italic font-normal text-[var(--bright-blue)]">workflow</em>.
              </h2>

              <p className="text-base text-slate-700 dark:text-[var(--text-secondary)] leading-relaxed">
                Off-the-shelf software often comes with predefined workflows, features, and limitations. You may find yourself paying for things you don&apos;t need or adjusting your processes just to make the software work.
              </p>

              <p className="text-base font-semibold text-slate-900 dark:text-[var(--text-primary)]">
                We take a different approach.
              </p>

              <p className="text-sm text-slate-600 dark:text-[var(--text-secondary)] leading-relaxed">
                We first understand how your business operates, what your team needs, and where the current processes fall short. Then we design a system around those requirements.
              </p>

              <div className="pt-2">
                <a href="#contact" className="btn-pill btn-md text-sm font-bold">
                  Discuss Your Requirements <ArrowRight className="w-4 h-4 ml-1 inline-block" />
                </a>
              </div>
            </div>

            {/* 4 Pillars Card */}
            <div className="lg:col-span-6 space-y-4">
              {[
                {
                  title: 'Workflows that reflect how your business operates',
                  desc: 'Never force your team to adjust their proven real-world routine to match generic software menus.',
                },
                {
                  title: 'Features selected around your actual needs',
                  desc: 'Pay for and use only what delivers direct operational value, avoiding bloated menus and clutter.',
                },
                {
                  title: 'Access and permissions that fit your team',
                  desc: 'Give each employee exactly the controls and views relevant to their shift, department, and seniority.',
                },
                {
                  title: 'The ability to expand as your business changes',
                  desc: 'Add branches, new warehouses, production lines, or products as your business scales over the years.',
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200/80 bg-white dark:bg-[var(--surface)] text-slate-900 dark:text-[var(--text-primary)] p-5 space-y-1.5 flex items-start gap-4 shadow-sm hover:border-[var(--border-blue)] transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-[rgba(37,99,255,0.08)] text-[var(--bright-blue)] flex items-center justify-center shrink-0 mt-0.5 font-mono text-xs font-bold">
                    0{idx + 1}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-[var(--text-primary)]">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-[var(--text-secondary)] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          06. HOW IT CHANGES YOUR DAY-TO-DAY (Before vs After)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="comparison" className="py-20 md:py-28 bg-[var(--bg)] border-b border-[var(--border-subtle)] relative">
        <div className="section-shell space-y-14">
          <div className="max-w-3xl space-y-3">
            <span className="eyebrow">OPERATIONAL DIFFERENCE</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              The difference clarity <em className="italic font-normal text-[var(--bright-blue)]">makes</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)]">
              Instead of focusing only on software features, here is the tangible difference a unified system makes in everyday work.
            </p>
          </div>

          {/* Comparison Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* Before Card */}
            <div className="rounded-[32px] border border-rose-500/20 bg-rose-500/[0.02] p-7 sm:p-9 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-xs font-mono font-bold text-rose-500">
                  <XCircle className="w-3.5 h-3.5" />
                  <span>BEFORE A UNIFIED SYSTEM</span>
                </div>

                <h3 className="text-2xl font-extrabold text-[var(--text-primary)]">
                  Fragmented &amp; Manual Operations
                </h3>

                <ul className="space-y-4 pt-2">
                  {[
                    'Checking multiple records and notebooks to understand what is happening.',
                    'Manually updating information across different spreadsheets and paper tools.',
                    'Waiting hours or days for employees to prepare summary reports.',
                    'Finding discrepancies and losses only after problems occur.',
                    'Struggling to see what is happening across different departments or warehouses.',
                  ].map((text, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-[var(--text-secondary)]">
                      <span className="w-5 h-5 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                        ✕
                      </span>
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-rose-500/20 text-xs text-rose-600 font-mono">
                Slow decisions, repeated paperwork, and blind spots.
              </div>
            </div>

            {/* With Mella Card */}
            <div className="rounded-[32px] border border-[var(--border-blue)] bg-[rgba(37,99,255,0.03)] p-7 sm:p-9 space-y-6 flex flex-col justify-between shadow-md">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(37,99,255,0.1)] border border-[var(--border-blue)] text-xs font-mono font-bold text-[var(--bright-blue)]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>WITH A SYSTEM BUILT AROUND YOUR BUSINESS</span>
                </div>

                <h3 className="text-2xl font-extrabold text-[var(--text-primary)]">
                  Visibility, Speed &amp; Control
                </h3>

                <ul className="space-y-4 pt-2">
                  {[
                    'Access important operational information in one centralized place.',
                    'Reduce repetitive data entry and eliminate double-handling.',
                    'See operational and stock updates more clearly in real time.',
                    'Make it easier to identify issues before they become costly mistakes.',
                    'Manage your business with comprehensive visibility across every team.',
                  ].map((text, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-[var(--text-secondary)]">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[var(--border-blue)] text-xs text-[var(--bright-blue)] font-mono font-semibold">
                Clear visibility, dependable control, and faster execution.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          07. FEATURED PROJECT (Steel Operations Management System)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="featured-project" className="py-20 md:py-28 bg-[#F0F5FF] dark:bg-[rgba(37,99,255,0.06)] border-b border-[var(--border-subtle)] relative">
        <div className="section-shell space-y-12">
          <div className="max-w-3xl space-y-3">
            <span className="eyebrow">BUILT FOR REAL OPERATIONS</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Proven in real <em className="italic font-normal text-[var(--bright-blue)]">operations</em>.
            </h2>
            <p className="text-base sm:text-lg text-slate-700 dark:text-[var(--text-secondary)]">
              Managing an industrial business involves keeping track of multiple processes, products, transactions, and daily operations. We developed a management system designed to bring essential steel business operations into a more organized digital environment.
            </p>
          </div>

          {/* Visual Showcase Card */}
          <div className="rounded-[32px] border border-slate-200/80 bg-white dark:bg-[var(--surface)] text-slate-900 dark:text-[var(--text-primary)] p-6 sm:p-10 space-y-8 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-5">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--bright-blue)] font-bold uppercase">
                  <span>Industrial Case Study</span>
                  <span className="text-[var(--text-muted)]">·</span>
                  <span>Steel Manufacturing</span>
                </div>

                <h3 className="text-3xl font-extrabold text-[var(--text-primary)] leading-tight">
                  Steel Operations Management System
                </h3>

                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  Connects procurement, warehouse scrap, induction melting furnaces, weighbridge load-cells, and sales invoicing into one synchronized system.
                </p>

                <div className="space-y-3 pt-2">
                  {[
                    'Real business workflows designed around multi-shift melting lines.',
                    'Operational management unifying billeting, rolling, and dispatch.',
                    'Relevant business data calculating live cost per tonne accurately.',
                    'Purpose-built functionality with dual English and Amharic support.',
                  ].map((point, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3">
                  <Link
                    href="/projects/steel-operations-management-system"
                    className="btn-pill btn-md text-xs sm:text-sm font-bold inline-flex items-center gap-2"
                  >
                    Explore the Project <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Real Metallurgy Factory Photo (Real-Life Picture, No Dashboard, No AI) */}
              <div className="lg:col-span-7 h-72 sm:h-96 w-full rounded-2xl overflow-hidden relative border border-white/10 group-hover:scale-[1.01] transition-transform duration-500 shadow-inner bg-slate-950">
                <img
                  src="/images/projects/steel-operations.jpg"
                  alt="Steel Operations Factory & Metallurgy Production"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-[#0A1A4A]/40 to-transparent pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          08. WHO NEEDS A BUSINESS MANAGEMENT SYSTEM?
          ════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-[var(--bg)] border-b border-[var(--border-subtle)] relative">
        <div className="section-shell space-y-14">
          <div className="max-w-3xl space-y-3">
            <span className="eyebrow">WHO BENEFITS</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Built for growing <em className="italic font-normal text-[var(--bright-blue)]">businesses</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)]">
              A business management system becomes particularly valuable when your current processes can no longer keep up with the way your business operates.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whoNeedsIt.map((item, idx) => {
              const Icon = item.icon
              return (
                <div
                  key={idx}
                  className="rounded-3xl border border-[var(--border-subtle)] hover:border-[var(--border-blue)] bg-[var(--surface)] p-6 sm:p-7 flex flex-col justify-between space-y-4 group transition-all duration-300 hover:-translate-y-1 shadow-sm"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] text-[var(--bright-blue)] flex items-center justify-center transition-transform group-hover:scale-110">
                      <Icon className="w-6 h-6" />
                    </div>

                    <h3 className="text-lg font-extrabold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <a href="#contact" className="pt-2 text-xs font-semibold text-[var(--bright-blue)] flex items-center gap-1">
                    <span>Discuss this use case</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )
            })}
          </div>

          <div className="text-center text-sm font-semibold text-[var(--bright-blue)] max-w-2xl mx-auto">
            The right system depends on how your business works, not simply on the industry you&apos;re in.
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          09. HOW WE BUILD YOUR SYSTEM (5 Steps)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="process" className="py-20 md:py-28 bg-[#F0F5FF] dark:bg-[rgba(37,99,255,0.06)] border-b border-[var(--border-subtle)] relative">
        <div className="section-shell space-y-14">
          <div className="max-w-3xl space-y-3">
            <span className="eyebrow">FROM YOUR REQUIREMENTS TO A WORKING SYSTEM</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              From discovery to daily <em className="italic font-normal text-[var(--bright-blue)]">use</em>.
            </h2>
            <p className="text-base sm:text-lg text-slate-700 dark:text-[var(--text-secondary)]">
              A successful business management system isn&apos;t just about adding features. It starts with understanding your processes, identifying what needs to improve, and building something your team can actually use.
            </p>
          </div>

          {/* 5-Step Numbered Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
            {processSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-3xl border border-slate-200/80 hover:border-[var(--border-blue)] bg-white dark:bg-[var(--surface)] text-slate-900 dark:text-[var(--text-primary)] p-6 space-y-4 flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1 shadow-md"
              >
                <div className="space-y-3">
                  <span className="w-10 h-10 rounded-2xl bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] text-[var(--bright-blue)] flex items-center justify-center font-mono font-extrabold text-sm">
                    {step.step}
                  </span>

                  <h3 className="text-base font-extrabold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors leading-snug">
                    {step.title}
                  </h3>

                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          10. FAQ (Accordion)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="faq" className="py-20 md:py-28 bg-[var(--bg)] border-b border-[var(--border-subtle)] relative">
        <div className="section-shell space-y-14 max-w-4xl">
          <div className="space-y-3 text-center">
            <span className="eyebrow mx-auto">COMMON QUESTIONS</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Answers to your <em className="italic font-normal text-[var(--bright-blue)]">questions</em>.
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-[var(--text-primary)] hover:text-[var(--bright-blue)] transition-colors"
                  >
                    <span>{faq.q}</span>
                    <span className="w-7 h-7 rounded-full bg-[var(--bg)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0 text-[var(--text-secondary)]">
                      {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-subtle)] pt-3 animate-in fade-in duration-200">
                      {faq.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          11. FINAL CTA & CONTACT FORM
          ════════════════════════════════════════════════════════════════════ */}
      <section id="contact" className="relative py-24 md:py-36 bg-[#0B0F17] text-[#F5F7FA] overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-b from-[#2563FF]/15 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="section-shell relative z-10 max-w-5xl space-y-14">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-mono text-[#4D7CFF]">
              <Sparkles className="w-3.5 h-3.5" /> Start a conversation
            </div>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.02]">
              Ready to simplify your <em className="italic font-normal text-[var(--bright-blue)]">operations</em>?
            </h2>
            <p className="text-base sm:text-xl text-slate-300 leading-relaxed max-w-2xl font-normal">
              Let&apos;s understand how your business operates, where things are getting complicated, and what a better system could look like for your team. You don&apos;t need to have everything figured out before speaking with us.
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
                    <span className="text-xs font-mono text-slate-400 block">Office Location</span>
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
                    Thank you for reaching out. We&apos;ve received your request and will be in touch to arrange an introductory consultation about your business management system.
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
                      Your Name or Business Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="e.g. Dawit or Abyssinia Trading PLC"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 focus:border-[#2563FF] focus:outline-none text-white text-sm"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="contact-email" className="block text-xs font-mono uppercase text-slate-400">
                      Email or Phone Number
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
                      What operations are currently hardest to manage?
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      placeholder="Tell us briefly about your inventory, sales, paper bottlenecks, or multiple branches..."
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
                      {isSubmitting ? 'Sending...' : 'Discuss Your Business Needs'} <ArrowRight className="w-4 h-4 ml-1" />
                    </button>
                    <Link
                      href="/projects"
                      className="inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-white/20 text-white hover:bg-white/10 text-sm font-medium transition-colors"
                    >
                      View Our Projects
                    </Link>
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
              <span className="text-xs uppercase text-[var(--bright-blue)] font-bold">Explore Services</span>
              <nav className="flex flex-col space-y-1.5 font-sans text-sm">
                <Link href="/services" className="hover:text-[var(--text-primary)] transition-colors">Services Overview</Link>
                <Link href="/services/business-management-systems" className="text-[var(--bright-blue)] font-medium">Business Management Systems</Link>
                <Link href="/services/custom-software-development" className="hover:text-[var(--text-primary)] transition-colors">Custom Software Development</Link>
                <Link href="/services/system-integration-automation" className="hover:text-[var(--bright-blue)] transition-colors">System Integration &amp; Automation</Link>
                <Link href="/projects/steel-operations-management-system" className="hover:text-[var(--text-primary)] transition-colors">Steel Operations ERP</Link>
                <Link href="/projects/clinic-management-system" className="hover:text-[var(--text-primary)] transition-colors">Clinic Management System</Link>
                <Link href="/#faq" className="hover:text-[var(--text-primary)] transition-colors">FAQ</Link>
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
