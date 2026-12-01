'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, Images } from 'lucide-react'

type PropertyGalleryProps = { images: string[]; name: string }

export function PropertyGallery({ images, name }: PropertyGalleryProps) {
  const [active, setActive] = useState(0)
  const go = (direction: number) => setActive(current => (current + direction + images.length) % images.length)

  return (
    <section className="property-gallery" aria-label={`${name} photo gallery`} tabIndex={0} onKeyDown={event=>{if(event.key==='ArrowRight')go(1);if(event.key==='ArrowLeft')go(-1)}}>
      <div className="gallery-stage">
        <Image key={images[active]} src={images[active]} alt={`${name}, view ${active + 1} — illustrative listing`} width={1400} height={900} sizes="(max-width: 800px) 100vw, 75vw" preload={active === 0} loading={active === 0 ? 'eager' : 'lazy'} fetchPriority={active === 0 ? 'high' : undefined} />
        <div className="gallery-controls">
          <span aria-live="polite"><Images aria-hidden="true" /> {active + 1} / {images.length}</span>
          <div>
            <button type="button" onClick={() => go(-1)} aria-label="Show previous property photo"><ArrowLeft aria-hidden="true" /></button>
            <button type="button" onClick={() => go(1)} aria-label="Show next property photo"><ArrowRight aria-hidden="true" /></button>
          </div>
        </div>
      </div>
      <div className="gallery-thumbnails" role="group" aria-label="Choose a property photo">
        {images.map((src, index) => (
          <button type="button" key={src} onClick={() => setActive(index)} aria-label={`Show photo ${index + 1}`} aria-pressed={active === index}>
            <Image src={src} alt="" width={320} height={210} sizes="132px" loading="lazy" />
          </button>
        ))}
      </div>
    </section>
  )
}
