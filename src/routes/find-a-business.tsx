import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/franchisee_candidate_screening.webp";
import handshake from "@/assets/business_handshake_table.webp";
import { CtaBand, FramedImage, NumberedList, pageHead } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/find-a-business")({
  head: () =>
    pageHead(
      "Find a Business — Biz Vault Inc.",
      "Personalized guidance to identify franchise and business opportunities aligned with your goals and investment capacity.",
    ),
  component: FindABusiness,
});

function FindABusiness() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <p className="eyebrow">Find a Business</p>
          <h1 className="mt-5 text-5xl leading-[1.1] md:text-[3.4rem]">
            Discover Your Next <em>Business Opportunity</em>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Whether you are exploring business ownership for the first time or looking to expand your existing business portfolio, Biz Vault provides personalized guidance to help you identify opportunities aligned with your interests, investment capacity and long-term objectives.
          </p>
        </div>
        <FramedImage src={hero} alt="Discussion evaluating prospective business and franchise opportunities" priority />
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1fr_2fr]">
        <div>
          <p className="eyebrow">How We Help</p>
          <h2 className="mt-4 text-4xl">Our Services</h2>
        </div>
        <NumberedList
          items={[
            { title: "Franchise Opportunity Guidance" },
            { title: "Business Opportunity Identification" },
            { title: "Franchise Selection Support" },
            { title: "Introductions to Suitable Franchise Brands" },
          ]}
        />
      </section>

      <section className="bg-secondary">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2">
          <FramedImage src={handshake} alt="Business consultation handshake confirming understanding of ownership goals" />
          <div>
            <p className="eyebrow">Our Approach</p>
            <h2 className="mt-4 text-4xl md:text-5xl">Understanding comes first.</h2>
            <p className="mt-5 text-lg text-muted-foreground">
              We take the time to understand your business aspirations, investment preferences and long-term objectives before introducing you to potentially suitable opportunities.
            </p>
          </div>
        </div>
      </section>

      <CtaBand title="Start the Conversation" text="Tell us about your interests and objectives." to="/contact-us" hash="business-owner-enquiry" label="Explore your opportunities" />
    </>
  );
}
