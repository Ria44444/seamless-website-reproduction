import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import hero from "@/assets/franchise_strategy_meeting.webp";
import pipeline from "@/assets/franchise_pipeline_boardroom.webp";
import screening from "@/assets/franchisee_candidate_screening.webp";
import outreach from "@/assets/franchise_lead_generation_outreach.webp";
import territory from "@/assets/franchise_territory_expansion_map.webp";
import handshake from "@/assets/business_handshake_table.webp";
import { FramedImage, OutlineButton, PrimaryButton, pageHead } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Biz Vault Inc. — Connecting Franchise Brands with Aspiring Business Owners",
      "Your partner in franchise development, business ownership and strategic growth across Canada.",
    ),
  component: Index,
});

const SERVICES = [
  { title: "Franchise Development & Sales Support", text: "Supporting franchise brands throughout the franchise development and sales process.", img: pipeline, alt: "Franchise executive managing pipeline records on tablet in a bright boardroom" },
  { title: "Franchisee Acquisition & Qualification", text: "Identifying and engaging prospective franchisees aligned with the brand's requirements and growth objectives.", img: screening, alt: "Formal discussion evaluating candidate profile documents" },
  { title: "Strategic Lead Generation", text: "Developing targeted outreach strategies to generate relevant franchise enquiries and business opportunities.", img: outreach, alt: "Business advisor engaging in structured telephone outreach" },
  { title: "Territory & Market Expansion", text: "Supporting franchise brands in identifying potential markets and strategic expansion opportunities.", img: territory, alt: "Consulting team examining a Canadian regional territory expansion map" },
];

const WHY = [
  "Support for franchisors spans prospect engagement, candidate screening and sales pipeline coordination.",
  "Personalized guidance for aspiring business owners based on their interests, investment capacity and objectives.",
  "Flexible partnership arrangements are individually scoped to each business's needs.",
  "A commitment to meaningful, long-term business relationships built on strategic alignment.",
];

const STEPS = [
  { t: "Understand", d: "Listen closely to a franchise brand's model and goals, or an entrepreneur's aspirations and investment preferences." },
  { t: "Identify", d: "Develop targeted outreach to prospective franchisees and new markets, or opportunities aligned with an individual's objectives." },
  { t: "Connect", d: "Engage prospects and make introductions while maintaining professional communication." },
  { t: "Support", d: "Coordinate activity and keep both sides informed as relationships develop." },
];

function Index() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <p className="eyebrow text-muted-foreground!">Biz Vault Inc.</p>
          <h1 className="mt-5 text-5xl leading-[1.08] md:text-6xl">
            Connecting Franchise Brands <em>with Aspiring Business Owners</em>
          </h1>
          <p className="mt-6 font-serif text-xl text-foreground/90 italic">
            Your Partner in Franchise Development, Business Ownership &amp; Strategic Growth.
          </p>
          <p className="mt-5 text-muted-foreground">
            Biz Vault Inc. helps franchisors expand their networks by connecting them with qualified prospective franchisees, while guiding aspiring entrepreneurs toward suitable franchise and business opportunities across Canada.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <PrimaryButton to="/for-franchisors">Grow your franchise <ArrowRight className="size-3.5" /></PrimaryButton>
            <OutlineButton to="/find-a-business">Find a business</OutlineButton>
          </div>
          <p className="mt-10 flex items-center gap-3 border-t border-border pt-6 text-sm text-foreground/80">
            <span className="grid size-4 place-items-center rounded-full bg-gold-soft"><Check className="size-2.5 text-gold" /></span>
            Serving franchisors and aspiring business owners across Canada
          </p>
        </div>
        <FramedImage src={hero} alt="Senior franchise consultants reviewing strategic market expansion plans in a modern office" priority className="[&_img]:aspect-[6/7]" />
      </section>

      <section className="border-t border-border">
        <div className="mx-auto grid max-w-7xl md:grid-cols-2">
          {[
            { k: "Franchise Network Expansion", h: "For Franchisors", p: "Strategic franchise development, qualified franchisee acquisition and market expansion support.", to: "/for-franchisors" as const, l: "Explore franchisor services" },
            { k: "Ownership Pathways", h: "For Aspiring Business Owners", p: "Personalized guidance in identifying suitable franchise and business ownership opportunities.", to: "/find-a-business" as const, l: "Explore business opportunities" },
          ].map((c, i) => (
            <div key={c.h} className={`px-6 py-16 md:px-12 ${i === 0 ? "md:border-r md:border-border" : "border-t border-border md:border-t-0"}`}>
              <p className="eyebrow">{c.k}</p>
              <h2 className="mt-4 text-4xl">{c.h}</h2>
              <p className="mt-4 max-w-md text-muted-foreground">{c.p}</p>
              <OutlineLink to={c.to}>{c.l}</OutlineLink>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className="eyebrow">Why Biz Vault?</p>
            <h2 className="mt-4 text-4xl md:text-[2.6rem] leading-tight">Built on collaboration, focused on sustainable growth.</h2>
          </div>
          <ol className="divide-y divide-border border-t border-border">
            {WHY.map((w, i) => (
              <li key={w} className="grid grid-cols-[3.5rem_1fr] gap-4 py-6 text-lg">
                <span className="font-serif text-3xl text-gold">{String(i + 1).padStart(2, "0")}</span>
                <span>{w}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <p className="eyebrow">For Franchisors</p>
        <h2 className="mt-4 max-w-2xl text-4xl md:text-[2.5rem] leading-tight">Strategic solutions designed to support sustainable franchise growth.</h2>
        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {SERVICES.map((s) => (
            <article key={s.title} className="group border border-border">
              <img src={s.img} alt={s.alt} loading="lazy" className="aspect-[16/9] w-full object-cover" />
              <div className="p-8">
                <h3 className="text-2xl font-semibold">{s.title}</h3>
                <p className="mt-3 text-muted-foreground">{s.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-navy text-navy-foreground">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <p className="eyebrow">Our Approach</p>
          <h2 className="mt-4 max-w-xl text-4xl md:text-[2.6rem] leading-tight">A structured, personal pathway to the right partnership.</h2>
          <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.t} className="relative">
                <div className="flex items-center">
                  <span className="grid size-5 place-items-center rounded-full border border-gold"><span className="size-1.5 rounded-full bg-gold" /></span>
                  <span className="h-px flex-1 bg-navy-muted/40" />
                </div>
                <p className="mt-3 font-serif text-3xl text-gold">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-5 text-2xl">{s.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-muted">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Next Stage of Growth</p>
          <h2 className="mt-4 text-4xl md:text-5xl leading-tight">Let's Explore Your Business Opportunities.</h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Whether you are a franchise brand ready to expand or an aspiring entrepreneur exploring ownership, Biz Vault is ready to help.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <PrimaryButton to="/contact-us">Book a consultation <ArrowRight className="size-3.5" /></PrimaryButton>
            <OutlineButton to="/find-a-business">Find a business</OutlineButton>
          </div>
        </div>
        <FramedImage src={handshake} alt="Professional corporate business handshake concluding a franchise consulting agreement" />
      </section>
    </>
  );
}

function OutlineLink({ to, children }: { to: "/for-franchisors" | "/find-a-business"; children: string }) {
  return (
    <div className="mt-8">
      <OutlineButton to={to}>
        {children} <ArrowRight className="size-3.5" />
      </OutlineButton>
    </div>
  );
}
