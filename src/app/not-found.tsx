import Link from 'next/link';
import type { Metadata } from 'next';
import content from '@/content/balfor.json';
import s from '@/components/SiteDesign/SiteDesign.module.css';

export const metadata: Metadata = {
  title: 'Страница не найдена',
  robots: { index: false, follow: true },
};

export default function NotFound(){return <main id="main-content"><section className={s.section}><div className={s.container}><h1>Страница не найдена</h1><nav className={s.fallbackNav} aria-label={content.labels.pages}>{content.navigation.map(item=><Link href={item.href} key={item.href}>{item.label}</Link>)}</nav></div></section></main>;}
