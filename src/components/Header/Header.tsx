"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import type { MouseEvent } from 'react';
import { Image } from '@/components/StaticImage/StaticImage';
import { scheduleCooperationScroll } from '@/components/CooperationLink/CooperationLink';
import content from '@/content/balfor.json';
import approvedUi from '@/content/approved-ui.json';
import s from '@/components/SiteDesign/SiteDesign.module.css';
export function Header() {
  const pathname=usePathname();
  const details=useRef<HTMLDetailsElement>(null);
  useEffect(()=>{
    const close=(event:KeyboardEvent)=>{
      const menu=details.current;
      if(event.key==='Escape'&&menu?.open){
        menu.open=false;
        menu.querySelector('summary')?.focus();
      }
    };
    document.addEventListener('keydown',close);
    return ()=>document.removeEventListener('keydown',close);
  },[]);
  function closeMenu(){if(details.current)details.current.open=false;}
  function isActive(href:string){return href==='/'?pathname==='/':pathname.replace(/\/$/,'')===href.replace(/\/$/,'');}
  const formOnPage=['/','/about','/contract-production','/contacts'].includes(pathname.replace(/\/$/,'')||'/');
  const cooperationHref=formOnPage?'#cooperation':'/?cooperation=true';
  function openCooperation(event:MouseEvent<HTMLAnchorElement>){
    closeMenu();
    if(!formOnPage||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    scheduleCooperationScroll();
  }
  return <header className={s.header}><div className={[s.container,s.headerInner].join(' ')}>
    <Link className={s.logo} href="/" aria-label={content.labels.home} onClick={closeMenu}><Image src="/brand/logo_rus_s.png" width={992} height={142} alt="BALFOR" priority sizes="190px" /></Link>
    <nav className={s.desktopNav} aria-label={content.labels.pages}>{content.navigation.map(item=><Link key={item.href} href={item.href} className={[s.navLink,isActive(item.href)?s.navActive:''].join(' ')} aria-current={isActive(item.href)?'page':undefined}>{item.label}</Link>)}</nav>
    <Link href={cooperationHref} onClick={openCooperation} className={[s.button,s.headerCta].join(' ')} data-copy-source="user-approved">{approvedUi.cooperation}</Link>
    <details ref={details} className={s.mobileMenu}><summary>{content.labels.pages}<span aria-hidden="true" /></summary><nav className={s.mobileNav} aria-label={content.labels.pages}>{content.navigation.map(item=><Link key={item.href} href={item.href} onClick={closeMenu} className={[s.navLink,isActive(item.href)?s.navActive:''].join(' ')} aria-current={isActive(item.href)?'page':undefined}>{item.label}</Link>)}<Link href={cooperationHref} onClick={openCooperation} className={[s.button,s.mobileCta].join(' ')} data-copy-source="user-approved">{approvedUi.cooperation}</Link></nav></details>
  </div></header>;
}
