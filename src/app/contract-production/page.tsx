import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection/ContactSection";
import { Container } from "@/components/Container/Container";
import { Image } from "@/components/StaticImage/StaticImage";
import { ProductGroupsReveal } from "@/components/ProductGroups/ProductGroupsReveal";
import { IMAGE_PLACEHOLDER_NEUTRAL } from "@/lib/image-placeholders";
import { createPageMetadata } from "@/lib/seo";

import styles from "./page.module.css";

export const metadata: Metadata = createPageMetadata({
  title: "Контрактное производство автокомпонентов",
  description: "BALFOR принимает заказы на производство автокомпонентов под брендом заказчика: патрубки, пыльники, брызговики, детали ходовой и другие изделия.",
  path: "/contract-production",
});

const products = [
  "Патрубки",
  "Пыльники",
  "Брызговики",
  "Детали ходовой",
  "Подвеска глушителя",
  "Прокладки",
] as const;

export default function ContractProductionPage() {
  return (
    <main>
      <section className={styles.hero} aria-labelledby="contract-title">
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.index}>01 / КОНТРАКТНОЕ ПРОИЗВОДСТВО</p>
              <h1 id="contract-title">Производство под вашим брендом</h1>
              <div className={styles.heroDetails}>
                <p>Принимаем заявки на контрактное производство и выпуск продукции под маркой заказчика. Готовое изделие можно дополнить упаковкой и этикеткой по вашим требованиям.</p>
                <a className={styles.heroLink} href="#cooperation">Обсудить заказ <span aria-hidden="true">→</span></a>
              </div>
            </div>
            <div className={styles.heroVisual}>
              <Image src="/images/production/production-hero-equipment.webp" alt="Оборудование в действующем производственном цехе BALFOR" fill preload placeholder="blur" blurDataURL={IMAGE_PLACEHOLDER_NEUTRAL} sizes="100vw" />
            </div>
          </div>
      </section>

      <section className={styles.products} aria-labelledby="contract-products-title">
        <Container>
          <ProductGroupsReveal>
          <div className={styles.heading}>
            <div><p className={styles.index}>02 / НАПРАВЛЕНИЯ</p><h2 id="contract-products-title">Что можем производить</h2></div>
            <p>Изделия для автомобильных систем — от отдельных компонентов до подготовленной к продаже продукции.</p>
          </div>
          <div className={styles.productsContent}>
            <figure className={styles.productsImage}>
              <Image
                src="/images/production/contract-components.webp"
                alt="Готовые резиновые автокомпоненты на производстве BALFOR"
                fill
                placeholder="blur"
                blurDataURL={IMAGE_PLACEHOLDER_NEUTRAL}
                sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 42vw, 540px"
              />
              <figcaption>Автокомпоненты BALFOR <span aria-hidden="true">/</span> готовые изделия</figcaption>
            </figure>
            <div className={styles.productIndex}>
              <ul className={styles.productList}>
                {products.map((product, index) => <li key={product}><span>{String(index + 1).padStart(2, "0")}</span>{product}</li>)}
              </ul>
              <p className={styles.more}>Также рассматриваем заказы на другие автокомпоненты в рамках наших производственных возможностей.</p>
            </div>
          </div>
          </ProductGroupsReveal>
        </Container>
      </section>

      <section className={styles.delivery} aria-labelledby="contract-delivery-title">
        <Container>
          <ProductGroupsReveal>
          <div className={styles.deliveryGrid}>
            <div><p className={styles.index}>03 / ГОТОВНОСТЬ К ПРОДАЖЕ</p><h2 id="contract-delivery-title">Ваш бренд — на готовом изделии</h2></div>
            <div className={styles.deliveryDetails}>
              <div><span>01</span><h3>Упаковка и этикетка</h3><p>Подготавливаем упаковку по вашему дизайну и согласованным требованиям к этикетке — продукция поступает к вам готовой для продажи под вашей маркой.</p></div>
              <div><span>02</span><h3>Исполнение заказа</h3><p>Выполняем согласованные заказы в срок и в полном объёме.</p></div>
            </div>
          </div>
          </ProductGroupsReveal>
        </Container>
      </section>

      <ContactSection defaultInterest="contract" sectionNumber="04" title="Обсудить контрактный заказ" description="Оставьте имя и телефон — обсудим изделие, упаковку и условия производства под вашим брендом." variant="contacts" />
    </main>
  );
}
