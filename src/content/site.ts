/**
 * Business configuration — the ONE place to edit company facts.
 *
 * Pages, footer, SEO metadata and structured data (JSON-LD) all read from
 * here, so each fact only ever needs to be changed once.
 */

export type ServiceArea = {
  county: string;
  cities: string[];
};

export const site = {
  name: "Elite W&D Installers LLC",
  shortName: "Elite W&D Installers",
  // Production URL (canonical URLs, sitemap, hreflang, Open Graph)
  url: "https://elitewdi.com",

  contact: {
    phone: "(305) 963-8935",
    phoneHref: "+13059638935",
    email: "carlosq@elitewdi.com",
    // WhatsApp number in E.164 without "+" (empty = hidden)
    whatsapp: "",
    // Number the /text bridge page opens a text message to (the welcome
    // email's "Text me" button). Owner's cell for now; switch to the
    // GoHighLevel number (239) 360-5958 once its A2P registration is approved.
    sms: "(305) 963-8935",
    smsHref: "+13059638935",
  },

  /**
   * Service-area business: no street address is published. Only the region
   * is used, for structured data.
   */
  region: { name: "Southwest Florida", state: "FL", country: "US" },

  // Registered and insured (shown in footer, about page and structured data).
  registered: true,
  insured: true,
  // Florida contractor license number — shown in the footer when set.
  // Intentionally empty: the owner will provide it when ready.
  license: "",

  // Social profile URLs (empty string = hidden). None yet.
  social: {
    facebook: "",
    instagram: "",
    google: "",
    youtube: "",
  },

  serviceAreas: [
    {
      county: "Lee County",
      cities: ["Cape Coral", "Fort Myers", "Lehigh Acres", "Bonita Springs", "Estero"],
    },
    {
      county: "Collier County",
      cities: ["Naples"],
    },
    {
      county: "Charlotte County",
      cities: ["Port Charlotte", "Punta Gorda"],
    },
  ] as ServiceArea[],

  /**
   * Estimate form delivery: our own relay (src/app/api/estimate/route.ts),
   * which forwards to the GoHighLevel webhook set in GHL_WEBHOOK_URL.
   * Empty = the form validates and then asks the visitor to call instead.
   */
  formEndpoint: "/api/estimate",

  /**
   * Customer financing through Hearth (a broker, not a lender — Elite makes no
   * loans). Public copy must not quote $/month, number of payments or term
   * (Truth in Lending / Reg Z); the legal line lives in the dictionaries.
   */
  financing: {
    // Elite's Hearth application link (soft-pull pre-qualification).
    applyUrl: "https://l.gethearth.com/v1/r/c1KJmQnx",
    // Hearth → Marketing tools → Financing web tools → payment calculator.
    calculatorUrl: "https://homeowner.gethearth.com/v1/organizations/67448/financing/calculator",
  },

  // Meta Pixel (Events Manager → Data sources). Empty = pixel not loaded.
  metaPixelId: "1583531303036818",
  // Meta Business → Brand safety → Domains → Meta-tag method: the `content` value only.
  metaDomainVerification: "xeqxk0sb39dcuabqfu724uvkr1m0aj",
};

export const allCities = site.serviceAreas.flatMap((area) => area.cities);
