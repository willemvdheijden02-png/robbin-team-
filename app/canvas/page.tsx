import type { CSSProperties } from "react";

/**
 * Presentatiecanvas: gemiddelde backend-structuur van een Shopify / e-com
 * winkel rond €50k omzet per maand. Bedoeld als visueel overzicht dat
 * Robbin (of een ander) kan tonen aan een klant of team.
 *
 * Opzet:
 *  - Alle relevante rollen, gegroepeerd per departement.
 *  - Per rol een tag (Essentieel / Aanrader / Scale-up / Outsourcen).
 *  - Onderaan: tool-stack en kritische observaties voor een €50k/mnd
 *    realiteit (kleine, lean teams; veel freelance / agency).
 */

type Tag = "essential" | "recommended" | "scale" | "outsource";

type Role = {
  title: string;
  tag: Tag;
  note?: string;
};

type Department = {
  name: string;
  color: string;
  blurb: string;
  roles: Role[];
};

const TAG_META: Record<Tag, { label: string; bg: string; fg: string }> = {
  essential: { label: "Essentieel", bg: "#a855f7", fg: "#fff" },
  recommended: { label: "Aanrader", bg: "#22c55e", fg: "#06251a" },
  scale: { label: "Vanaf €100k+/mnd", bg: "#f59e0b", fg: "#241500" },
  outsource: { label: "Typisch outsourced", bg: "#3b82f6", fg: "#02132e" },
};

const DEPARTMENTS: Department[] = [
  {
    name: "1. Leadership & Strategie",
    color: "#a855f7",
    blurb:
      "Eindverantwoordelijk voor visie, P&L, hiring en richting. Bij €50k/mnd vaak één persoon (founder) met meerdere petten.",
    roles: [
      { title: "Founder / Owner", tag: "essential" },
      { title: "CEO / Managing Director", tag: "essential", note: "Vaak dezelfde persoon als founder" },
      { title: "COO / Operations Director", tag: "scale" },
      { title: "Strategy / Business Manager", tag: "scale" },
      { title: "Board / Advisor", tag: "recommended", note: "1-2 externe sparringpartners" },
    ],
  },
  {
    name: "2. Marketing & Acquisitie",
    color: "#ec4899",
    blurb:
      "De grootste kostenpost én groeimotor. Op €50k/mnd is dit waar 60-80% van het werk zit. Mix van in-house lead + freelance/agency specialisten.",
    roles: [
      { title: "Head of Marketing / CMO", tag: "essential" },
      { title: "Performance Marketer — Meta Ads", tag: "essential", note: "Meta is meestal kanaal #1" },
      { title: "Performance Marketer — Google Ads (Search + PMax)", tag: "essential" },
      { title: "TikTok Ads Specialist", tag: "recommended" },
      { title: "Email Marketeer (Klaviyo)", tag: "essential", note: "Goed voor 20-35% van omzet" },
      { title: "SMS Marketeer (Postscript / Klaviyo SMS)", tag: "recommended" },
      { title: "SEO Specialist (technisch + content)", tag: "recommended" },
      { title: "Content Manager / Copywriter", tag: "recommended" },
      { title: "Social Media Manager (organic)", tag: "recommended" },
      { title: "Community Manager", tag: "scale" },
      { title: "Influencer / Affiliate Manager", tag: "recommended" },
      { title: "UGC Coördinator", tag: "recommended" },
      { title: "PR / Earned Media", tag: "scale" },
      { title: "Marketing Analyst / Attributielead", tag: "scale", note: "Triple Whale / Northbeam eigenaar" },
      { title: "Retentie / CRM Manager", tag: "scale" },
    ],
  },
  {
    name: "3. Creative",
    color: "#f97316",
    blurb:
      "Ad creatives bepalen direct de CAC. Hier is volume + iteratie belangrijker dan polish. Vrijwel altijd freelance of intern junior + senior reviewer.",
    roles: [
      { title: "Creative Director / Art Director", tag: "recommended" },
      { title: "Video Editor (ads + UGC)", tag: "essential" },
      { title: "Graphic Designer", tag: "essential" },
      { title: "Motion Designer", tag: "recommended" },
      { title: "Photographer", tag: "outsource" },
      { title: "3D / Product Render Designer", tag: "scale" },
      { title: "UGC Creators (extern pool)", tag: "essential", note: "5-15 makers in roulatie" },
      { title: "Packaging / Unboxing Designer", tag: "outsource" },
    ],
  },
  {
    name: "4. E-commerce & Web",
    color: "#06b6d4",
    blurb:
      "De winkel zelf: storefront, theme, apps, conversie. Vaak één in-house E-com Manager + freelance Shopify dev op afroep.",
    roles: [
      { title: "E-commerce Manager", tag: "essential" },
      { title: "Shopify Developer (Liquid / Theme)", tag: "outsource" },
      { title: "Frontend Developer (React / Hydrogen)", tag: "scale", note: "Alleen bij headless" },
      { title: "CRO Specialist", tag: "recommended" },
      { title: "UX / UI Designer", tag: "recommended" },
      { title: "A/B Test Manager", tag: "scale" },
      { title: "Site Merchandiser (collecties, sortering)", tag: "essential" },
      { title: "App- & Tech-Stack Manager", tag: "recommended", note: "Eigenaar van alle integraties" },
    ],
  },
  {
    name: "5. Product & Sourcing",
    color: "#eab308",
    blurb:
      "Welke SKU's komen erbij, wanneer, en bij wie? Onderschat in veel €50k-stores — slechte sourcing eet je marge in stilte op.",
    roles: [
      { title: "Product Manager / Range Planner", tag: "recommended" },
      { title: "Product Designer / Developer", tag: "recommended" },
      { title: "Sourcing / Procurement Manager", tag: "essential", note: "Onderhandelt MOQ + leadtimes" },
      { title: "Quality Control (QC) bij fabriek", tag: "recommended", note: "Extern bureau in Azië" },
      { title: "Supplier Relations Manager", tag: "scale" },
    ],
  },
  {
    name: "6. Operations & Fulfillment",
    color: "#10b981",
    blurb:
      "Voorraad in, orders uit. Op €50k/mnd zit je net op de grens van zelf doen vs. 3PL. 3PL is bijna altijd de juiste keuze.",
    roles: [
      { title: "Operations Manager", tag: "essential" },
      { title: "3PL / Warehouse Coördinator", tag: "essential", note: "Contact met Monta / Bleckmann / ShipBob" },
      { title: "Inventory Planner / Demand Planner", tag: "recommended" },
      { title: "Shipping & Carrier Manager", tag: "recommended" },
      { title: "Returns & Reverse Logistics", tag: "essential", note: "10-30% retourquote bij apparel" },
      { title: "In-house Warehouse Staff", tag: "outsource", note: "Alleen als je zelf fulfilt" },
    ],
  },
  {
    name: "7. Customer Service",
    color: "#8b5cf6",
    blurb:
      "Direct gekoppeld aan reviews, refunds en LTV. Bij €50k/mnd typisch 1 FTE of 2 part-timers, vaak via Gorgias.",
    roles: [
      { title: "Customer Service Manager", tag: "essential" },
      { title: "CS Agent — NL", tag: "essential" },
      { title: "CS Agent — EN / DE / FR", tag: "recommended", note: "Afhankelijk van markten" },
      { title: "Pre-sales / Live Chat Agent", tag: "recommended" },
      { title: "Reviews & Reputatie Manager", tag: "recommended", note: "Trustpilot + Google" },
    ],
  },
  {
    name: "8. Finance & Admin",
    color: "#64748b",
    blurb:
      "Boekhouding kun je outsourcen, maar cashflow-zicht en marge-analyse moet iemand intern bewaken. Anders blijft groei onzichtbaar onrendabel.",
    roles: [
      { title: "Bookkeeper", tag: "outsource" },
      { title: "Accountant", tag: "outsource" },
      { title: "Financial Controller", tag: "scale", note: "Vanaf ~€100k/mnd intern" },
      { title: "VAT / BTW & Internationale Compliance", tag: "outsource", note: "Bv. Taxually, Stripe Tax" },
      { title: "Payroll / HR Admin", tag: "outsource" },
    ],
  },
  {
    name: "9. Data & Analytics",
    color: "#0ea5e9",
    blurb:
      "Zonder dit raad je. Op €50k/mnd minimaal: betrouwbare nCAC, contribution margin, en attributie per kanaal.",
    roles: [
      { title: "Data Analyst", tag: "recommended" },
      { title: "Attributie Specialist (Triple Whale / Northbeam)", tag: "recommended" },
      { title: "BI / Reporting Lead", tag: "scale" },
      { title: "Marketing Mix Modeling", tag: "scale" },
    ],
  },
  {
    name: "10. Legal, Risk & Compliance",
    color: "#ef4444",
    blurb:
      "Onderbelicht tot er iets misgaat. GDPR, retouren, claims, fraude, productveiligheid. Eén goede jurist op afroep is genoeg.",
    roles: [
      { title: "Privacy / GDPR Officer (extern)", tag: "outsource" },
      { title: "Legal Advisor (T&C, retouren, claims)", tag: "outsource" },
      { title: "Tax / Customs Advisor", tag: "outsource" },
      { title: "Fraud & Chargeback Manager", tag: "scale" },
    ],
  },
  {
    name: "11. HR & People",
    color: "#d946ef",
    blurb:
      "Niet sexy, wel kritiek zodra je 5+ mensen hebt. Bij €50k/mnd vrijwel altijd door founder + extern recruiter op afroep.",
    roles: [
      { title: "HR / People Ops", tag: "scale" },
      { title: "Recruiter (extern, success fee)", tag: "outsource" },
      { title: "Office Manager / Assistant", tag: "scale" },
    ],
  },
  {
    name: "12. Tech & Integraties",
    color: "#14b8a6",
    blurb:
      "De lijm tussen Shopify, ERP, 3PL, CS, attributie en mail. Eén iemand moet hier eigenaar zijn — anders raakt iedereen data kwijt.",
    roles: [
      { title: "Tech Stack Owner / Solutions Architect", tag: "essential" },
      { title: "Zapier / Make Integration Builder", tag: "recommended" },
      { title: "IT / DevOps (headless of custom)", tag: "scale" },
      { title: "Security & Access Manager", tag: "scale" },
    ],
  },
];

const TOOL_STACK: { category: string; items: string[] }[] = [
  {
    category: "Storefront & Checkout",
    items: ["Shopify (Basic / Advanced / Plus)", "Hydrogen (headless, optioneel)", "Shop Pay", "Klarna / Riverty / iDEAL"],
  },
  {
    category: "Email & SMS",
    items: ["Klaviyo", "Postscript / Attentive", "Sendlane (alt)", "Mailchimp (te vermijden voor e-com)"],
  },
  {
    category: "Customer Service",
    items: ["Gorgias", "Zendesk", "Re:amaze", "Tidio / Intercom (chat)"],
  },
  {
    category: "Reviews & UGC",
    items: ["Yotpo", "Judge.me", "Loox", "Okendo", "Trustpilot"],
  },
  {
    category: "Attributie & Analytics",
    items: ["Triple Whale", "Northbeam", "Polar Analytics", "GA4", "Meta CAPI / Server-side tracking"],
  },
  {
    category: "Subscriptions & Upsell",
    items: ["Recharge", "Skio", "ReConvert", "AfterSell", "Rebuy"],
  },
  {
    category: "Logistiek & 3PL",
    items: ["Monta", "Bleckmann", "ShipBob", "Sendcloud", "ShipStation"],
  },
  {
    category: "Voorraad & ERP",
    items: ["Stocky", "Cogsy", "Inventory Planner", "Brightpearl", "Katana"],
  },
  {
    category: "Retouren",
    items: ["Loop Returns", "Returnly", "ReturnGO"],
  },
  {
    category: "Finance & Accounting",
    items: ["Exact Online", "Moneybird", "Xero", "QuickBooks", "Stripe Tax / Taxually"],
  },
  {
    category: "CRO & Testing",
    items: ["VWO", "Convert", "Intelligems (price testing)", "Lucky Orange / Hotjar"],
  },
  {
    category: "PIM & Content",
    items: ["Plytix", "Akeneo", "ChannelEngine (marketplaces)"],
  },
  {
    category: "Vertaling & Markten",
    items: ["Weglot", "Langify", "Shopify Markets"],
  },
];

const CRITICAL_OBSERVATIONS: { title: string; body: string }[] = [
  {
    title: "Bij €50k/mnd is een 'team' meestal 3-6 mensen + 5-10 freelancers",
    body:
      "Founder + E-com Manager + CS-agent + (intern of agency) performance marketeer is de typische in-house kern. De rest is freelance/agency. Een org-chart met 20 FTE op dit niveau is een rode vlag, geen prestatie.",
  },
  {
    title: "Marketing slokt 25-40% van omzet op — dus daar zit ook het meeste personeel",
    body:
      "Een fout in dit departement (slechte attributie, één agency die alles doet, geen creative pipeline) kost direct 10-20% marge. Verdeel taken expliciet: één eigenaar per kanaal, niet één persoon voor 'alle ads'.",
  },
  {
    title: "Zelf fulfillen onder 200 orders/dag is bijna altijd te duur",
    body:
      "Eigen warehouse betekent huur, personeel, software, retouren én eigen ziekteverzuim. 3PL kost ~€2-4 per pick — onder ~3.000 orders/maand is dat goedkoper dan een halve eigen FTE.",
  },
  {
    title: "Customer Service is geen kostenpost, het is een marketingkanaal",
    body:
      "Slechte CS = slechte reviews = hogere CAC. Bij €50k/mnd hoort minimaal 1 fulltime CS, met SLA <8u response. Macros + AI (Gorgias Auto, Siena) verlagen druk maar vervangen geen menselijke escalatie.",
  },
  {
    title: "Financieel inzicht is bijna altijd het zwakste deel",
    body:
      "Veel €50k stores weten hun ROAS wél maar hun contribution margin per SKU niet. Zonder dat optimaliseer je op het verkeerde getal. Investeer vroeg in een controller-light setup (Lightyear, Polar, of een interim controller 1 dag/week).",
  },
  {
    title: "Eén persoon moet eigenaar zijn van de tech-stack",
    body:
      "Klaviyo praat met Shopify, Shopify met 3PL, 3PL met ERP, ERP met boekhouding. Als niemand eigenaar is, ontstaan stille datalekken (dubbele orders, ontbrekende refunds). Wijs het expliciet toe — vaak de E-com Manager.",
  },
  {
    title: "Compliance is een sluipmoordenaar bij internationaal verkopen",
    body:
      "Zodra je >€10k/jaar in een EU-land verkoopt: OSS / lokale BTW. UK en VS hebben eigen regels. Negeren = bij audit 21% op de hele omzet betalen achteraf.",
  },
  {
    title: "Founders die marketing én operations doen, zijn de bottleneck",
    body:
      "Eerste hire bij ~€50k is typisch een Operations Manager óf een E-com Manager — niet nog een marketeer. Zo komt de founder los voor wat alleen de founder kan: positionering, product, partnerships.",
  },
];

const page: CSSProperties = {
  minHeight: "100vh",
  background: "#0a0a0a",
  color: "#f5f5f5",
  fontFamily:
    "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
  padding: "3rem 2rem 4rem",
};

const container: CSSProperties = {
  maxWidth: "1400px",
  margin: "0 auto",
};

const header: CSSProperties = {
  marginBottom: "2.5rem",
};

const h1: CSSProperties = {
  fontSize: "clamp(1.75rem, 3vw, 2.75rem)",
  margin: 0,
  letterSpacing: "-0.02em",
};

const subtitle: CSSProperties = {
  fontSize: "1.05rem",
  opacity: 0.7,
  marginTop: "0.5rem",
  maxWidth: "780px",
  lineHeight: 1.5,
};

const legend: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: "0.5rem",
  marginTop: "1.5rem",
};

const grid: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
  gap: "1.25rem",
};

const card = (accent: string): CSSProperties => ({
  background: "#141414",
  border: "1px solid #262626",
  borderTop: `3px solid ${accent}`,
  borderRadius: "0.75rem",
  padding: "1.25rem 1.25rem 1rem",
  display: "flex",
  flexDirection: "column",
  gap: "0.85rem",
});

const cardTitle: CSSProperties = {
  fontSize: "1.05rem",
  fontWeight: 700,
  margin: 0,
  lineHeight: 1.3,
};

const cardBlurb: CSSProperties = {
  fontSize: "0.825rem",
  lineHeight: 1.5,
  opacity: 0.65,
  margin: 0,
};

const roleRow: CSSProperties = {
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: "0.75rem",
  padding: "0.55rem 0",
  borderTop: "1px dashed #262626",
};

const roleTitle: CSSProperties = {
  fontSize: "0.875rem",
  fontWeight: 500,
  lineHeight: 1.35,
};

const roleNote: CSSProperties = {
  fontSize: "0.72rem",
  opacity: 0.55,
  marginTop: "0.15rem",
  lineHeight: 1.35,
};

const tagPill = (tag: Tag): CSSProperties => ({
  background: TAG_META[tag].bg,
  color: TAG_META[tag].fg,
  fontSize: "0.65rem",
  fontWeight: 700,
  padding: "0.2rem 0.5rem",
  borderRadius: "999px",
  whiteSpace: "nowrap",
  letterSpacing: "0.02em",
  textTransform: "uppercase",
  flexShrink: 0,
});

const sectionTitle: CSSProperties = {
  fontSize: "1.5rem",
  fontWeight: 700,
  marginTop: "3rem",
  marginBottom: "1rem",
  letterSpacing: "-0.01em",
};

const stackGrid: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
  gap: "0.75rem",
};

const stackCard: CSSProperties = {
  background: "#141414",
  border: "1px solid #262626",
  borderRadius: "0.5rem",
  padding: "0.9rem 1rem",
};

const stackCategory: CSSProperties = {
  fontSize: "0.72rem",
  textTransform: "uppercase",
  letterSpacing: "0.08em",
  opacity: 0.6,
  marginBottom: "0.4rem",
};

const stackItems: CSSProperties = {
  fontSize: "0.85rem",
  lineHeight: 1.5,
};

const observation: CSSProperties = {
  background: "#141414",
  border: "1px solid #262626",
  borderLeft: "3px solid #a855f7",
  borderRadius: "0.5rem",
  padding: "1rem 1.25rem",
  marginBottom: "0.75rem",
};

const observationTitle: CSSProperties = {
  fontSize: "0.95rem",
  fontWeight: 700,
  marginBottom: "0.35rem",
};

const observationBody: CSSProperties = {
  fontSize: "0.875rem",
  lineHeight: 1.55,
  opacity: 0.8,
  margin: 0,
};

const footer: CSSProperties = {
  marginTop: "3rem",
  paddingTop: "1.5rem",
  borderTop: "1px solid #262626",
  fontSize: "0.75rem",
  opacity: 0.5,
  textAlign: "center",
};

export default function CanvasPage() {
  return (
    <main style={page}>
      <div style={container}>
        <header style={header}>
          <h1 style={h1}>
            Backend-structuur van een Shopify-winkel — €50k/maand
          </h1>
          <p style={subtitle}>
            Alle posities die je in een gemiddelde e-com organisatie op dit
            omzetniveau tegenkomt, gegroepeerd per departement. Inclusief
            kritische kanttekeningen: wat is écht essentieel, wat is een
            aanrader, wat hoort pas vanaf €100k/maand, en wat outsource je
            beter.
          </p>

          <div style={legend}>
            {(Object.keys(TAG_META) as Tag[]).map((t) => (
              <span key={t} style={tagPill(t)}>
                {TAG_META[t].label}
              </span>
            ))}
          </div>
        </header>

        <section style={grid}>
          {DEPARTMENTS.map((d) => (
            <div key={d.name} style={card(d.color)}>
              <div>
                <h2 style={cardTitle}>{d.name}</h2>
                <p style={cardBlurb}>{d.blurb}</p>
              </div>

              <div>
                {d.roles.map((r) => (
                  <div key={r.title} style={roleRow}>
                    <div>
                      <div style={roleTitle}>{r.title}</div>
                      {r.note ? <div style={roleNote}>{r.note}</div> : null}
                    </div>
                    <span style={tagPill(r.tag)}>{TAG_META[r.tag].label}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        <h2 style={sectionTitle}>Tool-stack achter een €50k/mnd winkel</h2>
        <p style={{ ...cardBlurb, marginBottom: "1rem" }}>
          De &quot;technische backend&quot; — elke rol hierboven is eigenaar van
          één of meer van deze systemen. Niet álles draaien tegelijk; kies per
          categorie één hoofdtool.
        </p>
        <section style={stackGrid}>
          {TOOL_STACK.map((s) => (
            <div key={s.category} style={stackCard}>
              <div style={stackCategory}>{s.category}</div>
              <div style={stackItems}>{s.items.join(" · ")}</div>
            </div>
          ))}
        </section>

        <h2 style={sectionTitle}>Kritische observaties voor presentatie</h2>
        <section>
          {CRITICAL_OBSERVATIONS.map((o) => (
            <div key={o.title} style={observation}>
              <div style={observationTitle}>{o.title}</div>
              <p style={observationBody}>{o.body}</p>
            </div>
          ))}
        </section>

        <footer style={footer}>
          Canvas — Unique Consulting · backend-structuur Shopify €50k/mnd
        </footer>
      </div>
    </main>
  );
}
