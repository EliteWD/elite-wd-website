"use client";

import { useState } from "react";
import type { Dictionary } from "@/content/dictionaries/en";
import { swflCities, swflCounties, swflViewBox, type MapCounty } from "@/content/swflMap";
import { AreaChecker } from "./AreaChecker";
import styles from "./interactive.module.css";

type CountyId = NonNullable<MapCounty["id"]>;

/** County label positions in the map's coordinate space. */
const countyLabels: Record<CountyId, [number, number]> = {
  charlotte: [272, 104],
  lee: [300, 160],
  collier: [452, 430],
};

const countyId = (county: string): CountyId | null => {
  const key = county.toLowerCase().replace(" county", "");
  return key === "lee" || key === "collier" || key === "charlotte" ? key : null;
};

/** Service-area checker beside a map of Southwest Florida that lights up the city that was found. */
export function AreaExplorer({
  t,
  areas,
  contactHref,
  phone,
  phoneHref,
}: {
  t: Dictionary["areas"]["checker"];
  areas: { county: string; cities: string[] }[];
  contactHref: string;
  phone: string;
  phoneHref: string;
}) {
  const [city, setCity] = useState<string | null>(null);
  const cityCounty = new Map(areas.flatMap((a) => a.cities.map((c) => [c, countyId(a.county)] as const)));
  const activeCounty = city ? cityCounty.get(city) ?? null : null;
  const activePoint = city ? swflCities[city] : undefined;

  return (
    <div className={styles.explorer}>
      <div className={styles.explorerChecker}>
        <AreaChecker
          t={t}
          cities={areas.flatMap((a) => a.cities)}
          contactHref={contactHref}
          phone={phone}
          phoneHref={phoneHref}
          onResult={setCity}
        />
      </div>

      <figure className={styles.map} data-reveal>
        <svg viewBox={swflViewBox} role="img" aria-label={t.mapLabel}>
          {swflCounties.map((county) => (
            <path
              key={county.name}
              d={county.d}
              className={
                county.id
                  ? `${styles.mapServed} ${county.id === activeCounty ? styles.mapActive : ""}`
                  : styles.mapOther
              }
            />
          ))}

          {(Object.keys(countyLabels) as CountyId[]).map((id) => (
            <text
              key={id}
              x={countyLabels[id][0]}
              y={countyLabels[id][1]}
              className={`${styles.mapCountyLabel} ${id === activeCounty ? styles.mapCountyLabelActive : ""}`}
            >
              {id.toUpperCase()}
            </text>
          ))}

          {Object.entries(swflCities).map(([name, [x, y]]) => (
            <circle key={name} cx={x} cy={y} r={3.5} className={styles.mapDot} />
          ))}

          {city && activePoint && (
            <g key={city} className={styles.mapPin}>
              <circle cx={activePoint[0]} cy={activePoint[1]} r={16} className={styles.mapPulse} />
              <circle cx={activePoint[0]} cy={activePoint[1]} r={7} className={styles.mapPinDot} />
              <text x={activePoint[0] + 14} y={activePoint[1] + 5} className={styles.mapCityLabel}>
                {city}
              </text>
            </g>
          )}
        </svg>
      </figure>
    </div>
  );
}
