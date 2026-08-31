import Image from "next/image";

import { Container } from "../Container/Container";
import { CooperationLink } from "../CooperationLink/CooperationLink";
import styles from "./ProductGroups.module.css";
import { ProductGroupsReveal } from "./ProductGroupsReveal";

type IconType =
  | "engine"
  | "transmission"
  | "suspension"
  | "mount"
  | "steering"
  | "brake"
  | "cooling"
  | "exhaust"
  | "fuel"
  | "body";

type ProductGroup = Readonly<{
  number: string;
  name: string;
  description: string;
  icon: IconType;
  image: string;
}>;

const productGroups = [
  {
    number: "01",
    name: "Двигатель",
    description: "Сальники коленвала, прокладки, ремни ГРМ",
    icon: "engine",
    image: "/images/products/engine.webp",
  },
  {
    number: "02",
    name: "Трансмиссия",
    description: "Сальники КПП, полуосей, редукторов, ШРУСы",
    icon: "transmission",
    image: "/images/products/transmission.webp",
  },
  {
    number: "03",
    name: "Подвеска",
    description:
      "Сайлентблоки, втулки стабилизатора, стойки, опоры амортизаторов",
    icon: "suspension",
    image: "/images/products/suspension.webp",
  },
  {
    number: "04",
    name: "Опоры двигателя / КПП",
    description: "Подушки, кронштейны",
    icon: "mount",
    image: "/images/products/engine-mount.webp",
  },
  {
    number: "05",
    name: "Рулевое управление",
    description: "Пыльники рейки, наконечников, шарниры тяг",
    icon: "steering",
    image: "/images/products/steering.webp",
  },
  {
    number: "06",
    name: "Тормозная система",
    description: "Шланги, ремкомплекты суппортов, пыльники",
    icon: "brake",
    image: "/images/products/brakes.webp",
  },
  {
    number: "07",
    name: "Система охлаждения",
    description: "Патрубки, шланги печки и радиатора",
    icon: "cooling",
    image: "/images/products/cooling.webp",
  },
  {
    number: "08",
    name: "Система впуска / выпуска",
    description: "Патрубки сапуна, глушителя, воздушного фильтра",
    icon: "exhaust",
    image: "/images/products/intake-exhaust.webp",
  },
  {
    number: "09",
    name: "Топливная система",
    description: "Шланги бензопровода, патрубки горловины",
    icon: "fuel",
    image: "/images/products/fuel.webp",
  },
  {
    number: "10",
    name: "Элементы кузова и остекления",
    description: "Заглушки, уплотнители, бархотки, втулки капота",
    icon: "body",
    image: "/images/products/body.webp",
  },
] as const satisfies readonly ProductGroup[];

function TechnicalIcon({ type }: Readonly<{ type: IconType }>) {
  return (
    <svg
      className={styles.icon}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      {type === "engine" && (
        <>
          <path d="M9 19h27v18H9zM15 14h14v5M36 24h4v8h-4M9 24H5v7h4" />
          <path d="M15 27h6l3-4 4 9h4" />
        </>
      )}
      {type === "transmission" && (
        <>
          <path d="M8 18h24l8 7v8l-8 4H8zM15 18v19M32 18v19" />
          <path d="M4 23h4M4 32h4M40 28h4M21 24h6v7h-6z" />
        </>
      )}
      {type === "suspension" && (
        <>
          <path d="M19 6h10M21 10h6M22 10v6l-4 3 12 5-12 5 12 5-8 4v4M26 10v7" />
          <path d="M17 42h14M20 38h8" />
        </>
      )}
      {type === "mount" && (
        <>
          <path d="M8 35h32M12 35v-8c0-8 5-14 12-14s12 6 12 14v8" />
          <path d="M18 28h12v7H18zM21 17h6M6 39h36" />
        </>
      )}
      {type === "steering" && (
        <>
          <circle cx="24" cy="24" r="17" />
          <circle cx="24" cy="24" r="4" />
          <path d="M8 21h12M28 21h12M22 28l-5 10M26 28l5 10" />
        </>
      )}
      {type === "brake" && (
        <>
          <circle cx="22" cy="24" r="15" />
          <circle cx="22" cy="24" r="5" />
          <path d="M30 12h8v24h-8l-4-5V17zM9 24h4M22 11v4M22 33v4" />
        </>
      )}
      {type === "cooling" && (
        <>
          <path d="M9 9h27v30H9zM14 13v22M20 13v22M26 13v22M32 13v22" />
          <path d="M5 15h4M5 33h4M36 16h5v7M36 32h5v-5" />
        </>
      )}
      {type === "exhaust" && (
        <>
          <path d="M5 17h15c4 0 5 3 5 7s1 7 5 7h7" />
          <path d="M37 26h6v10h-6zM8 13v8M13 13v8M18 13v8" />
          <path d="M29 18c4 0 6 2 6 6" />
        </>
      )}
      {type === "fuel" && (
        <>
          <path d="M10 9h20v30H10zM14 14h12v9H14zM30 16h5l4 5v13c0 3 4 3 4 0V17" />
          <path d="M7 39h26M15 28h10" />
        </>
      )}
      {type === "body" && (
        <>
          <path d="M5 30l4-10 8-6h13l9 7 4 9v5h-5M10 35H5v-5h38v5h-5" />
          <circle cx="14" cy="34" r="4" />
          <circle cx="34" cy="34" r="4" />
          <path d="M14 20h20M19 14l-3 16M29 14l5 16" />
        </>
      )}
    </svg>
  );
}

export function ProductGroups() {
  return (
    <section className={styles.section} aria-labelledby="product-groups-title">
      <Container>
        <ProductGroupsReveal>
          <div className={styles.headingRow}>
            <div className={styles.headingPrimary}>
              <p className={styles.sectionIndex}>
                <span>02</span>
                <span aria-hidden="true">/</span>
                <span>Продукция</span>
              </p>
              <h2 className={styles.title} id="product-groups-title">
                Автокомпоненты для основных систем автомобиля
              </h2>
            </div>
            <p className={styles.intro}>
              Производим резиновые, резинометаллические, силиконовые и другие
              автокомпоненты для ключевых узлов автомобиля.
            </p>
          </div>

          <ol className={styles.grid}>
            {productGroups.map((group) => (
              <li className={styles.item} key={group.number} tabIndex={0}>
                <Image
                  className={styles.image}
                  src={group.image}
                  alt=""
                  fill
                  sizes="(min-width: 1200px) 20vw, (min-width: 560px) 50vw, 100vw"
                />
                <span className={styles.imageOverlay} aria-hidden="true" />
                <div className={styles.itemTop}>
                  <span className={styles.number}>{group.number}</span>
                  <TechnicalIcon type={group.icon} />
                </div>
                <div className={styles.itemContent}>
                  <h3 className={styles.name}>{group.name}</h3>
                  <p className={styles.description}>{group.description}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className={styles.actions}>
            <button
              className={`${styles.actionLink} ${styles.priceAction}`}
              type="button"
              disabled
              title="Прайс-лист будет доступен после добавления файла"
            >
              Узнать цены
              <span aria-hidden="true">↓</span>
            </button>

            <div className={styles.businessActions}>
              <CooperationLink
                className={styles.actionLink}
                interest="dealer"
              >
                Условия для дистрибьюторов
                <span aria-hidden="true">→</span>
              </CooperationLink>
              <CooperationLink
                className={styles.actionLink}
                interest="contract"
              >
                Производство под вашим брендом
                <span aria-hidden="true">→</span>
              </CooperationLink>
            </div>
          </div>
        </ProductGroupsReveal>
      </Container>
    </section>
  );
}
