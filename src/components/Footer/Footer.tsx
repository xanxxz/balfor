import Link from 'next/link';
import { Image } from '@/components/StaticImage/StaticImage';
import content from '@/content/balfor.json';
import s from '@/components/SiteDesign/SiteDesign.module.css';
export function Footer(){return <footer className={s.footer}><div className={[s.container,s.footerInner].join(' ')}>
  <div className={s.footerTop}>
    <Link className={s.footerLogo} href="/" aria-label={content.labels.home}><Image src="/brand/logo_rus_s.png" width={992} height={142} alt="BALFOR" sizes="280px" /></Link>
    <nav className={s.footerNav} aria-label={content.labels.pages}>{content.navigation.map(item=><Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
  </div>
  <nav className={s.footerLegal} aria-label="Юридическая информация">
    <Link href="/privacy/">Политика обработки персональных данных</Link>
    <Link href="/personal-data-consent/">Согласие на обработку персональных данных</Link>
  </nav>
</div></footer>;}
