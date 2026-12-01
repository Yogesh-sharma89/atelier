'use client'

import { useEffect, useState } from 'react'
import { business } from '@/data/business'

export function IntroLoader() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const key = 'atelier-intro-shown'
    if (sessionStorage.getItem(key)) return
    sessionStorage.setItem(key, '1')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setVisible(true)

  }, [])

  if (!visible) return null

  return (
    <div className="intro-loader" onAnimationEnd={(event) => {
      if (event.target === event.currentTarget && event.animationName === 'loader-out') setVisible(false)
    }}>
      <span className="intro-loader-mark" aria-hidden="true">{business.logo.monogram}</span>
      <span className="intro-loader-wordmark" aria-hidden="true">{business.logo.name} <i>{business.logo.descriptor}</i></span>
      <span className="intro-loader-rule" aria-hidden="true" />
      <button type="button" onClick={() => setVisible(false)}>Skip introduction</button>
    </div>
  )
}
