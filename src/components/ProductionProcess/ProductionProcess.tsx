import Image from "next/image";

import { IMAGE_PLACEHOLDER_NEUTRAL } from "@/lib/image-placeholders";

import { Container } from "../Container/Container";
import styles from "./ProductionProcess.module.css";
import { ProductionProcessReveal } from "./ProductionProcessReveal";

const PROCESS_STAGES = [
  {
    number: "01",
    title: "Подготовка материалов",
    description:
      "Изготовление резиновых смесей из отечественных и импортных каучуков",
    image: "/images/production/process/materials.webp",
    alt: "Материалы для производства в цехе BALFOR",
  },
  {
    number: "02",
    title: "Формование и изготовление",
    description:
      "Производство резиновых и резинометаллических компонентов",
    image: "/images/production/process/manufacturing.webp",
    alt: "Производственное оборудование BALFOR в рабочем цехе",
  },
  {
    number: "03",
    title: "Рукава и патрубки",
    description:
      "Изделия с текстильным усилением и из силиконовых резин",
    image: "/images/production/process/hoses.webp",
    alt: "Силиконовые патрубки и рукава на производстве BALFOR",
  },
  {
    number: "04",
    title: "Оснастка и металл",
    description:
      "Изготовление технологической оснастки и металлических изделий методом холодной штамповки",
    image: "/images/production/process/tooling.webp",
    alt: "Оборудование в производственном цехе BALFOR",
  },
  {
    number: "05",
    title: "Готовая продукция",
    description: "Подготовка и упаковка готовых автокомпонентов",
    image: "/images/production/process/finished-components.webp",
    alt: "Готовые формованные изделия BALFOR на производственном участке",
  },
] as const;

export function ProductionProcess() {
  return (
    <section className={styles.section} aria-labelledby="process-title">
      <Container>
        <ProductionProcessReveal>
          <header className={styles.intro} data-process-step>
            <p className={styles.sectionIndex} data-reveal-item>
              <span>04</span>
              <span aria-hidden="true">/</span>
              <span>Производство</span>
            </p>
            <div className={styles.introGrid}>
              <h2 className={styles.title} id="process-title" data-reveal-item>
                От материала до готовой детали
              </h2>
              <p className={styles.description} data-reveal-item>
                Производственный цикл BALFOR охватывает подготовку материалов,
                изготовление компонентов, работу с оснасткой и выпуск готовой
                продукции.
              </p>
            </div>
          </header>

          <div className={styles.stages}>
            {PROCESS_STAGES.map((stage) => (
              <article
                className={styles.stage}
                data-process-step
                key={stage.number}
              >
                <div className={styles.stageContent}>
                  <span className={styles.number} data-reveal-item>
                    {stage.number}
                  </span>
                  <div className={styles.stageCopy}>
                    <h3 data-reveal-item>{stage.title}</h3>
                    <p data-reveal-item>{stage.description}</p>
                  </div>
                </div>

                <figure className={styles.visual} data-reveal-item>
                  <Image
                    className={styles.image}
                    src={stage.image}
                    alt={stage.alt}
                    blurDataURL={IMAGE_PLACEHOLDER_NEUTRAL}
                    fill
                    placeholder="blur"
                    sizes="(max-width: 820px) calc(100vw - 40px), (max-width: 1199px) 68vw, 860px"
                  />
                </figure>
              </article>
            ))}
          </div>
        </ProductionProcessReveal>
      </Container>
    </section>
  );
}
