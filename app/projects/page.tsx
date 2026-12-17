'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Stethoscope,
  Truck,
  ShieldCheck,
  Scale,
  GraduationCap,
  UtensilsCrossed,
  Pill,
  Factory,
  Warehouse,
  Building2,
  Home,
  ChevronDown,
  Menu,
  X,
  Sparkles,
  Layers,
  Cpu,
} from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'
import { PageJsonLd } from '@/components/JsonLd'

interface ProjectItem {
  slug: string
  title: string
  subtitle: string
  category: string
  industry: string
  industryFilter: 'all' | 'manufacturing' | 'healthcare' | 'logistics' | 'commercial' | 'digital'
  isInHouse?: boolean
  logoBg?: string
  logoFit?: string
  description: string
  highlights: string[]
  icon: React.ComponentType<{ className?: string }>
  image?: string
  gradient: string
  isExternal?: boolean
  externalUrl?: string
}

const projects: ProjectItem[] = [
  {
    slug: 'steel-operations-management-system',
    title: 'Steel Operations Management System',
    subtitle: 'Industrial Metallurgy & Rolling Mill ERP',
    category: 'Business Management System',
    industry: 'Manufacturing & Metallurgy',
    industryFilter: 'manufacturing',
    description:
      'An end-to-end manufacturing platform unifying raw scrap weighbridge intake, induction furnace heats, rolling line yields, and multi-truck dispatch billing.',
    highlights: ['8 Integrated Modules', 'Weighbridge Load-Cell Sync', 'Bilingual EN / አማርኛ', 'Batch Yield & Scrap Tracking'],
    icon: Boxes,
    image: '/images/projects/steel-operations.jpg',
    gradient: 'from-[#0A192F] via-[#102A4C] to-[#1E3A8A]',
  },
  {
    slug: 'clinic-management-system',
    title: 'Clinic Management System',
    subtitle: 'Healthcare EHR & Clinical Operations',
    category: 'Business Management System',
    industry: 'Healthcare & Medical',
    industryFilter: 'healthcare',
    description:
      'A patient-centered clinical workflow engine handling electronic health records, outpatient triage queues, automated lab orders, and pharmacy dispensing.',
    highlights: ['ICD-11 Diagnostic Records', 'Live Pharmacy Deduction', 'Confidential Triaging', 'Automated Insurance Billing'],
    icon: Stethoscope,
    image: '/images/projects/clinic-system.jpg',
    gradient: 'from-[#06202A] via-[#0E4459] to-[#0D9488]',
  },
  {
    slug: 'egre-menged',
    title: 'Egre Menged (እግረ መንገድ)',
    subtitle: 'Crowd-Powered Delivery & Transit Network',
    category: 'Custom Software Development',
    industry: 'Logistics & Transit',
    industryFilter: 'logistics',
    isInHouse: true,
    logoBg: 'bg-[#FAF7F0]',
    logoFit: 'object-contain p-3',
    description:
      'A crowd-powered logistics marketplace connecting senders with verified daily commuters traveling in the same direction, backed by Fayda ID verification.',
    highlights: ['Fayda National ID Sync', 'Dynamic QR Handshake', 'Real-Time GPS Route Matching', 'Escrow Payout Releases'],
    icon: Truck,
    image: '/images/projects/egre-menged-logo.jpg',
    gradient: 'from-[#0C1527] via-[#152B52] to-[#2563FF]',
  },
  {
    slug: 'advouch',
    title: 'AdVouch Escrow Platform',
    subtitle: 'Digital Advertising Escrow & Campaign Governance',
    category: 'Custom Software Development',
    industry: 'Digital Products & Media',
    industryFilter: 'digital',
    isInHouse: true,
    logoBg: 'bg-[#092329]',
    logoFit: 'object-cover',
    description:
      'A milestone-based escrow platform protecting advertiser capital and ensuring marketing creators get paid promptly upon verified deliverables.',
    highlights: ['Milestone Escrow Vaults', 'Automated Dispute Arbiter', 'Multi-Currency Settlement', 'Multi-Tier Approvals'],
    icon: ShieldCheck,
    image: '/images/projects/advouch-logo.jpg',
    gradient: 'from-[#1A102F] via-[#2D1B4E] to-[#6366F1]',
  },
  {
    slug: 'mizan-net',
    title: 'Mizan Net Jurisprudence Engine',
    subtitle: 'Legal Intelligence & Case Law Search Platform',
    category: 'Custom Software Development',
    industry: 'Legal & Professional Services',
    industryFilter: 'commercial',
    description:
      'A legal research platform indexing thousands of Ethiopian Federal Supreme Court Cassation decisions with full-text Amharic search and citation trees.',
    highlights: ['Amharic Morphological Search', 'Cassation Bench Precedents', 'Annotated Legal Statutes', 'Practitioner Subscriptions'],
    icon: Scale,
    image: '/images/projects/mizan-net.jpg',
    gradient: 'from-[#1A1C23] via-[#2D3139] to-[#3B82F6]',
  },
  {
    slug: 'school-management-system',
    title: 'School Management System',
    subtitle: 'Academic Administration & Student Lifecycle Portal',
    category: 'Business Management System',
    industry: 'Education & Training',
    industryFilter: 'commercial',
    description:
      'A comprehensive educational portal unifying admissions, fee collection, grade transcripts, attendance tracking, and parent communication.',
    highlights: ['Parent Mobile Portal', 'Tuition & Payment Integration', 'Automated Report Cards', 'Staff & Timetable Scheduling'],
    icon: GraduationCap,
    image: '/images/projects/school-system.jpg',
    gradient: 'from-[#08201D] via-[#134E48] to-[#10B981]',
  },
  {
    slug: 'restaurant-management-system',
    title: 'Restaurant POS & Kitchen System',
    subtitle: 'Hospitality Point of Sale & Inventory Platform',
    category: 'Business Management System',
    industry: 'Hospitality & Food Service',
    industryFilter: 'commercial',
    description:
      'A fast hospitality operations suite with kitchen display terminals, table bill-splitting, ingredient-level recipe costing, and floor management.',
    highlights: ['Split-Bill Point of Sale', 'Real-Time Kitchen Display', 'Recipe Ingredient Depletion', 'Shift Cash Reconciliation'],
    icon: UtensilsCrossed,
    image: '/images/projects/restaurant-system.jpg',
    gradient: 'from-[#261309] via-[#4D2813] to-[#F97316]',
  },
  {
    slug: 'pharma-distribution-system',
    title: 'Pharma Distribution System',
    subtitle: 'Pharmaceutical Wholesale & Batch Expiry Tracking',
    category: 'Business Management System',
    industry: 'Pharmaceuticals & Wholesale',
    industryFilter: 'healthcare',
    description:
      'A regulated wholesale distribution system managing batch traceability, FEFO (First-Expired First-Out) picking, temperature control logs, and credit limits.',
    highlights: ['FEFO Inventory Picking', 'Batch & Expiry Recall Engine', 'EFDA Regulatory Compliance', 'Pharmacy Credit Portals'],
    icon: Pill,
    image: '/images/projects/pharma-distribution.jpg',
    gradient: 'from-[#0A221C] via-[#114B3E] to-[#14B8A6]',
  },
  {
    slug: 'food-beverage-manufacturing-system',
    title: 'Food & Beverage Manufacturing System',
    subtitle: 'F&B Processing, Quality Assurance & Batch Tracking',
    category: 'Business Management System',
    industry: 'Food Processing & Manufacturing',
    industryFilter: 'manufacturing',
    description:
      'A food processing ERP tracking raw crop intake, recipe batching, sterilization parameters, expiry batch coding, and cold-chain dispatch logistics.',
    highlights: ['HACCP Quality Control', 'Recipe Versioning & Yields', 'Cold-Chain Dispatch Logs', 'Multi-Packaging Serialization'],
    icon: Factory,
    image: '/images/projects/food-beverage.jpg',
    gradient: 'from-[#1F1708] via-[#3D2E10] to-[#EAB308]',
  },
  {
    slug: 'warehouse-logistics-system',
    title: 'Warehouse Logistics System',
    subtitle: 'Multi-Facility Storage & Freight Management',
    category: 'Business Management System',
    industry: 'Warehousing & 3PL Logistics',
    industryFilter: 'logistics',
    description:
      'A modern warehouse management suite handling rack bin-locations, cross-docking, barcode scanning, fleet truck allocation, and 3PL client billing.',
    highlights: ['Bin & Aisle Location Map', 'Handheld Barcode Dispatch', 'Third-Party Logistics Billing', 'Fleet Waybill Generation'],
    icon: Warehouse,
    image: '/images/projects/warehouse-logistics.jpg',
    gradient: 'from-[#0D1F2D] via-[#1A384F] to-[#0284C7]',
  },
  {
    slug: 'building-materials-trading-system',
    title: 'Building Materials Trading System',
    subtitle: 'Wholesale Hardware, Cement & Steel Trading Portal',
    category: 'Business Management System',
    industry: 'Construction & Trading',
    industryFilter: 'commercial',
    description:
      'A high-volume trading platform managing contractor credit accounts, tiered volume discounting, yard weighbridges, and bulk transport dispatch.',
    highlights: ['Contractor Credit Accounts', 'Tiered Volume Price Lists', 'Split-Yard Yard Transfers', 'Proforma & Tax Invoicing'],
    icon: Building2,
    image: '/images/projects/building-materials.jpg',
    gradient: 'from-[#1C1917] via-[#292524] to-[#78716C]',
  },
  {
    slug: 'property-rental-management-system',
    title: 'Property Rental Management System',
    subtitle: 'Commercial Real Estate & Residential Lease Portal',
    category: 'Business Management System',
    industry: 'Real Estate & Property',
    industryFilter: 'commercial',
    description:
      'A property operations system managing multi-tenant leases, automated monthly rent invoicing, utility sub-metering, and maintenance work orders.',
    highlights: ['Automated Rent Invoices', 'Utility Sub-Meter Readings', 'Tenant Self-Service Portal', 'Maintenance Work Orders'],
    icon: Home,
    image: '/images/projects/property-rental.jpg',
    gradient: 'from-[#131E2A] via-[#1E3347] to-[#38BDF8]',
  },
]

export default function ProjectsOverviewPage() {
  const [activeDropdown, setActiveDropdown] = useState<'solutions' | 'industries' | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState<'solutions' | 'industries' | null>(null)
  const [filter, setFilter] = useState<'all' | 'in-house' | 'manufacturing' | 'healthcare' | 'logistics' | 'commercial' | 'digital'>('all')

  const filteredProjects =
    filter === 'all'
      ? projects
      : filter === 'in-house'
        ? projects.filter((p) => p.isInHouse)
        : projects.filter((p) => p.industryFilter === filter)

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] transition-colors duration-300 relative selection:bg-[#2563FF] selection:text-white">
      <PageJsonLd path="/projects" />
      {/* ── Sticky Island Header ── */}
      <header className="site-header">
        {/* Brand Logo */}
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

          <Link
            href="/projects"
            className="nav-link inline-flex items-center px-3.5 py-1 text-xs sm:text-sm font-bold bg-[rgba(37,99,255,0.12)] border border-[var(--border-blue)] text-[var(--bright-blue)] rounded-full shadow-xs transition-colors"
          >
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

<a href="/services#approach" className="nav-link">How we work</a>
          <a href="/services#why-mella" className="nav-link">Why Mella</a>
          <Link href="/#faq" className="nav-link">FAQ</Link>
        </nav>

        {/* Right Action: Theme toggle + CTA */}
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <Link href="/#contact" className="hidden sm:inline-flex btn-pill btn-md text-xs sm:text-sm px-4 sm:px-6 py-2 sm:py-2.5">
            Discuss a Project <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 inline-block ml-0.5" />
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
              className="block py-2 text-base font-semibold text-[var(--bright-blue)] transition-colors"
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
            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-pill btn-primary w-full text-center block py-3 text-sm font-semibold"
            >
              Discuss a Project →
            </Link>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════════════
          01. HERO SECTION (With Subtle Architectural Grid Background)
          ════════════════════════════════════════════════════════════════════ */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 border-b border-[var(--border-subtle)] relative overflow-hidden bg-white dark:bg-[var(--bg)] text-[var(--text-primary)]">
        {/* Background Design: Precision Engineering Grid & Ambient Blue Glows */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          {/* Ambient Radiant Glows */}
          <div className="absolute top-0 right-1/4 w-[700px] h-[550px] bg-[radial-gradient(ellipse_at_center,rgba(37,99,255,0.12)_0%,transparent_70%)] pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-[600px] h-[450px] bg-[radial-gradient(ellipse_at_center,rgba(37,99,255,0.08)_0%,transparent_70%)] pointer-events-none" />
          
          {/* Architectural Blueprint Grid Pattern */}
          <svg className="absolute inset-0 w-full h-full stroke-slate-900/[0.05] dark:stroke-white/[0.06] [mask-image:radial-gradient(ellipse_at_center,white,transparent_80%)]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="projects-hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
                <path d="M 48 0 L 0 0 0 48" fill="none" strokeWidth="1" />
                <circle cx="48" cy="0" r="1.5" className="fill-[#2563FF]/25 dark:fill-[#4D7CFF]/35" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#projects-hero-grid)" />
          </svg>
          
          {/* Geometric Accent Circles */}
          <div className="absolute top-1/4 right-8 w-80 h-80 border border-[#2563FF]/10 rounded-full pointer-events-none [mask-image:radial-gradient(circle,white,transparent_75%)]" />
          <div className="absolute top-1/3 right-16 w-64 h-64 border border-dashed border-[#2563FF]/15 rounded-full pointer-events-none [mask-image:radial-gradient(circle,white,transparent_75%)]" />
        </div>

        <div className="section-shell relative z-10 space-y-8">
          <div className="max-w-4xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] text-xs font-mono text-[var(--bright-blue)] font-bold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>PROJECTS PORTFOLIO</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] text-[#1237A6] dark:text-[#4D7CFF]">
              Software built for real <em className="italic font-normal text-[var(--bright-blue)]">operations</em>.
            </h1>

            <p className="text-lg sm:text-xl text-[var(--text-secondary)] leading-relaxed max-w-3xl font-normal">
              Explore the business management platforms, customized enterprise tools, and user-facing applications engineered by Mella Software across manufacturing, healthcare, logistics, and commerce.
            </p>
          </div>

          {/* Interactive Filter Pills */}
          <div className="pt-4 flex flex-wrap gap-2.5">
            {[
              { id: 'all', label: 'All Projects (12)' },
              { id: 'in-house', label: 'In-House Projects (2)' },
              { id: 'manufacturing', label: 'Manufacturing & Industry (2)' },
              { id: 'healthcare', label: 'Healthcare & Pharma (2)' },
              { id: 'logistics', label: 'Logistics & Supply Chain (2)' },
              { id: 'commercial', label: 'Commerce, Real Estate & School (4)' },
              { id: 'digital', label: 'Digital Products (2)' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as typeof filter)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  filter === tab.id
                    ? 'bg-[#2563FF] text-white shadow-md shadow-blue-500/20 font-semibold'
                    : 'bg-[var(--surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:border-[var(--border-blue)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          02. PROJECTS DIRECTORY GRID (Alternating Rhythm)
          ════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-[var(--surface)] border-b border-[var(--border-subtle)] relative">
        <div className="section-shell space-y-12">
          <div className="flex items-center justify-between pb-4 border-b border-[var(--border-subtle)]">
            <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
              Showing {filteredProjects.length} Verified Case Studies
            </span>
            <span className="text-xs font-mono text-[var(--bright-blue)] font-bold">
              Engineering Excellence
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {filteredProjects.map((proj) => {
              const Icon = proj.icon
              return (
                <div
                  key={proj.slug}
                  className="rounded-[32px] border border-[var(--border-subtle)] hover:border-[var(--border-blue)] bg-[var(--bg)] p-7 flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1.5 shadow-sm space-y-6 overflow-hidden"
                >
                  <div className="space-y-5">
                    {/* Authentic Real-Life Photography or Official Brand Logo */}
                    <div className={`h-48 w-full rounded-2xl overflow-hidden relative border border-[var(--border-subtle)] group-hover:scale-[1.01] transition-transform duration-500 shadow-inner ${proj.logoBg || 'bg-slate-950'}`}>
                      {proj.image && (
                        <img
                          src={proj.image}
                          alt={proj.title}
                          className={`w-full h-full ${proj.logoFit || 'object-cover'} transition-transform duration-700 ease-out group-hover:scale-105`}
                        />
                      )}
                      {/* Unified Black-to-Blue Gradient Overlay for photos (omitted on clean brand logos) */}
                      {!proj.isInHouse && (
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-[#0A1A4A]/40 to-transparent pointer-events-none transition-opacity duration-300" />
                      )}

                      {proj.isInHouse && (
                        <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#2563FF] text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-md">
                          In-House Project
                        </div>
                      )}
                      
                      {/* Discrete Corner Icon Badge */}
                      <div className="absolute top-3 right-3 w-9 h-9 rounded-xl bg-black/60 backdrop-blur-md border border-white/20 text-white flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[var(--bright-blue)] font-bold">
                        <span>{proj.industry}</span>
                      </div>
                      <h3 className="text-2xl font-extrabold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors leading-snug">
                        {proj.title}
                      </h3>
                    </div>

                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {proj.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[var(--border-subtle)]">
                    <Link
                      href={`/projects/${proj.slug}`}
                      className="inline-flex items-center justify-between w-full text-xs font-bold text-[var(--bright-blue)] group-hover:translate-x-1 transition-transform"
                    >
                      <span>Explore Case Study</span>
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          03. CALL TO ACTION
          ════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-[#0B0F17] text-white relative overflow-hidden">
        <div className="section-shell max-w-4xl space-y-8 text-center">
          <span className="eyebrow !text-[var(--bright-blue)] mx-auto">START A CONVERSATION</span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Have an operational problem worth <em className="italic font-normal text-[var(--bright-blue)]">solving</em>?
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Tell us about your team&apos;s current bottlenecks, manual spreadsheets, or product ideas. We&apos;ll help you design a reliable software architecture tailored to your business.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/#contact"
              className="btn-pill btn-primary text-sm sm:text-base px-8 py-3.5 shadow-lg shadow-blue-500/20 font-bold"
            >
              Discuss Your Project <ArrowUpRight className="w-4 h-4 ml-1 inline-block" />
            </Link>
            <Link
              href="/services"
              className="btn-pill btn-secondary text-sm sm:text-base px-7 py-3.5"
            >
              Explore Our Services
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
              © {new Date().getFullYear()} Mella Software Solutions PLC. All rights reserved.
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
