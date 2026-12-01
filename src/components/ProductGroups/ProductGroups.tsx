import Link from "next/link";
import { brandCopy } from "@/lib/customer-copy";
import { CooperationLink } from "../CooperationLink/CooperationLink";

import { Container } from "../Container/Container";
import { Image } from "../StaticImage/StaticImage";
import styles from "./ProductGroups.module.css";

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

const icons = [
  "engine", "transmission", "suspension", "mount", "steering",
  "brake", "cooling", "exhaust", "fuel", "body",
] as const satisfies readonly IconType[];
const imageNames = [
  "engine", "transmission", "suspension", "engine-mount", "steering",
  "brakes", "cooling", "intake-exhaust", "fuel", "body",
] as const;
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
    <section className={styles.section} id="product-groups" aria-labelledby="product-groups-title">
      <Container>
        <h2 className={styles.title} id="product-groups-title">
          Автокомпоненты для основных систем автомобиля
        </h2>

        <ul className={styles.grid}>
          {brandCopy.categories.map(([name, description], index) => (
            <li className={styles.item} key={name}>
              <Image
                className={styles.image}
                src={`/images/products/${imageNames[index]}.webp`}
                alt=""
                fill
                sizes="(min-width: 1200px) 20vw, (min-width: 560px) 50vw, 100vw"
              />
              <TechnicalIcon type={icons[index]} />
              <div className={styles.itemCopy}>
                <h3 className={styles.name}>{name}</h3>
                <p className={styles.description}>{description}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <CooperationLink className={styles.actionLink} interest="dealer">
            Условия для дистрибьюторов <span aria-hidden="true">→</span>
          </CooperationLink>
          <Link className={styles.actionLink} href="/contract-production">
            Производство под вашим брендом <span aria-hidden="true">→</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
