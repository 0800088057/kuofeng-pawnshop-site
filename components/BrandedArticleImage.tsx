import Image from "next/image";
import type { CSSProperties } from "react";
import { siteConfig } from "@/data/site";
import styles from "./BrandedArticleImage.module.css";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
};

export function BrandedArticleImage({ src, alt, width, height, priority, className = "" }: Props) {
  const appendFooter = src.includes("finance-company-loan-guide-");
  // These two illustrations extend the mascot into the footer; mask only its label.
  const preserveMascot = src.includes("car-loan-keep-car-rules") || src.includes("loan-options-comparison-table");
  const footerHeight = src.includes("process-finance") ? "10%" : src.includes("hero-finance") ? "12%" : "13%";
  return (
    <figure className={`${styles.frame} ${className}`} style={{ "--image-ratio": `${width} / ${height}`, "--footer-height": footerHeight } as CSSProperties}>
      <Image src={src} alt={alt} width={width} height={height} priority={priority} sizes="(max-width: 768px) 100vw, 1180px" />
      <figcaption className={`${styles.brand} ${appendFooter ? styles.append : ""} ${preserveMascot ? styles.center : ""}`}>
        {siteConfig.name}
      </figcaption>
    </figure>
  );
}
