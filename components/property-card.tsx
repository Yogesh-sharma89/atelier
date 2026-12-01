import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, BedDouble, Maximize2 } from 'lucide-react'
import type { Property } from '@/data/properties'

export function PropertyCard({ property, index = 0, isPriority = false }: { property: Property; index?: number; isPriority?: boolean }) {
  return <article className={`property-card card-${index % 3}`}><Link href={`/properties/${property.slug}`} className="property-image-link" aria-label={`View ${property.name}`}><Image src={property.image} alt={`${property.name}, ${property.locality} — illustrative property`} width={900} height={600} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" preload={isPriority} loading={isPriority ? 'eager' : 'lazy'} fetchPriority={isPriority ? 'high' : undefined}/><span className="demo-tag">Illustrative listing</span><span className="image-arrow"><ArrowUpRight size={18}/></span></Link><div className="property-info"><div className="property-meta"><span>{property.type}</span><span>{property.locality}</span></div><div className="property-title-row"><h3><Link href={`/properties/${property.slug}`}>{property.name}</Link></h3><span className="price">{property.priceLabel}</span></div><div className="property-details"><span><Maximize2 size={14}/>{property.area}</span>{property.beds && <span><BedDouble size={14}/>{property.beds} bed · {property.baths} bath</span>}<Link href={`/properties/${property.slug}`} aria-label={`View details for ${property.name}`}>Discover <ArrowUpRight size={13}/></Link></div></div></article>
}
