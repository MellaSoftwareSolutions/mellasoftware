'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { submitContactForm } from '@/lib/contact'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Database,
  Workflow,
  Cpu,
  Layers,
  Link2,
  ShieldCheck,
  AlertCircle,
  RefreshCw,
  FileSpreadsheet,
  Clock,
  Sparkles,
  Terminal,
  Mail,
  Phone,
  MapPin,
  Menu,
  X,
  Server,
  Zap,
} from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'
import { PageJsonLd } from '@/components/JsonLd'

// 5 Problem Highlights
const problemItems = [
  {
    num: '01',
    title: 'The same information gets entered multiple times',
    description:
      'Employees re-enter data from sales orders into accounting, from spreadsheets into inventory systems, or from web forms into dispatch logs. Every manual entry point consumes staff hours and creates opportunities for human error.',
    impact: 'Up to 30% of administrative time is wasted on duplicate data entry.',
  },
  {
    num: '02',
    title: 'Departments operate with different information',
    description:
      'Sales looks at one set of numbers, warehouse staff see another, and accounting is constantly reconciling discrepancies. When tools do not talk, nobody has total confidence in the accuracy of the records.',
    impact: 'Discrepancies lead to inventory stockouts, misquoted pricing, and delayed orders.',
  },
  {
    num: '03',
    title: 'Teams waste time on manual handoffs',
    description:
      'Tasks only move forward when someone sends an email, makes a phone call, or exports a spreadsheet report. Work slows down at every transition between sales, inventory, finance, and operations.',
    impact: 'Handoff delays inflate turnaround times from minutes to several days.',
  },
  {
    num: '04',
    title: 'Updates and reporting are always delayed',
    description:
      'Compiling a reliable summary of daily operations or monthly revenue requires manual data exports, complicated spreadsheet formulas, and hours of tedious sorting across disconnected systems.',
    impact: 'Leadership decisions are made on outdated, stale operational information.',
  },
  {
    num: '05',
    title: 'Small mistakes create large disruptions',
    description:
      'A typo in a product SKU, an overlooked order notification, or an out-of-date customer balance triggers shipping the wrong goods, delayed deliveries, and frustrated customers.',
    impact: 'Costly operational firefighting replaces proactive customer service.',
  },
]

// 4 Core Capabilities
const capabilities = [
  {
    num: '01',
    title: 'API & System Integration',
    subtitle: 'Two-way data pipes',
    icon: Link2,
    description:
      'Connecting your separate platforms through robust, secure application programming interfaces (APIs) so information flows continuously without human intervention.',
    examples: [
      'CRM to ERP & operations syncing',
      'E-commerce order intake to accounting systems',
      'Payment gateways (telebirr, CBE Birr) to bank reconciliation',
      'Inventory databases to field sales apps',
    ],
    tech: 'REST / GraphQL / Webhooks',
  },
  {
    num: '02',
    title: 'Workflow Automation',
    subtitle: 'Event-driven triggers',
    icon: Zap,
    description:
      'Eliminating repetitive operational steps by designing multi-step automated workflows triggered immediately by everyday business events.',
    examples: [
      'New deal closed → project initialized → contract drafted',
      'Order paid → picking ticket printed → customer SMS sent',
      'Low stock detected → purchase requisition created automatically',
      'Invoice overdue → friendly automated WhatsApp & email reminders',
    ],
    tech: 'Async Task Queues & Event Triggers',
  },
  {
    num: '03',
    title: 'Data Synchronization',
    subtitle: 'Single source of truth',
    icon: RefreshCw,
    description:
      'Keeping critical operational data consistent across multiple software tools and distributed databases in real time, with strict conflict resolution rules.',
    examples: [
      'Omnichannel inventory levels across physical stores and web portals',
      'Unified customer profiles across support, billing, and marketing',
      'Product catalog pricing updates reflected instantly everywhere',
      'Bi-directional synchronization between legacy and cloud databases',
    ],
    tech: 'Real-Time Sync & Conflict Resolution',
  },
  {
    num: '04',
    title: 'Custom Integrations & Middleware',
    subtitle: 'Bespoke connectors',
    icon: Server,
    description:
      'Engineering custom middleware and microservices for specialized enterprise tools, legacy desktop systems, or hardware devices that lack native modern APIs.',
    examples: [
      'Weighbridge scale data bridged directly into cloud inventory',
      'Legacy desktop accounting (Peachtree/QuickBooks) synchronization',
      'Automated batch file conversion (XML, CSV, EDI) processing',
      'Proprietary hardware sensors linked to management dashboards',
    ],
    tech: 'Custom Daemon / TCP / File Watchers',
  },
]

// 4 Real Business Scenarios (Trigger → Action → Result)
const businessScenarios = [
  {
    id: 'ecommerce',
    title: 'E-commerce to Inventory & Accounting',
    industry: 'Retail & Wholesale',
    trigger: 'Customer completes purchase on web store or mobile app',
    action: 'Order data feeds immediately into warehouse picking system, stock decrements globally, and sales invoice posts to accounting software.',
    result: 'Zero duplicate data entry. Warehouse begins packing immediately with zero stockout risk.',
    badge: 'Retail Automation',
  },
  {
    id: 'crm',
    title: 'CRM to Operations & Project Delivery',
    industry: 'Professional Services & Construction',
    trigger: 'Sales rep marks proposal as "Won" in CRM',
    action: 'Client workspace generates in project portal, onboarding documents auto-draft, invoice schedules sync to finance, and kick-off tasks assign to the delivery team.',
    result: 'Zero handoff delays. The delivery team starts work the same hour the client signs.',
    badge: 'Client Onboarding',
  },
  {
    id: 'production',
    title: 'Factory Production to Dispatch & Logistics',
    industry: 'Manufacturing & Distribution',
    trigger: 'Shop floor supervisor logs completed batch on tablet',
    action: 'Finished goods stock increments in central database, QA certificates auto-attach, and logistics dispatch manifests generate for pending delivery trucks.',
    result: 'Trucks are loaded without waiting for manual paperwork clearance from the main office.',
    badge: 'Manufacturing Flow',
  },
  {
    id: 'reporting',
    title: 'Automated Executive Operations Briefing',
    industry: 'Executive Leadership',
    trigger: 'Daily scheduled cutoff time at 06:00 AM',
    action: 'Middleware extracts night shifts, daily sales collections, raw material levels, and pending bank receipts into a concise executive digest.',
    result: 'Leadership reviews complete, verified numbers over morning coffee without waiting for staff.',
    badge: 'Executive Visibility',
  },
]

// 4 Compatibility Principles (Existing Systems)
const compatibilityPoints = [
  {
    num: '01',
    title: 'Keep the software that already works',
    description:
      'You do not have to replace the tools your employees are comfortable with. We connect your existing software, building on your current investment rather than forcing an expensive, disruptive overhaul.',
    icon: CheckCircle2,
  },
  {
    num: '02',
    title: 'Modern cloud & legacy on-premise tools',
    description:
      'Whether your tools expose modern RESTful web APIs, rely on direct SQL database queries, or require automated file parsing (CSV, Excel, XML), we build connectors that communicate reliably.',
    icon: Database,
  },
  {
    num: '03',
    title: 'Robust error handling & offline safety',
    description:
      'External APIs and internet connections occasionally drop. Our integration architecture includes queueing, automatic retries, and comprehensive audit logs so no transaction or order is ever dropped.',
    icon: ShieldCheck,
  },
  {
    num: '04',
    title: 'Enterprise security & data privacy',
    description:
      'Data in transit is protected with modern TLS encryption, API credentials are maintained in encrypted vaults, and role-based permissions ensure systems only access the exact data they require.',
    icon: LockIcon,
  },
]

function LockIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
    </svg>
  )
}

// 5 Process Steps
const processSteps = [
  {
    num: '01',
    title: 'Process & System Mapping',
    desc: 'We review your existing software tools, observe where your team manually enters or transfers data, and identify bottlenecks and duplicate touchpoints.',
  },
  {
    num: '02',
    title: 'Integration Architecture',
    desc: 'We design how information will travel between systems, mapping data schemas, event triggers, sync frequencies, and failure recovery protocols.',
  },
  {
    num: '03',
    title: 'Secure Development',
    desc: 'Our engineers build custom connectors, middleware APIs, and automated event handlers with strict validation, encryption, and performance optimization.',
  },
  {
    num: '04',
    title: 'End-to-End Testing',
    desc: 'We simulate realistic operational loads, network dropouts, and edge-case transactions in staging environments to verify 100% data integrity.',
  },
  {
    num: '05',
    title: 'Deployment & Monitoring',
    desc: 'We launch the integrations with zero interruption to your live business operations, train your staff, and activate continuous health monitoring.',
  },
]

// 5 Why Mella Pillars
const whyPoints = [
  {
    num: '01',
    title: 'Built around your actual business logic',
    desc: 'We do not sell rigid one-size-fits-all connectors. We understand the specific nuances of your operational rules and craft integrations that mirror how you work.',
    icon: Workflow,
  },
  {
    num: '02',
    title: 'Proactively monitored & supported',
    desc: 'Our monitoring systems alert our engineering team immediately if a third-party service fails or changes its format, ensuring your automations remain resilient.',
    icon: ShieldCheck,
  },
  {
    num: '03',
    title: 'Zero downtime for daily operations',
    desc: 'We build, configure, and thoroughly validate connections in parallel environments. Your team continues regular business uninterrupted during integration rollout.',
    icon: Clock,
  },
  {
    num: '04',
    title: 'Clear documentation & data flow maps',
    desc: 'You receive transparent architecture diagrams, field mapping sheets, and operational playbooks so your leadership always understands how data moves.',
    icon: Layers,
  },
  {
    num: '05',
    title: 'Local & international integration expertise',
    desc: 'Deep familiarity connecting global SaaS platforms (Salesforce, QuickBooks, HubSpot) with local Ethiopian services (telebirr, CBE Birr, local SMS gateways).',
    icon: Sparkles,
  },
]

// 8 FAQs
const faqs = [
  {
    q: 'Can you connect software from different vendors?',
    a: 'Yes. Most modern business applications provide APIs (Application Programming Interfaces) specifically designed to exchange data with other tools. We build secure middleware connectors that translate and pass information seamlessly between tools from completely different vendors.',
  },
  {
    q: 'What if our existing software does not have an API?',
    a: 'Even without official APIs, we can connect systems through direct secure database integrations, automated file-based exchanges (such as scheduled CSV or XML watchers), webhooks, or custom middleware services designed for legacy desktop software.',
  },
  {
    q: 'Will integrating our systems disrupt our daily operations?',
    a: 'No. All integration connectors and automation pipelines are developed and rigorously tested in isolated staging environments. The live switchover is scheduled during low-activity windows with zero interruption to your daily business workflows.',
  },
  {
    q: 'What happens if one of our connected systems goes down?',
    a: 'We build resilient fail-safe architectures with persistent queuing and automated retry logic. If an external service or network goes offline temporarily, data is securely queued and automatically transmitted once the endpoint is restored. No data is lost.',
  },
  {
    q: 'How long does a system integration project take?',
    a: 'A focused two-system integration (such as syncing e-commerce orders into accounting) typically takes 2 to 4 weeks. Multi-system enterprise integrations involving custom ERPs, legacy databases, and complex automation workflows take 6 to 10 weeks.',
  },
  {
    q: 'How much does system integration cost?',
    a: 'Pricing depends on the number of systems being connected, the quality of their interfaces, and the complexity of data transformations. After an initial discovery session, we provide a transparent fixed-scope proposal with predictable milestone pricing.',
  },
  {
    q: 'Can you integrate with local Ethiopian payment and messaging services?',
    a: 'Yes. We frequently integrate systems with local payment gateways including telebirr, CBE Birr, and Awash Bank, as well as Ethiopian SMS notification gateways for automated order tracking and receipt notifications.',
  },
  {
    q: 'Do you provide maintenance and support after the integration goes live?',
    a: 'Yes. Every project includes post-launch monitoring, warranty coverage, and options for ongoing support agreements that ensure your integrations continue running smoothly as your software providers update their APIs.',
  },
]

export default function SystemIntegrationPage() {
  const [activeDropdown, setActiveDropdown] = useState<'solutions' | 'industries' | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState<'solutions' | 'industries' | null>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  // Interactive Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    integrationType: 'System Integration & Automation',
    message: '',
  })
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [submitError, setSubmitError] = useState<string | null>(null)

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isSubmitting) return
    setIsSubmitting(true)
    setSubmitError(null)
    const contactLine = [formData.email, formData.phone].filter(Boolean).join(' | ')
    const fullMessage = `Company: ${formData.company || 'N/A'}\nIntegration Need: ${formData.integrationType}\n\n${formData.message}`
    const result = await submitContactForm({
      name: formData.name,
      contact: contactLine,
      message: fullMessage,
      source: 'System Integration & Automation',
    })
    setIsSubmitting(false)
    if (result.ok) {
      setFormSubmitted(true)
    } else {
      setSubmitError(result.error || 'Could not send inquiry. Please email contact_us@mellasoftware.org directly.')
    }
  }

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] transition-colors duration-300 relative selection:bg-[#2563FF] selection:text-white">
      <PageJsonLd path="/services/system-integration-automation" faqs={faqs} />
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
                    className="block px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-[var(--elevated)] text-[var(--bright-blue)] transition-colors font-semibold"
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

        {/* Right Action: Theme toggle + CTA */}
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <a href="#contact" className="hidden sm:inline-flex btn-pill btn-md text-xs sm:text-sm px-4 sm:px-6 py-2 sm:py-2.5">
            Discuss Integration <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 inline-block ml-0.5" />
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
                  className="block py-1.5 text-[var(--bright-blue)] font-semibold transition-colors"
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
              Discuss Integration →
            </a>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════════════
          01. HERO SECTION (White Background: Short Bold Blue Title: No Image)
          ════════════════════════════════════════════════════════════════════ */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28 border-b border-[var(--border-subtle)] relative overflow-hidden bg-white dark:bg-[var(--bg)] text-[var(--text-primary)]">
        <div className="section-shell relative z-10 space-y-10">
          <div className="max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] text-xs font-mono text-[var(--bright-blue)] font-bold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-[var(--bright-blue)] animate-pulse" />
              <span>SYSTEM INTEGRATION &amp; AUTOMATION</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] text-[#1237A6] dark:text-[#4D7CFF]">
              Your systems should work <em className="italic font-normal text-[var(--bright-blue)]">together</em>.
            </h1>

            <p className="text-lg sm:text-xl text-[var(--text-secondary)] leading-relaxed max-w-3xl font-normal">
              When your business relies on multiple tools, spreadsheets, and platforms, moving information between them shouldn&apos;t be a daily manual responsibility. We connect your software and automate repetitive workflows so your team can focus on the work that actually moves your business forward.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a href="#contact" className="btn-pill btn-primary text-sm sm:text-base px-7 py-3.5 shadow-lg shadow-blue-500/20">
                Discuss Your Integration Needs <ArrowRight className="w-4 h-4 ml-1 inline-block" />
              </a>
              <a
                href="/services"
                className="btn-pill btn-secondary text-sm sm:text-base px-6 py-3.5 flex items-center gap-2"
              >
                <span>Explore Our Services</span>
                <ArrowUpRight className="w-4 h-4 ml-1 inline-block" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          02. THE PROBLEM (Deep Blue Background with Pattern: White Cards)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="problem" className="py-20 md:py-28 relative overflow-hidden bg-[#091E68] !text-white" style={{ color: '#ffffff' }}>
        {/* Blueprint / Grid SVG Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_45%,#000_60%,transparent_100%)] pointer-events-none" />
        <div className="absolute -top-32 -left-32 w-[550px] h-[550px] bg-[#2563FF]/25 rounded-full blur-[130px] pointer-events-none" />

        <div className="section-shell relative z-10 space-y-16">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-mono text-white font-bold tracking-wider uppercase">
              <span>THE CHALLENGE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] !text-white">
              Stop connecting your systems <em className="italic font-normal text-[#4D7CFF] !text-[#4D7CFF]">manually</em>.
            </h2>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed font-normal">
              Your business might use separate tools for sales, inventory, accounting, customer management, and communication. But when these tools don&apos;t communicate, your employees become the manual bridge between them, spending hours copying records, verifying entries, and reconciling discrepancies.
            </p>
          </div>

          {/* 5 Problem Highlights Grid in White Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {problemItems.map((item) => (
              <div
                key={item.num}
                className="rounded-3xl bg-white text-slate-900 p-6 sm:p-8 space-y-4 shadow-xl border border-white/20 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#0A1F66]/[0.08] border border-[#0A1F66]/15 !text-[#0A1F66] font-mono text-xs font-bold">
                      CHALLENGE {item.num}
                    </span>
                    <span className="text-xs font-mono !text-slate-500 font-semibold">Manual Friction</span>
                  </div>

                  <h3 className="text-xl font-bold !text-[#0A1F66]">
                    {item.title}
                  </h3>

                  <p className="text-sm !text-slate-700 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 text-xs text-rose-600 leading-relaxed font-mono flex items-start gap-1.5 font-medium">
                  <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                  <span>{item.impact}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          03. OUR SOLUTION (Light Blue Background: Crisp White Cards Diagram)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="solution" className="py-20 md:py-28 border-b border-[var(--border-subtle)] relative bg-[#F0F5FF] dark:bg-[rgba(37,99,255,0.06)]">
        <div className="section-shell space-y-16">
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow">THE SOLUTION</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Information that moves <em className="italic font-normal text-[var(--bright-blue)]">automatically</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              We connect your existing software, databases, and digital channels so data moves automatically between them. Instead of your team spending hours copying entries, coordinating updates, and chasing status reports, your business operates as one unified engine.
            </p>
          </div>

          {/* Before vs After Architecture Comparison in White Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Before: Without Integration */}
            <div className="rounded-[32px] border border-slate-200/80 bg-white dark:bg-[var(--surface)] text-slate-900 dark:text-[var(--text-primary)] p-6 sm:p-8 shadow-xl space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[var(--border-subtle)]">
                  <span className="px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-mono font-bold uppercase">
                    Without Integration
                  </span>
                  <span className="text-xs font-mono text-slate-500 dark:text-[var(--text-muted)] font-medium">Fragmented &amp; Manual</span>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 dark:text-[var(--text-primary)]">
                  Employees as manual data bridges
                </h3>

                <p className="text-sm text-slate-600 dark:text-[var(--text-secondary)] leading-relaxed">
                  Information is entered separately in three different places. Handoffs between sales, inventory, and accounting happen via phone calls, chat messages, and exported spreadsheets.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="p-3.5 rounded-2xl bg-rose-50/60 border border-rose-100 flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">✕</span>
                    <div className="text-xs text-slate-700">
                      <strong className="block font-semibold text-rose-950">Duplicate Typing:</strong> Sales order copied by hand into warehouse logs and accounting.
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-rose-50/60 border border-rose-100 flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">✕</span>
                    <div className="text-xs text-slate-700">
                      <strong className="block font-semibold text-rose-950">Delayed Stock Numbers:</strong> Inventory levels don&apos;t match across stores and physical yard.
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-rose-50/60 border border-rose-100 flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">✕</span>
                    <div className="text-xs text-slate-700">
                      <strong className="block font-semibold text-rose-950">Missed Customer Notifications:</strong> Receipts and dispatch updates sent only when someone remembers.
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-[var(--border-subtle)] text-xs font-mono text-rose-600 font-medium">
                Result: High human error rate, delayed fulfillment, frustrated customers.
              </div>
            </div>

            {/* After: With Mella Integration */}
            <div className="rounded-[32px] border border-[var(--border-blue)] bg-white dark:bg-[var(--surface)] text-slate-900 dark:text-[var(--text-primary)] p-6 sm:p-8 shadow-xl space-y-6 flex flex-col justify-between relative overflow-hidden">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[var(--border-subtle)]">
                  <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono font-bold uppercase">
                    With Mella Integration
                  </span>
                  <span className="text-xs font-mono text-emerald-600 font-semibold">Continuous Automation</span>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 dark:text-[var(--text-primary)]">
                  Systems talk directly in real time
                </h3>

                <p className="text-sm text-slate-600 dark:text-[var(--text-secondary)] leading-relaxed">
                  Every business event triggers the next step automatically. An order received in any channel immediately notifies the warehouse, deducts inventory, posts to accounting, and alerts the customer.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-100 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="text-xs text-slate-700">
                      <strong className="block font-semibold text-emerald-950">Instant Sync:</strong> Order received once; all accounting, CRM, and warehouse databases update in seconds.
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-100 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="text-xs text-slate-700">
                      <strong className="block font-semibold text-emerald-950">Automated Handoffs:</strong> Picking manifests print automatically when an invoice is settled.
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-100 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="text-xs text-slate-700">
                      <strong className="block font-semibold text-emerald-950">Real-Time Visibility:</strong> Management dashboards show verified numbers compiled continuously.
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-[var(--border-subtle)] text-xs font-mono text-emerald-700 font-medium">
                Result: Zero manual data re-entry, faster delivery, 100% data consistency.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          04. WHAT WE INTEGRATE & AUTOMATE (4 Core Capability Areas)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="capabilities" className="py-20 md:py-28 border-b border-[var(--border-subtle)] relative bg-[var(--bg)]">
        <div className="section-shell space-y-16">
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow">OUR CAPABILITIES</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Connect every system you <em className="italic font-normal text-[var(--bright-blue)]">rely</em> on.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              Different business challenges require different integration approaches. We design reliable data connections based on your existing infrastructure, tool stack, and business needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {capabilities.map((cap) => {
              const Icon = cap.icon
              return (
                <div
                  key={cap.num}
                  className="rounded-[32px] border border-[var(--border-subtle)] hover:border-[var(--border-blue)] bg-[var(--surface)] p-6 sm:p-8 space-y-6 transition-all duration-300 hover:-translate-y-1 shadow-sm flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-[rgba(37,99,255,0.1)] border border-[var(--border-blue)] flex items-center justify-center text-[var(--bright-blue)] group-hover:bg-[var(--bright-blue)] group-hover:text-white transition-colors">
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="text-xs font-mono font-bold text-[var(--bright-blue)] uppercase">
                            CAPABILITY {cap.num}
                          </span>
                          <h3 className="text-2xl font-extrabold text-[var(--text-primary)]">
                            {cap.title}
                          </h3>
                        </div>
                      </div>
                      <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-[var(--bg)] border border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-muted)]">
                        {cap.subtitle}
                      </span>
                    </div>

                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {cap.description}
                    </p>

                    <div className="space-y-2 pt-2">
                      <span className="text-xs font-mono uppercase text-[var(--text-muted)] font-bold">
                        Representative Implementations:
                      </span>
                      <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-primary)]">
                        {cap.examples.map((ex, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--bright-blue)] mt-1.5 shrink-0" />
                            <span>{ex}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
                    <span>{cap.tech}</span>
                    <a
                      href="#contact"
                      className="font-bold text-[var(--bright-blue)] inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                    >
                      <span>Discuss</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          05. REAL BUSINESS SCENARIOS (Light Blue Background: Crisp White Cards)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="scenarios" className="py-20 md:py-28 border-b border-[var(--border-subtle)] relative bg-[#F0F5FF] dark:bg-[rgba(37,99,255,0.06)]">
        <div className="section-shell space-y-16">
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow">PRACTICAL EXAMPLES</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Simpler workflows in everyday <em className="italic font-normal text-[var(--bright-blue)]">practice</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              Integration is not an abstract technical project. Here is how connecting your systems changes day-to-day operations for actual businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {businessScenarios.map((scene) => (
              <div
                key={scene.id}
                className="rounded-[32px] border border-slate-200/80 hover:border-[var(--border-blue)] bg-white dark:bg-[var(--surface)] text-slate-900 dark:text-[var(--text-primary)] p-6 sm:p-8 space-y-6 transition-all duration-300 hover:-translate-y-1 shadow-md flex flex-col justify-between group"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] text-xs font-mono font-bold text-[var(--bright-blue)] uppercase">
                      {scene.badge}
                    </span>
                    <span className="text-xs font-mono text-slate-500 dark:text-[var(--text-muted)] font-medium">
                      {scene.industry}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 dark:text-[var(--text-primary)]">
                    {scene.title}
                  </h3>

                  {/* Trigger → Automated Action → Result */}
                  <div className="space-y-3 pt-1 text-xs sm:text-sm">
                    <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[var(--bg)] border border-slate-200/60 dark:border-[var(--border-subtle)] space-y-1">
                      <div className="text-[11px] font-mono font-bold uppercase text-amber-600">
                        01. Trigger Event
                      </div>
                      <p className="text-slate-700 dark:text-[var(--text-secondary)] font-medium">
                        {scene.trigger}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-blue-50/60 dark:bg-[rgba(37,99,255,0.06)] border border-blue-100 dark:border-[var(--border-blue)]/30 space-y-1">
                      <div className="text-[11px] font-mono font-bold uppercase text-[var(--bright-blue)]">
                        02. Automated System Action
                      </div>
                      <p className="text-slate-800 dark:text-[var(--text-primary)] leading-relaxed">
                        {scene.action}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-800/40 space-y-1">
                      <div className="text-[11px] font-mono font-bold uppercase text-emerald-700 dark:text-emerald-400">
                        03. Business Result
                      </div>
                      <p className="text-slate-800 dark:text-emerald-200 font-medium">
                        {scene.result}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono text-slate-500 dark:text-[var(--text-muted)] font-medium">
                  <span>Fully Automated Flow</span>
                  <a href="#contact" className="text-[var(--bright-blue)] font-bold hover:underline inline-flex items-center gap-1">
                    <span>Deploy this flow</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          06. HOW WE WORK WITH YOUR EXISTING TOOLS (Compatibility)
          ════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 md:py-28 border-b border-[var(--border-subtle)] relative bg-[var(--bg)]">
        <div className="section-shell space-y-16">
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow">COMPATIBILITY</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Keep the software you already <em className="italic font-normal text-[var(--bright-blue)]">own</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              System integration does not require replacing the tools your team relies on every day. We build bridges between the systems you already own, maximizing your existing investment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {compatibilityPoints.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.num}
                  className="rounded-3xl border border-[var(--border-subtle)] hover:border-[var(--border-blue)] bg-[var(--surface)] p-6 sm:p-8 space-y-4 transition-all duration-300 hover:-translate-y-1 shadow-sm flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] flex items-center justify-center text-[var(--bright-blue)] group-hover:bg-[var(--bright-blue)] group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-xs font-mono font-bold text-[var(--bright-blue)] uppercase">
                        PRINCIPLE {item.num}
                      </span>
                      <h3 className="text-xl font-bold text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[var(--border-subtle)] text-xs font-mono text-[var(--text-muted)]">
                    Zero forced software migrations
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          07. OUR INTEGRATION PROCESS (Light Blue Background: Crisp White Cards)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="process" className="py-20 md:py-28 border-b border-[var(--border-subtle)] relative bg-[#F0F5FF] dark:bg-[rgba(37,99,255,0.06)]">
        <div className="section-shell space-y-16">
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow">HOW WE WORK</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Understanding how your data <em className="italic font-normal text-[var(--bright-blue)]">flows</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              We eliminate technical risk with structured discovery, architecture mapping, and end-to-end sandbox testing before touching any production database.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {processSteps.map((step) => (
              <div
                key={step.num}
                className="rounded-3xl border border-slate-200/80 hover:border-[var(--border-blue)] bg-white dark:bg-[var(--surface)] text-slate-900 dark:text-[var(--text-primary)] p-6 space-y-4 transition-all duration-300 hover:-translate-y-1 shadow-md flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] flex items-center justify-center font-mono font-bold text-sm text-[var(--bright-blue)]">
                    {step.num}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-[var(--text-secondary)] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 dark:border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-muted)]">
                  Stage {step.num} of 05
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          08. WHY WORK WITH MELLA? (5 Clear Value Propositions)
          ════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 md:py-28 border-b border-[var(--border-subtle)] relative bg-[var(--bg)]">
        <div className="section-shell space-y-16">
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow">THE MELLA DIFFERENCE</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Integrations that make work <em className="italic font-normal text-[var(--bright-blue)]">effortless</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              We combine deep systems architecture expertise with practical business problem-solving, ensuring your automation investment saves real hours every week.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {whyPoints.map((point) => {
              const Icon = point.icon
              return (
                <div
                  key={point.num}
                  className="rounded-3xl border border-[var(--border-subtle)] hover:border-[var(--border-blue)] bg-[var(--surface)] p-6 sm:p-8 space-y-4 transition-all duration-300 hover:-translate-y-1 shadow-sm flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] flex items-center justify-center text-[var(--bright-blue)] group-hover:bg-[var(--bright-blue)] group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-xs font-mono font-bold text-[var(--bright-blue)] uppercase">
                        PILLAR {point.num}
                      </span>
                      <h3 className="text-xl font-bold text-[var(--text-primary)]">
                        {point.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {point.desc}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[var(--border-subtle)] text-xs font-mono text-[var(--text-muted)]">
                    Reliability &amp; Safety
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          09. FAQ (Interactive Accordion)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="faq" className="py-20 md:py-28 border-b border-[var(--border-subtle)] relative bg-[var(--surface)]">
        <div className="section-shell space-y-14">
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow">FREQUENTLY ASKED QUESTIONS</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Answers to your integration <em className="italic font-normal text-[var(--bright-blue)]">questions</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)]">
              Straightforward answers about our system integration methodology, tools compatibility, security protocols, and timelines.
            </p>
          </div>

          <div className="max-w-4xl space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? 'border-[var(--border-blue)] bg-[var(--surface)] shadow-md'
                      : 'border-[var(--border-subtle)] bg-[var(--bg)] hover:border-[var(--border-subtle)]/80'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 font-bold text-base sm:text-lg text-[var(--text-primary)]"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[var(--bright-blue)] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-subtle)]/60">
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
          10. FINAL CTA & CONTACT FORM
          ════════════════════════════════════════════════════════════════════ */}
      <section id="contact" className="py-20 md:py-28 relative bg-[#0B0F17] text-white overflow-hidden">
        <div className="section-shell space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Heading, Supporting Text & Direct Reach */}
            <div className="lg:col-span-5 space-y-6">
              <span className="eyebrow !text-[var(--bright-blue)]">GET STARTED</span>

              <div className="space-y-4">
                <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-white">
                  Automate the work that slows you <em className="italic font-normal text-[var(--bright-blue)]">down</em>.
                </h2>

                <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
                  Tell us about the software tools you use and the daily manual processes that take too much time. We&apos;ll help you map where integration and automated workflows can make the biggest operational difference.
                </p>
              </div>

              <div className="pt-4 space-y-3 font-mono text-xs text-slate-400">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[var(--bright-blue)]" />
                  <a href="mailto:contact_us@mellasoftware.org" className="hover:text-white transition-colors">
                    contact_us@mellasoftware.org
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[var(--bright-blue)]" />
                  <span>+251 911 000 000</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[var(--bright-blue)]" />
                  <span>Addis Ababa, Ethiopia · Working globally</span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[var(--bright-blue)] hover:underline"
                >
                  <span>Explore all Mella software solutions</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Column: Interactive Consultation Request Form */}
            <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-6 sm:p-10 shadow-2xl">
              {formSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 mx-auto flex items-center justify-center">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    Integration Inquiry Received
                  </h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto">
                    Thank you for reaching out. A systems integration engineer from Mella will review your tool stack and contact you within 24 business hours to discuss your workflow.
                  </p>
                  <button
                    onClick={() => {
                      setFormSubmitted(false)
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        company: '',
                        integrationType: 'System Integration & Automation',
                        message: '',
                      })
                    }}
                    className="btn-pill btn-secondary text-xs px-5 py-2.5 mt-4"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-semibold text-slate-200">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Daniel Bekele"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white text-sm focus:border-[var(--bright-blue)] focus:outline-none transition-colors placeholder:text-slate-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-semibold text-slate-200">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white text-sm focus:border-[var(--bright-blue)] focus:outline-none transition-colors placeholder:text-slate-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-semibold text-slate-200">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="text"
                        placeholder="+251 ..."
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white text-sm focus:border-[var(--bright-blue)] focus:outline-none transition-colors placeholder:text-slate-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-semibold text-slate-200">
                        Company or Organization
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Acme Logistics"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white text-sm focus:border-[var(--bright-blue)] focus:outline-none transition-colors placeholder:text-slate-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-semibold text-slate-200">
                      Primary Integration Need
                    </label>
                    <select
                      value={formData.integrationType}
                      onChange={(e) => setFormData({ ...formData, integrationType: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-[#161F30] text-white text-sm focus:border-[var(--bright-blue)] focus:outline-none transition-colors"
                    >
                      <option value="System Integration & Automation">System Integration &amp; Automation</option>
                      <option value="API Development & Middleware">API Development &amp; Middleware</option>
                      <option value="E-Commerce to ERP / Accounting Sync">E-Commerce to ERP / Accounting Sync</option>
                      <option value="Payment Gateway & Bank Reconciliation">Payment Gateway &amp; Bank Reconciliation</option>
                      <option value="Automated Reporting & Data Pipelines">Automated Reporting &amp; Data Pipelines</option>
                      <option value="Other / Multi-System Project">Other / Multi-System Project</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-semibold text-slate-200">
                      Tell us about your tools and manual bottlenecks
                    </label>
                    <textarea
                      rows={4}
                      placeholder="What software tools does your team use today (e.g. QuickBooks, spreadsheets, CRM), and what data is being moved manually?"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white text-sm focus:border-[var(--bright-blue)] focus:outline-none transition-colors placeholder:text-slate-500"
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
                    className="btn-pill btn-primary w-full py-4 text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 disabled:opacity-50"
                  >
                    <span>{isSubmitting ? 'Submitting...' : 'Send Integration Request'}</span>
                    <ArrowRight className="w-4 h-4" />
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
            <Link href="/services/system-integration-automation" className="text-[var(--bright-blue)] font-semibold transition-colors">
              System Integration
            </Link>
            <Link href="/services" className="hover:text-[var(--bright-blue)] transition-colors">
              All Services
            </Link>
          </div>
        </div>
      </footer>
    </main>
  )
}
