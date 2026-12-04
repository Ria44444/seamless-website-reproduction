import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowDown, Mail, Phone } from "lucide-react";
import { EMAIL, PHONE, PHONE_HREF, pageHead } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/contact-us")({
  head: () =>
    pageHead(
      "Contact Us — Biz Vault Inc.",
      "Enquire as a franchisor or aspiring business owner, or reach Biz Vault directly by phone or email.",
    ),
  component: ContactUs,
});

const inputCls = "mt-2 w-full border border-input bg-background px-3 py-2.5 text-sm outline-hidden focus:border-gold";

function Field({ label, required, children }: { label: string; required?: boolean; children: ReactNode }) {
  return (
    <label className="block text-xs font-semibold tracking-wider uppercase">
      {label} {required && <span className="text-destructive">*</span>}
      {children}
    </label>
  );
}

function EnquiryForm({ button, children }: { button: string; children: ReactNode }) {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };
  if (sent)
    return (
      <div className="border border-border bg-background p-10 text-center">
        <h3 className="text-3xl">Thank you for your enquiry.</h3>
        <p className="mt-3 text-muted-foreground">A member of our team will be in touch shortly.</p>
      </div>
    );
  return (
    <form onSubmit={onSubmit} className="border border-border bg-background p-6 md:p-10">
      <p className="mb-6 text-xs text-muted-foreground">Fields marked with an asterisk (*) are required.</p>
      <div className="grid gap-6 md:grid-cols-2">{children}</div>
      <button type="submit" className="mt-8 bg-navy px-6 py-3 text-xs font-semibold tracking-wider text-navy-foreground uppercase hover:opacity-90">
        {button}
      </button>
      <p className="mt-4 text-xs text-muted-foreground">By submitting, you agree to be contacted about your enquiry. See our Privacy Policy.</p>
    </form>
  );
}

function FormSection({ id, tag, title, lead, note, alt, children }: { id: string; tag: string; title: string; lead: string; note: string; alt?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={`scroll-mt-28 border-t border-border ${alt ? "bg-secondary" : ""}`}>
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1fr_2fr]">
        <div>
          <p className="eyebrow text-muted-foreground!">{tag}</p>
          <h2 className="mt-4 text-4xl">{title}</h2>
          <p className="mt-4 text-lg text-muted-foreground">{lead}</p>
          <p className="mt-6 border-t border-border pt-6 text-xs leading-relaxed text-muted-foreground">{note}</p>
        </div>
        {children}
      </div>
    </section>
  );
}

function ContactUs() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-[3fr_2fr]">
        <div>
          <p className="eyebrow text-muted-foreground!">Contact Us</p>
          <h1 className="mt-4 text-5xl leading-tight">Let's Explore Your Business Opportunities</h1>
          <p className="mt-5 text-lg text-muted-foreground">Choose the enquiry that fits you best, or reach us directly.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            {[
              ["#franchisor-enquiry", "I am a franchisor"],
              ["#business-owner-enquiry", "I am an aspiring business owner"],
            ].map(([href, label]) => (
              <a key={href} href={href} className="inline-flex items-center gap-2 border border-gold px-4 py-2.5 text-xs font-semibold tracking-wider uppercase hover:bg-gold-soft">
                {label} <ArrowDown className="size-3.5 text-gold" />
              </a>
            ))}
          </div>
        </div>
        <aside className="border border-border p-8">
          <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">Direct Inquiries</p>
          <h3 className="mt-1 text-2xl">Connect Directly</h3>
          <p className="mt-4 border-b border-border pb-6 text-sm text-muted-foreground">Our advisors work with franchise systems and qualified prospective buyers across Canada.</p>
          {[
            { icon: Phone, k: "Telephone", v: PHONE, href: PHONE_HREF },
            { icon: Mail, k: "Email", v: EMAIL, href: `mailto:${EMAIL}` },
          ].map(({ icon: Icon, k, v, href }) => (
            <a key={k} href={href} className="mt-5 flex items-center gap-4">
              <span className="grid size-10 place-items-center bg-gold-soft"><Icon className="size-4 text-gold" /></span>
              <span>
                <span className="block text-xs text-muted-foreground uppercase">{k}</span>
                <span className="font-medium">{v}</span>
              </span>
            </a>
          ))}
        </aside>
      </section>

      <FormSection id="franchisor-enquiry" tag="Form A" title="For Franchisors" lead="Tell us about your franchise brand and expansion objectives." note="All discussions remain strictly confidential. We assist franchise systems across Canada in structuring expansion roadmaps and recruiting qualified franchise owners.">
        <EnquiryForm button="Connect with us">
          <Field label="Full Name" required><input required name="name" className={inputCls} /></Field>
          <Field label="Company Name" required><input required name="company" className={inputCls} /></Field>
          <Field label="Designation"><input name="designation" className={inputCls} /></Field>
          <Field label="Email Address" required><input required type="email" name="email" className={inputCls} /></Field>
          <Field label="Telephone Number"><input type="tel" name="phone" className={inputCls} /></Field>
          <Field label="Company Website"><input name="website" className={inputCls} /></Field>
          <Field label="Target Expansion Markets"><input name="markets" className={inputCls} /></Field>
          <div className="md:col-span-2"><Field label="Business Requirements" required><textarea required rows={4} name="requirements" className={inputCls} /></Field></div>
        </EnquiryForm>
      </FormSection>

      <FormSection alt id="business-owner-enquiry" tag="Form B" title="For Prospective Business Owners" lead="Tell us about your interests, investment capacity and timeline." note="Whether you are exploring your first franchise ownership opportunity or diversifying your portfolio, our team provides strategic guidance across Canadian markets.">
        <EnquiryForm button="Explore opportunities">
          <Field label="Full Name" required><input required name="name" className={inputCls} /></Field>
          <Field label="Email Address" required><input required type="email" name="email" className={inputCls} /></Field>
          <Field label="Telephone Number"><input type="tel" name="phone" className={inputCls} /></Field>
          <Field label="Current Location (City, Province)"><input name="location" className={inputCls} /></Field>
          <Field label="Preferred Business or Industry"><input name="industry" className={inputCls} /></Field>
          <Field label="Available Investment Capital">
            <select name="capital" defaultValue="" className={inputCls}>
              <option value="">Select a range</option>
              <option>Under $50,000</option><option>$50,000 – $100,000</option><option>$100,000 – $250,000</option><option>$250,000+</option>
            </select>
          </Field>
          <Field label="Target Timeline">
            <select name="timeline" defaultValue="" className={inputCls}>
              <option value="">Select a timeline</option>
              <option>Immediately (Within 90 Days)</option><option>Next 3 to 6 Months</option><option>Just Exploring Opportunities</option>
            </select>
          </Field>
          <div className="md:col-span-2"><Field label="Additional Information"><textarea rows={4} name="info" className={inputCls} /></Field></div>
        </EnquiryForm>
      </FormSection>
    </>
  );
}
