import './globals.css'

export const metadata = {
  title: 'ALTITANS - The High-Performance Research Terminal',
  description: 'SEBI Registered Research Analyst (INH0000XXXXX). Institutional-grade research by Sahib Singh Hora. Engineered Alpha through Precision Analytics.',
  keywords: 'SEBI Research Analyst, Research Terminal, Options Trading, Risk Framework, Sahib Singh Hora, ALTITANS, Institutional Research',
  author: 'Sahib Singh Hora',
  openGraph: {
    title: 'ALTITANS - Research Terminal',
    description: 'Institutional-grade intelligence terminal. SEBI Registered Research Analyst.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'ALTITANS'
  },
  robots: {
    index: true,
    follow: true
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://altitans.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Geist+Mono:wght@400;500;600;700&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className="min-h-screen bg-[#0B0E11] scrollbar-terminal">
        {children}
      </body>
    </html>
  )
}
