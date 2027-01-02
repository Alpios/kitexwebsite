import Image from "next/image";
import Link from "next/link";
import { COMPANY, getWhatsAppLink } from "@/constants/company";
import { brandsData } from "@/data/brands";
import { productCategories, type ProductCategorySlug } from "@/data/products";

const descriptions: Record<ProductCategorySlug, string> = {
  "printing-packaging-spares": "Rollers, grippers, suction cups and sealing parts for printing, converting and packaging lines.",
  "industrial-blades": "Slitting blades, doctor blades and cut-off knives for paper, film and foil.",
  "pneumatic-cylinders-valves": "Pneumatic cylinders, solenoid valves, air regulators and pneumatic accessories.",
  "motors-drives": "AC and DC motors, servo motors, servo drives, frequency inverters and soft starters.",
  sensors: "Proximity sensors, photoelectric sensors, optical rotary encoders, ultrasonic distance sensors and temperature controllers.",
  "cooling-fans-blowers": "Industrial cooling fans, centrifugal blowers, cabinet ventilation fans and heat extraction units.",
  "bearings-cam-followers": "Deep groove ball bearings, spherical roller bearings, tapered roller bearings, needle roller bearings and stud-type cam followers.",
  belts: "Rubber and polyurethane timing belts, V-belts, ribbed belts, flat transmission belts and conveyor belts.",
  "seals-orings": "Mechanical pump seals, rotary shaft oil seals, Viton and NBR O-rings, hydraulic wiper seals and custom gaskets.",
  "pump-spare-parts": "Pump impellers, mechanical shaft seals, wear rings, casing gaskets, carbon vanes and pump overhaul kits.",
};

const homepageTitles: Partial<Record<ProductCategorySlug, string>> = {
  "pneumatic-cylinders-valves": "Pneumatic Cylinders and Valves",
  "motors-drives": "Motors & Drives",
  "sensors": "Sensors",
  "cooling-fans-blowers": "Cooling Fans & Blowers",
  "bearings-cam-followers": "Bearings & Cam Followers",
  "belts": "Industrial Belts",
  "seals-orings": "Industrial Seals & O-Rings",
  "pump-spare-parts": "Industrial Pump Spare Parts",
};

const categoryGroups = [
  { title: "Motion & control", categories: ["pneumatic-cylinders-valves", "motors-drives", "sensors", "cooling-fans-blowers"] },
  { title: "Mechanical", categories: ["bearings-cam-followers", "belts", "seals-orings", "pump-spare-parts"] },
] as const satisfies readonly { title: string; categories: readonly ProductCategorySlug[] }[];

const featuredBrands = ["skf", "festo", "siemens", "parker", "smc", "omron"];

function quoteFor(category: ProductCategorySlug) {
  return `/request-quote?category=${category}`;
}

export function IndustrialProHome() {
  return <div className="industrial-pro">
    <section className="pro-hero">
      {/* Art-directed, precompressed WebP variants avoid loading the desktop asset on mobile. */}
      <picture>
        <source media="(max-width: 680px)" srcSet="/images/industrial-pro/industrial-pro-mobile.webp" />
        <img src="/images/industrial-pro/industrial-pro.webp" alt="Silver rollers and a paper web on an industrial printing line" fetchPriority="high" />
      </picture>
      <div className="shell pro-hero-content">
        <p className="kicker">KITEX Trading · Doha, Qatar</p>
        <h1>Industrial spare parts<br className="pro-hero-break" /> for Qatar.</h1>
        <p>Specialist sourcing for printing and packaging machinery, alongside components for a wide range of industries.</p>
        <div className="pro-actions">
          <a className="pro-primary" href="#parts">Browse products <span aria-hidden="true">↓</span></a>
          <Link className="pro-outline" href="/request-quote">Request a quote <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
    <section className="shell pro-products" id="parts" aria-labelledby="home-products">
      <div className="pro-section-intro">
        <h2 id="home-products">Product categories</h2>
        <p>Browse the parts we can help source. We confirm fit and availability when we quote.</p>
      </div>
      <article className="pro-print-feature">
        <Image src="/images/industrial-pro/industrial-pro-print-parts.webp" alt="Printing and packaging rollers and machined spare parts" width={940} height={626} sizes="(max-width: 327px) calc(100vw - 36px), (max-width: 680px) 89vw, 45vw" />
        <div className="pro-print-content">
          <h3>Printing &amp; packaging spares</h3>
          <p>{descriptions["printing-packaging-spares"]} We also source slitting blades, doctor blades and cut-off knives.</p>
          <div className="pro-print-actions">
            <Link href={quoteFor("printing-packaging-spares")}>Enquire about printing &amp; packaging spares <span aria-hidden="true">↗</span></Link>
            <Link href={quoteFor("industrial-blades")}>Enquire about industrial blades <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </article>
      <div className="pro-category-columns">
        {categoryGroups.map(({ title, categories }) => <div className="pro-category-group" key={title}>
          <h3>{title}</h3>
          <ul>{categories.map((slug) => <li key={slug}>
            <Link href={quoteFor(slug)}>
              <span><strong>{homepageTitles[slug] ?? productCategories.find((category) => category.slug === slug)?.title}</strong><span className="pro-category-description">{descriptions[slug]}</span></span>
              <span className="pro-category-arrow" aria-hidden="true">↗</span>
            </Link>
          </li>)}</ul>
        </div>)}
      </div>
      <Link className="text-link mt-5 text-primary hover:underline" href="/products">View all product details <span aria-hidden="true">↗</span></Link>
    </section>
    <section className="pro-credibility" aria-labelledby="home-company">
      <div className="shell pro-credibility-layout">
        <div className="pro-credibility-copy">
          <h2 id="home-company">UAE experience.<br />Qatar operations.</h2>
          <p>KITEX Trading brings engineering and sourcing experience from the UAE to its operations in Doha. We help buyers identify replacement components using a machine model, part reference or specification.</p>
          <Link className="text-link mt-4 text-primary hover:underline" href="/about">About KITEX <span aria-hidden="true">↗</span></Link>
        </div>
        <Image src="/images/industrial-pro/industrial-pro-operations.webp" alt="Illustrative detail of precision rollers on printing equipment" width={960} height={640} sizes="(max-width: 327px) calc(100vw - 36px), (max-width: 680px) 89vw, 45vw" />
      </div>
    </section>
    <section className="shell pro-brands" aria-labelledby="home-brands">
      <div className="pro-section-intro"><h2 id="home-brands">Supported brands</h2><p>We source industrial component brands as an independent supplier.</p></div>
      <div className="pro-brand-layout">
        <div className="pro-industrial-brands">
          <h3>Industrial components</h3>
          <ul>{featuredBrands.map((slug) => <li key={slug}>{brandsData.find((brand) => brand.slug === slug)?.name}</li>)}</ul>
          <Link className="text-link mt-3 text-primary hover:underline" href="/brands">Browse supported brands <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="pro-press-enquiry">
          <h3>Printing machinery enquiries</h3>
          <p>Share your press or packaging machine’s make, model and part reference so we can check sourcing options.</p>
          <Link className="text-link" href={quoteFor("printing-packaging-spares")}>Enquire about a machine <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
    <section className="pro-contact" data-clear-floating-controls aria-labelledby="home-contact">
      <div className="shell pro-contact-layout">
        <div>
          <h2 id="home-contact">What part do you need?</h2>
          <p>Send a part number, machine model or description to our Doha team.</p>
          <div className="pro-actions">
            <Link className="pro-primary" href="/request-quote">Request a quote <span aria-hidden="true">↗</span></Link>
            <a className="pro-outline" href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">WhatsApp <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <address><span>Doha, Qatar</span><a href={`tel:${COMPANY.phoneRaw}`}>{COMPANY.phone}</a><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></address>
      </div>
    </section>
  </div>;
}
