import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET() {
  const accessKey = process.env.IDX_BROKER_API_KEY
  if (!accessKey) {
    return NextResponse.json(
      { listings: [], message: 'IDX Broker is not connected yet. Add IDX_BROKER_API_KEY in the project environment to load featured listings.' },
      { status: 503, headers: { 'Cache-Control': 'private, no-store' } },
    )
  }

  try {
    const response = await fetch('https://api.idxbroker.com/clients/featured', {
      headers: {
        accesskey: accessKey,
        apiversion: '1.7.0',
        outputtype: 'json',
        accept: 'application/json',
      },
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    })

    if (!response.ok) {
      return NextResponse.json(
        { listings: [], message: 'IDX Broker could not return featured listings. Check the API key and account access.' },
        { status: response.status === 401 || response.status === 403 ? 502 : 503, headers: { 'Cache-Control': 'private, no-store' } },
      )
    }

    const payload: unknown = await response.json()
    return NextResponse.json({ listings: normalizeListings(payload) }, { headers: { 'Cache-Control': 'private, no-store' } })
  } catch {
    return NextResponse.json(
      { listings: [], message: 'Featured listings are temporarily unavailable. Please try again shortly.' },
      { status: 503, headers: { 'Cache-Control': 'private, no-store' } },
    )
  }
}

function normalizeListings(payload: unknown) {
  const wrapper = payload && typeof payload === 'object' && !Array.isArray(payload) ? payload as Record<string, unknown> : null
  const source = wrapper?.listings ?? wrapper?.data ?? payload
  const records = Array.isArray(source)
    ? source
    : source && typeof source === 'object'
      ? Object.values(source as Record<string, unknown>)
      : []

  return records.flatMap((value, index) => {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return []
    const item = value as Record<string, unknown>
    const read = (...keys: string[]) => {
      for (const key of keys) {
        const candidate = item[key]
        if (typeof candidate === 'string' || typeof candidate === 'number') {
          const result = String(candidate).trim()
          if (result) return result
        }
      }
      return ''
    }

    const id = read('listingID', 'listingId', 'mlsID', 'mlsId', 'id') || `featured-${index}`
    const address = read('address', 'streetAddress', 'listingAddress')
    const city = read('cityName', 'city', 'locality')
    const region = read('state', 'stateOrProvince', 'province')
    const postalCode = read('zipcode', 'zipCode', 'postalCode')
    const locality = [city, region, postalCode].filter(Boolean).join(', ') || address || 'Location not provided'
    const priceRaw = read('listingPrice', 'price', 'listPrice')
    const numericPrice = priceRaw ? Number(priceRaw.replace(/[^\d.]/g, '')) : Number.NaN
    const priceLabel = priceRaw
      ? /[$₹€£]/.test(priceRaw) ? priceRaw : Number.isFinite(numericPrice) ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(numericPrice) : priceRaw
      : 'Price on request'
    const photo = read('image', 'imageURL', 'imageUrl', 'largeImage', 'smallImage', 'thumbnail')
    const rawUrl = read('detailURL', 'detailUrl', 'listingURL', 'listingUrl', 'url')
    let detailUrl: string | null = null
    try {
      const parsed = new URL(rawUrl)
      if (parsed.protocol === 'https:') detailUrl = parsed.toString()
    } catch {
      detailUrl = null
    }

    return [{
      id,
      name: address || read('listingTitle', 'title', 'propertyName') || 'Featured property',
      locality,
      type: read('propertyType', 'propertyTypeName', 'type') || 'Property',
      intent: /rent|lease/i.test(read('listingType', 'status', 'propertyType')) ? 'Rent' : 'Buy',
      price: Number.isFinite(numericPrice) ? numericPrice : null,
      priceLabel,
      area: read('sqFt', 'sqft', 'squareFeet', 'livingArea') || 'Details available from listing agent',
      beds: optionalNumber(read('bedrooms', 'beds', 'bedroomCount')),
      baths: optionalNumber(read('totalBaths', 'bathrooms', 'baths')),
      image: photo.startsWith('https://') ? photo : null,
      detailUrl,
    }]
  })
}

function optionalNumber(value: string) {
  const parsed = Number(value)
  return value && Number.isFinite(parsed) ? parsed : undefined
}
