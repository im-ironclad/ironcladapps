import { Check, Copy } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { ServicesSlide } from "@/lib/slides";
import styles from "./app-slider.module.css";

const BOLTS = ["topLeft", "topRight", "bottomLeft", "bottomRight"];
const COPY_MESSAGE = { idle: "", copied: "Copied", failed: "Couldn't copy" };

export function ServicesBody({ slide }: { slide: ServicesSlide }) {
  const [copy, setCopy] = useState<keyof typeof COPY_MESSAGE>("idle");

  useEffect(() => {
    if (copy === "idle") return;
    const timer = setTimeout(() => setCopy("idle"), 2000);
    return () => clearTimeout(timer);
  }, [copy]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(slide.email);
      setCopy("copied");
    } catch {
      setCopy("failed");
    }
  };

  return (
    <div className={styles.body}>
      <div className={`${styles.say} ${styles.long}`}>
        <h2>{slide.headline}</h2>
        <p className={styles.tagline}>{slide.tagline}</p>
        <div className={styles.contact}>
          <a
            className={styles.go}
            href={`mailto:${slide.email}?subject=${encodeURIComponent("Project inquiry")}`}
          >
            Email me
          </a>
          <button
            type="button"
            className={styles.copy}
            aria-label={`Copy ${slide.email}`}
            onClick={copyEmail}
          >
            {slide.email}
            {copy === "copied" ? (
              <Check aria-hidden="true" />
            ) : (
              <Copy aria-hidden="true" />
            )}
          </button>
          <span role="status">{COPY_MESSAGE[copy]}</span>
        </div>
      </div>
      <div className={styles.plate}>
        {BOLTS.map((corner) => (
          <Image
            key={corner}
            className={`${styles.bolt} ${styles[corner]}`}
            src="/ironclad-logo.webp"
            alt=""
            width={18}
            height={18}
          />
        ))}
        <ul>
          {slide.services.map((service) => (
            <li key={service.name}>
              <h3>{service.name}</h3>
              <p>{service.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
