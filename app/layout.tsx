import type { Metadata, Viewport } from 'next'
import { Header, Footer, MobileActions } from '@/components/site-shell'
import { business } from '@/data/business'
import { IntroLoader } from '@/components/intro-loader'
import { ScrollReveal } from '@/components/scroll-reveal'
import './globals.css'

const siteHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || 'atelier-estates.example'
const siteUrl = new URL(siteHost.startsWith('http') ? siteHost : `https://${siteHost}`)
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

export const metadata:Metadata={metadataBase:siteUrl,title:{default:`${business.name} | Property Advisory in ${business.city}`,template:`%s | ${business.name}`},description:business.description,robots:{index:false,follow:false},alternates:{canonical:'/'},openGraph:{type:'website',locale:'en_IN',siteName:business.name,title:`${business.name} | Property Advisory in ${business.city}`,description:business.description,url:siteUrl.toString(),images:[{url:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&h=630&q=85',width:1200,height:630,alt:`${business.name} property advisory in ${business.city}`}]},twitter:{card:'summary_large_image',title:business.name,description:business.description,images:['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&h=630&q=85']}}
export const viewport:Viewport={width:'device-width',initialScale:1,themeColor:'#f4f0e8',colorScheme:'light'}
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en-IN" data-scroll-behavior="smooth"><body className="antialiased" style={{'--brass':business.accent} as React.CSSProperties}><ScrollReveal/><IntroLoader/><Header/>{children}<Footer/><MobileActions/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:businessSchemaJson}}/></body></html>}
