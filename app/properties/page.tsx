import type { Metadata } from 'next'
import PropertiesPage from '@/components/properties-page'
import { business } from '@/data/business'

export const metadata: Metadata = {
  title: `Properties in ${business.locality}, ${business.region}`,
  description: `Explore homes, plots and commercial properties in ${business.locality}, Haryana. Filter illustrative listings by property type, neighbourhood and budget with ${business.name}.`,
  alternates: { canonical: '/properties' },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    title: `Properties in ${business.locality}, Haryana | ${business.name}`,
    description: `Browse homes, plots and commercial property across ${business.locality}. Refine by type, neighbourhood and budget.`,
    url: '/properties',
    images: [{ url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&h=630&q=85', width: 1200, height: 630, alt: `Properties in ${business.locality}, Haryana` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Properties in ${business.locality} | ${business.name}`,
    description: `Explore homes, plots and commercial properties in ${business.locality}, Haryana.`,
    images: ['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&h=630&q=85'],
  },
}
type SearchParams={intent?:string;type?:string;locality?:string;maxPrice?:string}
export default async function Page({searchParams}:{searchParams:Promise<SearchParams>}){const initialFilters=await searchParams;return <PropertiesPage initialFilters={initialFilters}/>}
