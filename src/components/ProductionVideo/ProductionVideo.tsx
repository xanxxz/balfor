"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { withBasePath } from "@/lib/public-path";
import { Container } from "../Container/Container";
import { Image } from "../StaticImage/StaticImage";
import styles from "./ProductionVideo.module.css";

type ProductionVideoProps = Readonly<{
  title: string;
  videoSrc?: string;
  posterSrc?: string;
  muted?: boolean;
}>;

export function ProductionVideo({
  title,
  videoSrc = "/videos/balfor-about.mp4",
  posterSrc = "/images/about/balfor-about-video-poster.webp",
  muted = false,
}: ProductionVideoProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  function playVideo() {
    flushSync(() => setIsPlaying(true));
    const video = videoRef.current;
    if (!video) return;
    video.focus({ preventScroll: true });
    void video.play().catch(() => {});
  }

  return (
    <section
      aria-labelledby="production-video-title"
      className={styles.section}
      id="video"
    >
      <Container>
        <header className={styles.heading}>
          <h2 className={styles.title} id="production-video-title">{title}</h2>
        </header>
        <div className={styles.media}>
          {isPlaying ? (
            <video aria-labelledby="production-video-title" className={styles.video} controls
              muted={muted} playsInline poster={withBasePath(posterSrc)} preload="none"
              ref={videoRef} src={withBasePath(videoSrc)} tabIndex={0} />
          ) : (
            <>
              <Image alt="" className={styles.poster} fill
                sizes="(max-width: 1440px) 92vw, 1320px"
                src={posterSrc} />
              <span className={styles.overlay} aria-hidden="true" />
              <button className={styles.playButton} aria-label={title} onClick={playVideo} type="button">
                <span className={styles.playIcon} aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                    <path d="M8 5.5v13l10-6.5z" />
                  </svg>
                </span>
              </button>
            </>
          )}
        </div>
      </Container>
    </section>
  );
}
