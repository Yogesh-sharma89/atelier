'use client'

import { useEffect } from 'react'

const revealSelector = 'main section:not(.hero), main .section-pad, main .service-list, main .detail-columns, main .contact-form-wrap, main .simple-grid, main .listing-body'

export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return

    const observed = new WeakSet<Element>()
    const intersectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.setAttribute('data-visible', 'true')
        intersectionObserver.unobserve(entry.target)
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' })

    const observe = (root: ParentNode) => {
      root.querySelectorAll(revealSelector).forEach((element) => {
        if (observed.has(element)) return
        observed.add(element)
        element.setAttribute('data-reveal', '')
        intersectionObserver.observe(element)
      })
    }

    observe(document)
    document.documentElement.classList.add('motion-ready')
    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach((node) => {
        if (node instanceof Element) {
          if (node.matches(revealSelector)) observe(node.parentNode ?? node)
          else observe(node)
        }
      }))
    })
    mutationObserver.observe(document.body, { childList: true, subtree: true })

    return () => {
      mutationObserver.disconnect()
      intersectionObserver.disconnect()
      document.documentElement.classList.remove('motion-ready')
    }
  }, [])

  return null
}
