"use client";

import { useEffect, useRef } from "react";
import {
  Box,
  ClipboardCheck,
  DraftingCompass,
  Ruler,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Container } from "@/components/ui/container";

gsap.registerPlugin(ScrollTrigger);

const processSteps = [
  {
    number: "1",
    phase: "ASSESS",
    title: "Initial Assessment",
    description:
      "Review the existing component or installation to establish configuration, interfaces, condition, and project requirements.",
    icon: ClipboardCheck,
    placement: "top",
  },
  {
    number: "2",
    phase: "CAPTURE",
    title: "Data Capture",
    description:
      "Capture dimensions, geometry, materials, interfaces, mounting points, and relevant technical characteristics.",
    icon: Ruler,
    placement: "bottom",
  },
  {
    number: "3",
    phase: "RECONSTRUCT",
    title: "Engineering Reconstruction",
    description:
      "Convert captured information into controlled CAD models, drawings, specifications, and interface definitions.",
    icon: DraftingCompass,
    placement: "top",
  },
  {
    number: "4",
    phase: "BUILD",
    title: "Prototype & Fabrication",
    description:
      "Use the reconstructed design to produce the required prototype, replacement article, or test specimen.",
    icon: Box,
    placement: "bottom",
  },
  {
    number: "5",
    phase: "VALIDATE",
    title: "Verification & Validation",
    description:
      "Verify dimensional, functional, installation, and project-specific requirements against the final engineering output.",
    icon: ShieldCheck,
    placement: "top",
  },
];

export function ReverseEngineeringProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const graphRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".process-heading",
        {
          opacity: 0,
          y: 28,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        ".process-main-line",
        {
          scaleX: 0,
        },
        {
          scaleX: 1,
          duration: 1.3,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: graphRef.current,
            start: "top 75%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        ".process-stem",
        {
          scaleY: 0,
        },
        {
          scaleY: 1,
          duration: 0.55,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: graphRef.current,
            start: "top 75%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        ".process-node",
        {
          opacity: 0,
          scale: 0,
        },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.12,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: graphRef.current,
            start: "top 75%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        ".process-card",
        {
          opacity: 0,
          y: 24,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: graphRef.current,
            start: "top 75%",
            once: true,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
      aria-labelledby="reverse-engineering-heading"
    >
      <Container>
        {/* ================================================= */}
        {/* HEADING */}
        {/* ================================================= */}

        <div className="mx-auto mb-14 max-w-3xl text-center lg:mb-16">
          <h2
            id="reverse-engineering-heading"
            className="
              process-heading
              text-4xl
              capitalize
              font-semibold
              leading-[1.06]
              tracking-[-0.03em]
              text-brand-midnight
              sm:text-5xl
            "
          >
            Transforming Legacy Hardware into
            <span className="block text-brand-indigo">
              Certified Engineering Intelligence
            </span>
          </h2>

          <p className="process-heading mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-body/60">
            A rigorous engineering workflow to analyze, reconstruct, and
            validate flight-critical components, delivering production-ready CAD
            and complete technical documentation.
          </p>
        </div>

        {/* ================================================= */}
        {/* DESKTOP GRAPH */}
        {/* ================================================= */}

        <div
          ref={graphRef}
          className=" relative mx-auto hidden max-w-[1240px] lg:block  "
        >
          <div className=" relative grid h-[530px] grid-cols-5 grid-rows-[220px_90px_220px] gap-x-5">
            {/* ============================================= */}
            {/* MAIN HORIZONTAL AXIS */}
            {/* ============================================= */}

            <div className="absolute left-[10%] right-[10%] top-[265px] h-px bg-[#dce2ef]" />

            <div className="process-main-line absolute left-[10%] right-[10%] top-[264px] h-[2px] origin-left bg-[repeating-linear-gradient(to_right,#5d72df_0,#5d72df_7px,transparent_7px,transparent_13px)]" />

            {/* arrows between nodes */}
            {[20, 40, 60, 80].map((position) => (
              <div
                key={position}
                style={{
                  left: `${position}%`,
                }}
                className="absolute top-[265px] z-20 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#dde3ef] bg-white text-brand-indigo shadow-[0_3px_8px_rgba(33,48,95,0.06)]"
              >
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
              </div>
            ))}

            {/* ============================================= */}
            {/* STEPS */}
            {/* ============================================= */}

            {processSteps.map((step, index) => {
              const Icon = step.icon;
              const top = step.placement === "top";

              return (
                <div
                  key={step.number}
                  style={{
                    gridColumn: index + 1,
                  }}
                  className="relative col-span-1 row-span-3 grid grid-rows-[220px_90px_220px] "
                >
                  {/* ======================================= */}
                  {/* TOP CARD */}
                  {/* ======================================= */}

                  {top && (
                    <article
                      className=" process-card group relative mx-auto mb-5 flex max-h-[195px] w-[calc(100%-14px)] max-w-[300px] self-end flex-col rounded-[22px] border border-[#e0e5ef] bg-white p-4 shadow-[0_10px_30px_rgba(25,42,85,0.055) transition-all duration-300 hover:-translate-y-1 hover:border-brand-indigo/25 hover:shadow-[0_18px_42px_rgba(34,53,105,0.1)]
  "
                    >
                      <CardContent step={step} Icon={Icon} />
                    </article>
                  )}

                  {/* ======================================= */}
                  {/* TOP STEM */}
                  {/* ======================================= */}

                  {top && (
                    <div
                      className="
                        process-stem
                        absolute
                        left-1/2
                        top-[200px]

                        h-[42px]
                        w-px

                        origin-bottom
                        -translate-x-1/2

                        border-l
                        border-dashed
                        border-brand-indigo/45
                      "
                    />
                  )}

                  {/* ======================================= */}
                  {/* NODE */}
                  {/* ======================================= */}

                  <div
                    className="
                      process-node
                      absolute
                      left-1/2
                      top-[265px]
                      z-30

                      flex
                      h-[52px]
                      w-[52px]

                      -translate-x-1/2
                      -translate-y-1/2

                      items-center
                      justify-center

                      rounded-full

                      border
                      border-white

                      bg-brand-indigo

                      shadow-[0_8px_22px_rgba(55,76,170,0.25)]
                    "
                  >
                    <span className="text-base font-semibold tracking-[0.08em] text-white">
                      {step.number}
                    </span>
                  </div>

                  {/* ======================================= */}
                  {/* BOTTOM STEM */}
                  {/* ======================================= */}

                  {!top && (
                    <div
                      className="
                        process-stem
                        absolute
                        left-1/2
                        top-[288px]

                        h-[42px]
                        w-px

                        origin-top
                        -translate-x-1/2

                        border-l
                        border-dashed
                        border-brand-indigo/45
                      "
                    />
                  )}

                  {/* ======================================= */}
                  {/* BOTTOM CARD */}
                  {/* ======================================= */}

                  {!top && (
                    <article
                      className="
                        process-card
                        group
                        relative
                        row-start-3
                        mx-auto
                        mt-5
                        flex
                        max-h-[150px]
                        w-[calc(100%-14px)]
                        max-w-[300px]
                        flex-col

                        rounded-[22px]

                        border
                        border-[#e0e5ef]

                        bg-white

                        p-5

                        shadow-[0_10px_30px_rgba(25,42,85,0.055)]

                        transition-all
                        duration-300

                        hover:-translate-y-1
                        hover:border-brand-indigo/25
                        hover:shadow-[0_18px_42px_rgba(34,53,105,0.1)]
                      "
                    >
                      <CardContent step={step} Icon={Icon} />
                    </article>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* ================================================= */}
        {/* MOBILE / TABLET */}
        {/* ================================================= */}

        <div className="relative mx-auto max-w-2xl lg:hidden">
          {/* vertical base */}
          <div className="absolute bottom-8 left-[27px] top-8 w-px bg-[#dfe4ef]" />

          {/* vertical dotted active line */}
          <div
            className="
              absolute
              bottom-8
              left-[27px]
              top-8
              w-[2px]

              bg-[repeating-linear-gradient(to_bottom,#5d72df_0,#5d72df_7px,transparent_7px,transparent_13px)]
            "
          />

          <div className="space-y-5">
            {processSteps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="process-card relative flex gap-4"
                >
                  <div
                    className="
                      process-node
                      relative
                      z-10

                      flex
                      h-14
                      w-14
                      shrink-0

                      items-center
                      justify-center

                      rounded-full

                      border-[5px]
                      border-white

                      bg-brand-indigo
                      text-white

                      shadow-[0_6px_18px_rgba(55,76,170,0.22)]
                    "
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </div>

                  <article
                    className="
                      flex-1
                      rounded-[20px]
                      border
                      border-[#e0e5ef]
                      bg-white
                      p-3
                      shadow-[0_8px_24px_rgba(25,42,85,0.045)]
                    "
                  >
                    

                    <h3 className="text-[17px] font-bold tracking-[-0.02em] text-brand-midnight">
                      {step.title}
                    </h3>

                    <p className="mt-2.5 text-[12px] leading-6 text-body/55">
                      {step.description}
                    </p>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ========================================================= */
/* CARD CONTENT */
/* ========================================================= */

function CardContent({
  step,
  Icon,
}: {
  step: (typeof processSteps)[number];
  Icon: (typeof processSteps)[number]["icon"];
}) {
  return (
    <>
      <h3
        className="
          mt-3
          text-base
          font-bold
          leading-[1.2]
          tracking-[-0.02em]
          text-brand-midnight
        "
      >
        {step.title}
      </h3>

      <p
        className="
          mt-2.5
          line-clamp-4
          text-xs
          leading-[1.2]
          text-body/55
        "
      >
        {step.description}
      </p>
    </>
  );
}
