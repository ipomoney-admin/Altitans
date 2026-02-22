import './globals.css'

export const metadata = {
  title: 'ALTITANS - The High-Performance Research Terminal',
  description: 'Institutional Obsidian. SEBI Registered Research Analyst (INH0000XXXXX) by Sahib Singh Hora. Philosophy of Capital meets Terminal Intelligence.',
  keywords: 'SEBI Research Analyst, Research Terminal, Options Trading, Risk Framework, Sahib Singh Hora, ALTITANS, Capital Philosophy',
  author: 'Sahib Singh Hora',
  openGraph: {
    title: 'ALTITANS - Research Terminal',
    description: 'Yehi hai jo mujhe chahiye. Institutional-grade intelligence terminal.',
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
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
