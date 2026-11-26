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
  Factory,
  Stethoscope,
  ShoppingCart,
  Truck,
  UtensilsCrossed,
  GraduationCap,
  Briefcase,
  Building2,
  Package,
  Activity,
  BarChart3,
  Check,
  AlertCircle,
  Clock,
  Compass,
} from 'lucide-react'

export default function IndustriesHubPage() {
  const [activeDropdown, setActiveDropdown] = useState<'solutions' | 'industries' | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState<'solutions' | 'industries' | null>(null)
  const [filter, setFilter] = useState<string>('all')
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
      source: 'Industries',
    })
    setIsSubmitting(false)
    if (result.ok) {
      setContactSubmitted(true)
    } else {
      setSubmitError(result.error || 'Could not send inquiry. Please email contact_us@mellasoftware.org directly.')
    }
  }

  const industriesList = [
    {
      id: 'manufacturing',
      title: 'Manufacturing & Heavy Industry',
      shortTitle: 'Manufacturing',
      category: 'manufacturing',
      slug: '/industries/manufacturing',
      image: '/images/industry-manufacturing.jpg',
      icon: Factory,
      highlightWord: 'production',
      tagline: 'Connect floor shop orders, raw materials, and dispatch weighbridges.',
      desc: 'Heavy manufacturing and industrial operations require precise yield tracking, multi-stage bill of materials (BOM), scrap monitoring, and plant maintenance.',
      capabilities: [
        'Multi-stage Bill of Materials (BOM)',
        'Weighbridge scale automated serial capture',
        'Raw material scrap & melt loss calculation',
        'Machine maintenance & downtime logs',
      ],
      caseStudyTitle: 'Steel Operations & F&B Processing Systems',
      caseStudyLinks: [
        { label: 'Steel Operations ERP', href: '/projects/steel-operations-management-system' },
        { label: 'Food & Beverage Processing', href: '/projects/food-beverage-manufacturing-system' },
      ],
    },
    {
      id: 'healthcare',
      title: 'Healthcare & Clinical Operations',
      shortTitle: 'Healthcare',
      category: 'healthcare',
      slug: '/industries/healthcare',
      image: '/images/industry-healthcare.jpg',
      icon: Stethoscope,
      highlightWord: 'patients',
      tagline: 'Modern medical records, queue management, and pharmacy dispensing.',
      desc: 'Hospitals and diagnostic centers require connected patient workflows, electronic health records (EHR), automated triage, and dispensary inventory controls.',
      capabilities: [
        'Secure Electronic Health Records (EHR)',
        'Doctor queue & triage allocation',
        'Lab investigation orders & result alerts',
        'Pharmacy inventory & expiry batch tracking',
      ],
      caseStudyTitle: 'Clinic Management & Pharma Distribution',
      caseStudyLinks: [
        { label: 'Clinic EHR System', href: '/projects/clinic-management-system' },
        { label: 'Pharma Distribution System', href: '/projects/pharma-distribution-system' },
      ],
    },
    {
      id: 'retail-distribution',
      title: 'Retail, Wholesale & Distribution',
      shortTitle: 'Retail & Distribution',
      category: 'commercial',
      slug: '/industries/retail-distribution',
      image: '/images/industry-retail.jpg',
      icon: ShoppingCart,
      highlightWord: 'inventory',
      tagline: 'Multi-branch retail point of sale, central warehousing, and B2B pricing.',
      desc: 'Retail chains and wholesale distributors need unified stock visibility across branches, barcode scanner checkouts, tiered customer pricing, and VAT invoicing.',
      capabilities: [
        'Multi-branch real-time stock reconciliation',
        'Barcode POS with offline cash drawer sync',
        'Wholesale proforma & withholding tax invoices',
        'Automated purchase reorder thresholds',
      ],
      caseStudyTitle: 'Building Materials & E-Commerce Escrow',
      caseStudyLinks: [
        { label: 'Building Materials Trading', href: '/projects/building-materials-trading-system' },
        { label: 'Mizan.net Escrow Platform', href: '/projects/mizan-net' },
      ],
    },
    {
      id: 'logistics',
      title: 'Logistics, Freight & Warehousing',
      shortTitle: 'Logistics',
      category: 'logistics',
      slug: '/industries/logistics',
      image: '/images/projects/warehouse-logistics.jpg',
      icon: Truck,
      highlightWord: 'freight',
      tagline: 'Fleet dispatch waybills, bin aisle storage, and 3PL cargo handling.',
      desc: 'Third-party logistics providers and fleet operators need barcode pallet tracking, multi-drop route delivery manifests, driver expenses, and vehicle tracking.',
      capabilities: [
        'Bin & aisle 3D storage location mapping',
        'Multi-drop fleet waybill & manifest printouts',
        'Fuel vouchers, trip per-diem & maintenance',
        'Third-party logistics (3PL) storage billing',
      ],
      caseStudyTitle: 'Warehouse Logistics & Egre Menged Transit',
      caseStudyLinks: [
        { label: 'Warehouse Logistics System', href: '/projects/warehouse-logistics-system' },
        { label: 'Egre Menged Transit & Fleet', href: '/projects/egre-menged' },
      ],
    },
    {
      id: 'hospitality',
      title: 'Hospitality & Food Service',
      shortTitle: 'Hospitality',
      category: 'commercial',
      slug: '/industries/hospitality',
      image: '/images/industry-hospitality.jpg',
      icon: UtensilsCrossed,
      highlightWord: 'service',
      tagline: 'High-speed table management, kitchen tickets, and recipe costing.',
      desc: 'Restaurants, cafes, and hospitality venues require instant order transmission from floor tablets to kitchen screens, table split billing, and ingredient tracking.',
      capabilities: [
        'Table layout visual map & server allocation',
        'Kitchen Display System (KDS) live routing',
        'Split check, service charge & credit billing',
        'Recipe raw ingredient portion deduction',
      ],
      caseStudyTitle: 'Restaurant & POS Hospitality Suite',
      caseStudyLinks: [
        { label: 'Restaurant Management System', href: '/projects/restaurant-management-system' },
      ],
    },
    {
      id: 'education',
      title: 'Education & School Administration',
      shortTitle: 'Education',
      category: 'education',
      slug: '/industries/education',
      image: '/images/industry-education.jpg',
      icon: GraduationCap,
      highlightWord: 'learning',
      tagline: 'Student academic records, term grade cards, and fee billing.',
      desc: 'Primary, secondary, and higher education institutions need automated student admissions, class scheduling, weighted GPA report cards, and tuition tracking.',
      capabilities: [
        'Student enrollment & cumulative academic records',
        'Term gradebook & automated report card cards',
        'Tuition installment plans & bank slip receipting',
        'Staff attendance & timetable scheduling',
      ],
      caseStudyTitle: 'K-12 School Management Suite',
      caseStudyLinks: [
        { label: 'School Management System', href: '/projects/school-management-system' },
      ],
    },
    {
      id: 'professional-services',
      title: 'Professional Services & Real Estate',
      shortTitle: 'Professional Services',
      category: 'commercial',
      slug: '/industries/professional-services',
      image: '/images/industry-professional.jpg',
      icon: Briefcase,
      highlightWord: 'contracts',
      tagline: 'Property leases, tenant rent invoicing, and client contract milestones.',
      desc: 'Commercial property managers, legal advisors, and corporate services need automated lease renewals, utility surcharge calculations, and milestone contracts.',
      capabilities: [
        'Commercial property lease & unit vacancy map',
        'Automated monthly rent invoice & penalty generation',
        'Contract milestone escrow & approval workflows',
        'Maintenance service ticketing & vendor dispatch',
      ],
      caseStudyTitle: 'Property Rental & Digital Voucher Systems',
      caseStudyLinks: [
        { label: 'Property Rental System', href: '/projects/property-rental-management-system' },
        { label: 'AdVouch Escrow & Media', href: '/projects/advouch' },
      ],
    },
  ]

  const filteredIndustries =
    filter === 'all'
      ? industriesList
      : industriesList.filter((item) => item.category === filter || item.id === filter)

  return (
    <main id="top" className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] transition-colors duration-300 relative selection:bg-[#2563FF] selection:text-white">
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

          {/* Industries Dropdown (ACTIVE ON THIS PAGE) */}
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
            Discuss Your Sector →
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

          <div className="border-b border-[var(--border-subtle)] pb-3">
            <button
              type="button"
              onClick={() => setMobileExpanded(mobileExpanded === 'industries' ? null : 'industries')}
              className="w-full flex items-center justify-between py-2 text-base font-semibold text-[var(--bright-blue)]"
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
            <Link
              href="/services#approach"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-[var(--text-primary)] hover:text-[var(--bright-blue)] transition-colors"
            >
              How we work
            </Link>
          </div>

          <div className="border-b border-[var(--border-subtle)] pb-3">
            <Link
              href="/services#why-mella"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-[var(--text-primary)] hover:text-[var(--bright-blue)] transition-colors"
            >
              Why Mella
            </Link>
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
              Discuss Your Sector →
            </a>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════════════
          01. HERO SECTION (White Background — Short Bold Title)
          ════════════════════════════════════════════════════════════════════ */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28 border-b border-[var(--border-subtle)] relative overflow-hidden bg-white dark:bg-[var(--bg)] text-[var(--text-primary)]">
        <div className="section-shell relative z-10 space-y-12">
          <div className="max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] text-xs font-mono text-[var(--bright-blue)] font-bold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-[var(--bright-blue)] animate-pulse" />
              <span>INDUSTRIES &amp; SECTORS</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.06] text-[#1237A6] dark:text-[#4D7CFF]">
              Software tailored to your <em className="italic font-normal text-[var(--bright-blue)]">industry</em>.
            </h1>

            <p className="text-lg sm:text-xl text-[var(--text-secondary)] font-light leading-relaxed max-w-3xl">
              Generic off-the-shelf software forces unique businesses into rigid templates. We design, engineer, and deploy operational software tailored to the exact regulatory, logistical, and workflow realities of your sector.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a href="#sectors" className="btn-pill btn-primary text-sm px-7 py-3.5 shadow-lg">
                Explore All 7 Sectors ↓
              </a>
              <a href="#contact" className="btn-pill btn-secondary text-sm px-7 py-3.5">
                Discuss Your Custom Stack
              </a>
            </div>
          </div>

          {/* Interactive Filter Pills */}
          <div className="pt-6 border-t border-[var(--border-subtle)] flex flex-wrap gap-2.5 items-center">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mr-2">Filter by Sector:</span>
            {[
              { key: 'all', label: 'All 7 Sectors' },
              { key: 'manufacturing', label: 'Manufacturing' },
              { key: 'healthcare', label: 'Healthcare' },
              { key: 'commercial', label: 'Retail & Commercial' },
              { key: 'logistics', label: 'Logistics & 3PL' },
              { key: 'education', label: 'Education' },
            ].map((btn) => (
              <button
                key={btn.key}
                type="button"
                onClick={() => setFilter(btn.key)}
                className={`text-xs px-4 py-2 rounded-full border transition-all ${
                  filter === btn.key
                    ? 'bg-[var(--bright-blue)] border-[var(--bright-blue)] text-white font-semibold shadow-sm'
                    : 'bg-[var(--surface)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-blue)] hover:text-[var(--text-primary)]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          02. THE CHALLENGE (Blue Background with Pattern)
          ════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-[#0B1536] text-white relative overflow-hidden border-b border-white/10">
        {/* Subtle Blueprint Pattern Overlay */}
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
              THE SECTOR GAP
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-white">
              Why generic software fails specific <em className="italic font-normal text-[var(--bright-blue)]">operations</em>.
            </h2>
            <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed">
              Standard commercial software assumes every business follows textbook sales cycles. When confronted with real-world sector friction, generic tools quickly collapse into disconnected spreadsheets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: '01',
                title: 'Rigid data models block real processes',
                highlight: 'data',
                desc: 'Standard tools cannot handle batch expiration dates, raw scrap deductions, multi-truck dispatches, or clinical triage stages.',
              },
              {
                num: '02',
                title: 'Departments operate in isolated silos',
                highlight: 'isolated',
                desc: 'The warehouse uses one spreadsheet, accounting uses another, and sales is completely disconnected from real inventory counts.',
              },
              {
                num: '03',
                title: 'Inflexible local fiscal compliance',
                highlight: 'fiscal',
                desc: 'International platforms fail to accommodate local VAT, withholding tax calculations, multi-currency receipts, and bank deposit slips.',
              },
              {
                num: '04',
                title: 'Recurring fees for unused features',
                highlight: 'unused',
                desc: 'Businesses pay expensive monthly per-seat licenses for bloated modules while their essential daily workflows remain manual.',
              },
            ].map((p, idx) => (
              <div
                key={idx}
                className="rounded-3xl p-7 bg-white/5 border border-white/10 hover:border-[var(--bright-blue)] transition-all duration-300 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <span className="text-xs font-mono text-[var(--bright-blue)] font-bold">{p.num}</span>
                  <h3 className="text-lg font-bold text-white leading-snug">
                    {p.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed font-light">
                    {p.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          03. ALL 7 INDUSTRY SECTORS GALLERY (Light Blue Background — White Cards)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="sectors" className="py-20 md:py-32 bg-[rgba(37,99,255,0.03)] border-b border-[var(--border-subtle)] relative">
        <div className="section-shell space-y-16">
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow">OUR SECTORS</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Tailored software built for every <em className="italic font-normal text-[var(--bright-blue)]">sector</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] font-light leading-relaxed">
              Explore how we translate specialized operational requirements into resilient, automated business platforms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredIndustries.map((ind) => {
              const IconComp = ind.icon
              return (
                <div
                  key={ind.id}
                  className="rounded-3xl bg-white dark:bg-[var(--surface)] border border-[var(--border-subtle)] hover:border-[var(--border-blue)] transition-all duration-300 shadow-md hover:shadow-xl flex flex-col justify-between overflow-hidden group"
                >
                  <div>
                    {/* Real-Life Photographic Card Header with subtle Black-to-Blue overlay */}
                    <div className="h-52 w-full relative overflow-hidden bg-slate-950">
                      <img
                        src={ind.image}
                        alt={ind.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-[#0A1A4A]/40 to-transparent pointer-events-none" />
                      
                      <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-xs font-mono text-[var(--bright-blue)] font-bold">
                        <IconComp className="w-3.5 h-3.5 text-[var(--bright-blue)]" />
                        <span>{ind.shortTitle}</span>
                      </div>
                    </div>

                    {/* Card Content (Always high contrast on White background) */}
                    <div className="p-7 space-y-4">
                      <h3 className="text-xl font-bold tracking-tight text-[#1237A6] dark:text-[#4D7CFF] group-hover:text-[var(--bright-blue)] transition-colors">
                        {ind.title.split(' ')[0]} {ind.title.split(' ').slice(1, -1).join(' ')}{' '}
                        <em className="italic font-normal text-[var(--bright-blue)]">
                          {ind.title.split(' ').slice(-1)[0]}
                        </em>
                      </h3>

                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed font-light">
                        {ind.desc}
                      </p>

                      {/* Capabilities Checklist */}
                      <div className="pt-2 space-y-2 border-t border-[var(--border-subtle)]">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] block">
                          Key Workflows Automated:
                        </span>
                        {ind.capabilities.map((cap, cIdx) => (
                          <div key={cIdx} className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[var(--bright-blue)] shrink-0 mt-0.5" />
                            <span>{cap}</span>
                          </div>
                        ))}
                      </div>

                      {/* Related Real-Life Case Study Links */}
                      <div className="pt-3 border-t border-[var(--border-subtle)] space-y-1.5">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] block">
                          Related Systems:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {ind.caseStudyLinks.map((cs, csIdx) => (
                            <Link
                              key={csIdx}
                              href={cs.href}
                              className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-[rgba(37,99,255,0.06)] hover:bg-[rgba(37,99,255,0.14)] text-[var(--bright-blue)] font-medium transition-colors"
                            >
                              <span>{cs.label}</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Action Link */}
                  <div className="p-7 pt-0">
                    <Link
                      href={ind.slug}
                      className="btn-pill btn-secondary w-full text-center flex items-center justify-center gap-2 text-xs font-semibold py-3 group-hover:border-[var(--border-blue)]"
                    >
                      <span>Explore {ind.shortTitle} Systems</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[var(--bright-blue)] transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          04. CORE ARCHITECTURAL PILLARS (Dark / Elevated Background)
          ════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-[var(--bg)] border-b border-[var(--border-subtle)] relative">
        <div className="section-shell space-y-14">
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow">ENGINEERING ADVANTAGE</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Engineered for real-world <em className="italic font-normal text-[var(--bright-blue)]">reliability</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] font-light leading-relaxed">
              Every system we engineer is fortified with battle-tested architectural pillars designed specifically for emerging markets and high-volume operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Offline local synchronization',
                highlight: 'offline',
                desc: 'Cash drawers, factory floors, and warehouse handhelds continue working during local network drops, auto-syncing when internet returns.',
                icon: Cpu,
              },
              {
                title: 'Hardware & sensor integration',
                highlight: 'hardware',
                desc: 'Direct serial and network bridges to weighbridge scales, thermal receipt printers, barcode readers, and diagnostic lab equipment.',
                icon: Workflow,
              },
              {
                title: 'Strict role-based audit logs',
                highlight: 'audit',
                desc: 'Granular multi-level authorization prevents unauthorized voids, price tampering, or backdated ledger alterations.',
                icon: ShieldCheck,
              },
              {
                title: 'Built-in fiscal compliance',
                highlight: 'fiscal',
                desc: 'Automated 15% VAT, withholding tax calculations, proforma invoices, and official tax authority ledger export capabilities.',
                icon: BarChart3,
              },
              {
                title: 'Multi-branch centralization',
                highlight: 'centralization',
                desc: 'Head office gains real-time visibility into branch inventory, daily gross margins, cash balances, and staff performance.',
                icon: Building2,
              },
              {
                title: 'Dedicated ongoing SLA support',
                highlight: 'support',
                desc: 'Local engineering team in Addis Ababa providing proactive maintenance, automated database backups, and rapid on-site assistance.',
                icon: Headphones,
              },
            ].map((col, idx) => {
              const PillarIcon = col.icon
              return (
                <div
                  key={idx}
                  className="rounded-3xl p-7 bg-[var(--surface)] border border-[var(--border-subtle)] hover:border-[var(--border-blue)] transition-all space-y-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] flex items-center justify-center text-[var(--bright-blue)]">
                    <PillarIcon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#1237A6] dark:text-[#4D7CFF]">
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
          05. HOW WE ADAPT TO YOUR SECTOR (Surface Tone Background)
          ════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-[var(--surface)] border-b border-[var(--border-subtle)] relative">
        <div className="section-shell space-y-14">
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow">OUR METHODOLOGY</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              How we understand your <em className="italic font-normal text-[var(--bright-blue)]">operations</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] font-light leading-relaxed">
              We do not build software from behind a desk. We spend time on your factory floor, inside your clinic, or behind your cash counters to map how work actually gets done.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'On-site operational immersion',
                desc: 'We shadow your team, observe physical handoffs, inspect paperwork, and document exact friction points.',
              },
              {
                step: '02',
                title: 'Custom architecture design',
                desc: 'We map out custom database schemas, role permissions, approval chains, and hardware interfaces.',
              },
              {
                step: '03',
                title: 'Phased pilot deployment',
                desc: 'We roll out the platform in parallel with your legacy workflow to ensure zero operational disruption or data loss.',
              },
              {
                step: '04',
                title: 'Staff training & local SLA',
                desc: 'We conduct hands-on training for all operators, managers, and accountants, backed by ongoing support.',
              },
            ].map((st, sIdx) => (
              <div
                key={sIdx}
                className="rounded-3xl p-7 bg-[var(--bg)] border border-[var(--border-subtle)] hover:border-[var(--border-blue)] transition-all space-y-4"
              >
                <span className="text-xs font-mono text-[var(--bright-blue)] font-bold">STAGE {st.step}</span>
                <h3 className="text-base font-bold text-[var(--text-primary)]">
                  {st.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed font-light">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          06. FREQUENTLY ASKED QUESTIONS (Light Subtle Background)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="faq" className="py-20 md:py-28 bg-[rgba(37,99,255,0.02)] border-b border-[var(--border-subtle)] relative">
        <div className="section-shell space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow">COMMON QUESTIONS</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Questions about sector-specific <em className="italic font-normal text-[var(--bright-blue)]">systems</em>.
            </h2>
          </div>

          <div className="max-w-3xl space-y-4">
            {[
              {
                q: 'How does Mella ensure the software fits our specific industry rules?',
                a: 'We never deploy one-size-fits-all software. Every deployment starts with an in-depth operational discovery where our software architects map your real workflows, compliance rules, tax standards, and hardware requirements.',
              },
              {
                q: 'Can the system connect with our existing hardware like barcode scanners and weighbridges?',
                a: 'Yes. We build custom serial, USB, and network hardware bridges that automatically stream data from industrial scales, handheld barcode scanners, POS receipt printers, and medical lab analyzers directly into the application.',
              },
              {
                q: 'What happens during local internet disruptions?',
                a: 'Our systems support offline-first local deployment architectures. Cash registers, factory floor tracking, and clinic triage continue operating smoothly without active internet, automatically synchronizing with the central server when connectivity resumes.',
              },
              {
                q: 'How long does a sector-tailored system implementation take?',
                a: 'Typical enterprise rollouts take between 4 to 12 weeks depending on complexity, data migration scope, and hardware integrations. We employ phased milestones so your critical departments begin seeing improvements early in the rollout.',
              },
              {
                q: 'Do you provide on-site training and ongoing system maintenance?',
                a: 'Yes. Our Addis Ababa engineering team provides comprehensive, role-specific staff training manuals and video walkthroughs, accompanied by SLA-backed ongoing support, regular security patches, and cloud backup management.',
              },
            ].map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[var(--border-subtle)] bg-white dark:bg-[var(--surface)] overflow-hidden transition-colors"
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
          07. CONTACT & SECTOR CONSULTATION CLIMAX
          ════════════════════════════════════════════════════════════════════ */}
      <section id="contact" className="py-20 md:py-32 bg-[var(--bg)] relative overflow-hidden">
        <div className="section-shell space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <span className="eyebrow">START THE CONVERSATION</span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
                Let us build for your <em className="italic font-normal text-[var(--bright-blue)]">sector</em>.
              </h2>
              <p className="text-base sm:text-lg text-[var(--text-secondary)] font-light leading-relaxed">
                Tell us about your industry, current operational bottlenecks, and what tools you are using today. We will schedule an exploratory technical consultation with zero obligation.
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

            {/* Consultation Request Form */}
            <div className="rounded-3xl p-8 sm:p-10 bg-[var(--surface)] border border-[var(--border-subtle)] shadow-xl relative">
              {contactSubmitted ? (
                <div className="text-center py-12 space-y-4 animate-in fade-in">
                  <div className="w-16 h-16 rounded-full bg-[rgba(37,99,255,0.12)] border border-[var(--border-blue)] flex items-center justify-center mx-auto text-[var(--bright-blue)]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-[var(--text-primary)]">Inquiry Received</h3>
                  <p className="text-sm text-[var(--text-secondary)] max-w-sm mx-auto">
                    Thank you. Our solutions engineer will review your industry requirements and reach out within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="text-xl font-bold text-[var(--text-primary)]">Schedule an Industry Discovery Call</h3>
                  <div>
                    <label className="text-xs font-semibold text-[var(--text-secondary)] block mb-1.5">
                      Your Name &amp; Company
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Dawit Haile, National Steel PLC"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[var(--bg)] border border-[var(--border-subtle)] focus:border-[var(--bright-blue)] text-sm text-[var(--text-primary)] outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-[var(--text-secondary)] block mb-1.5">
                      Contact Information (Phone or Email)
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. dawit@example.com or +251 911 000 000"
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[var(--bg)] border border-[var(--border-subtle)] focus:border-[var(--bright-blue)] text-sm text-[var(--text-primary)] outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-[var(--text-secondary)] block mb-1.5">
                      Your Industry &amp; Key Challenges
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Describe your operational workflow and what problems you want to eliminate..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[var(--bg)] border border-[var(--border-subtle)] focus:border-[var(--bright-blue)] text-sm text-[var(--text-primary)] outline-none transition-colors"
                    />
                  </div>

                  {submitError && (
                    <p className="text-xs text-red-500 bg-red-500/10 border border-red-500/30 rounded-xl px-3.5 py-2.5">
                      {submitError}
                    </p>
                  )}

                  <button type="submit" disabled={isSubmitting} className="btn-pill btn-primary w-full py-3.5 text-sm font-semibold shadow-lg disabled:opacity-60">
                    Request Exploratory Meeting →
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
            <span>— Addis Ababa, Ethiopia</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/services" className="hover:text-[var(--bright-blue)] transition-colors">Services</Link>
            <Link href="/projects" className="hover:text-[var(--bright-blue)] transition-colors">Projects</Link>
            <Link href="/industries" className="text-[var(--bright-blue)] font-bold">Industries</Link>
            <a href="#top" className="hover:text-[var(--text-primary)] transition-colors">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
