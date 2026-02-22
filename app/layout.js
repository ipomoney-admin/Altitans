import './globals.css'

export const metadata = {
  title: 'ALTITANS - SEBI Registered Research Analyst',
  description: 'Independent equity, options and thematic research by Sahib Singh Hora. SEBI Registered Research Analyst (INH0000XXXXX) providing disciplined investment analysis.',
  keywords: 'SEBI Research Analyst, Equity Research, Options Research, Stock Market Analysis, Investment Research, ALTITANS, Sahib Singh Hora',
  author: 'Sahib Singh Hora',
  openGraph: {
    title: 'ALTITANS - SEBI Registered Research Analyst',
    description: 'Independent equity, options and thematic research built on structured risk framework',
    type: 'website',
    locale: 'en_IN',
    siteName: 'ALTITANS'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ALTITANS - SEBI Registered Research Analyst',
    description: 'Independent equity, options and thematic research'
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
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}