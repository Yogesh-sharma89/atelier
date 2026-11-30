import HomePage from '@/components/home-page'
import { business } from '@/data/business'
export const metadata={title:`Property Advisory in ${business.city}`,description:`Explore illustrative residential and commercial properties in ${business.city} with ${business.name}. Search by intent, property type, area, and budget.`,openGraph:{title:`${business.name} | Thoughtful Property Advisory`,description:business.description,images:['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85']},twitter:{card:'summary_large_image' as const,title:`${business.name} | Palwal`,description:business.description}}
export default function Page(){return <HomePage/>}
