'use client'

import { useState, useEffect } from 'react'
import { 
  ChevronRight, Shield, FileText, TrendingUp, AlertCircle, Mail, Phone, MapPin, 
  CheckCircle, Award, Target, Zap, Lock, Database, BarChart3, Briefcase, 
  Layers, Download, Search, ExternalLink, ArrowRight, Activity, Users,
  BookOpen, Scale, FileCheck, Clock, Globe, Building
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Separator } from '@/components/ui/separator'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'

// ============================================
// MAIN APP COMPONENT
// ============================================
const App = () => {
  const [currentPage, setCurrentPage] = useState('home')
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0
      setScrollProgress(progress)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navigate = (page) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <HomePage navigate={navigate} />
      case 'about': return <AboutPage navigate={navigate} />
      case 'services': return <ServicesPage navigate={navigate} />
      case 'research': return <ResearchDeskPage navigate={navigate} />
      case 'contact': return <ContactPage navigate={navigate} />
      case 'charter': return <InvestorCharterPage navigate={navigate} />
      case 'grievance': return <GrievancePage navigate={navigate} />
      case 'disclosures': return <DisclosuresPage navigate={navigate} />
      case 'terms': return <TermsPage navigate={navigate} />
      default: return <HomePage navigate={navigate} />
    }
  }

  return (
    <div className="min-h-screen bg-[#0B0E11] text-gray-200">
      {/* Progress String - Scroll Indicator */}
      <div className="fixed top-0 left-0 w-full h-[2px] bg-[#0F1419] z-[60]">
        <div 
          className="h-full bg-gradient-to-r from-[#2E5BFF] to-[#10B981] transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
      
      <Header currentPage={currentPage} navigate={navigate} />
      <main className="relative">
        {renderPage()}
      </main>
      <RegulatoryVault navigate={navigate} />
    </div>
  )
}

// ============================================
// HEADER COMPONENT - Compliant with SEBI Display
// ============================================
const Header = ({ currentPage, navigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const menuItems = [
    { id: 'home', label: 'Terminal' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'research', label: 'Research Desk' },
    { id: 'contact', label: 'Contact' }
  ]

  return (
    <header className={`sticky top-[2px] z-50 transition-all duration-300 ${
      scrolled ? 'glass-terminal-strong shadow-terminal' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo & SEBI Registration */}
          <button onClick={() => navigate('home')} className="flex items-center space-x-3 group">
            <div className="w-11 h-11 bg-gradient-to-br from-[#2E5BFF] to-[#1E3FCC] rounded flex items-center justify-center glow-cobalt transition-all group-hover:scale-105">
              <span className="text-xl font-black text-white font-terminal">A</span>
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight text-white">ALTITANS</h1>
              <p className="text-[9px] text-gray-500 font-terminal tracking-wider">SEBI RA: INH0000XXXXX</p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`px-4 py-2 rounded text-sm font-semibold tracking-wide transition-all ${
                  currentPage === item.id
                    ? 'bg-[#2E5BFF] text-white'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
            <Button 
              onClick={() => navigate('contact')}
              className="ml-4 bg-[#10B981] hover:bg-[#059669] text-black font-bold px-6 glow-emerald"
            >
              Request Access
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-white p-2 hover:bg-white/5 rounded"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="lg:hidden pb-4 space-y-1 border-t border-[#2E5BFF]/10 pt-4">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => { navigate(item.id); setMobileMenuOpen(false) }}
                className={`block w-full text-left px-4 py-3 rounded text-sm font-semibold transition-all ${
                  currentPage === item.id
                    ? 'bg-[#2E5BFF] text-white'
                    : 'text-gray-400 hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
            <Button 
              onClick={() => { navigate('contact'); setMobileMenuOpen(false) }}
              className="w-full mt-2 bg-[#10B981] hover:bg-[#059669] text-black font-bold"
            >
              Request Access
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}

// ============================================
// REGULATORY VAULT (FOOTER)
// ============================================
const RegulatoryVault = ({ navigate }) => {
  return (
    <footer className="bg-[#050709] border-t border-[#2E5BFF]/10 mt-20">
      <div className="container mx-auto px-4 py-16">
        {/* Vault Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass-terminal rounded mb-4">
            <Lock className="w-4 h-4 text-[#2E5BFF]" />
            <span className="text-xs font-terminal text-gray-400 tracking-widest">REGULATORY VAULT</span>
          </div>
          <p className="text-xs text-gray-600">Full Transparency | SEBI Compliant | Investor Protection First</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-[#2E5BFF] to-[#1E3FCC] rounded flex items-center justify-center">
                <span className="text-sm font-black text-white font-terminal">A</span>
              </div>
              <span className="font-bold text-white">ALTITANS</span>
            </div>
            <p className="text-gray-500 text-xs leading-relaxed mb-3">
              SEBI Registered Research Analyst providing institutional-grade equity research.
            </p>
            <div className="space-y-1 text-xs text-gray-600 font-terminal">
              <p>Reg No: INH0000XXXXX</p>
              <p>Valid From: 15 March 2026</p>
              <p>Type: Individual RA</p>
            </div>
          </div>

          {/* Mandatory Compliance Links */}
          <div>
            <h4 className="text-white font-semibold text-xs mb-4 tracking-wide flex items-center gap-2">
              <Shield className="w-3 h-3 text-[#2E5BFF]" />
              MANDATORY DISCLOSURES
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => navigate('charter')} className="text-gray-500 hover:text-[#2E5BFF] text-xs transition-colors flex items-center gap-1">
                  <FileCheck className="w-3 h-3" /> Investor Charter
                </button>
              </li>
              <li>
                <button onClick={() => navigate('grievance')} className="text-gray-500 hover:text-[#2E5BFF] text-xs transition-colors flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> Grievance Redressal
                </button>
              </li>
              <li>
                <a href="https://scores.sebi.gov.in" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-[#2E5BFF] text-xs transition-colors flex items-center gap-1">
                  <ExternalLink className="w-3 h-3" /> SEBI SCORES Portal
                </a>
              </li>
              <li>
                <a href="https://smartodr.in" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-[#2E5BFF] text-xs transition-colors flex items-center gap-1">
                  <ExternalLink className="w-3 h-3" /> ODR Portal
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Framework */}
          <div>
            <h4 className="text-white font-semibold text-xs mb-4 tracking-wide flex items-center gap-2">
              <Scale className="w-3 h-3 text-[#2E5BFF]" />
              LEGAL FRAMEWORK
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => navigate('disclosures')} className="text-gray-500 hover:text-[#2E5BFF] text-xs transition-colors">
                  Disclosures & Disclaimers
                </button>
              </li>
              <li>
                <button onClick={() => navigate('terms')} className="text-gray-500 hover:text-[#2E5BFF] text-xs transition-colors">
                  Terms of Service
                </button>
              </li>
              <li>
                <button onClick={() => navigate('terms')} className="text-gray-500 hover:text-[#2E5BFF] text-xs transition-colors">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => navigate('research')} className="text-gray-500 hover:text-[#2E5BFF] text-xs transition-colors">
                  Research Reports Archive
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-xs mb-4 tracking-wide flex items-center gap-2">
              <Mail className="w-3 h-3 text-[#2E5BFF]" />
              CONTACT
            </h4>
            <ul className="space-y-2 text-xs text-gray-500">
              <li className="flex items-center gap-2">
                <Mail className="w-3 h-3 text-[#2E5BFF]" />
                <span className="font-terminal">info@altitans.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3 h-3 text-[#2E5BFF]" />
                <span className="font-terminal">+91-9098887210</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3 h-3 text-[#2E5BFF] mt-0.5" />
                <span>86/2 Opposite Ice Factory,<br />Jabalpur, MP - 482001</span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-[#2E5BFF]/10" />

        {/* Standard Disclaimer */}
        <div className="space-y-4">
          <div className="text-center text-[10px] text-gray-600 leading-relaxed max-w-4xl mx-auto glass-terminal p-4 rounded">
            <p className="mb-2 font-semibold text-gray-500 font-terminal">STANDARD RISK DISCLAIMER</p>
            <p>
              Investments in securities market are subject to market risks. Read all related documents carefully before investing. 
              Past performance is not indicative of future results. ALTITANS does not guarantee any returns. 
              Research recommendations are provided for informational purposes only and do not constitute investment advice. 
              Clients are advised to exercise independent judgment and consult with qualified financial advisors before making investment decisions.
            </p>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
            <p className="font-terminal">&copy; 2026 ALTITANS. All rights reserved.</p>
            <p className="font-terminal mt-2 md:mt-0">SEBI Reg: INH0000XXXXX | Compliance Officer: Sahib Singh Hora</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

// ============================================
// HOME PAGE
// ============================================
const HomePage = ({ navigate }) => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-24 lg:py-36 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-20 w-[500px] h-[500px] bg-[#2E5BFF]/5 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-20 left-20 w-[400px] h-[400px] bg-[#10B981]/3 rounded-full blur-[100px]"></div>
          {/* Grid Pattern */}
          <div className="absolute inset-0 opacity-[0.02]" style={{
            backgroundImage: 'linear-gradient(#2E5BFF 1px, transparent 1px), linear-gradient(90deg, #2E5BFF 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-5xl mx-auto text-center">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-5 py-2 glass-terminal border border-[#2E5BFF]/20 rounded-full mb-8">
              <span className="w-2 h-2 bg-[#10B981] rounded-full animate-pulse"></span>
              <span className="text-[#2E5BFF] text-xs font-terminal tracking-wider">SEBI REGISTERED RESEARCH ANALYST</span>
            </div>
            
            {/* Main Headline */}
            <h1 className="text-5xl lg:text-7xl font-black text-white mb-6 leading-[1.1] tracking-tight">
              <span className="text-gray-200">ALTITANS:</span>
              <br />
              <span className="bg-gradient-to-r from-[#2E5BFF] via-[#4A7AFF] to-[#10B981] bg-clip-text text-transparent">
                Precision in Motion.
              </span>
              <br />
              <span className="text-3xl lg:text-5xl text-gray-400">Engineered Alpha.</span>
            </h1>
            
            {/* Subheadline */}
            <p className="text-lg lg:text-xl text-gray-400 mb-10 leading-relaxed max-w-3xl mx-auto">
              Institutional-grade research by <span className="text-white font-semibold">Sahib Singh Hora</span>.
              <br />
              We don't predict the market; we <span className="text-[#10B981] font-semibold">calculate it</span>.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => navigate('contact')}
                className="bg-[#2E5BFF] hover:bg-[#4A7AFF] text-white px-10 py-7 text-lg font-bold rounded glow-cobalt transition-all hover:scale-[1.02]"
              >
                Initialize Partnership
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                onClick={() => navigate('research')}
                variant="outline" 
                className="border-2 border-[#2E5BFF]/50 text-[#2E5BFF] hover:bg-[#2E5BFF]/10 px-10 py-7 text-lg font-bold rounded"
              >
                Research Desk
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-5 glass-terminal border-y border-[#2E5BFF]/10">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-6 lg:gap-10 flex-wrap text-xs lg:text-sm">
            {[
              { icon: Award, text: '17+ Years Experience' },
              { icon: Shield, text: 'SEBI Registered RA' },
              { icon: Briefcase, text: 'Ex-Trident Chairman Office' },
              { icon: Globe, text: 'UK Research Pedigree' }
            ].map((item, idx) => (
              <div key={idx} className="flex items-center text-gray-400">
                <item.icon className="w-4 h-4 text-[#2E5BFF] mr-2" />
                <span className="font-medium">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
                The Signal <span className="text-[#2E5BFF]">vs.</span> The Noise
              </h2>
              <p className="text-gray-500 text-lg">Institutional methodology. Retail accessibility.</p>
            </div>
            
            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { 
                  icon: Target, 
                  title: 'Precision Analytics', 
                  desc: 'Greek-neutral modeling with Delta, Theta, and Vega optimization. Every recommendation is mathematically validated.',
                  color: 'from-[#2E5BFF]'
                },
                { 
                  icon: Shield, 
                  title: 'Risk Discipline', 
                  desc: 'Capital preservation firewall with institutional-grade stop-loss protocols. Position sizing based on volatility metrics.',
                  color: 'from-[#10B981]'
                },
                { 
                  icon: Zap, 
                  title: 'Titan Instinct', 
                  desc: '17 years of screen time refined into pattern recognition. Experience-backed conviction meets data-driven execution.',
                  color: 'from-[#F59E0B]'
                }
              ].map((item, idx) => (
                <Card key={idx} className="glass-terminal-strong shadow-terminal hover:shadow-terminal-lg transition-all group border-0">
                  <CardHeader>
                    <div className={`w-14 h-14 bg-gradient-to-br ${item.color} to-transparent rounded flex items-center justify-center mb-4 glow-cobalt group-hover:scale-110 transition-transform`}>
                      <item.icon className="w-7 h-7 text-white" />
                    </div>
                    <CardTitle className="text-white text-xl font-bold">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-400 leading-relaxed text-sm">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 glass-terminal border-y border-[#2E5BFF]/10">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-black text-white mb-6">
                  Research <span className="text-[#2E5BFF]">Services</span>
                </h2>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  Comprehensive coverage across equity, derivatives, and model portfolios. 
                  Every recommendation backed by rigorous fundamental and technical analysis.
                </p>
                <div className="space-y-4">
                  {[
                    'Index Options (Nifty & Bank Nifty)',
                    'Stock Options with Risk-Defined Strategies',
                    'Swing Trading Research',
                    'Model Portfolio with Quarterly Rebalancing'
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-[#10B981]" />
                      <span className="text-gray-300">{item}</span>
                    </div>
                  ))}
                </div>
                <Button 
                  onClick={() => navigate('services')}
                  className="mt-8 bg-[#2E5BFF] hover:bg-[#4A7AFF] text-white font-bold"
                >
                  View All Services
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
              <div className="glass-terminal p-8 rounded-lg border border-[#2E5BFF]/20">
                <div className="flex items-center gap-2 mb-6">
                  <Activity className="w-5 h-5 text-[#10B981]" />
                  <span className="text-xs font-terminal text-gray-500">LIVE RESEARCH STATS</span>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { label: 'Active Coverage', value: '25+', sub: 'Securities' },
                    { label: 'Avg Hit Rate', value: '72%', sub: 'Calculated' },
                    { label: 'Risk:Reward', value: '1:2.5', sub: 'Minimum' },
                    { label: 'Reports/Mo', value: '12+', sub: 'Published' }
                  ].map((stat, idx) => (
                    <div key={idx}>
                      <p className="text-3xl font-black text-white font-terminal">{stat.value}</p>
                      <p className="text-xs text-gray-500">{stat.label}</p>
                      <p className="text-[10px] text-[#2E5BFF] font-terminal">{stat.sub}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-black text-white mb-6">
              Ready to Access <span className="text-[#2E5BFF]">Calculated Alpha</span>?
            </h2>
            <p className="text-gray-400 mb-8 text-lg">
              Join the disciplined few who trade with conviction, not hope.
            </p>
            <Button 
              onClick={() => navigate('contact')}
              className="bg-[#10B981] hover:bg-[#059669] text-black px-12 py-7 text-lg font-bold glow-emerald"
            >
              Request Research Access
              <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

// ============================================
// ABOUT PAGE
// ============================================
const AboutPage = ({ navigate }) => {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-black text-white mb-4">
              About <span className="text-[#2E5BFF]">ALTITANS</span>
            </h1>
            <p className="text-gray-400 text-lg">The Philosophy Behind the Terminal</p>
          </div>

          {/* Founder Section */}
          <Card className="glass-terminal-strong shadow-terminal-lg mb-12 border-0">
            <CardContent className="p-8 lg:p-12">
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                  <div className="w-32 h-32 bg-gradient-to-br from-[#2E5BFF] to-[#10B981] rounded-lg flex items-center justify-center mx-auto lg:mx-0 mb-4 glow-cobalt">
                    <span className="text-5xl font-black text-white font-terminal">SH</span>
                  </div>
                  <h3 className="text-2xl font-black text-white text-center lg:text-left">Sahib Singh Hora</h3>
                  <p className="text-[#2E5BFF] text-sm font-terminal text-center lg:text-left">Founder & Principal Analyst</p>
                </div>
                <div className="lg:col-span-2 space-y-4 text-gray-400 leading-relaxed">
                  <p>
                    With <span className="text-white font-semibold">17+ years</span> of experience across equity research, 
                    derivatives trading, and institutional strategy, I founded ALTITANS to bridge the gap between 
                    institutional-grade analysis and retail accessibility.
                  </p>
                  <p>
                    My journey includes serving at the <span className="text-white font-semibold">Chairman's Office of Trident Ltd</span>, 
                    where I gained firsthand experience in corporate strategy and capital allocation. This was complemented by 
                    research work in the UK, which shaped my disciplined, data-driven approach.
                  </p>
                  <p>
                    ALTITANS isn't about predictions—it's about <span className="text-[#10B981] font-semibold">calculated conviction</span>. 
                    Every recommendation is backed by rigorous analysis, defined risk parameters, and transparent methodology.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Philosophy Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: Target,
                title: 'Precision Over Prediction',
                desc: 'We calculate probabilities, not prophecies. Every trade is a calculated risk with defined parameters.'
              },
              {
                icon: Shield,
                title: 'Capital Preservation First',
                desc: 'The first rule of alpha generation is capital protection. Risk management is non-negotiable.'
              },
              {
                icon: BookOpen,
                title: 'Transparency as Policy',
                desc: 'Full disclosure of methodology, conflicts, and performance. No hidden agendas.'
              },
              {
                icon: Users,
                title: 'Client Success Alignment',
                desc: 'Our reputation is built on your results. We succeed only when you succeed.'
              }
            ].map((item, idx) => (
              <Card key={idx} className="glass-terminal border-0 hover:border-[#2E5BFF]/20 transition-all">
                <CardContent className="p-6">
                  <item.icon className="w-10 h-10 text-[#2E5BFF] mb-4" />
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ============================================
// SERVICES PAGE
// ============================================
const ServicesPage = ({ navigate }) => {
  const services = [
    {
      icon: BarChart3,
      title: 'Index Options Research',
      coverage: 'Nifty 50 & Bank Nifty',
      features: [
        'Weekly & Monthly expiry strategies',
        'Greek-optimized position structuring',
        'Real-time volatility analysis',
        'Pre-market briefings'
      ],
      color: 'from-[#2E5BFF]'
    },
    {
      icon: TrendingUp,
      title: 'Stock Options Research',
      coverage: 'F&O Universe (180+ Stocks)',
      features: [
        'Risk-defined spread strategies',
        'Earnings play setups',
        'Sector rotation signals',
        'Position adjustment guidance'
      ],
      color: 'from-[#10B981]'
    },
    {
      icon: Activity,
      title: 'Swing Trading Research',
      coverage: 'NSE Listed Equities',
      features: [
        'Technical + Fundamental confluence',
        '3-15 day holding period',
        'Momentum & breakout setups',
        'Sector-specific analysis'
      ],
      color: 'from-[#F59E0B]'
    },
    {
      icon: Layers,
      title: 'Model Portfolio',
      coverage: 'Concentrated 15-Stock Portfolio',
      features: [
        'Quarterly rebalancing',
        'Multi-cap diversification',
        'Thematic allocation',
        'Long-term wealth creation'
      ],
      color: 'from-[#8B5CF6]'
    }
  ]

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-black text-white mb-4">
              Research <span className="text-[#2E5BFF]">Services</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Institutional methodology. Transparent pricing. Aligned incentives.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {services.map((service, idx) => (
              <Card key={idx} className="glass-terminal-strong shadow-terminal border-0 hover:shadow-terminal-lg transition-all">
                <CardHeader>
                  <div className={`w-14 h-14 bg-gradient-to-br ${service.color} to-transparent rounded flex items-center justify-center mb-4`}>
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold text-white">{service.title}</CardTitle>
                  <CardDescription className="text-[#2E5BFF] font-terminal text-xs">{service.coverage}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-400 text-sm">
                        <CheckCircle className="w-4 h-4 text-[#10B981]" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center glass-terminal p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-white mb-4">Ready to Access Institutional Research?</h3>
            <p className="text-gray-400 mb-6">Contact us for detailed service packages and pricing.</p>
            <Button 
              onClick={() => navigate('contact')}
              className="bg-[#2E5BFF] hover:bg-[#4A7AFF] text-white font-bold px-8"
            >
              Request Service Details
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ============================================
// RESEARCH DESK PAGE - Bloomberg Terminal Style
// ============================================
const ResearchDeskPage = ({ navigate }) => {
  const reports = [
    {
      id: 'RPT-2026-001',
      ticker: 'RELIANCE',
      name: 'Reliance Industries Ltd',
      sector: 'Energy & Petrochemicals',
      date: '2026-02-20',
      rating: 'BUY',
      target: '3200',
      current: '2850',
      stopLoss: '2650',
      rationale: 'Strong refining margins, robust retail expansion trajectory, and improving Jio ARPU metrics support our conviction.',
      upside: '+12.3%'
    },
    {
      id: 'RPT-2026-002',
      ticker: 'HDFCBANK',
      name: 'HDFC Bank Ltd',
      sector: 'Private Banking',
      date: '2026-02-18',
      rating: 'HOLD',
      target: '1680',
      current: '1650',
      stopLoss: '1580',
      rationale: 'Near-term margin pressure post-merger. Awaiting liability repricing clarity before upgrading.',
      upside: '+1.8%'
    },
    {
      id: 'RPT-2026-003',
      ticker: 'TCS',
      name: 'Tata Consultancy Services',
      sector: 'IT Services',
      date: '2026-02-15',
      rating: 'NEUTRAL',
      target: '3950',
      current: '3900',
      stopLoss: '3750',
      rationale: 'Deal momentum improving but margin headwinds from wage hikes persist. Fair value range.',
      upside: '+1.3%'
    },
    {
      id: 'RPT-2026-004',
      ticker: 'INFY',
      name: 'Infosys Ltd',
      sector: 'IT Services',
      date: '2026-02-12',
      rating: 'BUY',
      target: '1900',
      current: '1620',
      stopLoss: '1520',
      rationale: 'Attractive valuation vs peers. Strong deal pipeline and improving client mining metrics.',
      upside: '+17.3%'
    }
  ]

  const [selectedReport, setSelectedReport] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredReports = reports.filter(r => 
    r.ticker.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.sector.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getRatingStyle = (rating) => {
    switch(rating) {
      case 'BUY': return 'bg-[#10B981] text-black'
      case 'SELL': return 'bg-[#EF4444] text-white'
      case 'HOLD': return 'bg-[#F59E0B] text-black'
      default: return 'bg-gray-600 text-white'
    }
  }

  return (
    <div className="py-20 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-3 h-3 bg-[#10B981] rounded-full animate-pulse"></div>
              <span className="text-xs font-terminal text-gray-500 tracking-widest">RESEARCH TERMINAL ACTIVE</span>
            </div>
            <h1 className="text-5xl font-black text-white mb-4">
              Research <span className="text-[#2E5BFF]">Desk</span>
            </h1>
            <p className="text-gray-400 text-lg">Bloomberg-grade terminal intelligence. Engineered conviction.</p>
          </div>

          {/* Reports Table */}
          <Card className="glass-terminal-strong shadow-terminal-lg mb-8 border-0">
            <CardHeader>
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <CardTitle className="text-2xl font-black text-white">Active Research Coverage</CardTitle>
                  <CardDescription className="text-gray-500 font-terminal text-xs">Updated: {new Date().toLocaleDateString()}</CardDescription>
                </div>
                <div className="flex items-center gap-2 glass-terminal px-3 py-2 rounded">
                  <Search className="w-4 h-4 text-gray-500" />
                  <Input 
                    placeholder="Search ticker, name, sector..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-64 bg-transparent border-0 text-white text-sm focus-visible:ring-0 placeholder:text-gray-600" 
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-[#2E5BFF]/10 hover:bg-transparent">
                      <TableHead className="text-gray-500 font-terminal text-xs">ID</TableHead>
                      <TableHead className="text-gray-500 font-terminal text-xs">TICKER</TableHead>
                      <TableHead className="text-gray-500 font-terminal text-xs">SECTOR</TableHead>
                      <TableHead className="text-gray-500 font-terminal text-xs">DATE</TableHead>
                      <TableHead className="text-gray-500 font-terminal text-xs">RATING</TableHead>
                      <TableHead className="text-gray-500 font-terminal text-xs">TARGET</TableHead>
                      <TableHead className="text-gray-500 font-terminal text-xs">UPSIDE</TableHead>
                      <TableHead className="text-gray-500 font-terminal text-xs">ACTION</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredReports.map((report) => (
                      <TableRow key={report.id} className="border-[#2E5BFF]/5 hover:bg-[#2E5BFF]/5 transition-colors">
                        <TableCell className="font-terminal text-xs text-gray-600">{report.id}</TableCell>
                        <TableCell>
                          <div>
                            <span className="font-terminal text-sm font-bold text-white">{report.ticker}</span>
                            <p className="text-[10px] text-gray-600 truncate max-w-[150px]">{report.name}</p>
                          </div>
                        </TableCell>
                        <TableCell className="text-xs text-gray-500">{report.sector}</TableCell>
                        <TableCell className="font-terminal text-xs text-gray-600">{report.date}</TableCell>
                        <TableCell>
                          <Badge className={`font-terminal font-bold text-xs ${getRatingStyle(report.rating)}`}>
                            {report.rating}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-terminal text-sm font-bold text-white">₹{report.target}</TableCell>
                        <TableCell className={`font-terminal text-sm font-bold ${report.upside.startsWith('+') ? 'text-[#10B981]' : 'text-[#EF4444]'}`}>
                          {report.upside}
                        </TableCell>
                        <TableCell>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="border-[#2E5BFF]/50 text-[#2E5BFF] hover:bg-[#2E5BFF]/10 text-xs h-8" 
                            onClick={() => setSelectedReport(report)}
                          >
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* Report Detail View - Bloomberg Style */}
          {selectedReport && (
            <Card className="glass-terminal-strong shadow-terminal-lg border-0">
              <CardHeader className="border-b border-[#2E5BFF]/10">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-3xl font-black text-white font-terminal">{selectedReport.ticker}</h2>
                      <Badge className={`font-terminal font-bold ${getRatingStyle(selectedReport.rating)}`}>
                        {selectedReport.rating}
                      </Badge>
                    </div>
                    <p className="text-gray-400">{selectedReport.name}</p>
                    <p className="text-gray-600 text-sm font-terminal">{selectedReport.sector}</p>
                  </div>
                  <div className="text-left lg:text-right">
                    <p className="text-xs text-gray-600 font-terminal">REPORT ID: {selectedReport.id}</p>
                    <p className="text-xs text-gray-600 font-terminal">DATE: {selectedReport.date}</p>
                    <Button 
                      size="sm" 
                      className="mt-3 bg-[#2E5BFF] hover:bg-[#4A7AFF] text-white text-xs"
                      onClick={() => alert('PDF generation will be added in Phase 4')}
                    >
                      <Download className="w-3 h-3 mr-2" />
                      Download PDF
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {/* Price Data Grid */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="glass-terminal p-4 rounded">
                    <p className="text-xs text-gray-600 font-terminal mb-1">CURRENT PRICE</p>
                    <p className="text-2xl font-black text-white font-terminal">₹{selectedReport.current}</p>
                  </div>
                  <div className="glass-terminal p-4 rounded border border-[#10B981]/20">
                    <p className="text-xs text-gray-600 font-terminal mb-1">TARGET PRICE</p>
                    <p className="text-2xl font-black text-[#10B981] font-terminal">₹{selectedReport.target}</p>
                  </div>
                  <div className="glass-terminal p-4 rounded border border-[#EF4444]/20">
                    <p className="text-xs text-gray-600 font-terminal mb-1">STOP LOSS</p>
                    <p className="text-2xl font-black text-[#EF4444] font-terminal">₹{selectedReport.stopLoss}</p>
                  </div>
                </div>

                {/* Investment Rationale */}
                <div>
                  <h3 className="text-lg font-bold text-white mb-3">Investment Rationale</h3>
                  <p className="text-gray-400 leading-relaxed">{selectedReport.rationale}</p>
                </div>

                {/* SEBI Disclosure Footer */}
                <Alert className="bg-[#F59E0B]/5 border-[#F59E0B]/20">
                  <AlertCircle className="h-4 w-4 text-[#F59E0B]" />
                  <AlertDescription className="text-xs text-gray-400">
                    <span className="font-bold text-[#F59E0B] font-terminal">SEBI DISCLOSURE:</span> This report is for informational purposes only. 
                    ALTITANS (SEBI Reg: INH0000XXXXX) and its analyst have no conflict of interest with {selectedReport.ticker}. 
                    The analyst holds no positions in this security. Past performance is not indicative of future results. 
                    No guaranteed returns. Investors are advised to exercise independent judgment and consult qualified advisors before investing.
                  </AlertDescription>
                </Alert>

                <Button 
                  variant="ghost" 
                  className="text-gray-500 hover:text-white text-sm"
                  onClick={() => setSelectedReport(null)}
                >
                  ← Back to Research Desk
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

// ============================================
// CONTACT PAGE
// ============================================
const ContactPage = ({ navigate }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Form submission logic would go here
    setSubmitted(true)
  }

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-black text-white mb-4">
              Initialize <span className="text-[#2E5BFF]">Contact</span>
            </h1>
            <p className="text-gray-400 text-lg">Request research access or schedule a consultation</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Contact Form */}
            <Card className="glass-terminal-strong shadow-terminal-lg border-0">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-white">Send a Message</CardTitle>
                <CardDescription className="text-gray-500">We respond within 24 hours</CardDescription>
              </CardHeader>
              <CardContent>
                {submitted ? (
                  <div className="text-center py-8">
                    <CheckCircle className="w-16 h-16 text-[#10B981] mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">Message Received</h3>
                    <p className="text-gray-400">We'll get back to you shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="text-xs text-gray-500 font-terminal mb-1 block">NAME</label>
                      <Input 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="bg-[#0F1419] border-[#2E5BFF]/20 text-white focus:border-[#2E5BFF]"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-500 font-terminal mb-1 block">EMAIL</label>
                      <Input 
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="bg-[#0F1419] border-[#2E5BFF]/20 text-white focus:border-[#2E5BFF]"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-500 font-terminal mb-1 block">PHONE</label>
                      <Input 
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="bg-[#0F1419] border-[#2E5BFF]/20 text-white focus:border-[#2E5BFF]"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-500 font-terminal mb-1 block">MESSAGE</label>
                      <Textarea 
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        className="bg-[#0F1419] border-[#2E5BFF]/20 text-white focus:border-[#2E5BFF] min-h-[120px]"
                        placeholder="Your inquiry..."
                      />
                    </div>
                    <Button type="submit" className="w-full bg-[#2E5BFF] hover:bg-[#4A7AFF] text-white font-bold">
                      Send Message
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>

            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="glass-terminal border-0">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-white mb-4">Direct Contact</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#2E5BFF]/10 rounded flex items-center justify-center">
                        <Mail className="w-5 h-5 text-[#2E5BFF]" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Email</p>
                        <p className="text-white font-terminal">info@altitans.com</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#2E5BFF]/10 rounded flex items-center justify-center">
                        <Phone className="w-5 h-5 text-[#2E5BFF]" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Phone</p>
                        <p className="text-white font-terminal">+91-9098887210</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-[#2E5BFF]/10 rounded flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-[#2E5BFF]" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Address</p>
                        <p className="text-white">86/2 Opposite Ice Factory<br />Jabalpur, MP - 482001</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-terminal border-0">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-white mb-4">Compliance Officer</h3>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#2E5BFF] to-[#10B981] rounded flex items-center justify-center">
                      <span className="text-white font-bold font-terminal">SH</span>
                    </div>
                    <div>
                      <p className="text-white font-semibold">Sahib Singh Hora</p>
                      <p className="text-xs text-gray-500 font-terminal">Principal Officer & Compliance</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500">
                    For grievances and compliance matters, contact the Compliance Officer directly at info@altitans.com
                  </p>
                </CardContent>
              </Card>

              <Alert className="bg-[#2E5BFF]/5 border-[#2E5BFF]/20">
                <Clock className="h-4 w-4 text-[#2E5BFF]" />
                <AlertDescription className="text-xs text-gray-400">
                  <span className="font-bold text-[#2E5BFF]">Response Time:</span> We respond to all inquiries within 24 business hours. 
                  For grievances, resolution is provided within 7 working days as per SEBI guidelines.
                </AlertDescription>
              </Alert>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ============================================
// INVESTOR CHARTER PAGE
// ============================================
const InvestorCharterPage = ({ navigate }) => {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <Badge className="bg-[#2E5BFF]/10 text-[#2E5BFF] font-terminal mb-4">SEBI MANDATE</Badge>
            <h1 className="text-5xl font-black text-white mb-4">
              Investor <span className="text-[#2E5BFF]">Charter</span>
            </h1>
            <p className="text-gray-400">As mandated by SEBI (Research Analyst) Regulations, 2014</p>
          </div>

          <Card className="glass-terminal-strong shadow-terminal-lg border-0">
            <CardContent className="p-8 space-y-8 text-gray-300">
              {/* Vision & Mission */}
              <div>
                <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                  <Target className="w-5 h-5 text-[#2E5BFF]" /> Vision
                </h3>
                <p className="text-lg">Invest with knowledge & safety.</p>
              </div>

              <Separator className="bg-[#2E5BFF]/10" />

              <div>
                <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-[#2E5BFF]" /> Mission
                </h3>
                <ul className="space-y-2">
                  {[
                    'Every investor should be able to invest in the right investment product based on their needs',
                    'Every investor should get updated information on investment products',
                    'Every investor transaction should be executed in a transparent, fair & efficient manner',
                    'Every investor should get their grievances redressed in a transparent, fair & quick manner'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-[#10B981] mt-1 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Separator className="bg-[#2E5BFF]/10" />

              <div>
                <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#2E5BFF]" /> Services Provided
                </h3>
                <ul className="space-y-2">
                  {[
                    'Independent equity research reports on Indian listed companies',
                    'Index options trading research (Nifty & Bank Nifty)',
                    'Stock options research with risk-defined strategies',
                    'Swing trading research with technical & fundamental confluence',
                    'Model portfolio recommendations with quarterly rebalancing'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 text-[#2E5BFF] mt-1 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Separator className="bg-[#2E5BFF]/10" />

              <div>
                <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-[#10B981]" /> Rights of Investors
                </h3>
                <ul className="space-y-2">
                  {[
                    'Right to receive research in accessible formats',
                    'Right to receive disclosures of analyst\'s interests',
                    'Right to grievance redressal within 7 working days',
                    'Right to escalate unresolved grievances to SEBI',
                    'Right to transparency in fee structure'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-[#10B981] mt-1 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Separator className="bg-[#2E5BFF]/10" />

              <div>
                <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#F59E0B]" /> Responsibilities of Investors
                </h3>
                <ul className="space-y-2">
                  {[
                    'Read all research reports carefully before investing',
                    'Exercise independent judgment and due diligence',
                    'Consult with financial advisors if needed',
                    'Understand that research is not guaranteed advice',
                    'Accept market risks associated with investments'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-[#F59E0B] mt-1 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Separator className="bg-[#2E5BFF]/10" />

              <div className="glass-terminal p-6 rounded">
                <h3 className="text-xl font-bold text-white mb-3">Grievance Contact</h3>
                <div className="space-y-2 text-sm">
                  <p><span className="text-gray-500">Compliance Officer:</span> <span className="text-white">Sahib Singh Hora</span></p>
                  <p><span className="text-gray-500">Email:</span> <span className="text-[#2E5BFF] font-terminal">info@altitans.com</span></p>
                  <p><span className="text-gray-500">Response Time:</span> <span className="text-white">Within 7 working days</span></p>
                  <p className="mt-4 text-gray-400">
                    <span className="text-[#F59E0B]">Escalation:</span> If unresolved, escalate to SEBI SCORES at{' '}
                    <a href="https://scores.sebi.gov.in" target="_blank" rel="noopener noreferrer" className="text-[#2E5BFF] underline">scores.sebi.gov.in</a>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

// ============================================
// GRIEVANCE REDRESSAL PAGE
// ============================================
const GrievancePage = ({ navigate }) => {
  const complaintStats = [
    { month: 'Jan 2026', carriedForward: 0, received: 0, resolved: 0, pending: 0 },
    { month: 'Feb 2026', carriedForward: 0, received: 0, resolved: 0, pending: 0 },
    { month: 'Total FY26', carriedForward: 0, received: 0, resolved: 0, pending: 0 }
  ]

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <Badge className="bg-[#10B981]/10 text-[#10B981] font-terminal mb-4">TRANSPARENCY</Badge>
            <h1 className="text-5xl font-black text-white mb-4">
              Grievance <span className="text-[#2E5BFF]">Redressal</span>
            </h1>
            <p className="text-gray-400">Real-time complaint status and resolution tracking</p>
          </div>

          {/* Complaints Status Table */}
          <Card className="glass-terminal-strong shadow-terminal-lg mb-8 border-0">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-[#10B981]" />
                Status of Complaints
              </CardTitle>
              <CardDescription className="text-gray-500 font-terminal text-xs">
                Updated: {new Date().toLocaleDateString()} | As per SEBI Circular
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-[#2E5BFF]/10">
                      <TableHead className="text-gray-500 font-terminal text-xs">PERIOD</TableHead>
                      <TableHead className="text-gray-500 font-terminal text-xs">CARRIED FWD</TableHead>
                      <TableHead className="text-gray-500 font-terminal text-xs">RECEIVED</TableHead>
                      <TableHead className="text-gray-500 font-terminal text-xs">RESOLVED</TableHead>
                      <TableHead className="text-gray-500 font-terminal text-xs">PENDING</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {complaintStats.map((stat, idx) => (
                      <TableRow key={idx} className="border-[#2E5BFF]/5">
                        <TableCell className="font-semibold text-white">{stat.month}</TableCell>
                        <TableCell className="font-terminal text-gray-400">{stat.carriedForward}</TableCell>
                        <TableCell className="font-terminal text-gray-400">{stat.received}</TableCell>
                        <TableCell className="font-terminal text-[#10B981]">{stat.resolved}</TableCell>
                        <TableCell className="font-terminal text-[#F59E0B]">{stat.pending}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <p className="text-xs text-gray-600 mt-4 font-terminal">* NIL complaints received since inception</p>
            </CardContent>
          </Card>

          {/* File a Grievance */}
          <Card className="glass-terminal-strong shadow-terminal-lg border-0">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-white">File a Grievance</CardTitle>
              <CardDescription className="text-gray-500">We are committed to resolving your concerns</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="glass-terminal p-6 rounded space-y-3">
                <p className="text-sm text-gray-300 leading-relaxed">
                  If you have any concerns, complaints, or grievances regarding our services, please contact us:
                </p>
                <div className="space-y-2 text-sm">
                  <p><span className="text-gray-500">Compliance Officer:</span> <span className="text-white font-semibold">Sahib Singh Hora</span></p>
                  <p><span className="text-gray-500">Email:</span> <span className="text-[#2E5BFF] font-terminal">info@altitans.com</span></p>
                  <p><span className="text-gray-500">Phone:</span> <span className="text-white font-terminal">+91-9098887210</span></p>
                  <p><span className="text-gray-500">Resolution Time:</span> <span className="text-[#10B981]">Within 7 working days</span></p>
                </div>
              </div>

              <Alert className="bg-[#F59E0B]/5 border-[#F59E0B]/20">
                <ExternalLink className="h-4 w-4 text-[#F59E0B]" />
                <AlertDescription className="text-sm text-gray-400">
                  <span className="font-bold text-[#F59E0B]">Escalation Mechanism:</span>
                  <br />If your grievance is not resolved within 7 working days, you may escalate to:
                  <ul className="mt-2 space-y-1">
                    <li>• <a href="https://scores.sebi.gov.in" target="_blank" rel="noopener noreferrer" className="text-[#2E5BFF] underline">SEBI SCORES Portal</a> - For filing complaints with SEBI</li>
                    <li>• <a href="https://smartodr.in" target="_blank" rel="noopener noreferrer" className="text-[#2E5BFF] underline">Smart ODR Portal</a> - For Online Dispute Resolution</li>
                  </ul>
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

// ============================================
// DISCLOSURES PAGE
// ============================================
const DisclosuresPage = ({ navigate }) => {
  const disclosures = [
    {
      title: 'SEBI Registration Details',
      content: 'ALTITANS is registered with SEBI as a Research Analyst under Registration Number INH0000XXXXX dated 15 March 2026. Registration is valid until further renewal as per SEBI regulations. Type: Individual Research Analyst.'
    },
    {
      title: 'No Disciplinary History',
      content: 'ALTITANS and its principal analyst Sahib Singh Hora have no history of disciplinary action, penalties, findings, or sanctions by SEBI or any other regulatory authority as on date.'
    },
    {
      title: 'Conflict of Interest Disclosure',
      content: 'The analyst does not hold any positions in the securities covered in research reports unless explicitly disclosed. ALTITANS has no financial interest, business relationships, or material association with companies covered in research. No compensation is received from companies for research coverage.'
    },
    {
      title: 'Compensation Structure',
      content: 'ALTITANS receives no compensation from brokerages, investment banks, or corporate entities covered in research. Subscription fees from clients are the sole source of revenue. No profit-sharing, commission-based, or performance-linked arrangements exist.'
    },
    {
      title: 'Risk Disclaimer',
      content: 'Investments in securities market are subject to market risks. Past performance is not indicative of future results. ALTITANS does not guarantee any returns on investment recommendations. Research is provided for informational purposes only and should not be construed as investment advice.'
    },
    {
      title: 'No Investment Advice',
      content: 'Research reports do not constitute investment advice, offer to sell, or solicitation to buy any securities. Investors should consult with qualified financial advisors before making investment decisions. ALTITANS is not liable for investment outcomes based on research.'
    },
    {
      title: 'Data Sources & Accuracy',
      content: 'Research utilizes publicly available information from company filings, stock exchanges, regulatory databases, and reputed third-party sources. While we strive for accuracy, we do not guarantee completeness or accuracy of third-party data.'
    },
    {
      title: 'Record Retention',
      content: 'ALTITANS maintains client records, research reports, and related documents for a minimum of 5 years as required by SEBI (Research Analysts) Regulations, 2014.'
    }
  ]

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <Badge className="bg-[#2E5BFF]/10 text-[#2E5BFF] font-terminal mb-4">REGULATORY</Badge>
            <h1 className="text-5xl font-black text-white mb-4">
              Disclosures & <span className="text-[#2E5BFF]">Disclaimers</span>
            </h1>
            <p className="text-gray-400">Complete transparency as per SEBI Regulations</p>
          </div>

          {/* Disclosures List */}
          <div className="space-y-4">
            {disclosures.map((item, idx) => (
              <Card key={idx} className="glass-terminal border-0 hover:border-[#2E5BFF]/10 transition-all">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg font-bold text-white flex items-center gap-2">
                    <FileCheck className="w-5 h-5 text-[#2E5BFF]" />
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ============================================
// TERMS OF SERVICE PAGE
// ============================================
const TermsPage = ({ navigate }) => {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <Badge className="bg-[#2E5BFF]/10 text-[#2E5BFF] font-terminal mb-4">LEGAL</Badge>
            <h1 className="text-5xl font-black text-white mb-4">
              Terms & <span className="text-[#2E5BFF]">Privacy</span>
            </h1>
            <p className="text-gray-400">Legal framework and data protection policies</p>
          </div>

          <div className="space-y-8">
            {/* Terms of Service */}
            <Card className="glass-terminal-strong shadow-terminal-lg border-0">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-white flex items-center gap-2">
                  <Scale className="w-6 h-6 text-[#2E5BFF]" />
                  Terms of Service
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-gray-400 leading-relaxed">
                <p>
                  By accessing ALTITANS research services, you agree to these terms. Research is provided on an "as-is" basis 
                  for informational purposes only. No guaranteed returns. All investments carry inherent market risk.
                </p>
                <p>
                  Subscription fees are non-refundable once service is activated unless otherwise specified in the service agreement. 
                  Payment terms are specified at time of subscription. ALTITANS reserves the right to modify service offerings 
                  with reasonable advance notice to subscribers.
                </p>
                <p>
                  Client records are maintained for a minimum of 5 years as required by SEBI regulations. Research content is 
                  proprietary intellectual property and may not be redistributed, republished, or shared without explicit 
                  written authorization from ALTITANS.
                </p>
                <p>
                  These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction 
                  of courts in Jabalpur, Madhya Pradesh.
                </p>
              </CardContent>
            </Card>

            {/* Privacy Policy */}
            <Card className="glass-terminal-strong shadow-terminal-lg border-0">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-white flex items-center gap-2">
                  <Lock className="w-6 h-6 text-[#10B981]" />
                  Privacy Policy
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-gray-400 leading-relaxed">
                <div>
                  <p className="font-semibold text-white mb-1">Data Collection</p>
                  <p>We collect name, email, phone number, and payment information necessary for service delivery and regulatory compliance.</p>
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">Data Usage</p>
                  <p>Information is used solely for delivering research services, sending updates and communications, and meeting regulatory compliance requirements.</p>
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">Data Security</p>
                  <p>We implement industry-standard security measures to protect your data. Access is restricted to authorized personnel only on a need-to-know basis.</p>
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">No Third-Party Sales</p>
                  <p>We do not sell, rent, or trade your personal information to third parties. Data may be shared with regulators only when required by law.</p>
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">Your Rights</p>
                  <p>You have the right to access, correct, or request deletion of your personal data, subject to regulatory retention requirements.</p>
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">Cookies</p>
                  <p>We may use cookies to improve your browsing experience. You can disable cookies in your browser settings.</p>
                </div>
              </CardContent>
            </Card>

            {/* Contact for Legal */}
            <div className="glass-terminal p-6 rounded text-center">
              <p className="text-gray-400 text-sm">
                For any questions regarding these terms or privacy policy, contact us at{' '}
                <span className="text-[#2E5BFF] font-terminal">info@altitans.com</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
