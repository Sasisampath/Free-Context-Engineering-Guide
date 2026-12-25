'use client';
import {useState} from 'react';
import {navigation,registrationUrl} from '@/data/content';
export function Header(){
  const [open,setOpen]=useState(false);
  return <><a href="#main" className="skip-link">Skip to content</a><header className="site-header"><div className="nav-inner"><a className="brand" href="#top" aria-label="JazzHQ Episode 04 home"><img src="/assets/jazzhq.svg" width={145} height={24} alt="JazzHQ"/></a><nav className="desktop-nav" aria-label="Main navigation">{navigation.map(n=><a key={n.href} href={n.href}>{n.label}</a>)}</nav><div className="nav-actions"><a className="button button-dark join" href={registrationUrl} target="_blank" rel="noopener noreferrer">Join JazzClub <span aria-hidden="true">↗</span></a><button type="button" className="mobile-menu" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} aria-controls="mobile-nav" onClick={()=>setOpen(v=>!v)}>{open?'✕':'☰'}</button></div></div>{open&&<nav className="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">{navigation.map(n=><a key={n.href} href={n.href} onClick={()=>setOpen(false)}>{n.label}<span aria-hidden="true">↗</span></a>)}</nav>}</header></>
}
