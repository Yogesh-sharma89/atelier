'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { business } from '@/data/business'

export function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (pathname !== '/') { setScrolled(true); setOpen(false); return }
    const update = () => setScrolled(window.scrollY > 48)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [pathname])
  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      menuButtonRef.current?.focus()
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open])
  const links = [['Properties', '/properties'], ['About', '/about'], ['Services', '/services'], ['Our approach', '/#approach'], ['Contact', '/contact']]
  return <header className={`site-header ${pathname === '/' ? 'site-header--home' : ''} ${pathname === '/' && !scrolled ? 'site-header--hero' : ''}`}>
    <Link className="wordmark" href="/" aria-label={`${business.name} home`}><span className="mark">{business.logo.monogram}</span><span>{business.logo.name} <i>{business.logo.descriptor}</i></span></Link>
    <nav className="desktop-nav" aria-label="Main navigation">{links.map(([label, href]) => <Link key={label} href={href} aria-current={pathname === href ? 'page' : undefined}>{label}</Link>)}</nav>
    <Link href="/contact" className="nav-cta">Enquire <ArrowUpRight size={15}/></Link>
    <button ref={menuButtonRef} className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-controls="mobile-navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X aria-hidden="true"/> : <Menu aria-hidden="true"/>}</button>
    <nav id="mobile-navigation" hidden={!open} className="mobile-menu" aria-label="Mobile navigation">{links.map(([label, href], i) => <Link onClick={() => setOpen(false)} key={label} href={href} aria-current={pathname === href ? 'page' : undefined}><span>0{i + 1}</span>{label}<ArrowUpRight size={18} aria-hidden="true"/></Link>)}<p>{business.city} · By appointment</p></nav>
  </header>
}

export function Footer() {
  return <footer className="footer"><div className="footer-top"><div><Link href="/" className="wordmark footer-mark" aria-label={`${business.name} home`}><span className="mark">{business.logo.monogram}</span><span>{business.logo.name} <i>{business.logo.descriptor}</i></span></Link><p className="footer-intro">A more considered way to find your place in {business.locality}.</p></div><div className="footer-links"><span className="eyebrow">EXPLORE</span><Link href="/properties">Properties</Link><Link href="/services">Services</Link><Link href="/about">About us</Link><Link href="/#approach">Our approach</Link><Link href="/contact">Get in touch</Link></div><div className="footer-links"><span className="eyebrow">VISIT US</span><p>{business.address}</p><a href={`tel:${business.phone}`}>{business.displayPhone}</a><a target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address)}`}>Get directions <ArrowUpRight size={14}/></a><span className="eyebrow footer-service-title">SERVICE AREAS</span><p>{business.serviceAreas.map(area=>area.name).join(' · ')}</p></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {business.name}. All rights reserved.</span><span>Illustrative listings · Availability subject to confirmation</span><Link href="/contact">A thoughtful beginning <ArrowUpRight size={13}/></Link></div></footer>
}

export function MobileActions() { return <div className="mobile-actions"><a href={`tel:${business.phone}`}>Call</a><a href={`https://wa.me/${business.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address)}`} target="_blank" rel="noreferrer">Directions</a></div> }
