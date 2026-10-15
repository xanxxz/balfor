import { IMAGE_PLACEHOLDER_NEUTRAL } from "@/lib/image-placeholders";

import { Container } from "../Container/Container";
import { Image } from "../StaticImage/StaticImage";
import styles from "./ProductionProcess.module.css";
import { ProductionProcessReveal } from "./ProductionProcessReveal";

const PROCESS_STAGES = [
  {
    number: "01",
    title: "Крашение силиконовой смеси",
    description: "Отправная точка производства: участок готовит полуфабрикаты для вулканизации и изготовления патрубков.",
    details: [
      "Силиконовую смесь подготавливают и окрашивают по собственной рецептуре.",
      "Подготовленный материал передают на следующие производственные участки.",
    ],
    image: "/images/production/process/materials.webp",
    alt: "Подготовка материалов на производстве BALFOR",
  },
  {
    number: "02",
    title: "Вулканизация силикона",
    description: "На участке изготавливают уплотнители, прокладки и втулки для автомобильных узлов.",
    details: [
      "Листы смеси поступают на экструдер: он формирует заготовки для загрузки в пресс-форму без лишнего расхода материала.",
      "Вакуумные вулканизационные прессы усилием 300 тонн работают со сложными многогнёздными формами. Вакуум удаляет воздух из формы и снижает риск пузырей и недопрессовки.",
      "После формования детали проходят термостабилизацию в термошкафах.",
      "Перед следующим циклом пресс-формы очищают сжатым воздухом от облоя и посторонних включений.",
    ],
    image: "/images/production/process/manufacturing.webp",
    alt: "Оборудование для изготовления компонентов BALFOR",
  },
  {
    number: "03",
    title: "Литьё изделий",
    description: "На участке выпускают пыльники ШРУС, втулки стабилизатора, подушки глушителя, подпружинники и брызговики.",
    details: [
      "Для изделий используют термопластичный полиуретан и силикон.",
      "Три горизонтальных термопластавтомата разного тоннажа, до 500 тонн, позволяют подобрать режим под конкретную деталь.",
      "Вакуумная подача автоматически смешивает гранулы с красителем и направляет материал в бункер.",
    ],
    image: "/images/production/capabilities/equipment.webp",
    alt: "Литьевое оборудование в производственном цехе BALFOR",
  },
  {
    number: "04",
    title: "Производство патрубков",
    description: "Армированные и неармированные силиконовые патрубки изготавливают с сочетанием автоматизированных операций и ручной работы.",
    details: [
      "Силиконовую смесь готовят самостоятельно. Для армированных изделий используют термостойкую сетку; силикон наносят на ткань и сетку при каландровании.",
      "Многослойные заготовки вручную накатывают на ровных столах, контролируя однородность стенок и отсутствие воздуха между слоями.",
      "Заготовки фиксируют термостойкой ПЭТ-плёнкой на дорнах и вулканизируют в печи при температуре до 180 °C.",
      "После снятия с дорна патрубки подрезают по длине, проверяют визуально, сортируют и упаковывают.",
    ],
    image: "/images/production/process/hoses.webp",
    alt: "Силиконовые патрубки на производстве BALFOR",
  },
] as const;

export function ProductionProcess() {
  return (
    <section className={styles.section} id="production-process" aria-labelledby="process-title">
      <Container>
        <ProductionProcessReveal>
          <header className={styles.intro} data-process-step>
            <p className={styles.sectionIndex} data-reveal-item><span>04</span><span aria-hidden="true">/</span><span>Участки производства</span></p>
            <div className={styles.introGrid}>
              <h2 className={styles.title} id="process-title" data-reveal-item>Как создаются детали BALFOR</h2>
              <p className={styles.description} data-reveal-item>От подготовки смеси до контроля готового изделия — четыре производственных участка и последовательные технологические операции.</p>
            </div>
          </header>

          <div className={styles.stages}>
            {PROCESS_STAGES.map((stage) => (
              <article className={styles.stage} data-process-step key={stage.number}>
                <div className={styles.stageContent}>
                  <span className={styles.number} data-reveal-item>{stage.number}</span>
                  <div className={styles.stageCopy}>
                    <h3 data-reveal-item>{stage.title}</h3>
                    <p data-reveal-item>{stage.description}</p>
                    <ul className={styles.details} data-reveal-item>
                      {stage.details.map((detail) => <li key={detail}>{detail}</li>)}
                    </ul>
                  </div>
                </div>
                <figure className={styles.visual} data-reveal-item>
                  <Image className={styles.image} src={stage.image} alt={stage.alt} blurDataURL={IMAGE_PLACEHOLDER_NEUTRAL} fill placeholder="blur" sizes="(max-width: 820px) calc(100vw - 40px), (max-width: 1199px) 55vw, 740px" />
                </figure>
              </article>
            ))}
          </div>
        </ProductionProcessReveal>
      </Container>
    </section>
  );
}
