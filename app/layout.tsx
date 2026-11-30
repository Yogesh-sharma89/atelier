import type { Metadata, Viewport } from 'next'
import { Header, Footer, MobileActions } from '@/components/site-shell'
import { business } from '@/data/business'
import { IntroLoader } from '@/components/intro-loader'
import { ScrollReveal } from '@/components/scroll-reveal'
import './globals.css'

import { siteUrl } from '@/data/site-url'
const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: business.name,
  description: business.description,
  url: siteUrl.toString(),
  telephone: business.displayPhone,
  address: { '@type': 'PostalAddress', ...business.structuredAddress },
  areaServed: business.serviceAreas.map((area) => ({ '@type': 'Place', name: area.name })),
}
const businessSchemaJson = JSON.stringify(businessSchema).replace(/</g, '\\u003c')

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: `${business.name} | Property Advisory in ${business.locality}, ${business.region}`,
    template: `%s | ${business.name}`,
  },
  description: `${business.description} Explore homes, plots and commercial properties across ${business.locality}, Haryana.`,
  applicationName: business.name,
  keywords: ['properties in Palwal', 'Palwal real estate', 'homes in Palwal', 'commercial property Palwal', 'Atelier Estates'],
  robots: { index: true, follow: true },
  alternates: { canonical: '/' },
  icons: {
    icon: [{ url: '/atelier-estates-mark.svg', type: 'image/svg+xml' }],
    shortcut: [{ url: '/atelier-estates-mark.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: business.name,
    title: `${business.name} | Property Advisory in ${business.locality}, Haryana`,
    description: `${business.description} Discover considered residential and commercial properties in ${business.locality}.`,
    url: siteUrl.toString(),
    images: [{ url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&h=630&q=85', width: 1200, height: 630, alt: `Homes and property advisory by ${business.name} in ${business.locality}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${business.name} | Property Advisory in ${business.locality}`,
    description: `${business.description} Explore property in ${business.locality}, Haryana.`,
    images: [{ url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&h=630&q=85', alt: `${business.name} property advisory in ${business.locality}` }],
  },
}
export const viewport:Viewport={width:'device-width',initialScale:1,themeColor:'#f4f0e8',colorScheme:'light'}
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en-IN" data-scroll-behavior="smooth"><body className="antialiased" style={{'--brass':business.accent} as React.CSSProperties}><ScrollReveal/><IntroLoader/><Header/>{children}<Footer/><MobileActions/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:businessSchemaJson}}/></body></html>}
