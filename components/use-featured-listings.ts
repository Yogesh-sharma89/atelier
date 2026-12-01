'use client'

import useSWR from 'swr'

export type FeaturedListing = {
  id: string
  name: string
  locality: string
  type: string
  intent: 'Buy' | 'Rent'
  price: number | null
  priceLabel: string
  area: string
  beds?: number
  baths?: number
  image: string | null
  detailUrl: string | null
}

type FeaturedResponse = { listings: FeaturedListing[]; message?: string }

async function fetchFeaturedListings(url: string): Promise<FeaturedResponse> {
  const response = await fetch(url)
  const body = await response.json() as FeaturedResponse
  if (!response.ok) throw new Error(body.message || 'Unable to load featured listings.')
  return body
}

export function useFeaturedListings() {
  return useSWR<FeaturedResponse>('/api/idx-broker/featured', fetchFeaturedListings, {
    revalidateOnFocus: false,
    dedupingInterval: 60_000,
    shouldRetryOnError: false,
  })
}
