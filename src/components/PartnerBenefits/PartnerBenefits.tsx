import { Container } from "../Container/Container";
import { CooperationLink } from "../CooperationLink/CooperationLink";
import { ProductGroupsReveal } from "../ProductGroups/ProductGroupsReveal";
import styles from "./PartnerBenefits.module.css";

type BenefitIcon =
  | "storage"
  | "marketing"
  | "return"
  | "delivery"
  | "barcode"
  | "package";

type Metric = Readonly<{
  value: string;
  description: string;
}>;

type Benefit = Readonly<{
  title: string;
  description: string;
  icon: BenefitIcon;
}>;

const metrics = [
  {
    value: "−30%",
    description: "Вы покупаете дешевле, чем у других",
  },
  {
    value: "+20%",
    description:
      "Вы продаёте своему клиенту на 20% дешевле, сохраняя свою прибыль",
  },
  {
    value: "до 5%",
    description:
      "Компенсация от дебиторской задолженности по ретро-бонусному контракту",
  },
] as const satisfies readonly Metric[];

const benefits = [
  {
    title: "Ответственное хранение",
    description: "Платите только за то, что продали",
    icon: "storage",
  },
  {
    title: "Маркетинговая поддержка",
    description:
      "Маркетинговые активности, POS-материалы, сувениры и оборудование для выкладки",
    icon: "marketing",
  },
  {
    title: "Гибкая система возвратов",
    description:
      "Принимаем рекламации в короткие сроки без большого пакета документов",
    icon: "return",
  },
  {
    title: "Бесплатная доставка",
    description: "По всей России собственным транспортом",
    icon: "delivery",
  },
  {
    title: "Штрихкодирование всего ассортимента",
    description: "Ускоряет приёмку и снижает количество ошибок",
    icon: "barcode",
  },
  {
    title: "Индивидуальная упаковка",
    description:
      "Каждая деталь защищена от пыли, влаги, масла, песка и загрязнений",
    icon: "package",
  },
] as const satisfies readonly Benefit[];

function BenefitLineIcon({ type }: Readonly<{ type: BenefitIcon }>) {
  return (
    <svg
      className={styles.icon}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      {type === "storage" && (
        <>
          <path d="M6 18 24 8l18 10v22H6zM12 18h24M14 25h8v7h-8zM27 25h7v15h-7z" />
          <path d="M10 40h28" />
        </>
      )}
      {type === "marketing" && (
        <>
          <path d="M8 20h8l19-9v26l-19-9H8zM16 20v8M11 28l3 10h7l-3-9" />
          <path d="M39 18v12M42 21v6" />
        </>
      )}
      {type === "return" && (
        <>
          <path d="M15 13h23v25H15zM20 8h13v5M9 18v19" />
          <path d="m5 22 4-4 4 4M32 25H20M24 21l-4 4 4 4" />
        </>
      )}
      {type === "delivery" && (
        <>
          <path d="M5 15h24v20H5zM29 22h8l6 7v6H29zM34 22v8h9" />
          <circle cx="13" cy="36" r="4" />
          <circle cx="35" cy="36" r="4" />
        </>
      )}
      {type === "barcode" && (
        <>
          <path d="M7 10v28M12 10v28M18 10v28M24 10v28M29 10v28M36 10v28M41 10v28" />
          <path d="M15 10v19M33 19v19" />
        </>
      )}
      {type === "package" && (
        <>
          <path d="m6 16 18-9 18 9v22l-18 4-18-4zM6 16l18 8 18-8M24 24v18" />
          <path d="m15 11 18 9v8l-5-1-4 4" />
        </>
      )}
    </svg>
  );
}

export function PartnerBenefits() {
  return (
    <section className={styles.section} aria-labelledby="partner-benefits-title">
      <Container>
        <ProductGroupsReveal>
          <div className={styles.headingRow}>
            <div className={styles.headingPrimary}>
              <p className={styles.sectionIndex}>
                <span>03</span>
                <span aria-hidden="true">/</span>
                <span>Партнёрам</span>
              </p>
              <h2 className={styles.title} id="partner-benefits-title">
                Почему с BALFOR выгодно работать
              </h2>
            </div>
            <p className={styles.intro}>
              Создаём условия, при которых партнёр получает конкурентную цену,
              удобную логистику и поддержку продаж.
            </p>
          </div>

          <div className={styles.panel}>
            <div className={styles.composition}>
              <div className={styles.economy}>
                <p className={styles.zoneLabel}>Экономика партнёра</p>
                <ol className={styles.metrics}>
                  {metrics.map((metric) => (
                    <li className={styles.metric} key={metric.value}>
                      <div className={styles.metricBody}>
                        <strong className={styles.metricValue}>
                          {metric.value}
                        </strong>
                        <p className={styles.metricDescription}>
                          {metric.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className={styles.service}>
                <p className={styles.zoneLabel}>Сервис BALFOR</p>
                <ol className={styles.benefits}>
                  {benefits.map((benefit) => (
                    <li className={styles.benefit} key={benefit.title}>
                      <BenefitLineIcon type={benefit.icon} />
                      <div>
                        <h3 className={styles.benefitTitle}>
                          {benefit.title}
                        </h3>
                        <p className={styles.benefitDescription}>
                          {benefit.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className={styles.ctaRow}>
              <p>Готовы обсудить формат работы для вашего бизнеса?</p>
              <CooperationLink className={styles.cta}>
                Обсудить условия сотрудничества
                <span aria-hidden="true">→</span>
              </CooperationLink>
            </div>
          </div>
        </ProductGroupsReveal>
      </Container>
    </section>
  );
}
