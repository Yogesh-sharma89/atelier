import type { Metadata } from 'next'
import PropertiesPage from '@/components/properties-page'
import { business } from '@/data/business'

export const metadata:Metadata={title:`Properties in ${business.city}`,description:`Explore illustrative residential and commercial properties in ${business.city}. Filter by type, neighbourhood and budget with ${business.name}.`,alternates:{canonical:'/properties'},robots:{index:false,follow:true},openGraph:{title:`Properties in ${business.city} | ${business.name}`,description:`A considered selection of illustrative properties in and around ${business.city}.`},twitter:{card:'summary_large_image',title:`Properties in ${business.city} | ${business.name}`,description:`Explore illustrative listings in ${business.city}.`}}
type SearchParams={intent?:string;type?:string;locality?:string;maxPrice?:string}
export default async function Page({searchParams}:{searchParams:Promise<SearchParams>}){const initialFilters=await searchParams;return <PropertiesPage initialFilters={initialFilters}/>}
