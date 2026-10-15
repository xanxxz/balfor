"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

import { IMAGE_PLACEHOLDER_NEUTRAL } from "@/lib/image-placeholders";
import { Image } from "../StaticImage/StaticImage";

import styles from "./BrandHoseCarousel.module.css";

const slides = [
  {
    src: "/images/brand/balfor-purple-hoses-video-38-5.webp",
    alt: "Фиолетовые силиконовые патрубки BALFOR на производственной стойке",
    label: "Готовые изделия",
    caption: "Готовые силиконовые патрубки",
    imageClass: styles.rackImage,
  },
  {
    src: "/images/brand/purple-hose-work-detail.webp",
    alt: "Сотрудник работает с фиолетовым силиконовым патрубком на производственном приспособлении",
    label: "В работе",
    caption: "Патрубок в работе",
    imageClass: styles.detailImage,
  },
  {
    src: "/images/brand/purple-hose-hand-finishing.webp",
    alt: "Сотрудник BALFOR удерживает фиолетовый силиконовый патрубок на рабочем месте",
    label: "Процесс",
    caption: "Работа с изделием на производстве",
    imageClass: styles.processImage,
  },
] as const;

type BrandHoseCarouselProps = {
  className?: string;
};

export function BrandHoseCarousel({ className }: BrandHoseCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const pointerStart = useRef<number | null>(null);
  const activeSlide = slides[activeIndex];
  const supportingSlides = slides
    .map((slide, index) => ({ slide, index }))
    .filter(({ index }) => index !== activeIndex);

  const goTo = (index: number) => {
    setActiveIndex((index + slides.length) % slides.length);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(activeIndex + 1);
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    pointerStart.current = event.pointerType === "touch" ? event.clientX : null;
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStart.current === null) return;

    const distance = event.clientX - pointerStart.current;
    pointerStart.current = null;

    if (Math.abs(distance) < 48) return;
    goTo(activeIndex + (distance < 0 ? 1 : -1));
  };

  const resetPointer = () => {
    pointerStart.current = null;
  };

  return (
    <div
      className={[styles.carousel, className].filter(Boolean).join(" ")}
      role="region"
      aria-label="Фотографии фиолетовых силиконовых патрубков BALFOR"
      aria-roledescription="карусель"
      onKeyDown={handleKeyDown}
    >
      <div className={styles.galleryLayout}>
        <div
          className={styles.viewport}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={resetPointer}
          onPointerLeave={resetPointer}
        >
          <figure className={styles.slide} key={activeSlide.src}>
            <Image
              className={activeSlide.imageClass}
              src={activeSlide.src}
              alt={activeSlide.alt}
              fill
              placeholder="blur"
              blurDataURL={IMAGE_PLACEHOLDER_NEUTRAL}
              sizes="(max-width: 900px) 72vw, 38vw"
            />
            <span className={styles.imageKicker} aria-hidden="true">
              BALFOR <span>/</span> СИЛИКОН
            </span>
            <figcaption className={styles.caption} aria-live="polite" aria-atomic="true">
              <span>{activeSlide.caption}</span>
              <span className={styles.captionIndex} aria-hidden="true">
                {String(activeIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
              </span>
            </figcaption>
          </figure>
        </div>

        <div className={styles.galleryRail} role="group" aria-label="Другие фотографии">
          {supportingSlides.map(({ slide, index }) => (
            <button
              className={styles.galleryPreview}
              type="button"
              key={slide.src}
              aria-label={`Показать фото: ${slide.label}`}
              aria-pressed={false}
              onClick={() => goTo(index)}
            >
              <Image
                src={slide.src}
                alt=""
                fill
                placeholder="blur"
                blurDataURL={IMAGE_PLACEHOLDER_NEUTRAL}
                sizes="(max-width: 540px) 28vw, (max-width: 900px) 34vw, 15vw"
              />
              <span className={styles.previewShade} aria-hidden="true" />
              <span className={styles.previewLabel}>{slide.label}</span>
              <span className={styles.previewIndex} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className={styles.controls}>
        <p className={styles.galleryNote}>Изделия и работа с ними — реальные кадры производства BALFOR</p>
        <div className={styles.arrows}>
          <button
            className={styles.arrowButton}
            type="button"
            aria-label="Предыдущее фото патрубков"
            onClick={() => goTo(activeIndex - 1)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M19 12H5m7 7-7-7 7-7" />
            </svg>
          </button>
          <button
            className={styles.arrowButton}
            type="button"
            aria-label="Следующее фото патрубков"
            onClick={() => goTo(activeIndex + 1)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M5 12h14m-7-7 7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
