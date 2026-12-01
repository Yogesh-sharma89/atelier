'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { FeaturedListingCard } from '@/components/featured-listing-card'
import { useFeaturedListings } from '@/components/use-featured-listings'

export function FeaturedInventory() {
  const { data, error, isLoading } = useFeaturedListings()
  const listings = data?.listings ?? []

  return <section className="featured section-pad" id="properties">
    <div className="section-heading"><div><span className="eyebrow">IDX BROKER · FEATURED LISTINGS</span><h2>Spaces to explore.<br/><em>Possibilities to imagine.</em></h2></div><Link className="under-link" href="/properties">View all properties <ArrowUpRight size={15}/></Link></div>
    {isLoading ? <p className="inventory-message" role="status">Connecting to IDX Broker…</p> : error ? <p className="inventory-message" role="alert">{error.message}</p> : listings.length ? <div className="featured-grid">{listings.slice(0, 6).map((listing, index) => <FeaturedListingCard key={listing.id} listing={listing} index={index} priority={index === 0}/>)}</div> : <div className="inventory-message"><span className="eyebrow">LIVE INVENTORY</span><p>{data?.message || 'No featured listings are available from the connected IDX Broker account.'}</p></div>}
    <p className="inventory-disclaimer">Featured listings are provided by IDX Broker. Verify availability and details with the listing agent.</p>
  </section>
}
