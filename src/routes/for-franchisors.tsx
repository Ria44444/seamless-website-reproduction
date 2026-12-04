import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/franchise_strategy_meeting.webp";
import consult from "@/assets/partnership_consultation.webp";
import { CtaBand, FramedImage, NumberedList, pageHead } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/for-franchisors")({
  head: () =>
    pageHead(
      "For Franchisors — Biz Vault Inc.",
      "Franchise development, franchisee acquisition, lead generation and territory expansion support across Canada.",
    ),
  component: ForFranchisors,
});

function ForFranchisors() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <p className="eyebrow">For Franchisors</p>
          <h1 className="mt-5 text-5xl leading-[1.1] md:text-[3.4rem]">
            Your Franchise Development &amp; <em>Strategic Growth Partner</em>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Biz Vault Inc. works as an external franchise development and strategic growth partner, supporting franchise brands in expanding their networks, identifying qualified prospective franchisees and exploring new markets across Canada.
          </p>
        </div>
        <FramedImage src={hero} alt="Franchise leadership and strategic consulting meeting at Biz Vault" priority />
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1fr_2fr]">
        <div>
          <p className="eyebrow">What We Do</p>
          <h2 className="mt-4 text-4xl">Our Core Services</h2>
        </div>
        <NumberedList
          items={[
            { title: "Franchise Development & Sales Support", text: "Supporting franchise brands throughout the franchise development and sales process." },
            { title: "Franchisee Acquisition & Qualification", text: "Identifying and engaging prospective franchisees aligned with the brand's requirements and growth objectives." },
            { title: "Strategic Lead Generation", text: "Developing targeted outreach strategies to generate relevant franchise enquiries and business opportunities." },
            { title: "Territory & Market Expansion", text: "Supporting franchise brands in identifying potential markets and strategic expansion opportunities." },
          ]}
        />
      </section>

      <section className="bg-secondary">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2">
          <FramedImage src={consult} alt="One-to-one franchise partnership consultation at Biz Vault" />
          <div>
            <p className="eyebrow">Partnership Arrangements</p>
            <h2 className="mt-4 text-4xl md:text-5xl">Flexible Partnership Arrangements</h2>
            <p className="mt-5 text-lg text-muted-foreground">
              The scope of services, deliverables and commercial arrangements are discussed individually to develop a partnership aligned with the client's business needs.
            </p>
          </div>
        </div>
      </section>

      <CtaBand title="Ready to Grow Your Franchise Network?" text="Tell us about your brand and expansion objectives." to="/contact-us" hash="franchisor-enquiry" label="Partner with us" />
    </>
  );
}
