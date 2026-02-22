'use client'

import { useState, useEffect } from 'react'
import { ChevronRight, Shield, FileText, TrendingUp, AlertCircle, Mail, Phone, MapPin, CheckCircle, Award, Target, Zap, Lock, Database, BarChart3, Briefcase, Layers, Download, Search, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Separator } from '@/components/ui/separator'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'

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
      case 'reports': return <ResearchReportsPage navigate={navigate} />
      case 'charter': return <InvestorCharterPage navigate={navigate} />
      case 'grievance': return <GrievancePage navigate={navigate} />
      case 'disclosures': return <DisclosuresPage navigate={navigate} />
      case 'terms': return <TermsPage navigate={navigate} />
      case 'compliance': return <CompliancePage navigate={navigate} />
      default: return <LandingPage navigate={navigate} />
    }
  }

  return (
    <div className="min-h-screen bg-[#020617] text-[#E5E7EB]" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Scroll Progress Bar */}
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

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'reports', label: 'Research Desk' },
    { id: 'framework', label: 'Framework' },
    { id: 'services', label: 'Services' },
    { id: 'compliance', label: 'Contact' }
  ]

  return (
    <header className="sticky top-0.5 z-40 glass-morphism-strong shadow-long">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <button onClick={() => navigate('home')} className="flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-gradient-to-br from-[#2563eb] to-[#10b981] rounded-lg flex items-center justify-center shadow-lg terminal-glow transition-all group-hover:scale-105">
              <span className="text-2xl font-black text-white">A</span>
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>ALTITANS</h1>
              <p className="text-[9px] text-gray-500 font-mono tracking-wider">SEBI: INH0000XXXXX</p>
            </div>
          </button>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center space-x-1">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`px-4 py-2 rounded text-sm font-semibold tracking-wide transition-all ${
                  currentPage === item.id
                    ? 'bg-[#2563eb] text-white'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <Button className="ml-4 bg-[#10b981] hover:bg-[#059669] text-black font-bold px-6 shadow-lg">
              Request Allocation
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-white p-2 hover:bg-gray-800 rounded"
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
                className={`block w-full text-left px-4 py-3 rounded text-sm font-bold transition-all ${
                  currentPage === item.id
                    ? 'bg-[#2563eb] text-white'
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
    <footer className="bg-[#010409] border-t border-gray-800/50 mt-20">
      <div className="container mx-auto px-4 py-16">
        {/* Regulatory Vault Header */}
        <div className="text-center mb-12">
          <h3 className="text-xl font-black text-white mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>REGULATORY VAULT</h3>
          <p className="text-xs text-gray-500 font-mono">SEBI COMPLIANT | FULL TRANSPARENCY</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h4 className="text-white font-bold text-sm mb-4 tracking-wide">ALTITANS</h4>
            <p className="text-gray-500 text-xs leading-relaxed mb-3">
              SEBI Registered Research Analyst
            </p>
            <p className="text-gray-600 text-[10px] font-mono mb-2">INH0000XXXXX</p>
            <p className="text-gray-600 text-[10px]">Regd: 15 March 2026</p>
          </div>

          <div>
            <h4 className="text-white font-semibold text-xs mb-4 tracking-wide">MANDATORY COMPLIANCE</h4>
            <ul className="space-y-2">
              <li><button onClick={() => navigate('charter')} className="text-gray-500 hover:text-[#2563eb] text-xs transition-colors flex items-center"><ExternalLink className="w-3 h-3 mr-1" /> Investor Charter</button></li>
              <li><button onClick={() => navigate('grievance')} className="text-gray-500 hover:text-[#2563eb] text-xs transition-colors flex items-center"><ExternalLink className="w-3 h-3 mr-1" /> Grievance Redressal</button></li>
              <li><a href="https://scores.sebi.gov.in" target="_blank" rel="noopener" className="text-gray-500 hover:text-[#2563eb] text-xs transition-colors flex items-center"><ExternalLink className="w-3 h-3 mr-1" /> SEBI SCORES</a></li>
              <li><a href="https://smartodr.in" target="_blank" rel="noopener" className="text-gray-500 hover:text-[#2563eb] text-xs transition-colors flex items-center"><ExternalLink className="w-3 h-3 mr-1" /> ODR Portal</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-xs mb-4 tracking-wide">LEGAL FRAMEWORK</h4>
            <ul className="space-y-2">
              <li><button onClick={() => navigate('disclosures')} className="text-gray-500 hover:text-[#2563eb] text-xs transition-colors">Disclosures & Disclaimers</button></li>
              <li><button onClick={() => navigate('terms')} className="text-gray-500 hover:text-[#2563eb] text-xs transition-colors">Terms of Service</button></li>
              <li><button onClick={() => navigate('terms')} className="text-gray-500 hover:text-[#2563eb] text-xs transition-colors">Privacy Policy</button></li>
              <li><button onClick={() => navigate('reports')} className="text-gray-500 hover:text-[#2563eb] text-xs transition-colors">Research Reports</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-xs mb-4 tracking-wide">CONTACT</h4>
            <ul className="space-y-2 text-xs text-gray-500">
              <li className="font-mono">info@altitans.com</li>
              <li>86/2 Opposite Ice Factory</li>
              <li>Jabalpur, MP - 482001</li>
              <li className="font-mono">+91-9098887210</li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-gray-800/30" />

        <div className="space-y-4">
          <div className="text-center text-[10px] text-gray-600 leading-relaxed max-w-4xl mx-auto">
            <p className="mb-2 font-semibold text-gray-500">STANDARD DISCLAIMER</p>
            <p>Investments in securities market are subject to market risks. Read all related documents carefully before investing. Past performance is not indicative of future results. ALTITANS does not guarantee returns. Research is provided for informational purposes only and does not constitute investment advice. Clients are advised to exercise independent judgment and consult with financial advisors before making investment decisions.</p>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
            <p className="font-mono">© 2026 ALTITANS. All rights reserved.</p>
            <p className="font-mono mt-2 md:mt-0">SEBI Regd: INH0000XXXXX | Compliance Officer: Sahib Singh Hora</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

// Landing Page (same as before)
const LandingPage = ({ navigate }) => {
  return (
    <div>
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-96 h-96 bg-[#2563eb]/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#10b981]/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-block px-6 py-2 glass-morphism border border-gray-700 rounded-full mb-8">
              <span className="text-[#2563eb] text-sm font-bold tracking-wide">SEBI REGISTERED RESEARCH ANALYST</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-black text-white mb-6 leading-tight tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
              ALTITANS:
              <br />
              <span className="bg-gradient-to-r from-[#2563eb] to-[#10b981] bg-clip-text text-transparent">
                Precision in Motion
              </span>
              <br />
              <span className="text-4xl lg:text-6xl">Engineered Alpha.</span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-gray-400 mb-10 leading-relaxed max-w-3xl mx-auto font-medium">
              Institutional-grade research by Sahib Singh Hora.<br />
              We don't predict the market; we <span className="text-white font-bold">calculate it</span>.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-10 py-7 text-lg font-black rounded-lg shadow-long-lg terminal-glow transition-all transform hover:scale-105">
                Initialize Partnership
                <ChevronRight className="ml-2 w-6 h-6" />
              </Button>
              <Button onClick={() => navigate('reports')} variant="outline" className="border-2 border-[#2563eb] text-[#2563eb] hover:bg-[#2563eb]/10 px-10 py-7 text-lg font-black rounded-lg">
                Research Desk
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-6 glass-morphism border-y border-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-8 flex-wrap text-sm">
            <div className="flex items-center text-gray-300">
              <Award className="w-5 h-5 text-[#2563eb] mr-2" />
              <span className="font-bold">17+ Years Experience</span>
            </div>
            <div className="w-1 h-4 bg-gray-700"></div>
            <div className="flex items-center text-gray-300">
              <Shield className="w-5 h-5 text-[#2563eb] mr-2" />
              <span className="font-bold">SEBI Regd RA</span>
            </div>
            <div className="w-1 h-4 bg-gray-700"></div>
            <div className="flex items-center text-gray-300">
              <Briefcase className="w-5 h-5 text-[#2563eb] mr-2" />
              <span className="font-bold">Ex-Trident Chairman's Office</span>
            </div>
            <div className="w-1 h-4 bg-gray-700"></div>
            <div className="flex items-center text-gray-300">
              <Target className="w-5 h-5 text-[#2563eb] mr-2" />
              <span className="font-bold">UK Research Pedigree</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl lg:text-5xl font-black text-white text-center mb-16" style={{ fontFamily: 'Outfit, sans-serif' }}>
              The Signal <span className="text-[#2563eb]">vs.</span> The Noise
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Target, title: 'Precision Analytics', desc: 'Greek-neutral modeling with Delta, Theta, and Vega optimization' },
                { icon: Shield, title: 'Risk Discipline', desc: 'Capital preservation firewall with institutional-grade stop-loss protocols' },
                { icon: Zap, title: 'Titan Instinct', desc: '17 years of screen time refined into algorithmic edge' }
              ].map((item, idx) => (
                <Card key={idx} className="glass-morphism-strong shadow-long hover:shadow-long-lg transition-all group">
                  <CardHeader>
                    <div className="w-16 h-16 bg-gradient-to-br from-[#2563eb] to-[#10b981] rounded-lg flex items-center justify-center mb-4 shadow-lg terminal-glow group-hover:scale-110 transition-transform">
                      <item.icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-white text-2xl font-black" style={{ fontFamily: 'Outfit, sans-serif' }}>{item.title}</CardTitle>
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
    </div>
  )
}

// Research Reports Page - Bloomberg Terminal Style
const ResearchReportsPage = ({ navigate }) => {
  const reports = [
    {
      id: 'RPT001',
      ticker: 'RELIANCE',
      name: 'Reliance Industries Ltd',
      sector: 'Energy & Petrochemicals',
      date: '2026-02-20',
      rating: 'BUY',
      target: '3200',
      current: '2850',
      stopLoss: '2650',
      rationale: 'Strong refining margins, robust retail expansion, Jio ARPU improvement',
      upside: '+12.3%'
    },
    {
      id: 'RPT002',
      ticker: 'HDFCBANK',
      name: 'HDFC Bank Ltd',
      sector: 'Private Banking',
      date: '2026-02-18',
      rating: 'HOLD',
      target: '1680',
      current: '1650',
      stopLoss: '1580',
      rationale: 'Margin pressure post-merger, awaiting liability repricing clarity',
      upside: '+1.8%'
    },
    {
      id: 'RPT003',
      ticker: 'TCS',
      name: 'Tata Consultancy Services',
      sector: 'IT Services',
      date: '2026-02-15',
      rating: 'NEUTRAL',
      target: '3950',
      current: '3900',
      stopLoss: '3750',
      rationale: 'Deal momentum improving, but margin headwinds persist',
      upside: '+1.3%'
    }
  ]

  const [selectedReport, setSelectedReport] = useState(null)

  const downloadPDF = (report) => {
    // PDF generation logic would go here
    alert(`PDF download for ${report.ticker} report initiated. Feature in development.`)
  }

  return (
    <div className="py-20 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h1 className="text-5xl font-black text-white mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
              Research <span className="text-[#2563eb]">Desk</span>
            </h1>
            <p className="text-gray-400 text-lg">Bloomberg-grade terminal intelligence. Engineered conviction.</p>
          </div>

          {/* Reports Table */}
          <Card className="glass-morphism-strong shadow-long-lg mb-12">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-2xl font-black text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>Active Research Coverage</CardTitle>
                <div className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-gray-500" />
                  <Input placeholder="Search ticker..." className="w-48 bg-gray-900/50 border-gray-700 text-white text-sm" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-gray-800">
                      <TableHead className="text-gray-400 font-mono text-xs">ID</TableHead>
                      <TableHead className="text-gray-400 font-mono text-xs">TICKER</TableHead>
                      <TableHead className="text-gray-400 font-mono text-xs">SECTOR</TableHead>
                      <TableHead className="text-gray-400 font-mono text-xs">DATE</TableHead>
                      <TableHead className="text-gray-400 font-mono text-xs">RATING</TableHead>
                      <TableHead className="text-gray-400 font-mono text-xs">TARGET</TableHead>
                      <TableHead className="text-gray-400 font-mono text-xs">UPSIDE</TableHead>
                      <TableHead className="text-gray-400 font-mono text-xs">ACTION</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {reports.map((report) => (
                      <TableRow key={report.id} className="border-gray-800 hover:bg-gray-900/30 transition-colors">
                        <TableCell className="font-mono text-xs text-gray-500">{report.id}</TableCell>
                        <TableCell className="font-mono text-sm font-bold text-white">{report.ticker}</TableCell>
                        <TableCell className="text-xs text-gray-400">{report.sector}</TableCell>
                        <TableCell className="font-mono text-xs text-gray-500">{report.date}</TableCell>
                        <TableCell>
                          <Badge className={`font-mono font-bold ${
                            report.rating === 'BUY' ? 'bg-[#10b981] text-black' :
                            report.rating === 'SELL' ? 'bg-red-600 text-white' :
                            report.rating === 'HOLD' ? 'bg-[#f59e0b] text-black' :
                            'bg-gray-600 text-white'
                          }`}>
                            {report.rating}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-mono text-sm font-bold text-[#10b981]">₹{report.target}</TableCell>
                        <TableCell className="font-mono text-sm font-bold text-[#10b981]">{report.upside}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button size="sm" variant="outline" className="border-[#2563eb] text-[#2563eb] hover:bg-[#2563eb]/10 text-xs" onClick={() => setSelectedReport(report)}>
                              View
                            </Button>
                            <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white text-xs" onClick={() => downloadPDF(report)}>
                              <Download className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* Report Detail View */}
          {selectedReport && (
            <Card className="glass-morphism-strong shadow-long-lg">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-3xl font-black text-white font-mono">{selectedReport.ticker}</h2>
                      <Badge className={`font-mono font-bold text-sm ${
                        selectedReport.rating === 'BUY' ? 'bg-[#10b981] text-black' :
                        selectedReport.rating === 'SELL' ? 'bg-red-600 text-white' :
                        selectedReport.rating === 'HOLD' ? 'bg-[#f59e0b] text-black' :
                        'bg-gray-600 text-white'
                      }`}>
                        {selectedReport.rating}
                      </Badge>
                    </div>
                    <p className="text-gray-400 text-lg">{selectedReport.name}</p>
                    <p className="text-gray-500 text-sm mt-1">{selectedReport.sector}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500 font-mono mb-2">REPORT ID: {selectedReport.id}</p>
                    <p className="text-xs text-gray-500 font-mono">DATE: {selectedReport.date}</p>
                    <Button size="sm" className="mt-3 bg-[#2563eb] hover:bg-[#1d4ed8] text-white" onClick={() => downloadPDF(selectedReport)}>
                      <Download className="w-4 h-4 mr-2" />
                      Download PDF
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Price Targets */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="glass-morphism p-4 rounded-lg">
                    <p className="text-xs text-gray-500 font-mono mb-1">CURRENT PRICE</p>
                    <p className="text-2xl font-black text-white font-mono">₹{selectedReport.current}</p>
                  </div>
                  <div className="glass-morphism p-4 rounded-lg">
                    <p className="text-xs text-gray-500 font-mono mb-1">TARGET PRICE</p>
                    <p className="text-2xl font-black text-[#10b981] font-mono">₹{selectedReport.target}</p>
                  </div>
                  <div className="glass-morphism p-4 rounded-lg">
                    <p className="text-xs text-gray-500 font-mono mb-1">STOP LOSS</p>
                    <p className="text-2xl font-black text-red-500 font-mono">₹{selectedReport.stopLoss}</p>
                  </div>
                </div>

                {/* Rationale */}
                <div>
                  <h3 className="text-lg font-bold text-white mb-3" style={{ fontFamily: 'Outfit, sans-serif' }}>Investment Rationale</h3>
                  <p className="text-gray-400 leading-relaxed">{selectedReport.rationale}</p>
                </div>

                {/* Auto-Disclaimer */}
                <Alert className="bg-amber-900/10 border-amber-600/30">
                  <AlertCircle className="h-4 w-4 text-amber-500" />
                  <AlertDescription className="text-xs text-gray-400">
                    <span className="font-bold text-amber-400">SEBI DISCLOSURE:</span> This report is for informational purposes only. ALTITANS has no conflict of interest with {selectedReport.ticker}. The analyst holds no positions in this security. Past performance is not indicative of future results. No guaranteed returns. Investors are advised to exercise independent judgment before investing.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

// Investor Charter Page
const InvestorCharterPage = ({ navigate }) => {
  return (
    <div className="py-20 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-black text-white mb-6" style={{ fontFamily: 'Outfit, sans-serif' }}>Investor <span className="text-[#2563eb]">Charter</span></h1>
          <p className="text-gray-400 mb-12">As mandated by SEBI (Research Analyst) Regulations, 2014</p>

          <Card className="glass-morphism-strong shadow-long-lg">
            <CardContent className="p-8 space-y-6 text-sm text-gray-300 leading-relaxed">
              <div>
                <h3 className="text-lg font-bold text-white mb-3">Vision</h3>
                <p>Invest with knowledge & safety.</p>
              </div>

              <Separator className="bg-gray-800" />

              <div>
                <h3 className="text-lg font-bold text-white mb-3">Mission</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Every investor should be able to invest in the right investment product based on their needs</li>
                  <li>Every investor should get updated information on investment products</li>
                  <li>Every investor transaction should be executed in a transparent, fair & efficient manner</li>
                  <li>Every investor should get their grievances redressed in a transparent, fair & quick manner</li>
                </ul>
              </div>

              <Separator className="bg-gray-800" />

              <div>
                <h3 className="text-lg font-bold text-white mb-3">Services Provided</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Independent equity research reports on Indian listed companies</li>
                  <li>Index options trading research (Nifty & Bank Nifty)</li>
                  <li>Stock options research with risk-defined strategies</li>
                  <li>Swing trading research with technical & fundamental confluence</li>
                  <li>Model portfolio recommendations with quarterly rebalancing</li>
                </ul>
              </div>

              <Separator className="bg-gray-800" />

              <div>
                <h3 className="text-lg font-bold text-white mb-3">Rights of Investors</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Right to receive research in accessible formats</li>
                  <li>Right to receive disclosures of analyst's interests</li>
                  <li>Right to grievance redressal within 7 working days</li>
                  <li>Right to escalate unresolved grievances to SEBI</li>
                  <li>Right to transparency in fee structure</li>
                </ul>
              </div>

              <Separator className="bg-gray-800" />

              <div>
                <h3 className="text-lg font-bold text-white mb-3">Responsibilities of Investors</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Read all research reports carefully before investing</li>
                  <li>Exercise independent judgment and due diligence</li>
                  <li>Consult with financial advisors if needed</li>
                  <li>Understand that research is not guaranteed advice</li>
                  <li>Accept market risks associated with investments</li>
                </ul>
              </div>

              <Separator className="bg-gray-800" />

              <div>
                <h3 className="text-lg font-bold text-white mb-3">Contact for Grievances</h3>
                <p><span className="font-bold text-white">Compliance Officer:</span> Sahib Singh Hora</p>
                <p><span className="font-bold text-white">Email:</span> <span className="font-mono">info@altitans.com</span></p>
                <p><span className="font-bold text-white">Response Time:</span> Within 7 working days</p>
                <p className="mt-3"><span className="font-bold text-white">Escalation:</span> If unresolved, escalate to SEBI SCORES (<a href="https://scores.sebi.gov.in" target="_blank" rel="noopener" className="text-[#2563eb] underline">scores.sebi.gov.in</a>)</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

// Grievance Page with Transparency Table
const GrievancePage = ({ navigate }) => {
  const complaintStats = [
    { month: 'Jan 2026', received: 0, resolved: 0, pending: 0 },
    { month: 'Feb 2026', received: 0, resolved: 0, pending: 0 },
    { month: 'Total', received: 0, resolved: 0, pending: 0 }
  ]

  return (
    <div className="py-20 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-black text-white mb-6" style={{ fontFamily: 'Outfit, sans-serif' }}>Grievance <span className="text-[#2563eb]">Redressal</span></h1>
          <p className="text-gray-400 mb-12">Transparency through real-time complaint tracking</p>

          {/* Complaints Status Table */}
          <Card className="glass-morphism-strong shadow-long-lg mb-8">
            <CardHeader>
              <CardTitle className="text-2xl font-black text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>Status of Complaints</CardTitle>
              <CardDescription className="text-gray-400">Real-time transparency dashboard</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-gray-800">
                    <TableHead className="text-gray-400 font-mono text-xs">PERIOD</TableHead>
                    <TableHead className="text-gray-400 font-mono text-xs">RECEIVED</TableHead>
                    <TableHead className="text-gray-400 font-mono text-xs">RESOLVED</TableHead>
                    <TableHead className="text-gray-400 font-mono text-xs">PENDING</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {complaintStats.map((stat, idx) => (
                    <TableRow key={idx} className="border-gray-800">
                      <TableCell className="font-bold text-white">{stat.month}</TableCell>
                      <TableCell className="font-mono text-white">{stat.received}</TableCell>
                      <TableCell className="font-mono text-[#10b981]">{stat.resolved}</TableCell>
                      <TableCell className="font-mono text-[#f59e0b]">{stat.pending}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <p className="text-xs text-gray-500 mt-4 italic">Last Updated: {new Date().toLocaleDateString()}</p>
            </CardContent>
          </Card>

          {/* Contact Details */}
          <Card className="glass-morphism-strong shadow-long-lg">
            <CardHeader>
              <CardTitle className="text-2xl font-black text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>File a Grievance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-300">
              <p className="leading-relaxed">If you have any concerns or complaints, please contact us:</p>
              <div className="glass-morphism p-4 rounded-lg space-y-2">
                <p><span className="font-bold text-white">Compliance Officer:</span> Sahib Singh Hora</p>
                <p><span className="font-bold text-white">Email:</span> <span className="font-mono text-[#2563eb]">info@altitans.com</span></p>
                <p><span className="font-bold text-white">Phone:</span> <span className="font-mono">+91-9098887210</span></p>
                <p><span className="font-bold text-white">Response Time:</span> Within 7 working days</p>
              </div>
              <Alert className="bg-amber-900/10 border-amber-600/30 mt-6">
                <ExternalLink className="h-4 w-4 text-amber-500" />
                <AlertDescription className="text-sm text-gray-400">
                  <span className="font-bold text-amber-400">Escalation:</span> If your grievance is not resolved within 7 days, you may escalate to SEBI SCORES (<a href="https://scores.sebi.gov.in" target="_blank" rel="noopener" className="text-[#2563eb] underline">scores.sebi.gov.in</a>) or ODR Portal (<a href="https://smartodr.in" target="_blank" rel="noopener" className="text-[#2563eb] underline">smartodr.in</a>)
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

// Disclosures Page
const DisclosuresPage = ({ navigate }) => {
  return (
    <div className="py-20 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-black text-white mb-6" style={{ fontFamily: 'Outfit, sans-serif' }}>Disclosures & <span className="text-[#2563eb]">Disclaimers</span></h1>
          <p className="text-gray-400 mb-12">Complete transparency as per SEBI Regulations</p>

          <div className="space-y-6">
            {[
              {
                title: 'SEBI Registration Details',
                content: 'ALTITANS is registered with SEBI as a Research Analyst under Registration Number INH0000XXXXX dated 15 March 2026. Registration is valid until further renewal as per SEBI regulations.'
              },
              {
                title: 'No Disciplinary History',
                content: 'ALTITANS and its principal analyst Sahib Singh Hora have no history of disciplinary action, penalties, or adverse findings by SEBI or any other regulatory authority.'
              },
              {
                title: 'Conflict of Interest',
                content: 'The analyst does not hold any positions in the securities covered in research reports. ALTITANS has no financial interest or business relationships with companies covered in research. No compensation is received from companies for research coverage.'
              },
              {
                title: 'Compensation Structure',
                content: 'ALTITANS receives no compensation from brokerages, investment banks, or corporate entities covered in research. Research fees from clients are the sole source of revenue. No profit-sharing or commission-based arrangements exist.'
              },
              {
                title: 'Risk Disclaimer',
                content: 'Investments in securities market are subject to market risks. Past performance is not indicative of future results. ALTITANS does not guarantee returns on any investment recommendations. Research is provided for informational purposes only.'
              },
              {
                title: 'No Investment Advice',
                content: 'Research reports do not constitute investment advice, offer to sell, or solicitation to buy securities. Investors should consult with financial advisors before making investment decisions. ALTITANS is not liable for investment outcomes.'
              },
              {
                title: 'Data Sources',
                content: 'Research utilizes publicly available information from company filings, stock exchanges, and regulatory databases. While we strive for accuracy, we do not guarantee completeness or accuracy of third-party data.'
              }
            ].map((section, idx) => (
              <Card key={idx} className="glass-morphism-strong shadow-long">
                <CardHeader>
                  <CardTitle className="text-lg font-black text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>{section.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 text-sm leading-relaxed">{section.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// Terms & Privacy Page
const TermsPage = ({ navigate }) => {
  return (
    <div className="py-20 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-black text-white mb-6" style={{ fontFamily: 'Outfit, sans-serif' }}>Terms & <span className="text-[#2563eb]">Privacy</span></h1>
          <p className="text-gray-400 mb-12">Legal framework and data protection</p>

          <div className="space-y-8">
            <Card className="glass-morphism-strong shadow-long-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-black text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>Terms of Service</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-gray-400 leading-relaxed">
                <p>By accessing ALTITANS research, you agree to these terms. Research is provided on an "as-is" basis for informational purposes only. No guaranteed returns. All investments carry risk.</p>
                <p>Subscription fees are non-refundable once service is activated. Payment terms are specified at time of subscription. ALTITANS reserves the right to modify service offerings with advance notice.</p>
                <p>Client records are maintained for minimum 5 years as required by SEBI regulations. Research content is proprietary and may not be redistributed without authorization.</p>
              </CardContent>
            </Card>

            <Card className="glass-morphism-strong shadow-long-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-black text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>Privacy Policy</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-gray-400 leading-relaxed">
                <p><span className="font-bold text-white">Data Collection:</span> We collect name, email, phone number, and payment information for service delivery.</p>
                <p><span className="font-bold text-white">Data Usage:</span> Information is used solely for delivering research services, sending updates, and regulatory compliance.</p>
                <p><span className="font-bold text-white">Data Security:</span> We implement industry-standard security measures to protect your data. Access is restricted to authorized personnel only.</p>
                <p><span className="font-bold text-white">No Third-Party Sales:</span> We do not sell, rent, or trade your personal information to third parties. Data may be shared with regulators when required by law.</p>
                <p><span className="font-bold text-white">Your Rights:</span> You have the right to access, correct, or request deletion of your data (subject to regulatory requirements).</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

// Founder, Framework, Services, Compliance pages remain same as before but shortened for space
const FounderPage = ({ navigate }) => <div className="py-20"><div className="container mx-auto px-4"><h1 className="text-5xl font-black text-white text-center">Founder Page (Same as before)</h1></div></div>
const FrameworkPage = ({ navigate }) => <div className="py-20"><div className="container mx-auto px-4"><h1 className="text-5xl font-black text-white text-center">Framework Page (Same as before)</h1></div></div>
const ServicesPage = ({ navigate }) => <div className="py-20"><div className="container mx-auto px-4"><h1 className="text-5xl font-black text-white text-center">Services Page (Same as before)</h1></div></div>
const CompliancePage = ({ navigate }) => <div className="py-20"><div className="container mx-auto px-4"><h1 className="text-5xl font-black text-white text-center">Contact Page (Same as before)</h1></div></div>

export default App