import type { Metadata } from 'next'
import { Suspense } from 'react'
import ContactPage from '@/components/contact-form'
import { business } from '@/data/business'

export const metadata:Metadata={title:'Contact',description:`Contact ${business.name} about property in ${business.city}. Call, WhatsApp, or start an enquiry.`,alternates:{canonical:'/contact'},robots:{index:false,follow:true},openGraph:{title:`Contact ${business.name}`,description:`Start a property conversation with ${business.name} in ${business.city}.`},twitter:{card:'summary_large_image',title:`Contact ${business.name}`,description:`Contact ${business.name} in ${business.city}.`}}
export default function Page(){return <Suspense fallback={<main className="contact-page"><p>Preparing your enquiry…</p></main>}><ContactPage/></Suspense>}
