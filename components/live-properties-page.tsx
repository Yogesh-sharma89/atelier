'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, SlidersHorizontal, X } from 'lucide-react'
import { business } from '@/data/business'
import { FeaturedListingCard } from '@/components/featured-listing-card'
import { useFeaturedListings } from '@/components/use-featured-listings'

type InitialFilters = { intent?: string; type?: string; locality?: string; maxPrice?: string }

export default function LivePropertiesPage({ initialFilters = {} }: { initialFilters?: InitialFilters }) {
  const { data, error, isLoading } = useFeaturedListings()
  const listings = data?.listings ?? []
  const [intent, setIntent] = useState(initialFilters.intent || 'All')
  const [type, setType] = useState(initialFilters.type || '')
  const [locality, setLocality] = useState(initialFilters.locality || '')
  const [bedrooms, setBedrooms] = useState('')
  const [maxPrice, setMaxPrice] = useState(initialFilters.maxPrice || '')
  const [sort, setSort] = useState('recommended')
  const [query, setQuery] = useState('')
  const types = [...new Set(listings.map((listing) => listing.type))].sort()
  const locations = [...new Set(listings.map((listing) => listing.locality))].sort()
  const filtered = useMemo(() => listings
    .filter((listing) => (intent === 'All' || listing.intent === intent)
      && (!type || listing.type === type)
      && (!locality || listing.locality === locality)
      && (!bedrooms || (listing.beds ?? 0) >= Number(bedrooms))
      && (!maxPrice || (listing.price !== null && listing.price <= Number(maxPrice)))
      && (!query || `${listing.name} ${listing.locality} ${listing.type}`.toLowerCase().includes(query.toLowerCase())))
    .sort((a, b) => sort === 'low' ? (a.price ?? Infinity) - (b.price ?? Infinity) : sort === 'high' ? (b.price ?? -Infinity) - (a.price ?? -Infinity) : 0),
  [listings, intent, type, locality, bedrooms, maxPrice, query, sort])
  const clear = () => { setIntent('All'); setType(''); setLocality(''); setBedrooms(''); setMaxPrice(''); setSort('recommended'); setQuery('') }

  return <main className="listing-page">
    <div className="listing-hero"><div className="eyebrow">FEATURED INVENTORY · {business.name.toUpperCase()}</div><h1>Find your<br/><em>kind of place.</em></h1><p>Explore current featured listings from IDX Broker. Listing details and availability are provided by the listing agent.</p><div className="listing-breadcrumb"><Link href="/">Home</Link><span>/</span> Properties</div></div>
    <div className="listing-body">
      <aside className="filters" aria-label="Refine property search">
        <div className="filter-title"><SlidersHorizontal size={16}/> Refine your search</div>
        <div className="filter-group"><span>Looking to</span><div className="filter-pills">{['All', 'Buy', 'Rent'].map((value) => <button type="button" key={value} className={intent === value ? 'selected' : ''} aria-pressed={intent === value} onClick={() => setIntent(value)}>{value}</button>)}</div></div>
        <label className="filter-group"><span>Property type</span><select value={type} onChange={(event) => setType(event.target.value)}><option value="">All property types</option>{types.map((value) => <option key={value}>{value}</option>)}</select></label>
        <label className="filter-group"><span>Location</span><select value={locality} onChange={(event) => setLocality(event.target.value)}><option value="">All locations</option>{locations.map((value) => <option key={value}>{value}</option>)}</select></label>
        <label className="filter-group"><span>Minimum bedrooms</span><select value={bedrooms} onChange={(event) => setBedrooms(event.target.value)}><option value="">Any</option>{[1, 2, 3, 4, 5].map((value) => <option key={value} value={value}>{value}+ bedrooms</option>)}</select></label>
        <label className="filter-group"><span>Maximum price (USD)</span><input type="number" min="0" inputMode="numeric" value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)} placeholder="Any price"/></label>
        <button type="button" className="clear-filters" onClick={clear}><X size={14}/> Clear all filters</button>
      </aside>
      <section className="results" aria-live="polite">
        <div className="results-top"><div><span className="eyebrow">IDX BROKER · FEATURED LISTINGS</span><h2>{isLoading ? 'Loading featured properties…' : error ? 'Inventory unavailable' : `${filtered.length} ${filtered.length === 1 ? 'property' : 'properties'} to explore`}</h2></div><div className="results-controls"><label className="catalog-search"><span className="sr-only">Search properties</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by property or area"/></label><label className="sort-select">Sort by <select value={sort} onChange={(event) => setSort(event.target.value)}><option value="recommended">Recommended</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label></div></div>
        {isLoading ? <p className="inventory-message" role="status">Connecting to IDX Broker…</p> : error ? <div className="inventory-message" role="alert"><span className="eyebrow">LIVE INVENTORY</span><p>{error.message}</p></div> : filtered.length ? <div className="results-grid">{filtered.map((listing, index) => <FeaturedListingCard key={listing.id} listing={listing} index={index} priority={index === 0}/>)}</div> : <div className="no-results"><span className="eyebrow">{listings.length ? 'NO MATCHES JUST YET' : 'NO FEATURED LISTINGS'}</span><h3>{listings.length ? 'Let us find the right fit.' : 'Featured inventory will appear here.'}</h3><p>{listings.length ? 'Try broadening your search, or tell us what you have in mind.' : data?.message || 'No featured listings were returned by the IDX Broker account.'}</p><div className="no-results-actions"><Link className="button button-dark" href="/contact">Ask {business.name} <ArrowUpRight size={15}/></Link>{listings.length > 0 && <button type="button" className="button button-outline" onClick={clear}>Clear filters <X size={15}/></button>}</div></div>}
        <p className="inventory-disclaimer">Listings are supplied by IDX Broker. Confirm current availability, specifications, and terms with the listing agent.</p>
      </section>
    </div>
  </main>
}
