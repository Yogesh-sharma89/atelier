import Image from 'next/image'
import { ArrowUpRight, BedDouble, Maximize2 } from 'lucide-react'
import type { FeaturedListing } from '@/components/use-featured-listings'

export function FeaturedListingCard({ listing, index = 0, priority = false }: { listing: FeaturedListing; index?: number; priority?: boolean }) {
  const content = <>
    <div className="property-image-link">
      {listing.image ? <Image src={listing.image} alt={`${listing.name}, ${listing.locality}`} width={900} height={600} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" unoptimized priority={priority} loading={priority ? 'eager' : 'lazy'} /> : <span className="listing-photo-missing">Photo unavailable</span>}
      <span className="live-tag">IDX Broker · Featured</span>
      <span className="image-arrow"><ArrowUpRight size={18}/></span>
    </div>
    <div className="property-info">
      <div className="property-meta"><span>{listing.type}</span><span>{listing.locality}</span></div>
      <div className="property-title-row"><h3>{listing.name}</h3><span className="price">{listing.priceLabel}</span></div>
      <div className="property-details">
        <span><Maximize2 size={14}/>{listing.area}</span>
        {listing.beds !== undefined && <span><BedDouble size={14}/>{listing.beds} bed{listing.baths !== undefined ? ` · ${listing.baths} bath` : ''}</span>}
        {listing.detailUrl ? <span className="listing-link-label">Listing details <ArrowUpRight size={13}/></span> : <span className="listing-link-label">Featured listing</span>}
      </div>
    </div>
  </>

  return <article className={`property-card card-${index % 3}`}>
    {listing.detailUrl ? <a className="live-listing-link" href={listing.detailUrl} target="_blank" rel="noopener noreferrer" aria-label={`View listing details for ${listing.name} on IDX Broker`}>{content}</a> : content}
  </article>
}
