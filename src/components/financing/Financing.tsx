import Image from "next/image";
import Link from "next/link";
import type { ComponentProps } from "react";
import { site } from "@/content/site";
import { hearthBanner } from "@/content/images";
import { href, type Locale } from "@/lib/i18n";
import { ButtonLink } from "@/components/ui/Button";
import styles from "./financing.module.css";

/**
 * Hearth application link (soft-pull pre-qualification) — opens in a new tab.
 * Deliberately sends no Meta Pixel event: Lead stays reserved for the estimate form.
 */
export function HearthApplyButton({
  label,
  newTab,
  ...rest
}: { label: string; newTab: string } & Omit<ComponentProps<typeof ButtonLink>, "href" | "children">) {
  return (
    <ButtonLink href={site.financing.applyUrl} target="_blank" rel="noopener" {...rest}>
      {label}
      <span className="visually-hidden"> {newTab}</span>
    </ButtonLink>
  );
}

/** Elite × Hearth partner banner, linking to the financing page. */
export function HearthBanner({ lang, alt, legal }: { lang: Locale; alt: string; legal: string }) {
  return (
    <div>
      <Link href={href(lang, "financing")} className={styles.banner}>
        <Image src={hearthBanner[lang]} alt={alt} sizes="(max-width: 1068px) 100vw, 980px" className={styles.bannerImage} />
      </Link>
      {/* The artwork carries the legal line too, but it is unreadable on phones. */}
      <p className={`t-caption ${styles.legal}`}>{legal}</p>
    </div>
  );
}

/** Hearth's embeddable monthly-payment calculator (Hearth → Marketing tools → Financing web tools). */
export function HearthCalculator({ title }: { title: string }) {
  return (
    <div className={styles.calculator}>
      <iframe src={site.financing.calculatorUrl} title={title} loading="lazy" className={styles.calculatorFrame} />
    </div>
  );
}
