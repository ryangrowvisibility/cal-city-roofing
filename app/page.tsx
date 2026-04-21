const PHONE = "(559) 800-2544";
const PHONE_HREF = "tel:+15598002544";
const ADDRESS = "5506 E Grant Ave, Fresno, CA 93727";
const MAPS = "https://www.google.com/maps/search/?api=1&query=Cal%20City%20Roofing&query_place_id=ChIJTeNUH6RdlIARFi3RM9GMtqw";
const LICENSE = "CSLB C39 · #1020161";

const SERVICES = [
  {
    code: "R-01",
    name: "Roof damage repair",
    desc: "Storm damage, leaks, missing shingles. Jose schedules inside the hour and often completes the repair the same visit.",
  },
  {
    code: "R-02",
    name: "Skylight leak & repair",
    desc: "Skylight diagnosis and repair. Same-day inspection, clean re-flash, and warrantied seal.",
  },
  {
    code: "R-03",
    name: "Full roof replacement",
    desc: "Residential tear-off and reroof. Jose personally oversees every project from quote to final cleanup.",
  },
  {
    code: "R-04",
    name: "Roof inspections",
    desc: "Pre-sale, post-storm, and warranty inspections. You get the report the same day — no templates, no filler.",
  },
];

const HOURS = [
  { d: "Mon", h: "7a – 8p" },
  { d: "Tue", h: "7a – 8p" },
  { d: "Wed", h: "7a – 8p" },
  { d: "Thu", h: "7a – 8p" },
  { d: "Fri", h: "7a – 8p" },
  { d: "Sat", h: "8a – 4p" },
  { d: "Sun", h: "8a – 3p" },
];

const TESTIMONIALS = [
  {
    quote: "Jose actually answers his phone. In Fresno, that is a miracle. Showed up on time for the quote, explained the work, and got the job done fast.",
    attr: "Fresno homeowner · roof inspection",
  },
  {
    quote: "His name came up over and over in searches. I called him about a leaking skylight and he was out the same day to take a look.",
    attr: "Fresno homeowner · skylight repair",
  },
  {
    quote: "I called hoping for an appointment. Jose scheduled within the hour, came out, and finished the repair the same visit — said he wanted my roof ready before the storm.",
    attr: "Fresno homeowner · emergency repair",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RoofingContractor",
  "name": "Cal City Roofing",
  "description":
    "Fresno-based roofing contractor. Roof damage repair, skylight repair, and full roof replacement. CSLB C39 licensed #1020161. 7 days a week.",
  "telephone": "+15598002544",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "5506 E Grant Ave",
    "addressLocality": "Fresno",
    "addressRegion": "CA",
    "postalCode": "93727",
    "addressCountry": "US",
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.7",
    "reviewCount": "18",
  },
  "openingHours": [
    "Mo-Fr 07:00-20:00",
    "Sa 08:00-16:00",
    "Su 08:00-15:00",
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hazard ticker */}
      <div className="hazard h-3" aria-hidden />
      <div className="bg-caution text-ink overflow-hidden border-y-2 border-ink">
        <div className="ticker font-mono text-[11px] font-bold uppercase tracking-[0.15em] py-2">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex gap-12 shrink-0">
              <span>★ 4.7 / 5.0 — 18 reviews</span>
              <span>open 7 days a week</span>
              <span>CSLB C39 licensed · #1020161</span>
              <span>Jose Medrano answers his own phone</span>
              <span>Same-day · Same-hour response</span>
              <span>Fresno · Clovis · Sanger · Selma · Madera</span>
            </div>
          ))}
        </div>
      </div>

      {/* Header */}
      <header className="bg-ink border-b border-line/40">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-5 flex items-center justify-between gap-6">
          <a href="#" className="flex items-baseline gap-3" aria-label="Cal City Roofing home">
            <span className="font-display text-3xl leading-none tracking-wide text-paper">CAL CITY</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper/60">ROOFING / FRESNO</span>
          </a>
          <nav className="hidden md:flex items-center gap-7 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/70">
            <a href="#services" className="hover:text-hv">Services</a>
            <a href="#reviews" className="hover:text-hv">Reviews</a>
            <a href="#license" className="hover:text-hv">License</a>
            <a href="#contact" className="hover:text-hv">Contact</a>
          </nav>
          <a
            href={PHONE_HREF}
            className="bg-hv text-ink px-4 py-2 font-display text-lg tracking-wider hover:bg-caution transition-colors"
          >
            {PHONE}
          </a>
        </div>
      </header>

      <main id="main" className="flex-1">
        {/* Hero */}
        <section className="relative bg-ink grain overflow-hidden border-b-4 border-hv">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10 pt-12 pb-20 lg:pt-16 lg:pb-28">
            <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-hv mb-5 flex items-center gap-3">
              <span className="w-2 h-2 bg-hv" />
              File · 1020161 · Fresno, CA
            </div>
            <h1 className="font-display uppercase leading-[0.82] tracking-[0.005em] text-[clamp(4rem,14vw,13rem)]">
              Jose<br />
              <span className="text-hv">answers</span><br />
              his <span className="text-caution">phone.</span>
            </h1>
            <p className="mt-10 text-xl lg:text-2xl text-paper/80 max-w-3xl leading-relaxed">
              Cal City Roofing is the Fresno crew homeowners can&rsquo;t stop recommending
              — because Jose Medrano picks up the phone, arrives on time, and finishes the
              repair the same visit. 18 five-star reviews. CSLB C39 licensed. Open 7 days.
            </p>
            <div className="mt-12 flex flex-wrap items-center gap-5">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-3 bg-hv text-ink px-8 py-5 font-display text-2xl uppercase tracking-[0.04em] hover:bg-caution transition-colors"
              >
                Call Jose · {PHONE}
              </a>
              <a
                href={MAPS}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-5 font-mono text-xs font-bold uppercase tracking-[0.2em] border-2 border-paper/30 hover:border-hv hover:text-hv transition-colors"
              >
                Map the shop →
              </a>
            </div>

            {/* Inline stat plate */}
            <div className="mt-20 grid grid-cols-2 md:grid-cols-4 border-2 border-line">
              {[
                { k: "4.7", v: "★ Rating" },
                { k: "18", v: "Reviews" },
                { k: "7", v: "Days / week" },
                { k: "C39", v: "CSLB license" },
              ].map((s, i) => (
                <div key={s.k} className={`p-6 lg:p-8 ${i < 3 ? "md:border-r-2" : ""} ${i < 2 ? "border-b-2 md:border-b-0" : ""} border-line`}>
                  <div className="font-display text-5xl lg:text-6xl text-hv">{s.k}</div>
                  <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-paper/60">
                    {s.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="bg-paper text-ink border-b-4 border-ink">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
            <div className="flex items-end justify-between flex-wrap gap-6 mb-12 pb-4 border-b-2 border-ink">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/70 mb-3">
                  Services / 04
                </div>
                <h2 className="font-display uppercase text-5xl lg:text-7xl leading-[0.85]">
                  What Jose<br />does fast.
                </h2>
              </div>
              <p className="max-w-md text-lg text-ink/80">
                Roofing done by the owner, not a revolving subcontractor. Jose is on every
                quote and on most of the job sites.
              </p>
            </div>
            <ol className="grid md:grid-cols-2 divide-ink border border-ink">
              {SERVICES.map((s, i) => (
                <li
                  key={s.code}
                  className={`p-6 lg:p-10 ${i !== SERVICES.length - 1 ? "border-b border-ink md:border-b" : ""} ${i % 2 === 0 ? "md:border-r md:border-ink" : ""}`}
                >
                  <div className="flex items-baseline justify-between mb-4 pb-3 border-b border-ink/20">
                    <h3 className="font-display uppercase text-3xl lg:text-4xl">{s.name}</h3>
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60">{s.code}</span>
                  </div>
                  <p className="text-lg leading-relaxed text-ink/80">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Christmas pull quote — bolder moment */}
        <section className="bg-stop text-paper border-b-4 border-ink">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
            <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-paper/80 mb-6">
              Customer testimony · verbatim
            </div>
            <blockquote className="font-display uppercase text-[clamp(2.5rem,7vw,6rem)] leading-[0.92]">
              &ldquo;Jose saved my family&rsquo;s Christmas this year.&rdquo;
            </blockquote>
            <p className="mt-8 font-mono text-sm uppercase tracking-[0.2em] text-paper/85">
              — Fresno homeowner · emergency storm repair
            </p>
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="bg-ink border-b-4 border-hv">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
            <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper/60 mb-3">
                  Reviews / 18
                </div>
                <h2 className="font-display uppercase text-5xl lg:text-7xl leading-[0.85]">
                  Fresno keeps<br /><span className="text-hv">recommending</span> him.
                </h2>
              </div>
              <div className="font-display text-7xl lg:text-8xl leading-none">
                <span className="text-hv">4.7</span>
                <span className="text-paper/40">★</span>
                <div className="font-mono text-xs uppercase tracking-[0.22em] mt-2 text-paper/60">
                  Verified Google rating
                </div>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-5 lg:gap-6">
              {TESTIMONIALS.map((t, i) => (
                <figure key={i} className="border-2 border-line p-6 lg:p-8 bg-ink-2">
                  <div className="flex items-center justify-between mb-4 border-b border-line pb-3">
                    <span className="font-display text-hv text-2xl">★★★★★</span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/50">{String(i + 1).padStart(2, "0")}/18</span>
                  </div>
                  <blockquote className="font-display uppercase text-2xl lg:text-3xl leading-[0.95]">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-paper/60 border-t border-line pt-3">
                    {t.attr}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* License & hours */}
        <section id="license" className="bg-paper text-ink border-b-4 border-ink">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16 lg:py-24 grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/70 mb-3">
                Credentials
              </div>
              <h2 className="font-display uppercase text-5xl lg:text-6xl leading-[0.88]">
                Licensed.<br />Insured.<br /><span className="underline decoration-stop decoration-8 underline-offset-4">BBB A+.</span>
              </h2>
              <div className="mt-8 plate text-xl font-bold">{LICENSE}</div>
              <p className="mt-8 text-lg text-ink/80 leading-relaxed max-w-lg">
                Cal City Roofing holds an active California Contractors State License
                Board C39 Roofing license, issued to owner Jose Adrian Mata Medrano. Every
                roof we touch is legal, insured, and answered for by the person who owns
                the name on the truck.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/70 mb-3">
                Hours · 7 days
              </div>
              <h3 className="font-display uppercase text-4xl lg:text-5xl leading-[0.88] mb-6">
                We do not<br />take weekends off.
              </h3>
              <dl className="border-2 border-ink divide-y-2 divide-ink">
                {HOURS.map((h) => (
                  <div key={h.d} className="flex items-baseline justify-between px-6 py-4">
                    <dt className="font-display text-2xl uppercase">{h.d}</dt>
                    <dd className="font-mono text-sm uppercase tracking-[0.15em]">{h.h}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="bg-ink border-b-4 border-hv">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-hv mb-4">
              Dispatch
            </div>
            <h2 className="font-display uppercase text-[clamp(3.5rem,12vw,11rem)] leading-[0.85]">
              Call now.<br /><span className="text-hv">Jose picks up.</span>
            </h2>
            <a
              href={PHONE_HREF}
              className="mt-10 inline-block font-display text-[clamp(3rem,7vw,5.5rem)] tracking-wide border-b-4 border-hv pb-1 hover:text-hv transition-colors"
            >
              {PHONE}
            </a>
            <div className="mt-16 grid md:grid-cols-3 gap-5">
              <div className="border-2 border-line p-6">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-hv mb-2">Shop</div>
                <div className="font-display text-2xl leading-tight">{ADDRESS}</div>
                <a href={MAPS} target="_blank" rel="noreferrer" className="mt-3 inline-block font-mono text-xs uppercase tracking-[0.2em] text-paper/70 hover:text-hv">
                  Google Maps →
                </a>
              </div>
              <div className="border-2 border-line p-6">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-hv mb-2">Area served</div>
                <div className="font-display text-2xl leading-tight">Fresno, Clovis, Sanger, Selma, Madera</div>
              </div>
              <div className="border-2 border-line p-6">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-hv mb-2">License</div>
                <div className="font-display text-2xl leading-tight">CSLB C39 #1020161</div>
                <div className="font-mono text-xs uppercase tracking-[0.15em] text-paper/60 mt-2">
                  Active · BBB A+ rated
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ink">
        <div className="hazard h-2" aria-hidden />
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10 flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.2em] text-paper/60">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-paper text-lg tracking-wide">CAL CITY ROOFING</span>
            <span>· Fresno, CA</span>
          </div>
          <div className="flex items-center gap-5">
            <a href={PHONE_HREF} className="hover:text-hv">{PHONE}</a>
            <span>·</span>
            <span>{LICENSE}</span>
            <span>·</span>
            <span>© {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
