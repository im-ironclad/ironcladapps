"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, TouchEvent } from "react";
import type { App } from "@/lib/apps";
import styles from "./app-slider.module.css";

const SLIDE_MS = 7000;
const MOUSE_IDLE_MS = 2500;
const SWIPE_PX = 50;

function appVars(app: App) {
  return {
    "--c": app.color,
    "--a": app.accent,
    "--w": app.nameStyle?.weight,
    "--ls": app.nameStyle?.letterSpacing,
    "--pos": app.photo.position,
    "--pos-tall": app.photo.tallPosition,
    // The name is sized to fit its longest word; 12 is a floor so short names match.
    "--len": Math.max(12, ...app.name.split(" ").map((word) => word.length)),
  } as CSSProperties;
}

export function AppSlider({ apps }: { apps: App[] }) {
  const [active, setActive] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [overflowing, setOverflowing] = useState(false);
  // Photos load for the current slide and its neighbours, then stay loaded.
  const [loaded, setLoaded] = useState(() => new Set([0, 1, apps.length - 1]));

  const root = useRef<HTMLElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const mouseMovedAt = useRef(-Infinity);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const show = useCallback(
    (index: number) => {
      const wrap = (i: number) => (i + apps.length) % apps.length;
      const next = wrap(index);
      setActive(next);
      setLoaded(
        (prev) => new Set([...prev, next, wrap(next + 1), wrap(next - 1)]),
      );
    },
    [apps.length],
  );

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches)
      setStopped(true);
  }, []);

  // Runs outside React state so the progress bar doesn't re-render every frame.
  useEffect(() => {
    const el = root.current;
    const progress = strip.current?.children[active] as HTMLElement | undefined;
    if (!el || !progress) return;
    let elapsed = 0;
    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const held =
        stopped ||
        document.hidden ||
        now - mouseMovedAt.current < MOUSE_IDLE_MS ||
        el.querySelector("button:hover, a:hover, :focus-visible") !== null;
      el.toggleAttribute("data-held", held);
      if (!held) elapsed += Math.min(now - last, 100);
      last = now;
      progress.style.setProperty("--p", String(elapsed / SLIDE_MS));
      if (elapsed >= SLIDE_MS) {
        show(active + 1);
        elapsed = 0;
      }
      frame = requestAnimationFrame(tick);
    });
    return () => {
      cancelAnimationFrame(frame);
      progress.style.setProperty("--p", "0");
    };
  }, [active, stopped, show]);

  useEffect(() => {
    const list = strip.current;
    const thumb = list?.children[active] as HTMLElement | undefined;
    if (!list || !thumb) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({
      left:
        thumb.offsetLeft -
        list.offsetLeft -
        (list.clientWidth - thumb.offsetWidth) / 2,
      behavior: calm ? "auto" : "smooth",
    });
  }, [active]);

  // Previous, next and the counter only appear once the thumbnails no longer fit.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const narrow = matchMedia("(max-width: 760px)");
    const observer = new ResizeObserver(() => {
      const list = strip.current;
      const first = list?.firstElementChild as HTMLElement | null;
      const last = list?.lastElementChild as HTMLElement | null;
      if (!list || !first || !last || !bar.current) return;
      const thumbs = last.offsetLeft + last.offsetWidth - first.offsetLeft;
      const pauseButton = narrow.matches ? 16 : 78;
      const needed =
        thumbs + parseFloat(getComputedStyle(list).paddingLeft) + pauseButton;
      setOverflowing(needed > bar.current.clientWidth);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [apps.length]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === "ArrowRight") show(active + 1);
      if (event.key === "ArrowLeft") show(active - 1);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [active, show]);

  const holdForMouse = () => {
    mouseMovedAt.current = performance.now();
  };

  const onTouchStart = (event: TouchEvent) => {
    const onControls = bar.current?.contains(event.target as Node);
    const { clientX: x, clientY: y } = event.touches[0];
    touchStart.current = onControls ? null : { x, y };
  };

  const onTouchEnd = (event: TouchEvent) => {
    if (!touchStart.current) return;
    const dx = event.changedTouches[0].clientX - touchStart.current.x;
    const dy = event.changedTouches[0].clientY - touchStart.current.y;
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy)) {
      show(active + (dx < 0 ? 1 : -1));
    }
  };

  return (
    <section
      ref={root}
      className={`${styles.slider} ${overflowing ? styles.many : ""}`}
      aria-roledescription="carousel"
      aria-label="Apps"
      onPointerMove={(event) => {
        if (event.pointerType === "mouse") holdForMouse();
      }}
      onPointerLeave={() => {
        mouseMovedAt.current = -Infinity;
      }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <header className={styles.top}>
        <h1>
          <Image src="/ironclad-logo.webp" alt="" width={34} height={34} />
          ironclad apps
        </h1>
      </header>

      {apps.map((app, index) => (
        <article
          key={app.name}
          className={`${styles.slide} ${index === active ? styles.on : ""}`}
          style={appVars(app)}
          aria-roledescription="slide"
          aria-label={app.name}
          inert={index !== active}
        >
          {loaded.has(index) && (
            <Image
              className={styles.photo}
              src={app.photo.src}
              width={app.photo.width}
              height={app.photo.height}
              sizes="(orientation: portrait) 135vh, max(100vw, 178vh)"
              alt=""
              priority={index === 0}
            />
          )}
          <div className={styles.body}>
            <div className={styles.shot}>
              {loaded.has(index) && (
                <Image
                  className={styles.phone}
                  src={app.screenshot.src}
                  width={app.screenshot.width}
                  height={app.screenshot.height}
                  sizes="(max-width: 760px) 270px, 400px"
                  alt={app.screenshot.alt}
                  priority={index === 0}
                />
              )}
            </div>
            <div
              className={`${styles.say} ${app.name.length > 14 ? styles.long : ""}`}
            >
              <Image
                className={`${styles.icon} ${app.icon.onWhite ? styles.onWhite : ""}`}
                src={app.icon.src}
                width={54}
                height={54}
                alt=""
              />
              <h2>
                {app.wordmark ? (
                  <Image
                    className={styles.wordmark}
                    src={app.wordmark}
                    width={595}
                    height={128}
                    alt={app.name}
                    priority={index === 0}
                  />
                ) : (
                  app.name
                )}
              </h2>
              <p>{app.tagline}</p>
              <a
                className={styles.go}
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit {app.name}
              </a>
            </div>
          </div>
        </article>
      ))}

      <div ref={bar} className={styles.bar}>
        <div
          ref={strip}
          className={styles.strip}
          onTouchMove={holdForMouse}
          onWheel={holdForMouse}
        >
          {apps.map((app, index) => (
            <button
              key={app.name}
              type="button"
              className={styles.thumb}
              style={appVars(app)}
              aria-label={`Show ${app.name}`}
              aria-current={index === active || undefined}
              onClick={() => show(index)}
            >
              <Image
                src={app.photo.src}
                width={app.photo.width}
                height={app.photo.height}
                sizes="280px"
                alt=""
              />
              <span>{app.name}</span>
              <i />
            </button>
          ))}
        </div>
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.step}
            aria-label="Previous app"
            onClick={() => show(active - 1)}
          >
            <svg viewBox="0 0 18 18" aria-hidden="true">
              <path d="M12 2L5 9l7 7 1.5-1.5L8 9l5.5-5.5z" />
            </svg>
          </button>
          <span className={styles.count}>
            {active + 1} / {apps.length}
          </span>
          <button
            type="button"
            className={styles.step}
            aria-label="Next app"
            onClick={() => show(active + 1)}
          >
            <svg viewBox="0 0 18 18" aria-hidden="true">
              <path d="M6 2l7 7-7 7-1.5-1.5L10 9 4.5 3.5z" />
            </svg>
          </button>
          <button
            type="button"
            aria-label={stopped ? "Play slideshow" : "Pause slideshow"}
            onClick={() => setStopped(!stopped)}
          >
            <svg viewBox="0 0 18 18" aria-hidden="true">
              <path
                d={stopped ? "M4 2l12 7-12 7z" : "M3 2h4v14H3zM11 2h4v14h-4z"}
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
