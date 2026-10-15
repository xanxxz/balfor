import { IMAGE_PLACEHOLDER_NEUTRAL } from "@/lib/image-placeholders";

import { Container } from "../Container/Container";
import { Image } from "../StaticImage/StaticImage";
import styles from "./ProductionCapabilities.module.css";
import { ProductionCapabilitiesReveal } from "./ProductionCapabilitiesReveal";

type Capability = Readonly<{
  number: string;
  title: string;
  description?: string;
}>;

const PRIMARY_CAPABILITIES: readonly Capability[] = [
  {
    number: "01",
    title: "Резиновые смеси",
    description: "Изготовление смесей из отечественных и импортных каучуков",
  },
  { number: "02", title: "Сальники и манжеты" },
  {
    number: "03",
    title: "Резинометаллические изделия",
    description: "Сайлентблоки, опоры двигателя и другие изделия",
  },
];

const SECONDARY_CAPABILITIES: readonly Capability[] = [
  {
    number: "04",
    title: "Рукава и патрубки",
    description:
      "В том числе с текстильным усилением и из силиконовых резин",
  },
  {
    number: "05",
    title: "Холодная штамповка",
    description: "Изготовление металлических изделий",
  },
  { number: "06", title: "Технологическая оснастка" },
];

export function ProductionCapabilities() {
  return (
    <section className={styles.section} id="production-capabilities" aria-labelledby="capabilities-title">
      <Container>
        <ProductionCapabilitiesReveal>
          <header className={styles.intro}>
            <p className={styles.sectionIndex} data-reveal-item>
              <span>03</span>
              <span aria-hidden="true">/</span>
              <span>Возможности</span>
            </p>

            <div className={styles.introGrid}>
              <h2
                className={styles.title}
                id="capabilities-title"
                data-reveal-item
              >
                Производственные возможности
              </h2>
              <p className={styles.description} data-reveal-item>
                Собственное производство позволяет работать с различными
                материалами и технологиями изготовления автокомпонентов.
              </p>
            </div>
          </header>

          <div className={styles.composition}>
            <figure className={styles.mainVisual} data-reveal-item>
              <Image
                className={styles.image}
                src="/images/production/capabilities/equipment-retouched.webp"
                alt="Производственное оборудование в цехе BALFOR"
                blurDataURL={IMAGE_PLACEHOLDER_NEUTRAL}
                fill
                placeholder="blur"
                sizes="(max-width: 820px) calc(100vw - 40px), (max-width: 1199px) 68vw, 860px"
              />
            </figure>

            <CapabilityList
              capabilities={PRIMARY_CAPABILITIES}
              className={styles.primaryList}
            />

            <figure className={styles.secondaryVisual} data-reveal-item>
              <Image
                className={styles.image}
                src="/images/production/capabilities/hoses-retouched.webp"
                alt="Готовые патрубки на производственных стеллажах BALFOR"
                blurDataURL={IMAGE_PLACEHOLDER_NEUTRAL}
                fill
                placeholder="blur"
                sizes="(max-width: 559px) calc(100vw - 40px), (max-width: 820px) 50vw, 640px"
              />
            </figure>

            <CapabilityList
              capabilities={SECONDARY_CAPABILITIES}
              className={styles.secondaryList}
            />
          </div>
        </ProductionCapabilitiesReveal>
      </Container>
    </section>
  );
}

function CapabilityList({
  capabilities,
  className,
}: Readonly<{
  capabilities: readonly Capability[];
  className: string;
}>) {
  return (
    <ol className={`${styles.capabilityList} ${className}`} data-reveal-item>
      {capabilities.map((capability) => (
        <li key={capability.number}>
          <span className={styles.number}>{capability.number}</span>
          <div>
            <h3>{capability.title}</h3>
            {capability.description ? <p>{capability.description}</p> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
