import { createFileRoute } from "@tanstack/react-router";
import whoWeAre from "@/assets/about-who-we-are.jpg";
import director from "@/assets/director.jpg";
import { FramedImage, pageHead } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/about-us")({
  head: () =>
    pageHead(
      "About Us — Biz Vault Inc.",
      "Biz Vault Inc. is a Canadian franchise development and strategic business advisory company.",
    ),
  component: AboutUs,
});

function AboutUs() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <p className="eyebrow text-muted-foreground!">About Biz Vault Inc.</p>
          <h1 className="mt-4 text-5xl md:text-6xl">Who We Are</h1>
          <p className="mt-6 text-muted-foreground">
            Biz Vault Inc. is a Canadian franchise development and strategic business advisory company focused on connecting franchise brands with aspiring entrepreneurs.
          </p>
          <p className="mt-4 text-muted-foreground">
            We support franchisors in expanding their networks while helping prospective business owners explore opportunities aligned with their individual objectives.
          </p>
        </div>
        <FramedImage src={whoWeAre} alt="Biz Vault franchise development consultants reviewing expansion criteria" priority />
      </section>

      <section className="border-y border-border bg-secondary">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center">
          <p className="eyebrow mx-auto w-fit before:mx-auto">Our Approach</p>
          <h2 className="mt-4 text-4xl md:text-5xl">Our Approach</h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Our approach is built on strategic collaboration, personalized guidance and a commitment to developing meaningful, long-term business relationships.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-[2fr_3fr]">
        <div className="relative pr-3 pb-3">
          <div className="absolute inset-0 top-3 left-3 border border-gold" aria-hidden />
          <img src={director} alt="Kabita Mukherjee, Director – Business Development & Strategic Partnerships at Biz Vault Inc." loading="lazy" className="relative aspect-[4/5] w-full object-cover object-top" />
        </div>
        <div>
          <p className="eyebrow text-muted-foreground!">Meet Our Director</p>
          <h2 className="mt-4 text-4xl md:text-5xl">Meet Our Director</h2>
          <div className="mt-8 border-l border-gold pl-6">
            <h3 className="text-2xl font-semibold">Kabita Mukherjee</h3>
            <p className="mt-1 text-sm text-gold">Director – Business Development &amp; Strategic Partnerships</p>
            <div className="mt-6 space-y-4 text-muted-foreground">
              <p>“My vision for Biz Vault is to create a trusted platform where ambitious businesses and aspiring entrepreneurs come together to explore meaningful growth opportunities.”</p>
              <p>“I believe sustainable business growth is built on the right partnerships, strategic alignment and a genuine understanding of each client's aspirations.”</p>
              <p>“At Biz Vault, our focus is not simply on facilitating business opportunities, but on building relationships that create lasting value.”</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
