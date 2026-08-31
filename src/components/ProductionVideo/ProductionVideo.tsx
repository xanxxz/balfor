"use client";

import Image from "next/image";
import { useState } from "react";

import { Container } from "../Container/Container";
import styles from "./ProductionVideo.module.css";

const POSTER_SRC =
  "/images/production/video/balfor-production-video-poster.webp";
const VIDEO_SRC = "/videos/BALFOR-web.mp4";
const POSTER_BLUR =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 9'%3E%3Crect width='16' height='9' fill='%23082f43'/%3E%3C/svg%3E";

export function ProductionVideo() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section
      aria-labelledby="production-video-title"
      className={styles.section}
      id="video"
    >
      <Container>
        <header className={styles.heading}>
          <p className={styles.sectionIndex}>
            <span>02</span>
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
              autoPlay
              className={styles.video}
              controls
              playsInline
              poster={POSTER_SRC}
              preload="metadata"
              src={VIDEO_SRC}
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
                src={POSTER_SRC}
              />
              <span className={styles.overlay} aria-hidden="true" />
              <button
                aria-label="Воспроизвести фильм о производстве BALFOR, 1 минута 25 секунд"
                className={styles.playButton}
                onClick={() => setIsPlaying(true)}
                type="button"
              >
                <span className={styles.playIcon} aria-hidden="true" />
                <span>Смотреть фильм</span>
              </button>
              <div className={styles.meta} aria-hidden="true">
                <span>Фильм о производстве</span>
                <span>01:25</span>
              </div>
            </>
          )}
        </div>
      </Container>
    </section>
  );
}
