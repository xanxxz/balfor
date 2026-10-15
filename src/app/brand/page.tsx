import type { Metadata } from "next";
import { Container } from "@/components/Container/Container";
import { Image } from "@/components/StaticImage/StaticImage";
import { BrandHoseCarousel } from "@/components/BrandHoseCarousel/BrandHoseCarousel";
import { PartnerBenefits } from "@/components/PartnerBenefits/PartnerBenefits";
import { ProductGroups } from "@/components/ProductGroups/ProductGroups";
import { ProductGroupsReveal } from "@/components/ProductGroups/ProductGroupsReveal";
import { IMAGE_PLACEHOLDER_NEUTRAL } from "@/lib/image-placeholders";
import { createPageMetadata } from "@/lib/seo";

import styles from "./page.module.css";

export const metadata: Metadata = createPageMetadata({
  title: "Бренд BALFOR — автокомпоненты",
  description: "Автокомпоненты BALFOR для основных систем автомобиля: материалы, силиконовые патрубки, собственные рецептуры и контроль качества.",
  path: "/brand",
});

const advantages = [
  {
    title: "Материалы под задачу",
    text: "Используем резиновые смеси, термопластичный полиуретан и силикон. Полиуретан применяем там, где важны стойкость к истиранию и разрыву; силикон — там, где нужна эластичность при низких температурах.",
  },
  {
    title: "Собственные рецептуры",
    text: "Не покупаем готовые смеси: подготавливаем сырьё самостоятельно и контролируем физико-химические свойства материала для изделий.",
  },
  {
    title: "Многоступенчатый контроль",
    text: "Проверяем материал, геометрию и готовое изделие на разных этапах производства. Патрубки подрезаем на собственном оборудовании и контролируем размеры измерительными инструментами.",
  },
] as const;

export default function BrandPage() {
  return (
    <main>
      <section className={styles.hero} aria-labelledby="brand-title">
        <Container>
          <div className={styles.heroGrid}>
            <div className={styles.heroLead}>
              <p className={styles.index}>01 / БРЕНД BALFOR</p>
              <h1 id="brand-title"><span>Собственный бренд</span>{" "}<span className={styles.brandName}>BALFOR</span></h1>
            </div>
            <div className={styles.heroSummary}>
              <p>Собственный бренд BALFOR объединяет изделия из резины, силикона и термопластичного полиуретана для автомобильных узлов.</p>
            </div>
            <figure className={styles.heroImage}>
              <Image src="/images/brand/press-operator-hero.webp" alt="Оператор работает на производственном прессе BALFOR" fill preload placeholder="blur" blurDataURL={IMAGE_PLACEHOLDER_NEUTRAL} sizes="(max-width: 767px) 100vw, 55vw" />
              <figcaption>Производство BALFOR <span aria-hidden="true">/</span> работа на прессе</figcaption>
            </figure>
          </div>
        </Container>
      </section>

      <ProductGroups />

      <section className={styles.materials} aria-labelledby="materials-title">
        <Container>
          <ProductGroupsReveal>
          <div className={styles.heading}>
            <div><p className={styles.index}>03 / МАТЕРИАЛЫ И КАЧЕСТВО</p><h2 id="materials-title">Надёжность начинается с материала</h2></div>
            <p>Выбор смеси, способ изготовления и контроль на каждом этапе определяют свойства готовой детали.</p>
          </div>
          <ol className={styles.advantageList}>
            {advantages.map((advantage, index) => (
              <li key={advantage.title}>
                <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
                <h3>{advantage.title}</h3>
                <p>{advantage.text}</p>
              </li>
            ))}
          </ol>
          </ProductGroupsReveal>
        </Container>
      </section>

      <section className={styles.hoses} aria-labelledby="hoses-title">
        <Container>
          <ProductGroupsReveal>
          <div className={styles.hosesGrid}>
            <div className={styles.hosesIntro}>
              <div className={styles.hosesLead}>
                <p className={styles.index}>04 / СИЛИКОНОВЫЕ ПАТРУБКИ</p>
                <h2 id="hoses-title">Фиолетовый — цвет патрубков BALFOR</h2>
                <p>Равномерный глубокий оттенок — отличительный знак патрубков из чистого силикона. Здесь цвет связан с основой материала, а не только с оформлением изделия.</p>
              </div>
              <BrandHoseCarousel className={styles.hosesCarousel} />
            </div>
            <div className={styles.hosesFacts}>
              <div><span>01 / СОСТАВ</span><h3>Чистый силикон</h3><p>Равномерный фиолетовый цвет получается на чистой силиконовой основе; посторонние добавки могут сделать оттенок неоднородным.</p></div>
              <div><span>02 / УСИЛЕНИЕ</span><h3>Термостойкая сетка</h3><p>При каландровании силикон соединяется с текстильным армирующим слоем, рассчитанным на работу под давлением.</p></div>
              <div><span>03 / РАЗМЕРЫ</span><h3>Допуск до 0,5 мм</h3><p>Диаметр проверяется измерительными инструментами после подрезки на собственном оборудовании. Патрубки готовы к установке без дополнительной подгонки.</p></div>
            </div>
          </div>
          </ProductGroupsReveal>
        </Container>
      </section>

      <PartnerBenefits />
    </main>
  );
}
