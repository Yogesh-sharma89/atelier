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
    const timeout = window.setTimeout(() => setVisible(false), 760)
    return () => window.clearTimeout(timeout)
  }, [])

  if (!visible) return null

  return (
    <div className="intro-loader" role="status" aria-label={`${business.name} loading`}>
      <span className="intro-loader-mark">{business.logo.monogram}</span>
      <span className="intro-loader-wordmark">{business.logo.name} <i>{business.logo.descriptor}</i></span>
      <span className="intro-loader-rule" aria-hidden="true" />
      <button type="button" onClick={() => setVisible(false)}>Skip introduction</button>
    </div>
  )
}
