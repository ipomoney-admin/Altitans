'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronRight, Shield, FileText, TrendingUp, AlertCircle, Mail, Phone, MapPin, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Separator } from '@/components/ui/separator'

const App = () => {
  const [currentPage, setCurrentPage] = useState('home')

  const navigate = (page) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <HomePage navigate={navigate} />
      case 'about': return <AboutPage navigate={navigate} />
      case 'services': return <ServicesPage navigate={navigate} />
      case 'philosophy': return <PhilosophyPage navigate={navigate} />
      case 'reports': return <ReportsPage navigate={navigate} />
      case 'fees': return <FeesPage navigate={navigate} />
      case 'disclosures': return <DisclosuresPage navigate={navigate} />
      case 'grievance': return <GrievancePage navigate={navigate} />
      case 'privacy': return <PrivacyPage navigate={navigate} />
      case 'contact': return <ContactPage navigate={navigate} />
      default: return <HomePage navigate={navigate} />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Header currentPage={currentPage} navigate={navigate} />
      <main>
        {renderPage()}
      </main>
      <Footer navigate={navigate} />
    </div>
  )
}

const Header = ({ currentPage, navigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'philosophy', label: 'Philosophy' },
    { id: 'reports', label: 'Reports' },
    { id: 'fees', label: 'Fees' },
    { id: 'disclosures', label: 'Disclosures' },
    { id: 'contact', label: 'Contact' }
  ]

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-indigo-100 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <button onClick={() => navigate('home')} className="flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200 transition-transform group-hover:scale-105">
              <span className="text-2xl font-bold text-white">A</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent tracking-tight">ALTITANS</h1>
              <p className="text-xs text-indigo-600 font-medium">by Sahib Singh Hora</p>
            </div>
          </button>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center space-x-2">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  currentPage === item.id
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                    : 'text-slate-700 hover:text-indigo-600 hover:bg-indigo-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-slate-700 p-2 hover:bg-indigo-50 rounded-lg"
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
          <nav className="lg:hidden pb-4 space-y-1">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  navigate(item.id)
                  setMobileMenuOpen(false)
                }}
                className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  currentPage === item.id
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                    : 'text-slate-700 hover:bg-indigo-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}

const Footer = ({ navigate }) => {
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 border-t border-indigo-800/30 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-indigo-300 font-bold text-lg mb-4">ALTITANS</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              SEBI Registered Research Analyst providing independent equity and options research.
            </p>
            <p className="text-indigo-400 text-xs mt-4 font-medium">
              INH0000XXXXX
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><button onClick={() => navigate('about')} className="text-slate-300 hover:text-indigo-300 text-sm transition-colors">About</button></li>
              <li><button onClick={() => navigate('services')} className="text-slate-300 hover:text-indigo-300 text-sm transition-colors">Services</button></li>
              <li><button onClick={() => navigate('philosophy')} className="text-slate-300 hover:text-indigo-300 text-sm transition-colors">Philosophy</button></li>
              <li><button onClick={() => navigate('reports')} className="text-slate-300 hover:text-indigo-300 text-sm transition-colors">Reports</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><button onClick={() => navigate('disclosures')} className="text-slate-300 hover:text-indigo-300 text-sm transition-colors">Disclosures</button></li>
              <li><button onClick={() => navigate('grievance')} className="text-slate-300 hover:text-indigo-300 text-sm transition-colors">Grievance Redressal</button></li>
              <li><button onClick={() => navigate('privacy')} className="text-slate-300 hover:text-indigo-300 text-sm transition-colors">Privacy Policy</button></li>
              <li><button onClick={() => navigate('fees')} className="text-slate-300 hover:text-indigo-300 text-sm transition-colors">Fees</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start text-slate-300 text-sm">
                <Mail className="w-4 h-4 mr-2 mt-0.5 text-indigo-400 flex-shrink-0" />
                <span>info@altitans.com</span>
              </li>
              <li className="flex items-start text-slate-300 text-sm">
                <Phone className="w-4 h-4 mr-2 mt-0.5 text-indigo-400 flex-shrink-0" />
                <span>+91-9098887210</span>
              </li>
              <li className="flex items-start text-slate-300 text-sm">
                <MapPin className="w-4 h-4 mr-2 mt-0.5 text-indigo-400 flex-shrink-0" />
                <span>Jabalpur, Madhya Pradesh</span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-indigo-800/30" />

        <div className="text-center">
          <p className="text-slate-400 text-xs mb-2">
            SEBI Registration Number: INH0000XXXXX | Registration Date: 15 March 2026
          </p>
          <p className="text-slate-500 text-xs">
            © 2026 ALTITANS. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

const HomePage = ({ navigate }) => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-50"></div>
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block px-6 py-2 bg-white/80 backdrop-blur-sm border border-indigo-200 rounded-full mb-6 shadow-sm">
              <span className="text-indigo-700 text-sm font-semibold">SEBI Registered Research Analyst</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 mb-6 leading-tight">
              Independent Research.<br />
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Structured Risk Framework.</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-3xl mx-auto">
              Equity, Options and Thematic Research built on disciplined analysis and regulatory compliance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => navigate('services')}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-6 text-lg shadow-lg shadow-indigo-200 hover:shadow-xl transition-all"
              >
                Explore Services
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                onClick={() => navigate('contact')}
                variant="outline"
                className="border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 px-8 py-6 text-lg font-semibold"
              >
                Get in Touch
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Snapshot */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-slate-900 mb-6 text-center">About ALTITANS</h2>
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100 rounded-2xl p-8 shadow-lg">
              <p className="text-slate-700 leading-relaxed mb-4 text-lg">
                ALTITANS is a SEBI Registered Research Analyst (Registration No: INH0000XXXXX) founded by <span className="text-indigo-600 font-semibold">Sahib Singh Hora</span>. We provide independent research and analysis on equity markets, options strategies, and thematic investment opportunities.
              </p>
              <p className="text-slate-700 leading-relaxed text-lg">
                Our research is built on a foundation of disciplined analysis, structured risk management, and strict adherence to regulatory compliance under SEBI (Research Analyst) Regulations, 2014.
              </p>
              <div className="mt-6">
                <Button onClick={() => navigate('about')} variant="outline" className="border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 font-semibold">
                  Learn More About Us
                  <ChevronRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-slate-900 mb-4 text-center">Our Services</h2>
          <p className="text-slate-600 text-center mb-12 max-w-2xl mx-auto">
            Comprehensive research services across equity markets, options strategies, and thematic opportunities
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              { icon: TrendingUp, title: 'Equity Research', desc: 'Large Cap equity analysis with fundamental and technical insights', gradient: 'from-blue-500 to-cyan-500' },
              { icon: FileText, title: 'Mid & Small Cap', desc: 'Research coverage on emerging market opportunities', gradient: 'from-indigo-500 to-purple-500' },
              { icon: Shield, title: 'Options Research', desc: 'Strategic options analysis and risk-defined strategies', gradient: 'from-purple-500 to-pink-500' },
              { icon: TrendingUp, title: 'Model Portfolio', desc: 'Structured portfolio recommendations based on research', gradient: 'from-pink-500 to-rose-500' },
              { icon: FileText, title: 'Technical Research', desc: 'Chart-based analysis and technical indicators', gradient: 'from-rose-500 to-orange-500' },
              { icon: Shield, title: 'Thematic Research', desc: 'Sector and theme-based investment research', gradient: 'from-orange-500 to-amber-500' }
            ].map((service, idx) => (
              <Card key={idx} className="bg-white border-indigo-100 hover:border-indigo-300 hover:shadow-xl transition-all group">
                <CardHeader>
                  <div className={`w-14 h-14 bg-gradient-to-br ${service.gradient} rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <CardTitle className="text-slate-900 text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 text-sm leading-relaxed">{service.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button onClick={() => navigate('services')} className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg">
              View All Services
              <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Compliance Notice */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Alert className="bg-amber-50 border-2 border-amber-200 shadow-md">
              <AlertCircle className="h-5 w-5 text-amber-600" />
              <AlertDescription className="text-slate-700 leading-relaxed">
                <span className="font-bold text-amber-700">Important Compliance Notice:</span> Services provided by ALTITANS are limited to research and recommendations in compliance with SEBI (Research Analyst) Regulations, 2014. We do not provide portfolio management services, investment advisory services, or execution services. All research is for informational purposes only.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </section>

      {/* Risk Disclaimer */}
      <section className="py-16 bg-gradient-to-br from-red-50 to-pink-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-white border-2 border-red-200 rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-red-600 mb-4 flex items-center">
              <AlertCircle className="w-7 h-7 mr-3" />
              Risk Disclaimer
            </h3>
            <p className="text-slate-700 text-base leading-relaxed">
              Investments in securities market are subject to market risks. Past performance is not indicative of future results. Investors are advised to read all research reports carefully and exercise independent judgment before taking any investment decision. ALTITANS does not guarantee returns and is not liable for any losses incurred based on our research.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

const AboutPage = ({ navigate }) => {
  return (
    <div className="py-16 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-slate-900 mb-8">About ALTITANS</h1>
          
          <Card className="bg-white border-indigo-100 shadow-lg mb-8">
            <CardHeader>
              <CardTitle className="text-3xl text-slate-900">Company Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-slate-700">
              <div>
                <p className="text-sm text-amber-400 mb-1">Full Name</p>
                <p className="font-medium text-white">Sahib Singh Hora</p>
              </div>
              <Separator className="bg-amber-900/20" />
              <div>
                <p className="text-sm text-amber-400 mb-1">Trade Name</p>
                <p className="font-medium text-white">ALTITANS</p>
              </div>
              <Separator className="bg-amber-900/20" />
              <div>
                <p className="text-sm text-amber-400 mb-1">SEBI Registration Number</p>
                <p className="font-medium text-white">INH0000XXXXX</p>
              </div>
              <Separator className="bg-amber-900/20" />
              <div>
                <p className="text-sm text-amber-400 mb-1">Registration Date</p>
                <p className="font-medium text-white">15 March 2026</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-amber-900/20 mb-8">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Registered Office</CardTitle>
            </CardHeader>
            <CardContent className="text-slate-300">
              <div className="space-y-1">
                <p>86/2 Opposite Ice Factory</p>
                <p>Prem Nagar, Madan Mahal</p>
                <p>Jabalpur, Madhya Pradesh</p>
                <p>India – 482001</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-amber-900/20 mb-8">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Contact Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-slate-300">
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-amber-500 mr-3" />
                <div>
                  <p className="text-sm text-amber-400">Contact Number</p>
                  <p className="font-medium text-white">+91-9098887210</p>
                </div>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-amber-500 mr-3" />
                <div>
                  <p className="text-sm text-amber-400">Email</p>
                  <p className="font-medium text-white">info@altitans.com</p>
                </div>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-amber-500 mr-3" />
                <div>
                  <p className="text-sm text-amber-400">Grievance Email</p>
                  <p className="font-medium text-white">sahib13singh13@gmail.com</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-amber-400 mb-1">Working Hours</p>
                <p className="font-medium text-white">9:00 AM to 7:00 PM (Monday to Friday)</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-amber-900/20">
            <CardHeader>
              <CardTitle className="text-2xl text-white">About Our Founder</CardTitle>
            </CardHeader>
            <CardContent className="text-slate-300">
              <p className="leading-relaxed mb-4">
                ALTITANS is founded and managed by Sahib Singh Hora, a SEBI Registered Research Analyst committed to providing independent, unbiased research to investors.
              </p>
              <p className="leading-relaxed">
                Our research philosophy is built on rigorous analysis, disciplined risk management, and strict adherence to regulatory frameworks. We believe in transparency, integrity, and putting investor interests first.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

const ServicesPage = ({ navigate }) => {
  const services = [
    {
      title: 'Equity Research (Large Cap)',
      description: 'Comprehensive research coverage on large-cap stocks with fundamental analysis, valuation models, and risk assessment. Our equity research provides actionable insights for informed investment decisions.',
      features: ['Fundamental Analysis', 'Valuation Models', 'Risk-Reward Assessment', 'Quarterly Updates']
    },
    {
      title: 'Mid & Small Cap Research',
      description: 'In-depth coverage of mid and small-cap opportunities with focus on growth potential, business quality, and management evaluation.',
      features: ['Growth Analysis', 'Business Quality Assessment', 'Management Evaluation', 'Competitive Positioning']
    },
    {
      title: 'Options Research',
      description: 'Strategic options analysis with focus on risk-defined strategies, volatility assessment, and structured trade setups.',
      features: ['Options Strategies', 'Volatility Analysis', 'Risk Management', 'Trade Structures']
    },
    {
      title: 'Model Portfolio',
      description: 'Structured portfolio recommendations based on our research framework with defined allocation and risk parameters.',
      features: ['Asset Allocation', 'Portfolio Construction', 'Rebalancing Guidelines', 'Risk Monitoring']
    },
    {
      title: 'Technical Research',
      description: 'Chart-based analysis using technical indicators, trend analysis, and pattern recognition for timing insights.',
      features: ['Chart Patterns', 'Technical Indicators', 'Trend Analysis', 'Support/Resistance Levels']
    },
    {
      title: 'Thematic Research',
      description: 'Sector and theme-based investment research covering emerging trends, policy impacts, and structural opportunities.',
      features: ['Sector Analysis', 'Theme Identification', 'Policy Impact Assessment', 'Long-term Trends']
    }
  ]

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-4">Our Services</h1>
          <p className="text-slate-300 mb-12 text-lg">
            ALTITANS provides comprehensive research services across equity markets, options strategies, and thematic opportunities.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
            {services.map((service, idx) => (
              <Card key={idx} className="bg-slate-800/50 border-amber-900/20">
                <CardHeader>
                  <CardTitle className="text-xl text-white">{service.title}</CardTitle>
                  <CardDescription className="text-slate-400">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, fidx) => (
                      <li key={fidx} className="flex items-center text-slate-300 text-sm">
                        <CheckCircle className="w-4 h-4 text-amber-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <Alert className="bg-amber-900/10 border-amber-600/30 mb-8">
            <Shield className="h-5 w-5 text-amber-500" />
            <AlertDescription className="text-slate-300">
              <span className="font-semibold text-amber-400">Compliance Notice:</span> Services are limited to research and recommendations in compliance with SEBI (Research Analyst) Regulations, 2014. No portfolio management or investment advisory services are provided. All research is for informational purposes and does not constitute investment advice.
            </AlertDescription>
          </Alert>

          <div className="text-center">
            <Button onClick={() => navigate('fees')} className="bg-amber-600 hover:bg-amber-700 text-white">
              View Subscription Plans
              <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

const PhilosophyPage = ({ navigate }) => {
  const principles = [
    {
      icon: Shield,
      title: 'Risk-First Approach',
      description: 'We begin every analysis by identifying and quantifying risks. Capital preservation is prioritized over aggressive return targets. Our research framework emphasizes understanding downside scenarios before evaluating upside potential.'
    },
    {
      icon: FileText,
      title: 'Structured Decision Framework',
      description: 'Our research follows a systematic, repeatable process that reduces emotional bias. Every recommendation is backed by a documented framework covering business quality, valuation, management assessment, and risk-reward analysis.'
    },
    {
      icon: TrendingUp,
      title: 'Data-Driven Analysis',
      description: 'Research conclusions are derived from quantitative data, financial statement analysis, and evidence-based assessment. We avoid speculation and focus on facts, numbers, and verifiable information.'
    },
    {
      icon: AlertCircle,
      title: 'Capital Preservation Focus',
      description: 'Long-term wealth creation requires protecting capital during market downturns. Our research emphasizes quality businesses, margin of safety in valuations, and diversification across positions.'
    },
    {
      icon: CheckCircle,
      title: 'Regulatory Discipline',
      description: 'Strict adherence to SEBI regulations and ethical research practices. Full transparency in disclosures, no conflicts of interest, and independent analysis free from external influence.'
    }
  ]

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-4">Research Philosophy</h1>
          <p className="text-slate-300 mb-12 text-lg leading-relaxed">
            Our investment research philosophy is built on institutional-grade principles of risk management, disciplined analysis, and regulatory compliance.
          </p>

          <div className="space-y-6">
            {principles.map((principle, idx) => (
              <Card key={idx} className="bg-slate-800/50 border-amber-900/20">
                <CardHeader>
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-amber-900/20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                      <principle.icon className="w-6 h-6 text-amber-500" />
                    </div>
                    <div>
                      <CardTitle className="text-xl text-white mb-2">{principle.title}</CardTitle>
                      <CardDescription className="text-slate-300 leading-relaxed">
                        {principle.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>

          <Card className="bg-slate-900/50 border-amber-900/20 mt-12">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Our Commitment</CardTitle>
            </CardHeader>
            <CardContent className="text-slate-300 leading-relaxed">
              <p className="mb-4">
                We are committed to providing research that is independent, unbiased, and focused on investor interests. Our analysis is not influenced by brokerage relationships, corporate access, or third-party compensation.
              </p>
              <p>
                Every research report undergoes rigorous internal review to ensure accuracy, completeness, and compliance with SEBI regulations.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

const ReportsPage = ({ navigate }) => {
  const reports = [
    {
      title: 'Sample Equity Research Report',
      type: 'Equity Research',
      date: '15 March 2026',
      description: 'Comprehensive fundamental analysis of large-cap equity with valuation, business quality assessment, and risk-reward framework.'
    },
    {
      title: 'Sample Options Research Report',
      type: 'Options Research',
      date: '10 March 2026',
      description: 'Strategic options analysis with volatility assessment, risk-defined trade structure, and position sizing guidelines.'
    },
    {
      title: 'Sample Thematic Research Report',
      type: 'Thematic Research',
      date: '5 March 2026',
      description: 'Sector-based thematic research covering industry trends, policy impacts, and investment opportunities within the theme.'
    }
  ]

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-4">Research Reports</h1>
          <p className="text-slate-300 mb-12 text-lg">
            Sample research reports showcasing our analysis framework and methodology.
          </p>

          <div className="space-y-6 mb-12">
            {reports.map((report, idx) => (
              <Card key={idx} className="bg-slate-800/50 border-amber-900/20">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl text-white mb-2">{report.title}</CardTitle>
                      <div className="flex items-center space-x-4 text-sm">
                        <span className="text-amber-400">{report.type}</span>
                        <span className="text-slate-500">•</span>
                        <span className="text-slate-400">{report.date}</span>
                      </div>
                    </div>
                    <FileText className="w-8 h-8 text-amber-500" />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300 text-sm mb-4">{report.description}</p>
                  <Button variant="outline" className="border-amber-600 text-amber-400 hover:bg-amber-900/20">
                    View Sample Report
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-slate-900/50 border-amber-900/20">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Mandatory Report Disclosures</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-slate-300 text-sm">
              <div>
                <p className="text-amber-400 font-medium mb-1">Analyst Details</p>
                <p>Name: Sahib Singh Hora</p>
                <p>SEBI Registration: INH0000XXXXX</p>
              </div>
              <Separator className="bg-amber-900/20" />
              <div>
                <p className="text-amber-400 font-medium mb-1">Disclosure of Holdings</p>
                <p>The analyst currently holds no positions in the securities covered in this report.</p>
              </div>
              <Separator className="bg-amber-900/20" />
              <div>
                <p className="text-amber-400 font-medium mb-1">Conflict of Interest Statement</p>
                <p>The analyst has no known conflicts of interest with the companies covered in this report.</p>
              </div>
              <Separator className="bg-amber-900/20" />
              <div>
                <p className="text-amber-400 font-medium mb-1">Compensation Disclosure</p>
                <p>The analyst receives no compensation from brokerages, corporate entities, or third parties related to the securities covered.</p>
              </div>
              <Separator className="bg-amber-900/20" />
              <div>
                <p className="text-amber-400 font-medium mb-1">Risk Disclaimer</p>
                <p className="text-red-400">
                  Investments in securities market are subject to market risks. Investors are advised to exercise independent judgment before taking any investment decision. Past performance is not indicative of future results.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

const FeesPage = ({ navigate }) => {
  const plans = [
    { duration: 'Monthly', price: '₹5,000 – ₹12,500' },
    { duration: 'Quarterly', price: '₹15,000 – ₹35,000' },
    { duration: 'Half-Yearly', price: '₹25,000 – ₹70,000' },
    { duration: 'Yearly', price: '₹50,000 – ₹1,25,000' },
    { duration: 'One-Time Research Report', price: '₹15,000' }
  ]

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-4">Fees & Subscription</h1>
          <p className="text-slate-300 mb-12 text-lg">
            Transparent pricing for our research services in compliance with SEBI regulations.
          </p>

          <Card className="bg-slate-800/50 border-amber-900/20 mb-8">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Subscription Plans</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {plans.map((plan, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg border border-amber-900/10">
                    <span className="text-white font-medium">{plan.duration}</span>
                    <span className="text-amber-400 font-bold text-lg">{plan.price}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-amber-900/20 mb-8">
            <CardHeader>
              <CardTitle className="text-xl text-white">Fee Structure Disclosure</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-slate-300 text-sm">
              <div className="flex items-start">
                <CheckCircle className="w-5 h-5 text-amber-500 mr-3 flex-shrink-0 mt-0.5" />
                <p>Fees charged strictly as per SEBI (Research Analyst) Regulations, 2014</p>
              </div>
              <div className="flex items-start">
                <CheckCircle className="w-5 h-5 text-amber-500 mr-3 flex-shrink-0 mt-0.5" />
                <p>No profit-sharing arrangements with clients</p>
              </div>
              <div className="flex items-start">
                <CheckCircle className="w-5 h-5 text-amber-500 mr-3 flex-shrink-0 mt-0.5" />
                <p>No brokerage income from client transactions</p>
              </div>
              <div className="flex items-start">
                <CheckCircle className="w-5 h-5 text-amber-500 mr-3 flex-shrink-0 mt-0.5" />
                <p>No referral commission or third-party compensation</p>
              </div>
              <div className="flex items-start">
                <CheckCircle className="w-5 h-5 text-amber-500 mr-3 flex-shrink-0 mt-0.5" />
                <p>Subscription fees are the sole source of revenue</p>
              </div>
            </CardContent>
          </Card>

          <Alert className="bg-red-900/10 border-red-600/30 mb-8">
            <AlertCircle className="h-5 w-5 text-red-400" />
            <AlertDescription className="text-slate-300">
              <span className="font-semibold text-red-400">Refund Policy:</span> No refunds will be provided once a subscription service is activated. Please review all terms carefully before subscribing.
            </AlertDescription>
          </Alert>

          <div className="text-center">
            <Button onClick={() => navigate('contact')} className="bg-amber-600 hover:bg-amber-700 text-white px-8">
              Subscribe Now
              <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

const DisclosuresPage = ({ navigate }) => {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-4">Disclosures & Compliance</h1>
          <p className="text-slate-300 mb-12 text-lg">
            Complete regulatory disclosures as required under SEBI (Research Analyst) Regulations, 2014.
          </p>

          <div className="space-y-6">
            <Card className="bg-slate-800/50 border-amber-900/20">
              <CardHeader>
                <CardTitle className="text-xl text-white">SEBI Registration Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-slate-300 text-sm">
                <p><span className="text-amber-400 font-medium">Registration Number:</span> INH0000XXXXX</p>
                <p><span className="text-amber-400 font-medium">Registration Date:</span> 15 March 2026</p>
                <p><span className="text-amber-400 font-medium">Valid Until:</span> Subject to renewal as per SEBI regulations</p>
                <p><span className="text-amber-400 font-medium">Regulatory Authority:</span> Securities and Exchange Board of India (SEBI)</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-amber-900/20">
              <CardHeader>
                <CardTitle className="text-xl text-white">No Disciplinary History Declaration</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-300 text-sm">
                <p className="leading-relaxed">
                  ALTITANS and its analyst, Sahib Singh Hora, have no history of disciplinary action, penalties, or adverse findings by SEBI or any other regulatory authority.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-amber-900/20">
              <CardHeader>
                <CardTitle className="text-xl text-white">Conflict of Interest Policy</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-slate-300 text-sm">
                <p className="leading-relaxed">
                  ALTITANS maintains strict independence in its research activities. The following disclosures apply:
                </p>
                <ul className="space-y-2 pl-4">
                  <li>• No financial interest in securities covered in research reports</li>
                  <li>• No compensation from companies covered in research</li>
                  <li>• No brokerage or investment banking relationships</li>
                  <li>• No business relationships that could influence research objectivity</li>
                  <li>• Research fees are the sole source of compensation</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-amber-900/20">
              <CardHeader>
                <CardTitle className="text-xl text-white">No Guaranteed Returns Statement</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-300 text-sm">
                <p className="leading-relaxed">
                  ALTITANS does not guarantee returns on any investment recommendations. Past performance of research recommendations is not indicative of future results. All investments carry risk, including potential loss of principal.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-amber-900/20">
              <CardHeader>
                <CardTitle className="text-xl text-white">Risk Disclaimer</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-300 text-sm">
                <p className="leading-relaxed text-red-400">
                  Investments in securities market are subject to market risks. Investors should read all research reports carefully and exercise independent judgment before taking any investment decision. ALTITANS is not liable for any losses incurred based on research recommendations.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-amber-900/20">
              <CardHeader>
                <CardTitle className="text-xl text-white">Data Usage Disclaimer</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-300 text-sm">
                <p className="leading-relaxed">
                  Research reports utilize publicly available information from company filings, stock exchanges, regulatory databases, and other public sources. While we strive for accuracy, we do not guarantee the completeness or accuracy of third-party data.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-amber-900/20">
              <CardHeader>
                <CardTitle className="text-xl text-white">Standard Research Analyst Disclaimer</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-300 text-sm leading-relaxed">
                <p className="mb-3">
                  This research report is for informational purposes only and does not constitute investment advice, an offer to sell, or a solicitation to buy securities.
                </p>
                <p className="mb-3">
                  Investors should consult their financial advisors before making investment decisions. ALTITANS is not responsible for investment outcomes based on this research.
                </p>
                <p>
                  All opinions and estimates are subject to change without notice. Research is based on information available at the time of publication.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

const GrievancePage = ({ navigate }) => {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-4">Grievance Redressal</h1>
          <p className="text-slate-300 mb-12 text-lg">
            We are committed to addressing client concerns promptly and professionally.
          </p>

          <Card className="bg-slate-800/50 border-amber-900/20 mb-8">
            <CardHeader>
              <CardTitle className="text-2xl text-white">How to File a Grievance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-slate-300">
              <p className="leading-relaxed">
                If you have any concerns, complaints, or grievances related to our services, please contact us through the following channel:
              </p>
              <div className="bg-slate-900/50 border border-amber-900/10 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <Mail className="w-6 h-6 text-amber-500 mr-3" />
                  <div>
                    <p className="text-sm text-amber-400">Grievance Email</p>
                    <p className="font-medium text-white text-lg">sahib13singh13@gmail.com</p>
                  </div>
                </div>
                <Separator className="bg-amber-900/20 mb-4" />
                <div>
                  <p className="text-sm text-amber-400 mb-2">Response Timeline</p>
                  <p className="text-white">We will acknowledge and respond to your grievance within <span className="font-bold text-amber-400">7 working days</span>.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-amber-900/20 mb-8">
            <CardHeader>
              <CardTitle className="text-xl text-white">Grievance Resolution Process</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-slate-300 text-sm">
              <div className="flex items-start">
                <div className="w-8 h-8 bg-amber-900/20 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                  <span className="text-amber-400 font-bold">1</span>
                </div>
                <div>
                  <p className="font-medium text-white mb-1">Submit Your Grievance</p>
                  <p>Send a detailed email to sahib13singh13@gmail.com with your concern.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 bg-amber-900/20 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                  <span className="text-amber-400 font-bold">2</span>
                </div>
                <div>
                  <p className="font-medium text-white mb-1">Acknowledgment</p>
                  <p>You will receive an acknowledgment within 48 hours.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 bg-amber-900/20 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                  <span className="text-amber-400 font-bold">3</span>
                </div>
                <div>
                  <p className="font-medium text-white mb-1">Investigation & Resolution</p>
                  <p>We will investigate the matter and provide a response within 7 working days.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Alert className="bg-amber-900/10 border-amber-600/30">
            <AlertCircle className="h-5 w-5 text-amber-500" />
            <AlertDescription className="text-slate-300">
              <span className="font-semibold text-amber-400">Escalation:</span> If your grievance is not resolved satisfactorily, you may escalate the complaint to SEBI through the SCORES (SEBI Complaints Redress System) portal at <span className="text-amber-400">scores.sebi.gov.in</span>
            </AlertDescription>
          </Alert>
        </div>
      </div>
    </div>
  )
}

const PrivacyPage = ({ navigate }) => {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-4">Privacy Policy</h1>
          <p className="text-slate-300 mb-12 text-lg">
            Last Updated: 15 March 2026
          </p>

          <div className="space-y-6">
            <Card className="bg-slate-800/50 border-amber-900/20">
              <CardHeader>
                <CardTitle className="text-xl text-white">Information Collection</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-300 text-sm leading-relaxed">
                <p className="mb-3">
                  ALTITANS collects personal information including name, email address, phone number, and other contact details when you:
                </p>
                <ul className="space-y-2 pl-4">
                  <li>• Subscribe to our research services</li>
                  <li>• Contact us through our website or email</li>
                  <li>• Request information about our services</li>
                  <li>• Engage with our research content</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-amber-900/20">
              <CardHeader>
                <CardTitle className="text-xl text-white">Usage of Information</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-300 text-sm leading-relaxed">
                <p className="mb-3">We use your information for the following purposes:</p>
                <ul className="space-y-2 pl-4">
                  <li>• Delivering research reports and services you have subscribed to</li>
                  <li>• Responding to your inquiries and support requests</li>
                  <li>• Sending service updates and important notifications</li>
                  <li>• Maintaining records as required by SEBI regulations</li>
                  <li>• Improving our services and user experience</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-amber-900/20">
              <CardHeader>
                <CardTitle className="text-xl text-white">Data Security</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-300 text-sm leading-relaxed">
                <p className="mb-3">
                  We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
                </p>
                <p>
                  Your data is stored securely and access is restricted to authorized personnel only. We regularly review our security practices to ensure data protection.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-amber-900/20">
              <CardHeader>
                <CardTitle className="text-xl text-white">Third-Party Data Sharing</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-300 text-sm leading-relaxed">
                <p className="mb-3">
                  <span className="font-semibold text-amber-400">We do not sell, rent, or trade your personal information to third parties.</span>
                </p>
                <p>
                  Your information may be shared only in the following circumstances:
                </p>
                <ul className="space-y-2 pl-4 mt-3">
                  <li>• With regulatory authorities when required by law</li>
                  <li>• With service providers who assist in delivering our services (under strict confidentiality)</li>
                  <li>• When you provide explicit consent</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-amber-900/20">
              <CardHeader>
                <CardTitle className="text-xl text-white">Data Retention</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-300 text-sm leading-relaxed">
                <p>
                  We retain your personal information for as long as necessary to provide services and comply with SEBI regulations. Client records are maintained for a minimum of 5 years as required by regulatory guidelines.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-amber-900/20">
              <CardHeader>
                <CardTitle className="text-xl text-white">Your Rights</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-300 text-sm leading-relaxed">
                <p className="mb-3">You have the right to:</p>
                <ul className="space-y-2 pl-4">
                  <li>• Access your personal information we hold</li>
                  <li>• Request correction of inaccurate data</li>
                  <li>• Request deletion of your data (subject to regulatory requirements)</li>
                  <li>• Opt-out of non-essential communications</li>
                  <li>• Withdraw consent where applicable</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-amber-900/20">
              <CardHeader>
                <CardTitle className="text-xl text-white">Contact for Privacy Concerns</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-300 text-sm">
                <p className="mb-4">For any privacy-related questions or concerns, please contact:</p>
                <div className="bg-slate-900/50 border border-amber-900/10 rounded-lg p-4">
                  <p className="text-amber-400 font-medium">Email: info@altitans.com</p>
                  <p className="text-white mt-2">Phone: +91-9098887210</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

const ContactPage = ({ navigate }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState({ type: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus({ type: '', message: '' })

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (response.ok) {
        setStatus({ type: 'success', message: data.message })
        setFormData({ name: '', email: '', message: '' })
      } else {
        setStatus({ type: 'error', message: data.error || 'Failed to submit form' })
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Network error. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-4">Contact Us</h1>
          <p className="text-slate-300 mb-12 text-lg">
            Get in touch with us for inquiries about our research services.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <Card className="bg-slate-800/50 border-amber-900/20 mb-6">
                <CardHeader>
                  <CardTitle className="text-xl text-white">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start">
                    <Mail className="w-5 h-5 text-amber-500 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-amber-400">Email</p>
                      <p className="text-white">info@altitans.com</p>
                      <p className="text-slate-400 text-sm mt-1">For general inquiries</p>
                    </div>
                  </div>
                  <Separator className="bg-amber-900/20" />
                  <div className="flex items-start">
                    <Mail className="w-5 h-5 text-amber-500 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-amber-400">Grievance Email</p>
                      <p className="text-white">sahib13singh13@gmail.com</p>
                      <p className="text-slate-400 text-sm mt-1">For complaints and grievances</p>
                    </div>
                  </div>
                  <Separator className="bg-amber-900/20" />
                  <div className="flex items-start">
                    <Phone className="w-5 h-5 text-amber-500 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-amber-400">Phone</p>
                      <p className="text-white">+91-9098887210</p>
                      <p className="text-slate-400 text-sm mt-1">9 AM - 7 PM (Mon-Fri)</p>
                    </div>
                  </div>
                  <Separator className="bg-amber-900/20" />
                  <div className="flex items-start">
                    <MapPin className="w-5 h-5 text-amber-500 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-amber-400">Registered Office</p>
                      <p className="text-white text-sm leading-relaxed">
                        86/2 Opposite Ice Factory<br />
                        Prem Nagar, Madan Mahal<br />
                        Jabalpur, Madhya Pradesh<br />
                        India – 482001
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card className="bg-slate-800/50 border-amber-900/20">
                <CardHeader>
                  <CardTitle className="text-xl text-white">Send us a Message</CardTitle>
                  <CardDescription className="text-slate-400">We'll respond within 7 working days</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="text-sm text-slate-300 mb-2 block">Name *</label>
                      <Input
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="bg-slate-900/50 border-amber-900/20 text-white"
                        required
                        disabled={loading}
                      />
                    </div>
                    <div>
                      <label className="text-sm text-slate-300 mb-2 block">Email *</label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="bg-slate-900/50 border-amber-900/20 text-white"
                        required
                        disabled={loading}
                      />
                    </div>
                    <div>
                      <label className="text-sm text-slate-300 mb-2 block">Message *</label>
                      <Textarea
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        className="bg-slate-900/50 border-amber-900/20 text-white min-h-[120px]"
                        required
                        disabled={loading}
                      />
                    </div>

                    {status.message && (
                      <Alert className={status.type === 'success' ? 'bg-green-900/10 border-green-600/30' : 'bg-red-900/10 border-red-600/30'}>
                        <AlertDescription className={status.type === 'success' ? 'text-green-400' : 'text-red-400'}>
                          {status.message}
                        </AlertDescription>
                      </Alert>
                    )}

                    <Button 
                      type="submit" 
                      className="w-full bg-amber-600 hover:bg-amber-700 text-white"
                      disabled={loading}
                    >
                      {loading ? 'Submitting...' : 'Send Message'}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App