"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { withBasePath } from "@/lib/public-path";

import { Container } from "../Container/Container";
import { ProductGroupsReveal } from "../ProductGroups/ProductGroupsReveal";
import { Image } from "../StaticImage/StaticImage";
import styles from "./ProductionVideo.module.css";

const ABOUT_POSTER_SRC =
  "/images/about/balfor-about-video-poster.webp";
const ABOUT_VIDEO_SRC = "/videos/balfor-about.mp4";
const POSTER_BLUR =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 9'%3E%3Crect width='16' height='9' fill='%23082f43'/%3E%3C/svg%3E";

type ProductionVideoProps = Readonly<{
  sectionNumber?: string;
  videoSrc?: string;
  posterSrc?: string;
  muted?: boolean;
  durationLabel?: string;
}>;

export function ProductionVideo({
  sectionNumber = "03",
  videoSrc = ABOUT_VIDEO_SRC,
  posterSrc = ABOUT_POSTER_SRC,
  muted = false,
  durationLabel = "02:11",
}: ProductionVideoProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  function playVideo() {
    flushSync(() => setIsPlaying(true));
    void videoRef.current?.play().catch(() => setIsPlaying(false));
  }

  return (
    <section
      aria-labelledby="production-video-title"
      className={styles.section}
      id="video"
    >
      <Container>
        <ProductGroupsReveal>
        <header className={styles.heading}>
          <p className={styles.sectionIndex}>
            <span>{sectionNumber}</span>
            <span aria-hidden="true">/</span>
            <span>Производство в движении</span>
          </p>
          <h2 className={styles.title} id="production-video-title">
            Реальное производство BALFOR
          </h2>
          <p className={styles.description}>
            Фильм о производственных процессах, оборудовании и выпуске
            автокомпонентов.
          </p>
        </header>

        <div className={styles.media}>
          {isPlaying ? (
            <video
              aria-label="Фильм о производстве BALFOR"
              className={styles.video}
              controls
              muted={muted}
              playsInline
              poster={withBasePath(posterSrc)}
              preload="none"
              ref={videoRef}
              src={withBasePath(videoSrc)}
            >
              Ваш браузер не поддерживает воспроизведение видео.
            </video>
          ) : (
            <>
              <Image
                alt="Общий вид производственного цеха BALFOR"
                blurDataURL={POSTER_BLUR}
                className={styles.poster}
                fill
                placeholder="blur"
                sizes="(max-width: 559px) calc(100vw - 40px), (max-width: 1399px) 92vw, 1320px"
                src={posterSrc}
              />
              <span className={styles.overlay} aria-hidden="true" />
              <button
                aria-label={`Воспроизвести фильм о производстве BALFOR, ${durationLabel}`}
                className={styles.playButton}
                onClick={playVideo}
                type="button"
              >
                <span className={styles.playIcon} aria-hidden="true" />
                <span>Смотреть фильм</span>
              </button>
              <div className={styles.meta} aria-hidden="true">
                <span>Фильм о производстве</span>
                <span>{durationLabel}</span>
              </div>
            </>
          )}
        </div>
        </ProductGroupsReveal>
      </Container>
    </section>
  );
}
