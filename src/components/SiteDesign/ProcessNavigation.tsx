'use client';

import { useEffect, useState } from 'react';
import content from '@/content/balfor.json';
import s from './SiteDesign.module.css';

export function ProcessNavigation({ stages }: { stages: { id: string; title: string }[] }) {
  const [active, setActive] = useState(stages[0].id);
  useEffect(() => {
    const visible = new Map<string, IntersectionObserverEntry>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.set(entry.target.id, entry);
        else visible.delete(entry.target.id);
      }
      const first = [...visible.values()].sort((a,b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (first) setActive(first.target.id);
    }, { rootMargin: '-22% 0px -58% 0px', threshold: 0 });
    for (const stage of stages) {
      const element = document.getElementById(stage.id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [stages]);
  return <div className={s.processNavWrap}><nav className={`${s.container} ${s.processNav}`} aria-label={content.about.processTitle}>
    {stages.map(stage => <a href={'#'+stage.id} className={`${s.processNavLink} ${active===stage.id?s.processNavActive:''}`} aria-current={active===stage.id?'location':undefined} key={stage.id} onClick={() => setActive(stage.id)}>{stage.title}</a>)}
  </nav></div>;
}
