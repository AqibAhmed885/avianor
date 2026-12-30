import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { capabilityGroups, workflowSteps } from "@/content/capabilities";
import type { CapabilityGroup } from "@/content/capabilities";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { IconRenderer } from "@/components/ui/icon-renderer";
import { ContactCta } from "@/components/sections/contact-cta";
import { InnerPageHero } from "@/components/sections/inner-page-hero";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// Metadata
// ---------------------------------------------------------------------------
export const generateMetadata = (): Metadata =>
  buildMetadata({
    title: "Capabilities",
    description:
      "Explore Avionieer Engineering Services's full range of aviation engineering capabilities — systems engineering, integration, electrical and wiring, manufacturing, testing and verification, and documentation support.",
    path: "/capabilities",
  });

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

/** Individual capability card used inside each group section */
function CapabilityCard({
  title,
  description,
  iconName,
}: {
  title: string;
  description: string;
  iconName: string;
}) {
  return (
    <div className="flex gap-4 rounded-2xl border border-brand-mist bg-white p-6 shadow-card transition-shadow duration-200 hover:shadow-card-hover">
      <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-brand-ice text-brand-indigo">
        <IconRenderer name={iconName} className="h-5 w-5" strokeWidth={1.75} />
      </div>
      <div>
        <h3 className="mb-1.5 text-sm font-bold leading-snug text-brand-midnight">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-body/70">{description}</p>
      </div>
    </div>
  );
}

/** A single capability group section with alternating background */
function CapabilityGroupSection({
  group,
  index,
}: {
  group: CapabilityGroup;
  index: number;
}) {
  const isEven = index % 2 === 0;

  return (
    <section
      className={cn("py-16 sm:py-20", isEven ? "bg-white" : "bg-brand-ice")}
      aria-labelledby={`capability-group-${index}-heading`}
    >
      <Container>
        <div className="mb-10 flex items-center gap-4">
          <div className="h-px flex-1 bg-brand-mist" aria-hidden="true" />
          <h2
            id={`capability-group-${index}-heading`}
            className="flex-shrink-0 rounded-full border border-brand-indigo/20 bg-brand-ice px-5 py-2 text-xs font-bold uppercase tracking-widest text-brand-indigo"
          >
            {group.label}
          </h2>
          <div className="h-px flex-1 bg-brand-mist" aria-hidden="true" />
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {group.capabilities.map((cap) => (
            <CapabilityCard
              key={cap.title}
              title={cap.title}
              description={cap.description}
              iconName={cap.iconName}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function CapabilitiesPage() {
  // Flatten all individual capability titles for the quick-reference section
  const allCapabilityTitles = capabilityGroups.flatMap((group) =>
    group.capabilities.map((cap) => cap.title),
  );

  return (
    <>
      {/* ------------------------------------------------------------------ */}
      {/* Hero                                                                */}
      {/* ------------------------------------------------------------------ */}
      <InnerPageHero
        id="capabilities-hero-heading"
        label="Engineering Capabilities"
        title={
          <>
            A Structured Approach to{" "}
            <span className="bg-brand-gradient-subtle bg-clip-text text-transparent">
              Every Aircraft Project
            </span>
          </>
        }
        description="Avionieer Engineering Services applies disciplined engineering methods across the complete modification lifecycle — from requirements definition and system architecture through integration, manufacturing, testing, documentation, and continued technical support."
        imageSrc="/images/heroes/capabilities.jpg"
        imageAlt="Aerospace engineer reviewing aircraft avionics and wiring"
      >
        <div className="border-t border-white/10 pt-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-blue-100/40">
            Capability Domains
          </p>
          <ul className="flex flex-wrap gap-2.5">
            {capabilityGroups.map((group) => (
              <li
                key={group.label}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-blue-100/70"
              >
                {group.label}
              </li>
            ))}
          </ul>
        </div>
      </InnerPageHero>

      {/* ------------------------------------------------------------------ */}
      {/* Capabilities Grid — one section per group, alternating bg          */}
      {/* ------------------------------------------------------------------ */}
      {capabilityGroups.map((group, index) => (
        <CapabilityGroupSection key={group.label} group={group} index={index} />
      ))}

      {/* ------------------------------------------------------------------ */}
      {/* Engineering Workflow                                                */}
      {/* ------------------------------------------------------------------ */}
      <section
        className="bg-brand-mist py-20 sm:py-24"
        aria-labelledby="workflow-heading"
      >
        <Container>
          <SectionHeading
            label="Our Process"
            heading="Engineering Workflow"
            headingAs="h2"
            body="Every Avionieer Engineering Services project follows a structured workflow designed to ensure technical rigour, clear communication, and accountable delivery at each stage."
            align="center"
            className="mx-auto mb-14"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {workflowSteps.map((step) => (
              <div
                key={step.step}
                className="relative flex gap-4 rounded-2xl border border-brand-mist bg-white p-6 shadow-card"
              >
                {/* Step number badge */}
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-brand-indigo text-xs font-bold text-white shadow-sm">
                  {String(step.step).padStart(2, "0")}
                </div>

                <div>
                  <h3 className="mb-1.5 text-sm font-bold text-brand-midnight">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-body/70">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Quick Reference List                                                */}
      {/* ------------------------------------------------------------------ */}
      <section
        className="bg-white py-20 sm:py-24"
        aria-labelledby="quick-ref-heading"
      >
        <Container>
          <SectionHeading
            label="Quick Reference"
            heading="Full Capabilities Index"
            headingAs="h2"
            body="A complete list of individual capabilities across all Avionieer Engineering Services domains."
            align="center"
            className="mx-auto mb-12"
          />

          <ul
            className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3"

            aria-label="All engineering capabilities"
          >
            {allCapabilityTitles.map((title) => (
              <li
                key={title}
                className="flex items-center gap-3 text-sm text-body/80"
              >
                <span
                  className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-indigo"
                  aria-hidden="true"
                />
                <span className="font-medium text-brand-midnight">{title}</span>
              </li>
            ))}
          </ul>

          {/* Count badge */}
          <p className="mt-10 text-center text-sm text-body/50">
            <span className="font-semibold text-brand-indigo">
              {allCapabilityTitles.length}
            </span>{" "}
            individual capabilities across{" "}
            <span className="font-semibold text-brand-indigo">
              {capabilityGroups.length}
            </span>{" "}
            engineering domains
          </p>
        </Container>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Contact CTA                                                         */}
      {/* ------------------------------------------------------------------ */}
      <ContactCta
        heading="Need engineering support for your aircraft project?"
        body="Talk to the Avionieer Engineering Services team about how our capabilities apply to your specific aircraft, modification scope, and operational requirements."
        primaryLabel="Request a Consultation"
        primaryHref="/contact"
        secondaryLabel="View Our Services"
        secondaryHref="/services"
      />
    </>
  );
}
