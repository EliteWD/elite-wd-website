import type { Metadata } from "next";
import { getDictionary } from "@/content/dictionaries";
import { site } from "@/content/site";
import { href, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { LocalNav } from "@/components/layout/LocalNav";
import { ButtonLink } from "@/components/ui/Button";
import {
  CtaBand,
  FeatureTiles,
  OptionGrid,
  Photo,
  Section,
  SectionHeader,
  Split,
  StageHero,
} from "@/components/sections/Sections";
import { images } from "@/content/images";
import { HearthBanner } from "@/components/financing/Financing";

export async function generateMetadata({ params }: PageProps<"/[lang]/impact-doors">): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  return pageMetadata(lang, "doors", getDictionary(lang).meta.doors);
}

export default async function DoorsPage({ params }: PageProps<"/[lang]/impact-doors">) {
  const lang = (await params).lang as Locale;
  const { doors: t, financing, home, common, alt } = getDictionary(lang);

  return (
    <>
      <LocalNav
        title={common.nav.doors}
        links={[
          { id: "overview", label: t.localNav.overview },
          { id: "styles", label: t.localNav.styles },
          { id: "details", label: t.localNav.details },
        ]}
        cta={{ href: href(lang, "contact"), label: common.cta.estimateShort }}
      />

      <StageHero
        label={t.hero.label}
        title={t.hero.title}
        subtitle={t.hero.subtitle}
        visual={<Photo src={images.doorOpen} alt={alt.doorOpen} ratio="4 / 5" sizes="(max-width: 833px) 88vw, 480px" priority />}
        actions={
          <>
            <ButtonLink href={href(lang, "contact")}>{common.cta.estimate}</ButtonLink>
            <ButtonLink href={`tel:${site.contact.phoneHref}`} variant="outline">
              {common.cta.call} {site.contact.phone}
            </ButtonLink>
          </>
        }
      />

      <Section surface="carbon" id="overview" labelledBy="overview-title">
        <Split
          id="overview-title"
          title={t.overview.title}
          body={t.overview.body}
          visual={<Photo src={images.lockDetail} alt={alt.lockDetail} />}
        />
      </Section>

      <Section surface="obsidian" id="styles" labelledBy="styles-title">
        <SectionHeader id="styles-title" title={t.styles.title} />
        {/* Photos follow the dictionary order: sliding, multi-slide, French, entry. */}
        <OptionGrid
          items={t.styles.items.map((item, i) => ({
            ...item,
            image: [
              { src: images.doorSlidingStyle, alt: alt.doorSlidingStyle },
              { src: images.multiSlide, alt: alt.multiSlide },
              { src: images.frenchDoors, alt: alt.frenchDoors },
              { src: images.entryDoor, alt: alt.entryDoor },
            ][i],
          }))}
          columns={2}
          numbered
        />
      </Section>

      <Section surface="carbon" id="details" labelledBy="details-title">
        <SectionHeader id="details-title" title={t.details.title} />
        <FeatureTiles
          items={t.details.items.map((item, i) => {
            // Photos follow the dictionary order: multi-point lock, laminated glass, sealing.
            const photo = [{ src: images.doorMultipointLock, alt: alt.doorMultipointLock }, { src: images.glassMacro, alt: alt.glassMacro }, { src: images.doorThreshold, alt: alt.doorThreshold }][i];
            return photo ? { ...item, visual: <Photo src={photo.src} alt={photo.alt} sizes="(max-width: 733px) 90vw, 30vw" /> } : item;
          })}
        />
      </Section>

      <Section surface="carbon" tight>
        <HearthBanner lang={lang} alt={financing.bannerAlt} legal={financing.legal} />
      </Section>

      <Section surface="obsidian">
        <CtaBand
          title={home.cta.title}
          body={home.cta.body}
          actions={
            <ButtonLink href={href(lang, "contact")} size="large">
              {common.cta.estimate}
            </ButtonLink>
          }
        />
      </Section>
    </>
  );
}
