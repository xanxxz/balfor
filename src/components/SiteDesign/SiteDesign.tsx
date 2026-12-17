import type { ReactNode } from 'react';
import Link from 'next/link';
import { Image } from '@/components/StaticImage/StaticImage';
import content from '@/content/balfor.json';
import { ProcessNavigation } from './ProcessNavigation';
import { ContactSection } from '@/components/ContactSection/ContactSection';
import { ContactsIntro } from '@/components/ContactsIntro/ContactsIntro';
import { ContactsLocation } from '@/components/ContactsLocation/ContactsLocation';
import { ProductionVideo } from '@/components/ProductionVideo/ProductionVideo';
import s from './SiteDesign.module.css';

const drawings: Record<string, ReactNode> = {
  engine: <><path d="M5 8h12v10H5zM8 8V5h5M17 11h3v6h-3M2 11v5M9 18v3M7 12h6"/><path d="m10 3 2 2-2 2"/></>,
  gear: <><path d="m10 2-1 3-3 1-3-1-2 4 2 2v3l-2 2 2 4 3-1 3 1 1 3h4l1-3 3-1 3 1 2-4-2-2v-3l2-2-2-4-3 1-3-1-1-3z"/><circle cx="12" cy="12" r="4"/></>,
  spring: <><path d="M8 2h8M8 22h8M10 2v3l6 2-8 3 8 3-8 3 6 2v4M8 5l8-3M8 21l8-3"/></>,
  mount: <><path d="M3 19h18M6 19V9h12v10M9 9V5h6v4M9 14h6M11 19v-3M13 19v-3"/></>,
  wheel: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="m4 8 6 3M20 8l-6 3M12 14v7"/></>,
  disc: <><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/><path d="M17 3h4v9h-4M7 7l1 1M6 13h1M10 18v-1M15 17l-1-1M13 6v1"/></>,
  cooling: <><path d="M4 5h16v14H4zM7 8v8M10 8v8M13 8v8M16 8v8M8 2v3M16 19v3M1 8h3M20 16h3"/></>,
  pipe: <><path d="M3 3h6v7h6V7h6v9H9v5H3V10h6M3 6h6M18 7v9"/></>,
  fuel: <><path d="M4 21V3h10v18M3 21h12M7 6h4v5H7zM14 8h3l3 3v7a1.5 1.5 0 0 0 3 0v-8l-4-4"/></>,
  body: <><path d="m3 16 2-8h14l2 8v5h-4v-3H7v3H3zM5 8l3-5h8l3 5M4 13h16M7 16h1M16 16h1"/></>,
  profit: <><path d="M4 20V9M10 20V4M16 20v-7M2 20h20M15 6l3-3 3 3M18 3v8"/></>,
  storage: <><path d="m3 8 9-5 9 5v13H3zM7 12h10v9M7 16h10M12 12v9"/></>,
  marketing: <><path d="m4 9 15-5v15L4 14zM4 9H2v5h2M7 15l2 6h4l-2-5M22 8v7"/></>,
  return: <><path d="M4 8h10a7 7 0 1 1-6 11M4 8l4-5M4 8l4 5M10 13h7"/></>,
  delivery: <><path d="M2 6h12v12H2zM14 10h5l3 4v4h-8M16 10v4h6"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></>,
  barcode: <><path d="M3 4v16M6 4v16M10 4v16M13 4v16M15 4v16M19 4v16M22 4v16"/></>,
  package: <><path d="m3 7 9-5 9 5v11l-9 5-9-5zM3 7l9 5 9-5M12 12v11M8 4l9 5v4"/></>,
  material: <><path d="m3 7 9-5 9 5-9 5zM3 12l9 5 9-5M3 17l9 5 9-5"/></>,
  recipe: <><path d="M9 2h6M10 2v7l-6 11a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2L14 9V2M7 15h10M10 18h1M14 13h1"/></>,
  mesh: <><rect x="3" y="3" width="18" height="18" rx="1"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/></>,
  check: <path d="m4 12 5 5L20 6"/>,
  shield: <><path d="M12 2 3 6v6c0 5 9 10 9 10s9-5 9-10V6zM8 12l3 3 5-6"/></>,
  play: <path d="m9 5 10 7-10 7z"/>,
};

export function Icon({ name, className = '' }: { name: string; className?: string }) {
  return <svg className={className} width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{drawings[name] || drawings.material}</svg>;
}

const splitPhotoSizes = '(max-width: 760px) 92vw, (max-width: 1432px) 46vw, 640px';
const heroPhotoSizes = '(max-width: 900px) 92vw, 750px';
const productPhotoSizes = '(max-width: 760px) 44vw, (max-width: 1199px) 29vw, 250px';

export function Picture({ src, alt = '', className = '', priority = false, contain = false, reveal, sizes = splitPhotoSizes }: { src: string; alt?: string; className?: string; priority?: boolean; contain?: boolean; reveal?: number; sizes?: string }) {
  return <div className={`${s.picture} ${contain ? s.contain : ''} ${className}`} data-reveal={reveal}><Image src={src} alt={alt} width={1600} height={1100} preload={priority} sizes={sizes} /></div>;
}

function DirectionLinks() {
  return <div className={s.directionLinks}>
    <Link className={s.button} href="/brand/">{content.labels.brand}</Link>
    <Link className={`${s.button} ${s.buttonOutline}`} href="/contract-production/">{content.labels.contract}</Link>
  </div>;
}

export function ContactEntry({ defaultInterest }: { defaultInterest?: 'dealer' | 'contract' } = {}) {
  return <ContactSection title={content.labels.form} defaultInterest={defaultInterest} />;
}

export function HomePage() {
  return <main id="main-content">
    <section className={`${s.hero} ${s.homeHero}`}><div className={`${s.container} ${s.heroGrid}`}>
      <div className={s.heroCopy} data-reveal={0}><h1>{content.labels.production}</h1><DirectionLinks /></div>
      <div className={s.heroVisual} data-reveal={2}><Picture priority sizes={heroPhotoSizes} src="/images/production/production-hero-equipment.webp" alt={content.labels.production} /></div>
    </div></section>
    <ProductionVideo title={content.labels.video} videoSrc="/videos/balfor-home.mp4" posterSrc="/images/video-covers/home-real-frame.webp" muted />
    <section className={s.photoSection} aria-label={content.labels.production}><div className={`${s.container} ${s.photoMosaic}`}>
      <Picture src="/images/gallery/balfor-formed-products.webp" alt="Готовые автокомпоненты BALFOR" sizes="(max-width: 760px) 44vw, 420px" reveal={0} />
      <Picture src="/images/gallery/balfor-production-line-retouched.webp" alt="Производственная линия на предприятии «Балфор»" sizes="(max-width: 760px) 44vw, 510px" reveal={1} />
      <Picture src="/images/brand/balfor-purple-hoses-video-38-5.webp" alt="Фиолетовые силиконовые патрубки BALFOR" sizes="(max-width: 760px) 92vw, 560px" reveal={2} />
    </div></section>
    <ContactEntry />
  </main>;
}

function ProductGroups() {
  return <section className={`${s.section} ${s.productsSection}`}><div className={s.container}>
    <div className={s.sectionHeading} data-reveal={0}><h2>{content.brand.categoriesTitle}</h2></div>
    <div className={s.productGrid}>{content.brand.categories.map((category, index) => <article className={s.productCard} data-reveal={index % 5} key={category.title}>
      <div className={s.productVisual}><Picture contain src={category.image} sizes={productPhotoSizes} /><span className={s.productIcon}><Icon name={category.icon} /></span></div>
      <div className={s.productCopy}><h3>{category.title}</h3><p>{category.body}</p></div>
    </article>)}</div>
  </div></section>;
}

function Materials() {
  const icons = ['material', 'recipe', 'mesh', 'shield'];
  return <section className={s.section}><div className={s.container}>
    <div className={s.sectionHeading} data-reveal={0}><h2>{content.brand.materialsTitle}</h2></div>
    <div className={s.materialsGrid}>{content.brand.materials.map((material, index) => <article className={`${s.materialCard} ${index === 0 ? s.materialMain : ''}`} data-reveal={index % 4} key={material.title}>
      <Icon name={icons[index]} className={s.materialIcon} /><h3>{material.title}</h3>{material.body.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    </article>)}</div>
  </div></section>;
}

function Hoses() {
  const h = content.brand.hoses;
  return <section className={s.hosesSection}><div className={s.container}>
    <div className={s.hosesHero}><div className={s.hosesLead} data-reveal={0}><h2>{h.title}</h2><p className={s.hosesPromise}>{h.promise}</p><p className={s.hosesIntro}>{h.intro}</p></div>
      <Picture src="/images/brand/purple-hoses-customer.webp" alt="Комплект фиолетовых силиконовых патрубков BALFOR" className={s.hosesPicture} reveal={2} />
    </div>
    <div className={s.hosesFeatures}>
      <article data-reveal={0}><h3>{h.colorTitle}</h3><p>{h.colorBody}</p></article>
      <article data-reveal={1}><h3>{h.geometryTitle}</h3><p>{h.geometryBody}</p></article>
    </div>
    <div className={s.hosesDetailGrid}>
      <Picture src="/images/brand/purple-hose-detail.webp" alt="Фиолетовый силиконовый патрубок крупным планом" reveal={0} />
      <div className={s.hosesOutcomes} data-reveal={1}><h3>{h.outcomeTitle}</h3><ul>{h.outcomes.map(outcome => <li key={outcome}><Icon name="check" /><span>{outcome}</span></li>)}</ul></div>
    </div>
    <div className={s.hosesClosing} data-reveal={0}><h3>{h.finalTitle}</h3><p>{h.finalBody}</p></div>
  </div></section>;
}

function PartnerBenefits() {
  return <section className={s.section}><div className={s.container}>
    <div className={s.sectionHeading} data-reveal={0}><h2>{content.brand.partnerTitle}</h2></div>
    <div className={s.partnerList}>{content.brand.partners.map((partner, index) => <article className={s.partnerRow} data-reveal={index % 4} key={partner.title}>
      <span className={s.partnerIcon}><Icon name={partner.icon} /></span><h3>{partner.title}</h3><p>{partner.body}</p>
    </article>)}</div>
  </div></section>;
}

export function BrandPage() {
  return <main id="main-content">
    <section className={`${s.hero} ${s.brandHero}`}><div className={`${s.container} ${s.heroGrid}`}>
      <div className={s.heroCopy} data-reveal={0}><h1>{content.labels.brand}</h1><p className={s.heroIntro}>{content.brand.intro}</p></div>
      <div className={s.heroVisual} data-reveal={2}>
        <div className={s.picture}>
          <Image
            src="/images/brand/brand-hero-collage.webp"
            alt="Автокомпоненты и фирменная упаковка BALFOR"
            width={1448}
            height={1086}
            sizes="(max-width: 900px) 92vw, (max-width: 1432px) 46vw, 630px"
            preload
          />
        </div>
      </div>
    </div></section>
    <ProductGroups /><Materials /><Hoses /><PartnerBenefits />
  </main>;
}

type Operation = { title: string; body: string[]; image?: string };

function OperationArticle({ operation, reveal }: { operation: Operation; reveal?: number }) {
  return <article className={`${s.operation} ${operation.image ? s.operationIllustrated : ''}`} data-reveal={reveal}>
    {operation.image && <Picture src={operation.image} alt={operation.title} className={s.operationPicture} sizes="(max-width: 760px) 120vw, (max-width: 1432px) 62vw, 900px" />}
    <div className={s.operationCopy}><h4>{operation.title}</h4>{operation.body.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
  </article>;
}

function ProductionProcess() {
  const [mixing, vulcanisation, casting, hoses] = content.about.stages;
  return <section className={s.processSection} id="production-process">
    <div className={`${s.container} ${s.processHeading}`} data-reveal={0}><h2>{content.about.processTitle}</h2></div>
    <ProcessNavigation stages={content.about.stages.map(({ id, title }) => ({ id, title }))} />
    <section className={`${s.processStage} ${s.mixingStage}`} id={mixing.id}>
      <div className={s.container}><div className={s.stageIntro} data-reveal={0}><h3>{mixing.title}</h3><p>{mixing.intro}</p></div>
      </div>
    </section>
    <section className={`${s.processStage} ${s.vulcanisationStage}`} id={vulcanisation.id}>
      <div className={s.container}><div className={s.stageIntro} data-reveal={0}><h3>{vulcanisation.title}</h3><p>{vulcanisation.intro}</p></div>
        <div className={s.operationPhotoGrid}>{vulcanisation.operations.slice(0,2).map((operation, index) => <OperationArticle key={operation.title} operation={operation} reveal={index + 1} />)}</div>
        <div className={s.operationTextGrid}>{vulcanisation.operations.slice(2).map((operation, index) => <OperationArticle key={operation.title} operation={operation} reveal={index + 1} />)}</div>
      </div>
    </section>
    <section className={`${s.processStage} ${s.castingStage}`} id={casting.id}>
      <div className={s.container}><div className={s.stageIntro} data-reveal={0}><h3>{casting.title}</h3><p>{casting.intro}</p></div>
        <div className={s.castingMaterial} data-reveal={0}><Icon name="material" /><OperationArticle operation={casting.operations[0]} /></div>
        <div className={s.operationPhotoGrid}>{casting.operations.slice(1).map((operation, index) => <OperationArticle key={operation.title} operation={operation} reveal={index + 1} />)}</div>
      </div>
    </section>
    <section className={`${s.processStage} ${s.hoseProductionStage}`} id={hoses.id}>
      <div className={s.container}><div className={s.stageIntro} data-reveal={0}><h3>{hoses.title}</h3><p>{hoses.intro}</p></div>
        <div className={s.hosePrinciples}>{hoses.operations.slice(0,2).map((operation, index) => <OperationArticle key={operation.title} operation={operation} reveal={index + 1} />)}</div>
        <div className={s.operationPhotoGrid}>{hoses.operations.slice(2,4).map((operation, index) => <OperationArticle key={operation.title} operation={operation} reveal={index + 1} />)}</div>
        <div className={s.finalControl} data-reveal={0}><Icon name="shield" /><OperationArticle operation={hoses.operations[4]} /></div>
      </div>
    </section>
  </section>;
}

export function AboutPage() {
  return <main id="main-content">
    <section className={s.aboutOpening}><div className={s.container}>
      <h1 data-reveal={0}>{content.about.title}</h1>
      <div className={s.aboutIntroGrid}>
        <div data-reveal={1}>{content.about.intro.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
        <div className={`${s.picture} ${s.aboutIntroPhoto}`} data-reveal={2}>
          <Image
            src="/images/about/rubber-workshop-hero.webp"
            alt="Оборудование в резиновом цехе «Балфор»"
            width={1585}
            height={992}
            sizes={splitPhotoSizes}
            preload
          />
        </div>
      </div>
    </div></section>
    <section className={s.mission}><div className={`${s.container} ${s.missionInner}`}><h2 data-reveal={0}>{content.about.missionTitle}</h2><p data-reveal={1}>{content.about.mission}</p></div></section>
    <ProductionVideo title={content.labels.video} videoSrc="/videos/balfor-about.mp4" posterSrc="/images/video-covers/about-real-frame.webp" />
    <ProductionProcess /><ContactEntry />
  </main>;
}

export function ContractPage() {
  return <main id="main-content">
    <section className={`${s.hero} ${s.contractHero}`}><div className={`${s.container} ${s.heroGrid}`}>
      <div className={s.heroCopy} data-reveal={0}><h1>{content.labels.contract}</h1><p className={s.heroIntro}>{content.contract.intro}</p></div>
      <div className={s.heroVisual} data-reveal={2}><Picture priority sizes={heroPhotoSizes} src="/images/brand/press-operator-hero.webp" alt="Оператор работает на производственном прессе BALFOR" /></div>
    </div></section>
    <section className={s.section}><div className={`${s.container} ${s.packagingGrid}`}><div data-reveal={0}><Icon name="package" className={s.largeIcon} /><p className={s.packagingCopy}>{content.contract.packaging}</p></div><Picture src="/images/gallery/balfor-formed-products.webp" reveal={2} /></div></section>
    <section className={s.guarantee}><div className={`${s.container} ${s.guaranteeInner}`} data-reveal={0}><Icon name="shield" /><p>{content.contract.guarantee}</p></div></section>
    <ContactEntry defaultInterest="contract" />
  </main>;
}

export function ContactsPage() {
  return <main id="main-content">
    <ContactsIntro title={content.labels.contacts} />
    <ContactsLocation />
    <ContactEntry />
  </main>;
}
