'use client'

import { useState, useEffect } from 'react'
import { ChevronRight, Shield, FileText, TrendingUp, AlertCircle, Mail, Phone, MapPin, CheckCircle, Award, Target, Zap, Lock, Database, BarChart3, Briefcase, Layers } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Separator } from '@/components/ui/separator'

const App = () => {
  const [currentPage, setCurrentPage] = useState('home')
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight
      const progress = (window.scrollY / totalHeight) * 100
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
      case 'home': return <LandingPage navigate={navigate} />
      case 'founder': return <FounderPage navigate={navigate} />
      case 'framework': return <FrameworkPage navigate={navigate} />
      case 'services': return <ServicesPage navigate={navigate} />
      case 'compliance': return <CompliancePage navigate={navigate} />
      default: return <LandingPage navigate={navigate} />
    }
  }

  return (
    <div className="min-h-screen bg-[#0B0E11] text-[#E5E7EB]">
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-900 z-50">
        <div 
          className="h-full bg-gradient-to-r from-[#2E5BFF] to-[#00C805] transition-all duration-300"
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

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'founder', label: 'The Founder' },
    { id: 'framework', label: 'Titan Framework' },
    { id: 'services', label: 'Services' },
    { id: 'compliance', label: 'Compliance' }
  ]

  return (
    <header className="sticky top-1 z-40 backdrop-blur-xl bg-[#0B0E11]/80 border-b border-gray-800/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <button onClick={() => navigate('home')} className="flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-gradient-to-br from-[#2E5BFF] to-[#00C805] rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/50 transition-all group-hover:shadow-blue-500/70 group-hover:scale-105">
              <span className="text-2xl font-black text-white">A</span>
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight text-white">ALTITANS</h1>
              <p className="text-xs text-[#2E5BFF] font-semibold">Engineered Alpha</p>
            </div>
          </button>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center space-x-1">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`px-5 py-2.5 rounded-lg text-sm font-bold tracking-wide transition-all ${
                  currentPage === item.id
                    ? 'bg-[#2E5BFF] text-white shadow-lg shadow-blue-500/50'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <Button className="ml-4 bg-[#00C805] hover:bg-[#00b004] text-black font-black px-6 shadow-lg shadow-green-500/30">
              Subscribe
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-white p-2 hover:bg-gray-800 rounded-lg"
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
          <nav className="lg:hidden pb-4 space-y-2">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  navigate(item.id)
                  setMobileMenuOpen(false)
                }}
                className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-bold transition-all ${
                  currentPage === item.id
                    ? 'bg-[#2E5BFF] text-white'
                    : 'text-gray-400 hover:bg-gray-800/50'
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-indigo-300 font-bold text-lg mb-4">ALTITANS</h3>
            <p className="text-slate-300 text-sm leading-relaxed mb-4">
              SEBI Registered Research Analyst providing independent equity and options research.
            </p>
            <p className="text-indigo-400 text-xs font-medium">INH0000XXXXX</p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><button onClick={() => navigate('founder')} className="text-slate-300 hover:text-indigo-300 text-sm transition-colors">The Founder</button></li>
              <li><button onClick={() => navigate('framework')} className="text-slate-300 hover:text-indigo-300 text-sm transition-colors">Titan Framework</button></li>
              <li><button onClick={() => navigate('services')} className="text-slate-300 hover:text-indigo-300 text-sm transition-colors">Services</button></li>
              <li><button onClick={() => navigate('compliance')} className="text-slate-300 hover:text-indigo-300 text-sm transition-colors">Compliance</button></li>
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

const LandingPage = ({ navigate }) => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-96 h-96 bg-[#2E5BFF]/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#00C805]/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-block px-6 py-2 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-full mb-8">
              <span className="text-[#2E5BFF] text-sm font-bold tracking-wide">SEBI REGISTERED RESEARCH ANALYST</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-black text-white mb-6 leading-tight tracking-tight">
              ALTITANS:
              <br />
              <span className="bg-gradient-to-r from-[#2E5BFF] to-[#00C805] bg-clip-text text-transparent">
                Precision in Motion
              </span>
              <br />
              <span className="text-4xl lg:text-6xl">Engineered Alpha.</span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-gray-400 mb-10 leading-relaxed max-w-3xl mx-auto font-medium">
              Institutional-grade research by Sahib Singh Hora.<br />
              We don't predict the market; we <span className="text-white font-bold">calculate it</span>.
            </p>
            
            <Button className="bg-gradient-to-r from-[#2E5BFF] to-[#00C805] hover:shadow-2xl hover:shadow-blue-500/50 text-white px-10 py-7 text-lg font-black rounded-xl transition-all transform hover:scale-105">
              Join the Inner Circle
              <ChevronRight className="ml-2 w-6 h-6" />
            </Button>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-6 bg-gray-900/50 border-y border-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-8 flex-wrap text-sm">
            <div className="flex items-center text-gray-300">
              <Award className="w-5 h-5 text-[#2E5BFF] mr-2" />
              <span className="font-bold">17+ Years Experience</span>
            </div>
            <div className="w-1 h-4 bg-gray-700"></div>
            <div className="flex items-center text-gray-300">
              <Shield className="w-5 h-5 text-[#2E5BFF] mr-2" />
              <span className="font-bold">SEBI Regd RA</span>
            </div>
            <div className="w-1 h-4 bg-gray-700"></div>
            <div className="flex items-center text-gray-300">
              <Briefcase className="w-5 h-5 text-[#2E5BFF] mr-2" />
              <span className="font-bold">Ex-Trident Chairman's Office</span>
            </div>
            <div className="w-1 h-4 bg-gray-700"></div>
            <div className="flex items-center text-gray-300">
              <Target className="w-5 h-5 text-[#2E5BFF] mr-2" />
              <span className="font-bold">UK Research Pedigree</span>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <p className="text-center text-gray-500 text-sm mb-8 font-bold tracking-wider">REGULATED & RECOGNIZED BY</p>
            <div className="flex items-center justify-center gap-12 flex-wrap">
              <div className="text-2xl font-black text-gray-700">NSE</div>
              <div className="text-2xl font-black text-gray-700">BSE</div>
              <div className="text-2xl font-black text-gray-700">SEBI</div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl lg:text-5xl font-black text-white text-center mb-16">
              The Signal <span className="text-[#2E5BFF]">vs.</span> The Noise
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Target, title: 'Precision Analytics', desc: 'Greek-neutral modeling with Delta, Theta, and Vega optimization' },
                { icon: Shield, title: 'Risk Discipline', desc: 'Capital preservation firewall with institutional-grade stop-loss protocols' },
                { icon: Zap, title: 'Titan Instinct', desc: '17 years of screen time refined into algorithmic edge' }
              ].map((item, idx) => (
                <Card key={idx} className="bg-gradient-to-br from-gray-900/80 to-gray-800/50 border-gray-700 backdrop-blur-xl hover:border-[#2E5BFF] transition-all group hover:shadow-2xl hover:shadow-blue-500/20">
                  <CardHeader>
                    <div className="w-16 h-16 bg-gradient-to-br from-[#2E5BFF] to-[#00C805] rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-blue-500/50 group-hover:scale-110 transition-transform">
                      <item.icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-white text-2xl font-black">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-[#2E5BFF]/10 to-[#00C805]/10"></div>
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl lg:text-5xl font-black text-white mb-6">
              Ready to Become a <span className="text-[#2E5BFF]">Titan</span>?
            </h2>
            <p className="text-xl text-gray-400 mb-10">
              Join the elite circle of investors who don't follow the market—they engineer it.
            </p>
            <Button onClick={() => navigate('services')} className="bg-[#00C805] hover:bg-[#00b004] text-black font-black px-12 py-7 text-lg rounded-xl shadow-2xl shadow-green-500/30 transform hover:scale-105 transition-all">
              Explore Services
              <ChevronRight className="ml-2 w-6 h-6" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

const FounderPage = ({ navigate }) => {
  return (
    <div className="py-20 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-5xl lg:text-6xl font-black text-white mb-6 text-center">
            The Journey of a <span className="text-[#2E5BFF]">Titan</span>
          </h1>
          <p className="text-xl text-gray-400 text-center mb-16 max-w-3xl mx-auto">
            From the furnace of the 2009 crisis to the boardrooms of corporate India—this is the story of Sahib Singh Hora.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div className="space-y-8">
              <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/50 border-gray-700 backdrop-blur-xl">
                <CardHeader>
                  <div className="w-12 h-12 bg-[#2E5BFF] rounded-lg flex items-center justify-center mb-4">
                    <span className="text-2xl font-black text-white">2009</span>
                  </div>
                  <CardTitle className="text-2xl font-black text-white">The Genesis</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 leading-relaxed">
                    Started in the furnace of the global financial crisis. While markets burned, the foundation of disciplined research was being forged.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/50 border-gray-700 backdrop-blur-xl">
                <CardHeader>
                  <div className="w-12 h-12 bg-[#2E5BFF] rounded-lg flex items-center justify-center mb-4">
                    <Briefcase className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-2xl font-black text-white">The Boardroom</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 leading-relaxed">
                    Executive Assistant to the Chairman at Trident Limited. Institutional strategy, capital allocation, and C-suite decision-making.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/50 border-gray-700 backdrop-blur-xl">
                <CardHeader>
                  <div className="w-12 h-12 bg-[#2E5BFF] rounded-lg flex items-center justify-center mb-4">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-2xl font-black text-white">Global Lens</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 leading-relaxed">
                    Research Associate in the UK. Macro-intelligence, cross-border capital flows, and global market dynamics.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="flex items-center justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#2E5BFF] to-[#00C805] rounded-2xl blur-2xl opacity-30"></div>
                <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 border-2 border-[#2E5BFF] rounded-2xl p-12 text-center">
                  <div className="w-48 h-48 bg-gradient-to-br from-gray-700 to-gray-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                    <span className="text-6xl font-black text-white">SH</span>
                  </div>
                  <h2 className="text-3xl font-black text-white mb-2">Sahib Singh Hora</h2>
                  <p className="text-[#2E5BFF] font-bold mb-4">Founder & Chief Research Officer</p>
                  <div className="text-sm text-gray-400 space-y-1">
                    <p className="font-bold text-white">SEBI Regd RA: INH0000XXXXX</p>
                    <p>17+ Years Market Experience</p>
                    <p>Ex-Trident Limited</p>
                    <p>UK Research Pedigree</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Card className="bg-gradient-to-br from-[#2E5BFF]/10 to-[#00C805]/10 border-[#2E5BFF] backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-3xl font-black text-white text-center">The Philosophy</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xl text-gray-300 leading-relaxed text-center max-w-3xl mx-auto">
                "In a world drowning in noise, I engineer signal. Data is the raw material; Instinct is the refined edge. This is not prediction—this is <span className="text-[#2E5BFF] font-black">Engineered Conviction</span>."
              </p>
              <p className="text-right text-gray-400 mt-6 italic">— Sahib Singh Hora</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

const FrameworkPage = ({ navigate }) => {
  const stages = [
    { 
      num: '01', 
      title: 'The Data Foundry', 
      desc: 'Deep macro-data mining across 15+ fundamental parameters. Market cap analysis, P/E ratios, sector rotation patterns, and institutional flow tracking.',
      icon: BarChart3
    },
    { 
      num: '02', 
      title: 'Quant Analytics', 
      desc: 'Greek-neutral modeling with Δ (Delta), Θ (Theta), and V (Vega) optimization. Volatility surface analysis and probability-weighted outcome scenarios.',
      icon: Target
    },
    { 
      num: '03', 
      title: 'Risk Discipline', 
      desc: 'The capital preservation firewall. Position sizing algorithms, stop-loss protocols, and portfolio heat mapping to protect downside.',
      icon: Shield
    },
    { 
      num: '04', 
      title: 'The Titan Instinct', 
      desc: 'The final convergence of 17 years of screen time. Pattern recognition that transcends algorithms—the art within the science.',
      icon: Zap
    }
  ]

  return (
    <div className="py-20 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl lg:text-6xl font-black text-white mb-6 text-center">
            The <span className="text-[#2E5BFF]">Titan Framework</span>
          </h1>
          <p className="text-xl text-gray-400 text-center mb-4 max-w-3xl mx-auto">
            A 4-Stage Process: From Raw Data to Engineered Conviction
          </p>
          <p className="text-center text-gray-500 mb-16 italic">
            "Data is the raw material; Instinct is the refined edge."
          </p>

          <div className="space-y-8">
            {stages.map((stage, idx) => (
              <Card key={idx} className="bg-gradient-to-br from-gray-900/80 to-gray-800/50 border-gray-700 backdrop-blur-xl hover:border-[#2E5BFF] transition-all group">
                <CardContent className="p-8">
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 bg-gradient-to-br from-[#2E5BFF] to-[#00C805] rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/50 group-hover:scale-110 transition-transform">
                        <stage.icon className="w-10 h-10 text-white" />
                      </div>
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-center gap-4 mb-3">
                        <span className="text-5xl font-black text-gray-700 group-hover:text-[#2E5BFF] transition-colors">{stage.num}</span>
                        <h3 className="text-3xl font-black text-white">{stage.title}</h3>
                      </div>
                      <p className="text-gray-400 text-lg leading-relaxed">{stage.desc}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Card className="bg-gradient-to-br from-[#2E5BFF]/10 to-[#00C805]/10 border-[#2E5BFF] backdrop-blur-xl inline-block">
              <CardContent className="p-8">
                <h3 className="text-2xl font-black text-white mb-4">Philosophy Copy</h3>
                <p className="text-xl text-gray-300 italic max-w-2xl">
                  "Data is the raw material; Instinct is the refined edge. This is <span className="text-[#2E5BFF] font-black">Engineered Conviction</span>."
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

const ServicesPage = ({ navigate }) => {
  const services = [
    {
      title: 'Index Options',
      subtitle: 'Mastering Volatility',
      desc: 'Buying & Selling strategies for Nifty and Bank Nifty options. Volatility arbitrage, Greek-balanced spreads, and institutional-grade execution.',
      price: '₹15,000/month',
      gradient: 'from-blue-600 to-cyan-600',
      icon: TrendingUp
    },
    {
      title: 'Intraday Stock Options',
      subtitle: 'The Pulse of Momentum',
      desc: 'High-conviction intraday plays on stock options. Momentum scalping with defined risk parameters and real-time execution alerts.',
      price: '₹12,000/month',
      gradient: 'from-purple-600 to-pink-600',
      icon: Zap
    },
    {
      title: 'Swing Trades',
      subtitle: 'The Trend Architect',
      desc: 'Multi-day position trades capturing major trend moves. Technical + fundamental confluence with institutional position sizing.',
      price: '₹10,000/month',
      gradient: 'from-orange-600 to-red-600',
      icon: BarChart3
    },
    {
      title: 'Model Portfolio',
      subtitle: "The Titan's Vault",
      desc: 'Wealth compounding through diversified equity holdings. Long-term capital appreciation with quarterly rebalancing and risk management.',
      price: '₹25,000/quarter',
      gradient: 'from-green-600 to-emerald-600',
      icon: Lock
    }
  ]

  return (
    <div className="py-20 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl lg:text-6xl font-black text-white mb-6 text-center">
            The Service <span className="text-[#2E5BFF]">Suite</span>
          </h1>
          <p className="text-xl text-gray-400 text-center mb-16 max-w-3xl mx-auto">
            Four distinct revenue engines, each engineered for specific market conditions and risk appetites.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {services.map((service, idx) => (
              <Card key={idx} className="bg-gradient-to-br from-gray-900/90 to-gray-800/60 border-gray-700 backdrop-blur-xl hover:border-[#2E5BFF] transition-all group overflow-hidden relative">
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
                <CardHeader className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-black text-white">{service.price}</p>
                    </div>
                  </div>
                  <CardTitle className="text-3xl font-black text-white mb-2">{service.title}</CardTitle>
                  <p className="text-[#2E5BFF] font-bold text-lg">{service.subtitle}</p>
                </CardHeader>
                <CardContent className="relative">
                  <p className="text-gray-400 leading-relaxed mb-6">{service.desc}</p>
                  <Button className={`w-full bg-gradient-to-r ${service.gradient} hover:shadow-2xl text-white font-black py-6 rounded-lg transition-all transform hover:scale-105`}>
                    Subscribe Now
                    <ChevronRight className="ml-2 w-5 h-5" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <Alert className="bg-amber-900/20 border-amber-600/50 backdrop-blur-xl">
            <Lock className="h-5 w-5 text-amber-500" />
            <AlertDescription className="text-gray-300">
              <span className="font-bold text-amber-400">Risk Suitability Check:</span> All subscriptions require a brief risk assessment to ensure service alignment with your trading experience and capital allocation strategy.
            </AlertDescription>
          </Alert>
        </div>
      </div>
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
        setStatus({ type: 'error', message: data.error || 'Failed to submit' })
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
          <h1 className="text-5xl lg:text-6xl font-black text-white mb-6 text-center">
            Compliance & <span className="text-[#2E5BFF]">Contact Hub</span>
          </h1>
          <p className="text-xl text-gray-400 text-center mb-16">
            The Trust Vault: Regulatory Framework & Communication Channels
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <Card className="bg-gradient-to-br from-gray-900/90 to-gray-800/60 border-gray-700 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-3xl font-black text-white">Principal Officer</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-gray-300">
                <div>
                  <p className="text-sm text-[#2E5BFF] font-bold mb-1">Name</p>
                  <p className="font-bold text-white text-xl">Sahib Singh Hora</p>
                </div>
                <Separator className="bg-gray-700" />
                <div>
                  <p className="text-sm text-[#2E5BFF] font-bold mb-1">SEBI Registration</p>
                  <p className="font-bold text-white">INH0000XXXXX</p>
                </div>
                <Separator className="bg-gray-700" />
                <div>
                  <p className="text-sm text-[#2E5BFF] font-bold mb-1">Registration Date</p>
                  <p className="font-bold text-white">15 March 2026</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-gray-900/90 to-gray-800/60 border-gray-700 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-3xl font-black text-white">Registered Office</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-gray-300">
                <div className="flex items-start">
                  <MapPin className="w-5 h-5 text-[#2E5BFF] mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <p>86/2 Opposite Ice Factory</p>
                    <p>Prem Nagar, Madan Mahal</p>
                    <p>Jabalpur, Madhya Pradesh</p>
                    <p className="font-bold text-white">India – 482001</p>
                  </div>
                </div>
                <Separator className="bg-gray-700" />
                <div className="flex items-start">
                  <Mail className="w-5 h-5 text-[#2E5BFF] mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-[#2E5BFF] font-bold">Email</p>
                    <p className="font-bold text-white">info@altitans.com</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-gradient-to-br from-gray-900/90 to-gray-800/60 border-gray-700 backdrop-blur-xl mb-12">
            <CardHeader>
              <CardTitle className="text-3xl font-black text-white">Legal Framework</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-400">
              <div className="flex items-start">
                <CheckCircle className="w-5 h-5 text-[#00C805] mr-3 mt-1 flex-shrink-0" />
                <p>Grievance Redressal: Response within 7 working days via info@altitans.com</p>
              </div>
              <div className="flex items-start">
                <CheckCircle className="w-5 h-5 text-[#00C805] mr-3 mt-1 flex-shrink-0" />
                <p>SEBI SCORES Portal: Escalation mechanism for unresolved complaints</p>
              </div>
              <div className="flex items-start">
                <CheckCircle className="w-5 h-5 text-[#00C805] mr-3 mt-1 flex-shrink-0" />
                <p>Mandatory Investor Charter: Full compliance with SEBI (Research Analyst) Regulations, 2014</p>
              </div>
              <div className="flex items-start">
                <CheckCircle className="w-5 h-5 text-[#00C805] mr-3 mt-1 flex-shrink-0" />
                <p>Risk Disclaimer: Investments in securities market are subject to market risks. Past performance is not indicative of future results.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-[#2E5BFF]/10 to-[#00C805]/10 border-[#2E5BFF] backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-3xl font-black text-white">Get in Touch</CardTitle>
              <CardDescription className="text-gray-400">Send us a message. We respond within 24 hours.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block font-bold">Name *</label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="bg-gray-900/50 border-gray-700 text-white"
                    required
                    disabled={loading}
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-2 block font-bold">Email *</label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="bg-gray-900/50 border-gray-700 text-white"
                    required
                    disabled={loading}
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-2 block font-bold">Message *</label>
                  <Textarea
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="bg-gray-900/50 border-gray-700 text-white min-h-[120px]"
                    required
                    disabled={loading}
                  />
                </div>

                {status.message && (
                  <Alert className={status.type === 'success' ? 'bg-green-900/20 border-green-600/50' : 'bg-red-900/20 border-red-600/50'}>
                    <AlertDescription className={status.type === 'success' ? 'text-green-400' : 'text-red-400'}>
                      {status.message}
                    </AlertDescription>
                  </Alert>
                )}

                <Button 
                  type="submit" 
                  className="w-full bg-[#00C805] hover:bg-[#00b004] text-black font-black py-6 rounded-lg shadow-lg shadow-green-500/30"
                  disabled={loading}
                >
                  {loading ? 'Sending...' : 'Send Message'}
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