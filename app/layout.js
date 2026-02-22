import './globals.css'

export const metadata = {
  title: 'ALTITANS - Institutional Financial Intelligence Terminal',
  description: 'Retail Was Never Meant To Be Blind. SEBI Registered Research Analyst providing institutional-grade financial intelligence. Precision in Motion. Engineered Alpha.',
  keywords: 'SEBI Research Analyst, Institutional Intelligence, Options Trading, Financial Terminal, Risk Framework, Sahib Singh Hora, ALTITANS',
  author: 'Sahib Singh Hora',
  openGraph: {
    title: 'ALTITANS - Institutional Intelligence Terminal',
    description: 'Retail Was Never Meant To Be Blind. Precision in Motion. Engineered Alpha.',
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
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{__html:'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);'}} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://altitans.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased" style={{ fontFamily: 'Inter, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}