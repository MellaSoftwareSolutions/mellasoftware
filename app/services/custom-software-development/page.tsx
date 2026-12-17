'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ThemeToggle } from '@/components/ThemeToggle'
import { submitContactForm } from '@/lib/contact'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Layers,
  Smartphone,
  Globe,
  LayoutGrid,
  Wrench,
  Check,
  CheckCircle2,
  Sparkles,
  Users,
  ShieldCheck,
  Headphones,
  Compass,
  Cpu,
  Workflow,
  Search,
  ExternalLink,
  Code2,
  Rocket,
  Paintbrush,
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
  Laptop,
} from 'lucide-react'
import { PageJsonLd } from '@/components/JsonLd'

// Capabilities data
const capabilities = [
  {
    num: '01',
    category: 'Web Applications',
    tagline: 'Browser-accessible tools and platforms',
    description:
      'Give your customers and employees access to the tools and services they need through modern, fast, and responsive web browsers.',
    icon: Globe,
    badge: 'Responsive Web',
    examples: [
      'Business portals and executive dashboards',
      'Customer management & self-service platforms',
      'Online booking and scheduling engines',
      'Internal business applications & workflows',
    ],
    tech: 'Next.js · React · TypeScript · PostgreSQL',
    gradient: 'from-[#0A1E5C] via-[#1237A6] to-[#2563FF]',
  },
  {
    num: '02',
    category: 'Mobile Applications',
    tagline: 'Dedicated iOS & Android experiences',
    description:
      'Make your services and products accessible directly in your users’ hands through reliable, offline-capable native or hybrid mobile experiences.',
    icon: Smartphone,
    badge: 'iOS & Android',
    examples: [
      'Native Android and iOS mobile applications',
      'Customer-facing booking and tracking apps',
      'Field team & driver dispatch mobile tools',
      'On-demand consumer service platforms',
    ],
    tech: 'React Native · Flutter · Native APIs · Push Sync',
    gradient: 'from-[#082238] via-[#0D4B75] to-[#0EA5E9]',
  },
  {
    num: '03',
    category: 'Digital Platforms',
    tagline: 'Multi-sided services connecting ecosystems',
    description:
      'Build scalable multi-party platforms that bring together buyers, sellers, service providers, and administrators with clear permissions.',
    icon: LayoutGrid,
    badge: 'Multi-Sided Platform',
    examples: [
      'Two-sided and peer-to-peer marketplaces',
      'Secure escrow and transaction settlement platforms',
      'Community applications & specialized networks',
      'Service discovery & logistics coordination engines',
    ],
    tech: 'Escrow Logic · Realtime Sockets · REST/GraphQL',
    gradient: 'from-[#1E1B4B] via-[#2E1065] to-[#6366F1]',
  },
  {
    num: '04',
    category: 'Internal Business Tools',
    tagline: 'Software mapped to your internal operations',
    description:
      'Simplify the daily operations your team handles with purpose-built software that removes manual bottlenecks and eliminates paper trails.',
    icon: Wrench,
    badge: 'Operational Tools',
    examples: [
      'Administrative command centers and portals',
      'Custom workflow management and approval tools',
      'Realtime reporting & operational audit systems',
      'Departmental handoff & compliance utilities',
    ],
    tech: 'Role-based Access · Audit Trails · Data Viz',
    gradient: 'from-[#061826] via-[#0D3B66] to-[#0D9488]',
  },
]

// 4 Problem Challenges
const problemCards = [
  {
    num: '01',
    title: "Existing tools don't do enough",
    description:
      'The software you are using does not provide the functionality your business actually needs. You end up relying on fragmented spreadsheets and manual workarounds.',
    detail: 'No off-the-shelf system accounts for your unique workflow rules, approval hierarchies, or local payment integrations.',
  },
  {
    num: '02',
    title: 'Your customers need a better experience',
    description:
      'Your customers struggle with complicated processes, limited access, or outdated ways of interacting with your business across mobile and web.',
    detail: 'Poor digital touchpoints lead to drop-offs, frustrated users, and missed revenue opportunities.',
  },
  {
    num: '03',
    title: 'You have an idea but no product',
    description:
      'You see a valuable market opportunity for a digital product but need an experienced engineering team to turn the idea into software people can actually use.',
    detail: 'We translate your concept into interactive prototypes, clean system architecture, and production-ready software.',
  },
  {
    num: '04',
    title: "Your current software can't keep up",
    description:
      'Your existing legacy application has become difficult to maintain, slow to respond, costly to expand, or impossible to adapt as your business expands.',
    detail: 'Technical debt and rigid architectures prevent you from scaling and launching new features quickly.',
  },
]

// Product progression steps
const progressionSteps = [
  {
    step: 'Phase 01',
    title: 'Idea & Scoping',
    desc: 'Unpacking business requirements, user journeys, edge cases, and technology fit.',
    badge: 'Discovery',
    icon: Compass,
  },
  {
    step: 'Phase 02',
    title: 'Interface Design',
    desc: 'Creating high-fidelity wireframes, interactive mobile/web prototypes, and design systems.',
    badge: 'UX / UI Design',
    icon: Paintbrush,
  },
  {
    step: 'Phase 03',
    title: 'Modern Development',
    desc: 'Engineering frontends, APIs, secure databases, role permissions, and scalable cloud backends.',
    badge: 'Agile Sprints',
    icon: Code2,
  },
  {
    step: 'Phase 04',
    title: 'Finished Product',
    desc: 'Rigorous QA testing, seamless cloud deployment, employee onboarding, and operational monitoring.',
    badge: 'Live in Production',
    icon: Rocket,
  },
]

// 5-Step Process
const workflowSteps = [
  {
    num: '01',
    title: 'Understand the idea',
    desc: 'We discuss your goals, intended users, requirements, and the problem you are trying to solve. We document user personas, operational context, and core success metrics.',
  },
  {
    num: '02',
    title: 'Plan and design',
    desc: 'We define the product scope, organize its functionality, and design how people will interact with it through intuitive wireframes, component systems, and design tokens.',
  },
  {
    num: '03',
    title: 'Develop the product',
    desc: 'We build the application iteratively using proven modern tech stacks, implementing agreed features with regular sprint demos and transparent milestone deliveries.',
  },
  {
    num: '04',
    title: 'Test and launch',
    desc: 'We test across devices and edge cases, optimize performance, resolve issues, configure secure production cloud environments, and manage seamless app store or web deployment.',
  },
  {
    num: '05',
    title: 'Train and support',
    desc: 'We help your team master the product through hands-on training, comprehensive documentation, and ongoing support through maintenance agreements as your business expands.',
  },
]

// Featured Projects
const featuredProjects = [
  {
    id: 'advouch',
    title: 'AdVouch',
    category: 'Advertising Escrow Platform',
    eyebrow: 'DIGITAL PLATFORM · ESCROW ENGINE',
    description:
      'A secure escrow and campaign transaction platform built to help advertisers, influencers, and creative agencies collaborate with absolute payment confidence.',
    problemSolved:
      'Eliminated payment disputes and non-performance risks between brands and creators through automated milestone holding, verification checks, and protected payouts.',
    image: '/images/projects/advouch.jpg',
    tags: ['Escrow Logic', 'Campaign Milestones', 'Creator Marketplace', 'Payment Verification'],
    ctaText: 'Visit AdVouch Platform',
    ctaLink: 'https://advouch.com',
    isExternal: true,
  },
  {
    id: 'egremenged',
    title: 'Egre Menged',
    category: 'Crowd Logistics & Parcel Delivery',
    eyebrow: 'MOBILE APP · CROWD LOGISTICS',
    description:
      'An on-demand crowd-shipping mobile application that transforms everyday urban commutes into an efficient, affordable parcel delivery network across Addis Ababa.',
    problemSolved:
      'Solves expensive courier fees and unpredictable delivery timelines by matching commuters traveling along specific routes with packages heading in the same direction.',
    image: '/images/projects/egre-menged.jpg',
    tags: ['Realtime Commuter Matching', 'Mobile Geolocation', 'Route Coordination', 'Cashless Settlements'],
    ctaText: 'Explore Case Study',
    ctaLink: '/projects/egre-menged',
    isExternal: false,
  },
  {
    id: 'mizan-net',
    title: 'Mizan Net',
    category: 'Legal Intelligence & Research Platform',
    eyebrow: 'WEB PLATFORM · KNOWLEDGE ENGINE',
    description:
      'A comprehensive digital legal search and jurisprudence platform structuring decades of Ethiopian proclamations, regulations, and Supreme Court precedent cases.',
    problemSolved:
      'Replaced slow, fragmented physical library searches with instantaneous semantic keyword indexing, citation cross-referencing, and precedent classification for legal professionals.',
    image: '/images/projects/mizan-net.jpg',
    tags: ['Full-text Indexing', 'Precedent Search', 'Document Management', 'Legal Cross-referencing'],
    ctaText: 'Explore Mizan Net',
    ctaLink: '#contact',
    isExternal: false,
  },
]

// Why Work With Mella
const whyPoints = [
  {
    num: '01',
    title: 'We understand before developing',
    desc: 'We take time to deeply understand your business model, operational workflows, and user expectations before writing a single line of production code.',
    icon: Compass,
  },
  {
    num: '02',
    title: 'You stay involved',
    desc: 'We review progress with you at agreed project milestones. You experience working demos on staging environments so there are never surprises at launch.',
    icon: Users,
  },
  {
    num: '03',
    title: 'You have a dedicated point of contact',
    desc: 'An experienced project manager coordinates communication, handles sprint priorities, and keeps the development timeline organized and transparent.',
    icon: ShieldCheck,
  },
  {
    num: '04',
    title: 'We prepare your team',
    desc: 'We conduct hands-on training sessions and provide clear operational documentation so your team feels confident using and managing the software from day one.',
    icon: Headphones,
  },
  {
    num: '05',
    title: "Support doesn't end at launch",
    desc: 'We offer dependable post-launch maintenance, performance monitoring, security patches, and feature expansion as your user base and business scale.',
    icon: Sparkles,
  },
]

// FAQ Data
const faqs = [
  {
    q: 'What types of software can Mella develop?',
    a: 'We develop custom web applications, native and cross-platform mobile applications (iOS and Android), multi-sided digital platforms, customer portals, and bespoke internal business tools mapped directly to your processes.',
  },
  {
    q: 'Can you develop an idea from scratch?',
    a: 'Yes. We frequently partner with founders and business owners who have a strong concept but need a complete technical partner. We guide you from discovery and scoping through UX/UI wireframing, architecture design, development, and launch.',
  },
  {
    q: 'Can you improve or rebuild existing software?',
    a: 'Yes. We can assess your existing application, identify performance bottlenecks and architectural limitations, and develop a pragmatic plan to refactor, modernize, add new capabilities, or rebuild it cleanly.',
  },
  {
    q: 'Do you develop both web and mobile applications?',
    a: 'Yes. Depending on your audience and requirements, we engineer responsive web platforms, native iOS and Android apps, or unified cross-platform solutions that share backend APIs and databases seamlessly.',
  },
  {
    q: 'How long does development take?',
    a: 'Timelines depend on the project scope, feature complexity, and integrations required. A focused MVP can typically be delivered in 6 to 12 weeks, while larger enterprise platforms take longer. We provide a clear, realistic schedule and milestones before kickoff.',
  },
  {
    q: 'How much does custom software development cost?',
    a: 'Pricing is based on functionality, architectural requirements, and scope. After an initial discovery session, we provide a transparent, fixed-scope proposal with clear milestone breakdown so you have total cost predictability.',
  },
  {
    q: 'Do you provide support after launch?',
    a: 'Yes. Every project includes an initial warranty and stabilization window, full staff training, and options for ongoing maintenance agreements covering server uptime, security updates, bug fixes, and feature enhancements.',
  },
]

export default function CustomSoftwareDevelopmentPage() {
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
    projectType: 'Web Application',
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
    const fullMessage = `Company: ${formData.company || 'N/A'}\nProject Type: ${formData.projectType}\n\n${formData.message}`
    const result = await submitContactForm({
      name: formData.name,
      contact: contactLine,
      message: fullMessage,
      source: 'Custom Software Development',
    })
    setIsSubmitting(false)
    if (result.ok) {
      setFormSubmitted(true)
    } else {
      setSubmitError(result.error || 'Could not send inquiry. Please email contact_us@mellasoftware.org directly.')
    }
  }

  return (
    <main id="top" className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] transition-colors duration-300 relative selection:bg-[#2563FF] selection:text-white">
      <PageJsonLd path="/services/custom-software-development" faqs={faqs} />
      {/* ════════════════════════════════════════════════════════════════════
          TOP STICKY ISLAND HEADER NAVIGATION
          ════════════════════════════════════════════════════════════════════ */}
      <header className="site-header" role="banner">
        {/* Brand Logo */}
        <Link href="/" className="brand-logo text-lg sm:text-xl shrink-0" aria-label="Mella Software Home">
          <img src="/blue icon.svg" alt="Mella Emblem" className="brand-icon" />
          <span>
            Mella<span className="text-[#2563FF]">.</span>
          </span>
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
                    className="block px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-[var(--elevated)] text-[var(--bright-blue)] transition-colors font-semibold"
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

        {/* Right Action: Theme toggle + CTA */}
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <a href="#contact" className="hidden sm:inline-flex btn-pill btn-md text-xs sm:text-sm px-4 sm:px-6 py-2 sm:py-2.5">
            Discuss Your Project <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 inline-block ml-0.5" />
          </a>
          <button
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
                  className="block py-1.5 text-[var(--bright-blue)] font-semibold transition-colors"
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
              Discuss Your Project →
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
              <span>CUSTOM SOFTWARE DEVELOPMENT</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.06] text-[#1237A6] dark:text-[#4D7CFF]">
              Software built around how you <em className="italic font-normal text-[var(--bright-blue)]">work</em>.
            </h1>

            <p className="text-lg sm:text-xl text-[var(--text-secondary)] leading-relaxed max-w-3xl font-normal">
              When existing tools force your team into repetitive manual entry, awkward paper workarounds, and endless spreadsheets, mistakes happen and work slows down. We design and build custom web and mobile applications that fit your actual operational processes and make it effortless for customers to do business with you.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a href="#contact" className="btn-pill btn-primary text-sm sm:text-base px-7 py-3.5 shadow-lg shadow-blue-500/20">
                Discuss Your Project <ArrowRight className="w-4 h-4 ml-1 inline-block" />
              </a>
              <a
                href="#featured-projects"
                className="btn-pill btn-secondary text-sm sm:text-base px-6 py-3.5 flex items-center gap-2"
              >
                <span>Explore Our Work</span>
                <ArrowUpRight className="w-4 h-4 ml-1 inline-block" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          02. THE PROBLEM (Blue Background with Pattern: 100% White Typography)
          ════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 md:py-28 relative overflow-hidden bg-[#091E68] !text-white" style={{ color: '#ffffff' }}>
        {/* Blueprint / Grid SVG Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_45%,#000_60%,transparent_100%)] pointer-events-none" />
        <div className="absolute -top-32 -left-32 w-[550px] h-[550px] bg-[#2563FF]/25 rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-[600px] h-[600px] bg-[#1237A6]/35 rounded-full blur-[140px] pointer-events-none" />

        <div className="section-shell relative z-10 space-y-16">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-mono !text-white font-semibold shadow-sm w-fit" style={{ color: '#ffffff' }}>
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              <span>THE CHALLENGE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] !text-white" style={{ color: '#ffffff' }}>
              Stop working around <em className="italic font-normal !text-white/95" style={{ color: '#ffffff' }}>rigid</em> software.
            </h2>
            <p className="text-base sm:text-lg !text-white/90 leading-relaxed font-normal" style={{ color: 'rgba(255,255,255,0.9)' }}>
              Sometimes the tools available don&apos;t support what you&apos;re trying to achieve. You might need a specific feature that doesn&apos;t exist, a better way for customers to interact with your business, or an entirely new platform. Trying to adapt existing software can leave important requirements unresolved.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {problemCards.map((item) => (
              <div
                key={item.num}
                className="rounded-3xl bg-white text-slate-900 p-6 sm:p-8 space-y-4 shadow-xl border border-white/20 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#0A1F66]/[0.08] border border-[#0A1F66]/15 !text-[#0A1F66] font-mono text-xs font-bold">
                      PROBLEM {item.num}
                    </span>
                    <span className="text-xs font-mono !text-slate-500 font-semibold">Unresolved Gap</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold !text-[#0A1F66]">
                    {item.title}
                  </h3>

                  <p className="text-sm !text-slate-700 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 text-xs !text-slate-600 leading-relaxed font-mono">
                  {item.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          03. OUR SOLUTION (Progression: Idea → Design → Development → Product)
          ════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 md:py-28 border-b border-[var(--border-subtle)] relative bg-[#F0F5FF] dark:bg-[rgba(37,99,255,0.06)]">
        <div className="section-shell space-y-16">
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow">BUILT AROUND YOUR IDEA</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              From concept to <em className="italic font-normal text-[var(--bright-blue)]">working</em> product.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              We work with you to understand what you&apos;re trying to achieve, who the software is for, and what it needs to do. Then we design and develop a solution that addresses those requirements, whether it&apos;s a customer-facing platform, an internal business application, or a complete digital product.
            </p>
          </div>

          {/* Development Progression Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {progressionSteps.map((step, idx) => {
              const Icon = step.icon
              return (
                <div
                  key={step.step}
                  className="rounded-3xl border border-slate-200/80 hover:border-[var(--border-blue)] bg-white dark:bg-[var(--surface)] text-slate-900 dark:text-[var(--text-primary)] p-6 space-y-5 transition-all duration-300 hover:-translate-y-1 shadow-md flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-[rgba(37,99,255,0.1)] border border-[var(--border-blue)] flex items-center justify-center text-[var(--bright-blue)] group-hover:bg-[var(--bright-blue)] group-hover:text-white transition-colors">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-mono font-bold text-[var(--text-muted)]">
                        {step.step}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[11px] font-mono uppercase text-[var(--bright-blue)] font-bold">
                        {step.badge}
                      </span>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-[var(--text-primary)]">
                        {step.title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-[var(--text-secondary)] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
                    <span>Phase 0{idx + 1}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-[var(--bright-blue)]" />
                  </div>
                </div>
              )
            })}
          </div>

          {/* Interactive Progression Showcase Box */}
          <div className="rounded-[32px] border border-slate-200/80 bg-white dark:bg-[var(--surface)] text-slate-900 dark:text-[var(--text-primary)] p-6 sm:p-10 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <span className="text-xs font-mono text-[var(--bright-blue)] font-bold uppercase tracking-wider">
                  The Resulting Outcome
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[var(--text-primary)]">
                  Built to fit your operations, not forced into a box.
                </h3>
                <p className="text-sm text-slate-600 dark:text-[var(--text-secondary)] leading-relaxed">
                  Instead of compromising on commercial tools that force your team into unnatural workarounds, you get software that mirrors your business logic, delights users, and adapts with zero license overheads.
                </p>
                <div className="space-y-2 pt-2 text-sm text-slate-700 dark:text-[var(--text-secondary)] font-medium">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Complete ownership of intellectual property</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Custom workflows tailored to local market dynamics</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Seamless integration with banking &amp; SMS gateways</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-white/10 shadow-md h-64 sm:h-72 p-6 flex flex-col justify-end relative bg-slate-950">
                <img
                  src="/images/projects/mizan-net.jpg"
                  alt="Mizan Net Legal Jurisprudence Platform"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-[#0A1A4A]/60 to-transparent pointer-events-none" />
                <div className="relative z-10 text-white space-y-1">
                  <span className="text-xs font-mono text-[var(--bright-blue)] font-bold uppercase">Production Highlight</span>
                  <h4 className="text-lg font-bold text-white">Mizan Net Legal Platform</h4>
                  <p className="text-xs text-white/90">
                    From initial concept to full-text searchable jurisprudence engine serving legal practitioners across Ethiopia.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          04. WHAT WE BUILD (4 Categories of Software Capabilities)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="capabilities" className="py-20 md:py-28 border-b border-[var(--border-subtle)] relative bg-[var(--bg)]">
        <div className="section-shell space-y-16">
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow">OUR CAPABILITIES</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              Applications built for real <em className="italic font-normal text-[var(--bright-blue)]">people</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              Different goals require different types of software. We build applications based on the problem you&apos;re solving and the people who will use them.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {capabilities.map((cap) => {
              const Icon = cap.icon
              return (
                <div
                  key={cap.num}
                  className="rounded-[32px] border border-[var(--border-subtle)] hover:border-[var(--border-blue)] bg-[var(--bg)] p-6 sm:p-8 space-y-6 transition-all duration-300 hover:-translate-y-1 shadow-sm flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-[rgba(37,99,255,0.1)] border border-[var(--border-blue)] flex items-center justify-center text-[var(--bright-blue)] group-hover:bg-[var(--bright-blue)] group-hover:text-white transition-colors">
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="text-xs font-mono font-bold text-[var(--bright-blue)] uppercase">
                            CATEGORY {cap.num}
                          </span>
                          <h3 className="text-2xl font-extrabold text-[var(--text-primary)]">
                            {cap.category}
                          </h3>
                        </div>
                      </div>
                      <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-muted)]">
                        {cap.badge}
                      </span>
                    </div>

                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {cap.description}
                    </p>

                    {/* Example Use Cases List */}
                    <div className="space-y-2 pt-2">
                      <span className="text-xs font-mono uppercase text-[var(--text-muted)] font-bold">
                        Representative Examples:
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
          05. DESIGNED FOR THE PEOPLE WHO USE IT (User-Centered Development)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="user-centered" className="py-20 md:py-28 border-b border-[var(--border-subtle)] relative bg-[#F0F5FF] dark:bg-[rgba(37,99,255,0.06)]">
        <div className="section-shell space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="eyebrow">USER-CENTERED DEVELOPMENT</span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
                Simple software people <em className="italic font-normal text-[var(--bright-blue)]">enjoy</em> using.
              </h2>
              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
                A product can have all the right features and still fail if people find it difficult to use. That&apos;s why we consider the people who will use your software throughout the development process. We focus on making important tasks straightforward, interfaces understandable, and experiences consistent across devices.
              </p>

              {/* 4 Key Principles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="p-4 rounded-2xl bg-white dark:bg-[var(--surface)] text-slate-900 dark:text-[var(--text-primary)] border border-slate-200/80 shadow-sm space-y-1.5">
                  <div className="w-8 h-8 rounded-xl bg-[rgba(37,99,255,0.1)] text-[var(--bright-blue)] flex items-center justify-center font-bold text-xs">
                    01
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-[var(--text-primary)]">Simple, intuitive interfaces</h4>
                  <p className="text-xs text-slate-600 dark:text-[var(--text-secondary)]">Zero steep learning curves. Clean visual hierarchies that guide actions naturally.</p>
                </div>

                <div className="p-4 rounded-2xl bg-white dark:bg-[var(--surface)] text-slate-900 dark:text-[var(--text-primary)] border border-slate-200/80 shadow-sm space-y-1.5">
                  <div className="w-8 h-8 rounded-xl bg-[rgba(37,99,255,0.1)] text-[var(--bright-blue)] flex items-center justify-center font-bold text-xs">
                    02
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-[var(--text-primary)]">Designed around real needs</h4>
                  <p className="text-xs text-slate-600 dark:text-[var(--text-secondary)]">Built by observing how actual users perform daily tasks in the real world.</p>
                </div>

                <div className="p-4 rounded-2xl bg-white dark:bg-[var(--surface)] text-slate-900 dark:text-[var(--text-primary)] border border-slate-200/80 shadow-sm space-y-1.5">
                  <div className="w-8 h-8 rounded-xl bg-[rgba(37,99,255,0.1)] text-[var(--bright-blue)] flex items-center justify-center font-bold text-xs">
                    03
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-[var(--text-primary)]">Consistent web &amp; mobile</h4>
                  <p className="text-xs text-slate-600 dark:text-[var(--text-secondary)]">Seamless transition between desktop desks, tablets, and phones on the go.</p>
                </div>

                <div className="p-4 rounded-2xl bg-white dark:bg-[var(--surface)] text-slate-900 dark:text-[var(--text-primary)] border border-slate-200/80 shadow-sm space-y-1.5">
                  <div className="w-8 h-8 rounded-xl bg-[rgba(37,99,255,0.1)] text-[var(--bright-blue)] flex items-center justify-center font-bold text-xs">
                    04
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-[var(--text-primary)]">No unnecessary complexity</h4>
                  <p className="text-xs text-slate-600 dark:text-[var(--text-secondary)]">Every button, input field, and screen has a verified purpose.</p>
                </div>
              </div>
            </div>

            {/* Visual Direction: Desktop & Mobile UI Showcase */}
            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-[32px] border border-slate-200/80 bg-white dark:bg-[var(--surface)] text-slate-900 dark:text-[var(--text-primary)] p-6 shadow-xl space-y-6">
                <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)] border-b border-slate-100 dark:border-[var(--border-subtle)] pb-3">
                  <span className="font-bold text-[var(--bright-blue)]">User Experience Audit</span>
                  <span>Cross-Device Accessibility</span>
                </div>

                <div className="rounded-2xl overflow-hidden border border-white/10 shadow-inner h-56 p-4 flex items-end relative bg-slate-950">
                  <img
                    src="/images/projects/advouch.jpg"
                    alt="AdVouch Escrow Interface"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-[#0A1A4A]/60 to-transparent pointer-events-none" />
                  <div className="relative z-10 text-white text-xs font-mono">
                    <span className="text-[var(--bright-blue)] font-bold">Intuitive Escrow State</span> · <span className="text-white">Clear approval steps prevent user confusion</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-[var(--bg)] border border-slate-200/60 dark:border-[var(--border-subtle)]">
                    <span className="block font-bold text-slate-900 dark:text-[var(--text-primary)] text-sm mb-1">Fast Task Completion</span>
                    <span className="text-slate-600 dark:text-[var(--text-secondary)]">Common workflows require under 3 clicks to finish successfully.</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-[var(--bg)] border border-slate-200/60 dark:border-[var(--border-subtle)]">
                    <span className="block font-bold text-slate-900 dark:text-[var(--text-primary)] text-sm mb-1">Clarity Over Jargon</span>
                    <span className="text-slate-600 dark:text-[var(--text-secondary)]">Plain human terminology replaces confusing technical error codes.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          06. FROM REQUIREMENTS TO A WORKING PRODUCT (5-Step Clear Process)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="process" className="py-20 md:py-28 border-b border-[var(--border-subtle)] relative bg-[var(--bg)]">
        <div className="section-shell space-y-16">
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow">OUR METHODOLOGY</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
              A clear path from idea to <em className="italic font-normal text-[var(--bright-blue)]">launch</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              We eliminate guesswork with structured milestone reviews, transparent sprint tracking, and open communication every step of the way.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {workflowSteps.map((step) => (
              <div
                key={step.num}
                className="rounded-3xl border border-[var(--border-subtle)] hover:border-[var(--border-blue)] bg-[var(--surface)] p-6 space-y-4 transition-all duration-300 hover:-translate-y-1 shadow-sm flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] flex items-center justify-center font-mono font-bold text-sm text-[var(--bright-blue)]">
                    {step.num}
                  </div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
                <div className="pt-3 border-t border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-muted)]">
                  Step {step.num} of 05
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          07. FEATURED PROJECTS (AdVouch, Egre Menged, Mizan Net)
          ════════════════════════════════════════════════════════════════════ */}
      <section id="featured-projects" className="py-20 md:py-28 border-b border-[var(--border-subtle)] relative bg-[#F0F5FF] dark:bg-[rgba(37,99,255,0.06)]">
        <div className="section-shell space-y-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-4">
              <span className="eyebrow">WHAT WE&apos;VE BUILT</span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
                Ideas turned into <em className="italic font-normal text-[var(--bright-blue)]">reality</em>.
              </h2>
              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
                Explore some of the products we&apos;ve developed to address different needs, users, and business challenges.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--border-blue)] text-xs font-mono font-bold text-[var(--bright-blue)] bg-[rgba(37,99,255,0.06)] hover:bg-[rgba(37,99,255,0.14)] transition-all hover:scale-105 shrink-0"
            >
              <span>View all services</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-10">
            {featuredProjects.map((proj, idx) => (
              <div
                key={proj.id}
                className="rounded-[32px] border border-slate-200/80 hover:border-[var(--border-blue)] bg-white dark:bg-[var(--surface)] text-slate-900 dark:text-[var(--text-primary)] p-6 sm:p-8 lg:p-10 transition-all duration-300 shadow-xl group"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Left Column: Descriptions */}
                  <div className={`lg:col-span-6 space-y-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-mono">
                        <span className="px-3 py-1 rounded-full bg-[rgba(37,99,255,0.1)] border border-[var(--border-blue)] text-[var(--bright-blue)] font-bold">
                          PROJECT 0{idx + 1}
                        </span>
                        <span className="text-[var(--text-muted)] font-medium">
                          {proj.category}
                        </span>
                      </div>
                      <h3 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] group-hover:text-[var(--bright-blue)] transition-colors">
                        {proj.title}
                      </h3>
                    </div>

                    <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                      {proj.description}
                    </p>

                    <div className="p-4 rounded-2xl bg-[var(--bg)] border border-[var(--border-subtle)] space-y-1.5">
                      <span className="text-xs font-mono uppercase text-[var(--bright-blue)] font-bold">
                        Problem Addressed:
                      </span>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                        {proj.problemSolved}
                      </p>
                    </div>

                    {/* Tag Pills */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {proj.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-[var(--bg)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2">
                      {proj.isExternal ? (
                        <a
                          href={proj.ctaLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-pill btn-primary inline-flex items-center gap-2 text-xs sm:text-sm px-6 py-3"
                        >
                          <span>{proj.ctaText}</span>
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      ) : (
                        <Link
                          href={proj.ctaLink}
                          className="btn-pill btn-primary inline-flex items-center gap-2 text-xs sm:text-sm px-6 py-3"
                        >
                          <span>{proj.ctaText}</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Real-Life Photo Card */}
                  <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="h-64 sm:h-80 md:h-96 w-full rounded-2xl overflow-hidden relative border border-white/10 group-hover:scale-[1.01] transition-transform duration-500 shadow-md bg-slate-950">
                      <img
                        src={proj.image}
                        alt={proj.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-[#0A1A4A]/40 to-transparent pointer-events-none" />
                    </div>
                  </div>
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
              Partners in building your <em className="italic font-normal text-[var(--bright-blue)]">future</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              We partner with you from day one as product engineers and strategic problem-solvers, ensuring your investment translates into real business momentum.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {whyPoints.map((point) => {
              const Icon = point.icon
              return (
                <div
                  key={point.num}
                  className="rounded-3xl border border-[var(--border-subtle)] hover:border-[var(--border-blue)] bg-[var(--bg)] p-6 sm:p-8 space-y-4 transition-all duration-300 hover:-translate-y-1 shadow-sm flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-[rgba(37,99,255,0.08)] border border-[var(--border-blue)] flex items-center justify-center text-[var(--bright-blue)] group-hover:bg-[var(--bright-blue)] group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-xs font-mono font-bold text-[var(--bright-blue)] uppercase">
                        REASON {point.num}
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
                    Quality Guarantee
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
              Frequently asked <em className="italic font-normal text-[var(--bright-blue)]">questions</em>.
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)]">
              Straightforward answers about our capabilities, process, pricing models, and ongoing support.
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
      <section id="contact" className="py-20 md:py-28 relative bg-[var(--bg)] overflow-hidden">
        <div className="section-shell space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Heading, Supporting Text & Context */}
            <div className="lg:col-span-5 space-y-6">
              <span className="eyebrow">START A CONVERSATION</span>

              <div className="space-y-4">
                <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#1237A6] dark:text-[#4D7CFF]">
                  Have an idea worth <em className="italic font-normal text-[var(--bright-blue)]">building</em>?
                </h2>

                <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
                  Whether you have a clear product specification or just an idea you&apos;re exploring, let&apos;s talk about what you&apos;re trying to achieve and how we can bring it to life.
                </p>
              </div>

              <div className="pt-4 space-y-3 font-mono text-xs text-[var(--text-secondary)]">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[var(--bright-blue)]" />
                  <a href="mailto:contact_us@mellasoftware.org" className="hover:text-[var(--bright-blue)] transition-colors">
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
                  href="/services#selected-work"
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[var(--bright-blue)] hover:underline"
                >
                  <span>Explore more of our selected work</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Column: Interactive Consultation Request Form */}
            <div className="lg:col-span-7 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg)] p-6 sm:p-10 shadow-xl">
              {formSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 mx-auto flex items-center justify-center">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-[var(--text-primary)]">
                    Project Request Received
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
                    Thank you for reaching out. A senior product engineer from Mella will review your requirements and follow up within 24 business hours.
                  </p>
                  <button
                    onClick={() => {
                      setFormSubmitted(false)
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        company: '',
                        projectType: 'Web Application',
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
                      <label className="text-xs font-mono font-semibold text-[var(--text-primary)]">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Daniel Bekele"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] text-sm focus:border-[var(--bright-blue)] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-semibold text-[var(--text-primary)]">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] text-sm focus:border-[var(--bright-blue)] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-semibold text-[var(--text-primary)]">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="text"
                        placeholder="+251 ..."
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] text-sm focus:border-[var(--bright-blue)] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-semibold text-[var(--text-primary)]">
                        Company or Project Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Acme Tech"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] text-sm focus:border-[var(--bright-blue)] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-semibold text-[var(--text-primary)]">
                      Type of Software Needed
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] text-sm focus:border-[var(--bright-blue)] focus:outline-none transition-colors"
                    >
                      <option value="Web Application">Web Application / Portal</option>
                      <option value="Mobile Application">Mobile Application (iOS / Android)</option>
                      <option value="Digital Platform">Digital Platform / Marketplace</option>
                      <option value="Internal Business Tool">Internal Business Tool</option>
                      <option value="Full Product Rebuild">Modernizing / Rebuilding Existing Software</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-semibold text-[var(--text-primary)]">
                      What are you looking to achieve? *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Briefly describe the product concept, intended audience, or problems you want solved..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] text-sm focus:border-[var(--bright-blue)] focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  {submitError && (
                    <p className="text-xs text-red-500 bg-red-500/10 border border-red-500/30 rounded-xl px-3.5 py-2.5">
                      {submitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-pill btn-primary w-full py-3.5 text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <span>Sending inquiry...</span>
                    ) : (
                      <>
                        <span>Discuss Your Project</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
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
              <Link href="/" className="brand-logo text-xl">
                <img src="/blue icon.svg" alt="Mella Emblem" className="brand-icon" />
                <span>Mella<span className="text-[#2563FF]">.</span></span>
              </Link>
              <p className="text-[var(--text-muted)] text-sm">
                Software that works the way your business does.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2 font-mono">
              <span className="text-xs uppercase text-[var(--bright-blue)] font-bold">Explore Services</span>
              <nav className="flex flex-col space-y-1.5 font-sans text-sm">
                <Link href="/" className="hover:text-[var(--text-primary)] transition-colors">Home</Link>
                <Link href="/services" className="hover:text-[var(--text-primary)] transition-colors">Services Overview</Link>
                <Link href="/services/business-management-systems" className="hover:text-[var(--text-primary)] transition-colors">Business Management Systems</Link>
                <Link href="/services/custom-software-development" className="text-[var(--bright-blue)] font-medium">Custom Software Development</Link>
                <Link href="/services/system-integration-automation" className="hover:text-[var(--bright-blue)] transition-colors">System Integration &amp; Automation</Link>
                <Link href="/projects/egre-menged" className="hover:text-[var(--text-primary)] transition-colors">Egre Menged Case Study</Link>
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
