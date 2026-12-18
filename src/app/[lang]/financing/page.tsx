import type { Metadata } from "next";
import Image from "next/image";
import { getDictionary } from "@/content/dictionaries";
import { images } from "@/content/images";
import { IconBolt, IconCalendar, IconCheckCircle } from "@/components/ui/Icons";
import { site } from "@/content/site";
import { href, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { ButtonLink } from "@/components/ui/Button";
import { HearthApplyButton, HearthCalculator } from "@/components/financing/Financing";
import {
  CtaBand,
  Faq,
  FeatureTiles,
  MediaHero,
  Note,
  OptionGrid,
  ProcessSteps,
  Section,
  SectionHeader,
  TrustBar,
} from "@/components/sections/Sections";
import styles from "./financing.module.css";

/*
 * Compliance (Truth in Lending / Reg Z): no $/month, number of payments or
 * term in this page's copy — Hearth's calculator shows examples with its own
 * disclosures. Elite is not a lender; keep the legal line visible.
 */

export async function generateMetadata({ params }: PageProps<"/[lang]/financing">): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  return pageMetadata(lang, "financing", getDictionary(lang).meta.financing);
}

export default async function FinancingPage({ params }: PageProps<"/[lang]/financing">) {
  const lang = (await params).lang as Locale;
  const { financing: t, common, alt } = getDictionary(lang);
  const apply = { label: common.cta.financingOptions, newTab: t.newTab };

  return (
    <>
      <MediaHero
        compact
        label={t.hero.label}
        title={t.hero.title}
        subtitle={t.hero.subtitle}
        media={<Image src={images.financingHero} alt={alt.financingHero} fill priority sizes="(max-width: 733px) 180vw, 100vw" placeholder="blur" />}
        actions={
          <>
            <HearthApplyButton {...apply} />
            <ButtonLink href={href(lang, "contact")} variant="outline">
              {common.cta.estimate}
            </ButtonLink>
          </>
        }
      />

      <Section surface="obsidian" tight>
        <TrustBar items={t.stats} />
      </Section>

      <Section surface="carbon" labelledBy="options-title">
        <SectionHeader id="options-title" title={t.options.title} body={t.options.body} center />
        {/* Photos follow the dictionary order: personal loan, 0% card, home equity. */}
        <OptionGrid
          items={t.options.items.map((item, i) => ({
            ...item,
            image: [
              { src: images.financingPersonalLoan, alt: alt.financingPersonalLoan },
              { src: images.financingCard, alt: alt.financingCard },
              { src: images.financingHeloc, alt: alt.financingHeloc },
            ][i],
          }))}
          numbered
        />
      </Section>

      <Section surface="obsidian" id="calculator" labelledBy="calculator-title">
        <div className={styles.calculatorLayout}>
          <div>
            <SectionHeader id="calculator-title" title={t.calculator.title} body={t.calculator.body} />
            <div className={styles.actions}>
              <HearthApplyButton {...apply} />
            </div>
          </div>
          <HearthCalculator title={t.calculator.frameTitle} />
        </div>
        <Note>{t.legal}</Note>
      </Section>

      <Section surface="carbon" labelledBy="steps-title">
        <SectionHeader id="steps-title" title={t.steps.title} />
        <div className={styles.threeSteps}>
          <ProcessSteps steps={t.steps.items} />
        </div>
      </Section>

      <Section surface="obsidian" labelledBy="benefits-title">
        <SectionHeader id="benefits-title" title={t.benefits.title} />
        {/* Icons follow the dictionary order: price locked, no penalty, fast funding. */}
        <FeatureTiles
          items={t.benefits.items.map((item, i) => ({
            ...item,
            icon: [<IconCalendar key="calendar" />, <IconCheckCircle key="check" />, <IconBolt key="bolt" />][i],
          }))}
        />
      </Section>

      <Section surface="carbon" labelledBy="faq-title">
        <SectionHeader id="faq-title" title={t.faq.title} center />
        <Faq items={t.faq.items} />
      </Section>

      <Section surface="obsidian">
        <CtaBand
          title={t.cta.title}
          body={t.cta.body}
          actions={
            <>
              <HearthApplyButton {...apply} size="large" />
              <ButtonLink href={`tel:${site.contact.phoneHref}`} size="large" variant="outline">
                {common.cta.call} {site.contact.phone}
              </ButtonLink>
            </>
          }
        />
        <Note>{t.legal}</Note>
      </Section>
    </>
  );
}
