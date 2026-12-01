import type { Metadata } from 'next'
import LivePropertiesPage from '@/components/live-properties-page'
import { business } from '@/data/business'

export const metadata: Metadata = {
  title: `Featured properties | ${business.name}`,
  description: `Explore featured property listings from IDX Broker with ${business.name}. Filter current inventory by property type, location and price.`,
  alternates: { canonical: '/properties' },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    title: `Featured properties | ${business.name}`,
    description: `Browse featured IDX Broker listings and refine by property type, location and price.`,
    url: '/properties',
    images: [{ url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&h=630&q=85', width: 1200, height: 630, alt: `Featured properties from IDX Broker for ${business.name}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Featured properties | ${business.name}`,
    description: `Explore featured property inventory from IDX Broker.`,
    images: ['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&h=630&q=85'],
  },
}
type SearchParams={intent?:string;type?:string;locality?:string;maxPrice?:string}
export default async function Page({searchParams}:{searchParams:Promise<SearchParams>}){const initialFilters=await searchParams;return <LivePropertiesPage initialFilters={initialFilters}/>}
