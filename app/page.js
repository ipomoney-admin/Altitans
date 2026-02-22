'use client'

import { useState, useEffect } from 'react'
import { ChevronRight, Shield, TrendingUp, BarChart3, Lock, Database, Target, Layers, Mail, MapPin, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Separator } from '@/components/ui/separator'

const App = () => {
  const [currentPage, setCurrentPage] = useState('home')
  const [scrollProgress, setScrollProgress] = useState(0)
  const [frameworkProgress, setFrameworkProgress] = useState(0)
  const [visibleLayers, setVisibleLayers] = useState([])

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight
      const progress = (window.scrollY / totalHeight) * 100
      setScrollProgress(progress)

      // Framework assembly logic
      const frameworkSection = document.getElementById('framework-section')
      if (frameworkSection) {
        const rect = frameworkSection.getBoundingClientRect()
        const viewportHeight = window.innerHeight
        if (rect.top < viewportHeight && rect.bottom > 0) {
          const sectionProgress = Math.min(100, Math.max(0, ((viewportHeight - rect.top) / (viewportHeight + rect.height)) * 100))
          setFrameworkProgress(Math.round(sectionProgress))
          
          // Progressive layer reveal
          const layers = []
          if (sectionProgress > 10) layers.push(0)
          if (sectionProgress > 30) layers.push(1)
          if (sectionProgress > 60) layers.push(2)
          if (sectionProgress > 85) layers.push(3)
          setVisibleLayers(layers)
        }
      }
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
      case 'home': return <HomePage navigate={navigate} frameworkProgress={frameworkProgress} visibleLayers={visibleLayers} />
      case 'compliance': return <CompliancePage navigate={navigate} />
      default: return <HomePage navigate={navigate} frameworkProgress={frameworkProgress} visibleLayers={visibleLayers} />
    }
  }

  return (
    <div className="min-h-screen bg-[#020617] text-[#e2e8f0]">
      {/* Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 w-full h-0.5 bg-gray-900 z-50">
        <div 
          className="h-full bg-[#2563eb] transition-all duration-100"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
      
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

  return (
    <header className="sticky top-0.5 z-40 backdrop-blur-xl bg-[#020617]/90 border-b border-gray-800/30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <button onClick={() => navigate('home')} className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-[#2563eb] rounded-sm flex items-center justify-center transition-all group-hover:bg-[#1d4ed8]">
              <span className="text-xl font-black text-white">A</span>
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight text-white">ALTITANS</h1>
              <p className="text-[10px] text-gray-500 font-mono tracking-wider">RESEARCH ANALYST</p>
            </div>
          </button>

          <nav className="hidden lg:flex items-center space-x-1">
            <button
              onClick={() => navigate('home')}
              className={`px-4 py-2 text-sm font-medium tracking-wide transition-all ${
                currentPage === 'home'
                  ? 'text-[#2563eb]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Terminal
            </button>
            <a href="#framework-section" className="px-4 py-2 text-sm font-medium tracking-wide text-gray-400 hover:text-white transition-all">
              Framework
            </a>
            <a href="#capital-tracks" className="px-4 py-2 text-sm font-medium tracking-wide text-gray-400 hover:text-white transition-all">
              Capital Tracks
            </a>
            <button
              onClick={() => navigate('compliance')}
              className="px-4 py-2 text-sm font-medium tracking-wide text-gray-400 hover:text-white transition-all"
            >
              Regulatory
            </button>
            <Button className="ml-4 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold px-6 h-9 text-sm">
              Request Allocation
            </Button>
          </nav>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-white p-2 hover:bg-gray-800/50 rounded"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="lg:hidden pb-4 space-y-2">
            <button onClick={() => { navigate('home'); setMobileMenuOpen(false) }} className="block w-full text-left px-4 py-2 text-sm font-medium text-gray-400 hover:text-white">
              Terminal
            </button>
            <button onClick={() => { navigate('compliance'); setMobileMenuOpen(false) }} className="block w-full text-left px-4 py-2 text-sm font-medium text-gray-400 hover:text-white">
              Regulatory
            </button>
          </nav>
        )}
      </div>
    </header>
  )
}

const Footer = ({ navigate }) => {
  return (
    <footer className="bg-[#010409] border-t border-gray-800/50 mt-20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-white font-black text-sm mb-4 tracking-wide">ALTITANS</h3>
            <p className="text-gray-500 text-xs leading-relaxed font-mono">
              SEBI Registered Research Analyst
            </p>
            <p className="text-gray-600 text-xs mt-2 font-mono">INH0000XXXXX</p>
          </div>

          <div>
            <h4 className="text-white font-semibold text-xs mb-4 tracking-wide">REGULATORY</h4>
            <ul className="space-y-2">
              <li><button onClick={() => navigate('compliance')} className="text-gray-500 hover:text-[#2563eb] text-xs transition-colors">Compliance Framework</button></li>
              <li><a href="#" className="text-gray-500 hover:text-[#2563eb] text-xs transition-colors">Grievance Redressal</a></li>
              <li><a href="#" className="text-gray-500 hover:text-[#2563eb] text-xs transition-colors">SEBI SCORES</a></li>
              <li><a href="#" className="text-gray-500 hover:text-[#2563eb] text-xs transition-colors">Investor Charter</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-xs mb-4 tracking-wide">CONTACT</h4>
            <ul className="space-y-2 text-xs text-gray-500 font-mono">
              <li>info@altitans.com</li>
              <li>Jabalpur, Madhya Pradesh</li>
              <li>India - 482001</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-xs mb-4 tracking-wide">DISCLAIMER</h4>
            <p className="text-gray-600 text-[10px] leading-relaxed">
              Investments in securities market are subject to market risks. Past performance is not indicative of future results. Read all disclosures carefully.
            </p>
          </div>
        </div>

        <Separator className="my-8 bg-gray-800/30" />

        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
          <p className="font-mono">© 2026 ALTITANS. All rights reserved.</p>
          <p className="font-mono mt-2 md:mt-0">SEBI Regd: INH0000XXXXX | Reg. Date: 15 Mar 2026</p>
        </div>
      </div>
    </footer>
  )
}

const HomePage = ({ navigate, frameworkProgress, visibleLayers }) => {
  const [currentRegime, setCurrentRegime] = useState(0)
  const regimes = ['VOLATILITY EXPANSION', 'RISK COMPRESSION', 'MOMENTUM TRANSITION', 'RANGE EQUILIBRIUM']

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRegime(prev => (prev + 1) % regimes.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div>
      {/* Hero Section - Authority Shock */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-96 h-96 bg-[#2563eb]/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#10b981]/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto">
            {/* Market Regime Ticker */}
            <div className="flex items-center justify-center mb-8">
              <div className="inline-flex items-center px-4 py-2 bg-gray-900/50 border border-gray-800 rounded-sm">
                <div className="w-2 h-2 bg-[#10b981] rounded-full mr-3 animate-pulse"></div>
                <span className="text-[10px] text-gray-500 font-mono tracking-wider mr-3">MARKET REGIME</span>
                <span className="text-xs text-white font-mono tracking-wide transition-all duration-500">{regimes[currentRegime]}</span>
              </div>
            </div>

            <h1 className="text-4xl lg:text-6xl font-black text-white mb-6 leading-tight tracking-tight text-center">
              Retail Was Never Meant<br />To Be <span className="text-[#2563eb]">Blind</span>.
            </h1>
            
            <p className="text-lg lg:text-xl text-gray-400 mb-4 text-center font-light">
              Precision in Motion. Engineered Alpha.
            </p>

            {/* SEBI Credibility Signal */}
            <div className="flex items-center justify-center mb-10">
              <div className="flex items-center px-4 py-2 bg-gray-900/30 border border-gray-800/50 rounded-sm">
                <Shield className="w-4 h-4 text-[#2563eb] mr-2" />
                <span className="text-xs text-gray-400 font-mono">SEBI REGISTERED RESEARCH ANALYST</span>
                <span className="mx-2 text-gray-700">|</span>
                <span className="text-xs text-gray-500 font-mono">INH0000XXXXX</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-8 py-6 text-base font-semibold rounded-sm transition-all">
                Request Allocation
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
              <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-900 hover:text-white px-8 py-6 text-base font-semibold rounded-sm">
                Explore The Framework
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy of Capital */}
      <section className="py-20 bg-[#010409]">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-black text-white mb-4 text-center tracking-tight">
              Philosophy of Capital
            </h2>
            <p className="text-center text-gray-500 mb-16 text-sm font-mono">17-YEAR EVOLUTION OF STRUCTURED INTELLIGENCE</p>

            <div className="space-y-1 relative">
              <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gray-800"></div>
              
              {[
                { year: '2009', title: 'The Genesis', desc: 'Forged during the global financial crisis. Foundation in risk discipline and capital preservation.' },
                { year: '2013', title: 'Institutional Integration', desc: 'Executive Assistant to Chairman, Trident Limited. Exposure to C-suite capital allocation frameworks.' },
                { year: '2017', title: 'Global Intelligence', desc: 'Research Associate, United Kingdom. Cross-border macro-intelligence and volatility regime analysis.' },
                { year: '2026', title: 'Titan Framework', desc: 'Convergence of 17 years into a systematic, risk-first research methodology.' }
              ].map((milestone, idx) => (
                <div key={idx} className="pl-8 pb-12 relative">
                  <div className="absolute left-0 top-2 w-3 h-3 bg-[#2563eb] rounded-full border-2 border-[#020617]"></div>
                  <div className="text-[10px] text-gray-600 font-mono mb-1">{milestone.year}</div>
                  <h3 className="text-lg font-bold text-white mb-2">{milestone.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed max-w-2xl">{milestone.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Framework Assembly - Mature Gamification */}
      <section id="framework-section" className="py-32 relative min-h-screen">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            {/* Progress Indicator */}
            <div className="sticky top-20 z-10 mb-12">
              <div className="flex items-center justify-between px-4 py-2 bg-gray-900/80 backdrop-blur-xl border border-gray-800 rounded-sm">
                <span className="text-[10px] text-gray-500 font-mono tracking-wider">FRAMEWORK DEPTH EXPLORED</span>
                <span className="text-xs text-white font-mono font-bold">{frameworkProgress}%</span>
              </div>
            </div>

            <h2 className="text-3xl lg:text-4xl font-black text-white mb-16 text-center tracking-tight">
              The Titan <span className="text-[#2563eb]">Framework</span>
            </h2>

            <div className="space-y-8">
              {[
                { 
                  num: '01', 
                  title: 'DATA FOUNDRY', 
                  desc: 'Deep macro-data mining across 15+ fundamental parameters. Institutional flow tracking, sector rotation analysis, and earnings momentum modeling.',
                  icon: Database,
                  color: '#2563eb'
                },
                { 
                  num: '02', 
                  title: 'QUANT ANALYTICS', 
                  desc: 'Greek-neutral modeling with Δ, Θ, V optimization. Volatility surface mapping, probability-weighted scenario analysis, and convexity management.',
                  icon: BarChart3,
                  color: '#10b981'
                },
                { 
                  num: '03', 
                  title: 'RISK DISCIPLINE', 
                  desc: 'Capital preservation firewall. Position sizing algorithms, portfolio heat mapping, and systematic stop-loss protocols.',
                  icon: Shield,
                  color: '#f59e0b'
                },
                { 
                  num: '04', 
                  title: 'TITAN INSTINCT', 
                  desc: 'The convergence layer. 17 years of pattern recognition, market regime identification, and tactical deployment logic.',
                  icon: Target,
                  color: '#8b5cf6'
                }
              ].map((layer, idx) => (
                <div 
                  key={idx}
                  className={`transition-all duration-1000 ${
                    visibleLayers.includes(idx) 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-8'
                  }`}
                >
                  <Card className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 border-gray-800 backdrop-blur-sm hover:border-gray-700 transition-all">
                    <CardContent className="p-8">
                      <div className="flex items-start gap-6">
                        <div className="flex-shrink-0">
                          <div className="w-16 h-16 bg-gray-800/50 border border-gray-700 rounded-sm flex items-center justify-center transition-all">
                            <layer.icon className="w-8 h-8" style={{ color: layer.color }} />
                          </div>
                        </div>
                        <div className="flex-grow">
                          <div className="flex items-center gap-4 mb-3">
                            <span className="text-4xl font-black text-gray-800 font-mono">{layer.num}</span>
                            <h3 className="text-xl font-black text-white tracking-tight">{layer.title}</h3>
                          </div>
                          <p className="text-gray-400 text-sm leading-relaxed">{layer.desc}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>

            {/* Micro CTA */}
            <div className="text-center mt-16">
              <button className="text-sm text-gray-400 hover:text-white transition-all font-medium">
                Unlock Full Framework Documentation
                <ChevronRight className="inline-block w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Capital Tracks */}
      <section id="capital-tracks" className="py-20 bg-[#010409]">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-black text-white mb-4 text-center tracking-tight">
              Capital <span className="text-[#2563eb]">Tracks</span>
            </h2>
            <p className="text-center text-gray-500 mb-16 text-sm">
              We operate within a limited capital cohort to preserve signal integrity.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {[
                {
                  title: 'Index Intelligence Desk',
                  subtitle: 'Volatility Architecture',
                  desc: 'Nifty and Bank Nifty options with Greek-balanced spreads. Volatility arbitrage and regime-adaptive positioning.',
                  price: '₹15,000/month',
                  risk: 'Moderate | Suitable for structured capital allocation',
                  gradient: 'from-blue-900/20 to-blue-800/10',
                  icon: TrendingUp
                },
                {
                  title: 'Structured Options Desk',
                  subtitle: 'Momentum Capture',
                  desc: 'Intraday stock options with momentum scalping and defined risk parameters. Real-time execution logic.',
                  price: '₹12,000/month',
                  risk: 'High | Requires active capital monitoring',
                  gradient: 'from-purple-900/20 to-purple-800/10',
                  icon: BarChart3
                },
                {
                  title: 'Swing Capital Architecture',
                  subtitle: 'Trend Convergence',
                  desc: 'Multi-day position trades. Technical-fundamental confluence with institutional position sizing.',
                  price: '₹10,000/month',
                  risk: 'Moderate | Swing timeframe exposure',
                  gradient: 'from-orange-900/20 to-orange-800/10',
                  icon: Layers
                },
                {
                  title: 'Titan Vault',
                  subtitle: 'Wealth Compounding',
                  desc: 'Diversified equity holdings. Long-term capital appreciation with quarterly rebalancing and risk management.',
                  price: '₹25,000/quarter',
                  risk: 'Conservative | Long-term capital deployment',
                  gradient: 'from-emerald-900/20 to-emerald-800/10',
                  icon: Lock
                }
              ].map((track, idx) => (
                <Card key={idx} className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 border-gray-800 backdrop-blur-sm group hover:border-gray-700 transition-all">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 bg-gray-800/50 border border-gray-700 rounded-sm flex items-center justify-center">
                        <track.icon className="w-6 h-6 text-[#2563eb]" />
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-black text-white">{track.price}</p>
                      </div>
                    </div>
                    <CardTitle className="text-xl font-black text-white mb-1">{track.title}</CardTitle>
                    <p className="text-xs text-[#2563eb] font-semibold tracking-wide">{track.subtitle}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">{track.desc}</p>
                    <div className="mb-6 p-3 bg-gray-900/50 border border-gray-800 rounded-sm">
                      <p className="text-[10px] text-gray-500 font-mono mb-1">RISK ENVIRONMENT</p>
                      <p className="text-xs text-gray-400">{track.risk}</p>
                    </div>
                    <Button className="w-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold py-6 rounded-sm transition-all">
                      Initialize Partnership
                      <ChevronRight className="ml-2 w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Micro CTA */}
            <div className="text-center mt-12">
              <button className="text-sm text-gray-400 hover:text-white transition-all font-medium">
                Request Custom Capital Alignment
                <ChevronRight className="inline-block w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Controlled Social Proof */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl lg:text-3xl font-black text-white mb-12 text-center tracking-tight">
              Client <span className="text-[#2563eb]">Discipline</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { quote: 'Clients report improved risk discipline and decision clarity through structured framework application.' },
                { quote: 'The systematic approach to capital allocation has refined my understanding of market regime transitions.' }
              ].map((item, idx) => (
                <Card key={idx} className="bg-gradient-to-br from-gray-900/60 to-gray-900/30 border-gray-800 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <p className="text-gray-400 text-sm leading-relaxed italic">"{item.quote}"</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-black text-white mb-6 tracking-tight">
              Apply for <span className="text-[#2563eb]">Access</span>
            </h2>
            <p className="text-gray-400 mb-10 leading-relaxed">
              We operate within a limited capital cohort. Partnership requests are evaluated based on capital alignment and risk suitability.
            </p>
            <Button onClick={() => navigate('compliance')} className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-10 py-7 text-base font-semibold rounded-sm transition-all">
              Request Partnership Evaluation
              <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

const CompliancePage = ({ navigate }) => {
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
        setStatus({ type: 'error', message: data.error || 'Submission failed' })
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Network error. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="py-20 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl lg:text-5xl font-black text-white mb-4 tracking-tight">
            Regulatory <span className="text-[#2563eb]">Framework</span>
          </h1>
          <p className="text-gray-500 mb-16 text-sm font-mono">COMPLIANCE & CONTACT STRUCTURE</p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <Card className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 border-gray-800 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-xl font-black text-white">Principal Officer</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div>
                  <p className="text-[10px] text-gray-600 font-mono mb-1">NAME</p>
                  <p className="font-bold text-white">Sahib Singh Hora</p>
                </div>
                <Separator className="bg-gray-800" />
                <div>
                  <p className="text-[10px] text-gray-600 font-mono mb-1">SEBI REGISTRATION</p>
                  <p className="font-mono text-white">INH0000XXXXX</p>
                </div>
                <Separator className="bg-gray-800" />
                <div>
                  <p className="text-[10px] text-gray-600 font-mono mb-1">REGISTRATION DATE</p>
                  <p className="text-white">15 March 2026</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 border-gray-800 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-xl font-black text-white">Registered Office</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div className="flex items-start">
                  <MapPin className="w-4 h-4 text-[#2563eb] mr-3 mt-1 flex-shrink-0" />
                  <div className="text-gray-400">
                    <p>86/2 Opposite Ice Factory</p>
                    <p>Prem Nagar, Madan Mahal</p>
                    <p>Jabalpur, Madhya Pradesh</p>
                    <p className="font-mono text-white mt-1">482001</p>
                  </div>
                </div>
                <Separator className="bg-gray-800" />
                <div className="flex items-start">
                  <Mail className="w-4 h-4 text-[#2563eb] mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-[10px] text-gray-600 font-mono mb-1">EMAIL</p>
                    <p className="font-mono text-white">info@altitans.com</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 border-gray-800 backdrop-blur-sm mb-12">
            <CardHeader>
              <CardTitle className="text-xl font-black text-white">Legal Structure</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-start">
                <CheckCircle className="w-4 h-4 text-[#10b981] mr-3 mt-1 flex-shrink-0" />
                <p className="text-gray-400">Grievance Redressal: 7 working day response via info@altitans.com</p>
              </div>
              <div className="flex items-start">
                <CheckCircle className="w-4 h-4 text-[#10b981] mr-3 mt-1 flex-shrink-0" />
                <p className="text-gray-400">SEBI SCORES Portal: Escalation mechanism for unresolved issues</p>
              </div>
              <div className="flex items-start">
                <CheckCircle className="w-4 h-4 text-[#10b981] mr-3 mt-1 flex-shrink-0" />
                <p className="text-gray-400">Full compliance with SEBI (Research Analyst) Regulations, 2014</p>
              </div>
              <div className="flex items-start">
                <CheckCircle className="w-4 h-4 text-[#10b981] mr-3 mt-1 flex-shrink-0" />
                <p className="text-gray-400">Risk Disclosure: Investments are subject to market risks. Past performance does not indicate future results.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-gray-900/60 to-gray-900/30 border-gray-800 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-xl font-black text-white">Partnership Inquiry</CardTitle>
              <CardDescription className="text-gray-500 text-sm">Evaluated within 48 hours</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-xs text-gray-500 mb-2 block font-mono">NAME *</label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="bg-gray-900/50 border-gray-800 text-white rounded-sm"
                    required
                    disabled={loading}
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-2 block font-mono">EMAIL *</label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="bg-gray-900/50 border-gray-800 text-white rounded-sm"
                    required
                    disabled={loading}
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-2 block font-mono">MESSAGE *</label>
                  <Textarea
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="bg-gray-900/50 border-gray-800 text-white min-h-[120px] rounded-sm"
                    required
                    disabled={loading}
                  />
                </div>

                {status.message && (
                  <Alert className={status.type === 'success' ? 'bg-emerald-900/20 border-emerald-600/50' : 'bg-red-900/20 border-red-600/50'}>
                    <AlertDescription className={status.type === 'success' ? 'text-emerald-400' : 'text-red-400'}>
                      {status.message}
                    </AlertDescription>
                  </Alert>
                )}

                <Button 
                  type="submit" 
                  className="w-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold py-6 rounded-sm"
                  disabled={loading}
                >
                  {loading ? 'Submitting...' : 'Submit Inquiry'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default App