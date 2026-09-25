import {
  ArrowRight,
  Check,
  ClipboardCheck,
  DraftingCompass,
  Factory,
  FileCheck2,
  Headphones,
  MessageSquare,
  Settings2,
  Wrench,
} from "lucide-react";

import { Container } from "@/components/ui/container";

const steps = [
  {
    step: 1,
    title: "Consultation",
    description:
      "We discuss your aircraft, operational requirements, and project objectives.",
    icon: MessageSquare,
    phase: "Discovery",
  },
  {
    step: 2,
    title: "Aircraft & System Assessment",
    description:
      "We review existing aircraft systems, wiring, and constraints relevant to the project.",
    icon: ClipboardCheck,
    phase: "Assessment",
  },
  {
    step: 3,
    title: "Engineering Definition",
    description:
      "We define the technical approach, architecture, and project scope.",
    icon: Settings2,
    phase: "Definition",
  },
  {
    step: 4,
    title: "Design & Planning",
    description:
      "We develop drawings, installation instructions, and project documentation.",
    icon: DraftingCompass,
    phase: "Engineering",
  },
  {
    step: 5,
    title: "Manufacturing or Integration",
    description:
      "We fabricate components and integrate equipment as required.",
    icon: Factory,
    phase: "Execution",
  },
  {
    step: 6,
    title: "Installation & Testing",
    description:
      "We install and verify systems against project acceptance criteria.",
    icon: Wrench,
    phase: "Validation",
  },
  {
    step: 7,
    title: "Documentation & Delivery",
    description:
      "We deliver completed configuration records, drawings, and test data.",
    icon: FileCheck2,
    phase: "Delivery",
  },
  {
    step: 8,
    title: "Ongoing Technical Support",
    description:
      "We remain available for questions and continued support after delivery.",
    icon: Headphones,
    phase: "Support",
  },
];

export function ProcessSection() {
  return (
    <section
      className="
        relative
        bg-[#f7f8fc]
        py-20
        sm:py-24
        lg:py-28
        xl:py-32
      "
    >
      <Container>
        {/* ===================================================== */}
        {/* MOBILE / TABLET INTRO */}
        {/* ===================================================== */}

        <div className="mb-12 lg:hidden">
          <SectionIntro mobile />
        </div>

        {/* ===================================================== */}
        {/* DESKTOP LAYOUT */}
        {/* ===================================================== */}

        <div
          className="
            grid
            gap-14

            lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]
            lg:items-stretch
            lg:gap-16

            xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]
            xl:gap-24
          "
        >
          {/* =================================================== */}
          {/* LEFT STICKY COLUMN */}
          {/* =================================================== */}

          <div className="relative hidden lg:block ">
            <div
              className="
                sticky
                top-[110px]
                max-w-[660px]
              "
            >
              <SectionIntro />

              

              {/* =============================================== */}
              {/* DECORATIVE DIRECTION */}
              {/* =============================================== */}

              <div
                className="
                  mt-11
                  flex
                  max-w-[450px]
                  items-center
                  gap-4
                "
              >
                <div className="h-px flex-1 bg-brand-midnight/10" />

                <span
                  className="
                    flex
                    h-10
                    w-10
                    shrink-0
                    items-center
                    justify-center

                    rounded-full

                    border
                    border-brand-indigo/10

                    bg-white

                    text-brand-indigo

                    shadow-[0_5px_18px_rgba(30,45,90,0.06)]
                  "
                >
                  <ArrowRight
                    className="h-4 w-4"
                    strokeWidth={1.8}
                  />
                </span>
              </div>
            </div>
          </div>

          {/* =================================================== */}
          {/* RIGHT PROCESS TIMELINE */}
          {/* =================================================== */}

          <div className="relative">
            {/* base vertical line */}
            <div
              className="
                absolute
                bottom-[85px]
                left-[27px]
                top-[30px]

                w-px

                bg-[#dce2ed]

                sm:left-[31px]
              "
            />

            {/* dotted active line */}
            <div
              className="
                absolute
                bottom-[85px]
                left-[27px]
                top-[30px]

                w-[2px]

                bg-[repeating-linear-gradient(to_bottom,#6074df_0,#6074df_7px,transparent_7px,transparent_14px)]

                sm:left-[31px]
              "
            />

            <ol
              className="
                space-y-5
                sm:space-y-6
              "
              aria-label="Engineering process steps"
            >
              {steps.map((step) => {
                const Icon = step.icon;

                return (
                  <li
                    key={step.step}
                    className="
                      group
                      relative

                      grid
                      grid-cols-[56px_minmax(0,1fr)]
                      gap-4

                      sm:grid-cols-[64px_minmax(0,1fr)]
                      sm:gap-5
                    "
                  >
                    {/* ========================================= */}
                    {/* PROCESS NODE */}
                    {/* ========================================= */}

                    <div
                      className="
                        relative
                        z-10

                        flex
                        h-14
                        w-14
                        items-center
                        justify-center

                        rounded-full

                        border-[5px]
                        border-[#f7f8fc]

                        bg-white
                        text-brand-indigo

                        shadow-[0_6px_20px_rgba(31,47,90,0.11)]

                        transition-all
                        duration-300
                        ease-out

                        group-hover:scale-[1.06]
                        group-hover:bg-brand-indigo
                        group-hover:text-white
                        group-hover:shadow-[0_10px_28px_rgba(70,88,190,0.24)]

                        sm:h-16
                        sm:w-16
                        sm:border-[6px]
                      "
                    >
                      <Icon
                        className="
                          h-5
                          w-5
                          sm:h-[22px]
                          sm:w-[22px]
                        "
                        strokeWidth={1.7}
                      />
                    </div>

                    {/* ========================================= */}
                    {/* CARD */}
                    {/* ========================================= */}

                    <article
                      className="
                        relative
                        min-w-0
                        overflow-hidden

                        rounded-[22px]

                        border
                        border-[#e0e5ee]

                        bg-white

                        px-5
                        py-5

                        shadow-[0_8px_26px_rgba(28,43,82,0.04)]

                        transition-all
                        duration-300
                        ease-out

                        group-hover:-translate-y-[2px]
                        group-hover:border-brand-indigo/25
                        group-hover:shadow-[0_18px_45px_rgba(30,48,99,0.085)]

                        sm:px-7
                        sm:py-6
                      "
                    >
                      {/* hover top line */}
                      <div
                        className="
                          absolute
                          inset-x-0
                          top-0

                          h-[2px]

                          origin-left
                          scale-x-0

                          bg-brand-indigo

                          transition-transform
                          duration-500
                          ease-out

                          group-hover:scale-x-100
                        "
                      />

                      <div
                        className="
                          flex
                          items-start
                          justify-between
                          gap-5
                        "
                      >
                        <div className="min-w-0 flex-1">
                          {/* metadata */}
                          {/* <div
                            className="
                              mb-3
                              flex
                              flex-wrap
                              items-center
                              gap-2.5
                            "
                          >
                            <span
                              className="
                                text-[10px]
                                font-bold
                                tracking-[0.18em]
                                text-brand-indigo
                              "
                            >
                              {String(step.step).padStart(2, "0")}
                            </span>


                            <span
                              className="
                                rounded-full

                                bg-brand-ice

                                px-2.5
                                py-1

                                text-[8px]
                                font-bold
                                uppercase
                                tracking-[0.12em]

                                text-brand-indigo
                              "
                            >
                              {step.phase}
                            </span>
                          </div> */}

                          {/* title */}
                          <h3
                            className="
                              text-[17px]
                              font-bold
                              leading-[1.25]
                              tracking-[-0.025em]

                              text-brand-midnight

                              sm:text-[19px]
                            "
                          >
                            {step.title}
                          </h3>

                          {/* description */}
                          <p
                            className="
                              mt-2.5
                              max-w-[560px]

                              text-[12px]
                              leading-6
                              text-body/55

                              sm:text-[13px]
                            "
                          >
                            {step.description}
                          </p>
                        </div>

                        {/* watermark number */}
                        <span
                          aria-hidden="true"
                          className="
                            hidden
                            shrink-0
                            select-none

                            text-[3.2rem]
                            font-semibold
                            leading-none
                            tracking-[-0.07em]

                            text-brand-midnight/[0.04]

                            transition-colors
                            duration-300

                            group-hover:text-brand-indigo/[0.075]

                            md:block
                          "
                        >
                          {String(step.step).padStart(2, "0")}
                        </span>
                      </div>
                    </article>
                  </li>
                );
              })}
            </ol>

            
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ========================================================= */
/* INTRO */
/* ========================================================= */

function SectionIntro({
  mobile = false,
}: {
  mobile?: boolean;
}) {
  return (
    <div>
      {/* label */}
      {/* <div className="mb-5 flex items-center gap-3">
        <span className="h-px w-9 bg-brand-indigo/35" />

        <span
          className="
            text-[11px]
            font-bold
            uppercase
            tracking-[0.22em]
            text-brand-indigo
          "
        >
          How We Work
        </span>
      </div> */}

      {/* heading */}
      <h2
        className={`
          max-w-[660px]

          font-medium
          leading-[1.1]
         capitalize

          text-brand-midnight

          ${mobile
            ? "text-[2.5rem] sm:text-5xl"
            : "text-[3.35rem] xl:text-6xl"
          }
        `}
      >
        A clear path from

        <span className="mt-1 block text-brand-indigo">
          concept to delivery.
        </span>
      </h2>

      {/* description */}
      <p
        className="
          mt-6
          max-w-[500px]

          text-[15px]
          leading-7
          text-body/60

          sm:text-base
        "
      >
        Every project follows a structured engineering process from initial
        consultation and system assessment through integration, testing,
        documentation, and continued technical support.
      </p>
    </div>
  );
}