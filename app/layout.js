import './globals.css'

export const metadata = {
  title: 'ALTITANS - Precision in Motion. Engineered Alpha.',
  description: 'Institutional-grade research by Sahib Singh Hora. SEBI Registered Research Analyst (INH0000XXXXX). We don\'t predict the market; we calculate it.',
  keywords: 'SEBI Research Analyst, Options Trading, Index Options, Stock Market Research, Titan Framework, Sahib Singh Hora, ALTITANS, Engineered Alpha',
  author: 'Sahib Singh Hora',
  openGraph: {
    title: 'ALTITANS - Engineered Alpha',
    description: 'Precision in Motion. Institutional-grade research for elite investors.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'ALTITANS'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ALTITANS - Engineered Alpha',
    description: 'Precision in Motion. Institutional-grade research.'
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
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800;900&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased" style={{ fontFamily: 'Inter, sans-serif' }}>
        <style jsx global>{`
          h1, h2, h3, h4, h5, h6 {
            font-family: 'Outfit', sans-serif;
          }
        `}</style>
        {children}
      </body>
    </html>
  )
}
