"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Container } from "@/components/ui/container";
import { services } from "@/content/services";

gsap.registerPlugin(ScrollTrigger);

const featuredServices = services.slice(0, 6);

const serviceImages = [
  "https://duboisaviation.com/wp-content/uploads/2026/08/night-vision-goggles-pilot-cockpit.jpg",
  "https://cdn.avbuyer.com/live/uploads/cms/20601_20700/20629_0676f459bd2f8bf4_969X727.jpg",
  "https://www.aviationtoday.com/wp-content/uploads/2018/04/rega650.jpg",
  "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1800&q=85",
  "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1800&q=85",
  "https://honeywellaerospace.scene7.com/is/image/honeywellaerospaceassets/hon-aero-rdr-7000-antenna-640x800",
];

const serviceCategories = [
  "Aircraft Engineering",
  "Avionics Systems",
  "Medical Aviation",
  "Manufacturing",
  "Testing & Repair",
  "Aviation Operations",
];

const cardLayouts = [
  "lg:col-span-7 lg:min-h-[600px]",
  "lg:col-span-5 lg:min-h-[600px]",
  "lg:col-span-4 lg:min-h-[500px]",
  "lg:col-span-8 lg:min-h-[500px]",
  "lg:col-span-6 lg:min-h-[520px]",
  "lg:col-span-6 lg:min-h-[520px]",
];

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      /* ==================================================== */
      /* HEADER REVEAL */
      /* ==================================================== */

      const headingItems =
        headingRef.current?.querySelectorAll(".heading-reveal");

      if (headingItems?.length) {
        gsap.fromTo(
          headingItems,
          {
            y: 45,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 84%",
              once: true,
            },
          },
        );
      }

      /* ==================================================== */
      /* CARDS */
      /* ==================================================== */

      const cards = cardsRef.current?.querySelectorAll(".service-card");

      if (cards?.length) {
        gsap.fromTo(
          cards,
          {
            y: 80,
            opacity: 0,
            scale: 0.975,
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1,
            stagger: 0.09,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 84%",
              once: true,
            },
          },
        );
      }

      /* ==================================================== */
      /* IMAGE PARALLAX */
      /* ==================================================== */

      const images = cardsRef.current?.querySelectorAll(".service-image");

      images?.forEach((image) => {
        const card = image.closest(".service-card");

        if (!card) return;

        gsap.fromTo(
          image,
          {
            yPercent: -6,
          },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.1,
            },
          },
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="services-section-heading"
      className="
        relative
        overflow-hidden
        bg-[#f7f9fc]
        py-20
        sm:py-24
        lg:py-32
      "
    >
      {/* ====================================================== */}
      {/* BACKGROUND */}
      {/* ====================================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
        "
      >
        {/* soft blue glow */}
        <div
          className="
            absolute
            left-[-220px]
            top-[120px]
            h-[560px]
            w-[560px]
            rounded-full
            bg-brand-indigo/[0.06]
            blur-[140px]
          "
        />

        <div
          className="
            absolute
            right-[-200px]
            top-[45%]
            h-[520px]
            w-[520px]
            rounded-full
            bg-blue-400/[0.05]
            blur-[130px]
          "
        />

        {/* technical grid */}
        <div
          className="
            absolute
            inset-0
            opacity-[0.035]
            [background-image:linear-gradient(to_right,#17203f_1px,transparent_1px),linear-gradient(to_bottom,#17203f_1px,transparent_1px)]
            [background-size:64px_64px]
          "
        />
      </div>

      <Container className="relative z-10">
        {/* ====================================================== */}
        {/* HEADER */}
        {/* ====================================================== */}

        <div
          ref={headingRef}
          className="
            mb-12
            grid
            gap-9
            lg:mb-16
            lg:grid-cols-[1.15fr_0.65fr]
            lg:items-end
            lg:gap-16
          "
        >
          {/* LEFT */}
          <div>
            

            <h2
              id="services-section-heading"
              className="
                heading-reveal
                max-w-4xl
                text-[2.6rem]
                font-semibold
                leading-[1.02]
                tracking-[-0.045em]
                text-brand-midnight
                sm:text-5xl
              "
            >
              Engineering solutions
              <span
                className="
                  mt-1
                  block
                  text-brand-indigo
                "
              >
                shaped around the aircraft.
              </span>
            </h2>
          </div>

          {/* RIGHT */}
          <div className="lg:pb-1">
            <p
              className="
                heading-reveal
                max-w-xl
                text-[15px]
                leading-7
                text-body/65
                sm:text-base
              "
            >
              From modifications and avionics integration to manufacturing,
              medical aviation and specialized testing, every solution is
              engineered around aircraft configuration, operational needs and
              technical documentation.
            </p>

            <div
              className="
                heading-reveal
                mt-7
                flex
                items-center
                gap-5
              "
            >
              <Link
                href="/services"
                className="
                  group
                  inline-flex
                  items-center
                  gap-3
                  text-sm
                  font-semibold
                  text-brand-midnight
                "
              >
                View all services
                <span
                  className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-full
                    bg-brand-midnight
                    text-white
                    transition-all
                    duration-300
                    group-hover:scale-105
                    group-hover:bg-brand-indigo
                  "
                >
                  <ArrowRight
                    className="
                      h-4
                      w-4
                      transition-transform
                      duration-300
                      group-hover:translate-x-0.5
                    "
                  />
                </span>
              </Link>

              
            </div>
          </div>
        </div>

        {/* ====================================================== */}
        {/* SERVICES */}
        {/* ====================================================== */}

        <div
          ref={cardsRef}
          className="
            grid
            grid-cols-1
            gap-2
            md:grid-cols-2
            lg:grid-cols-12
            lg:gap-2
          "
        >
          {featuredServices.map((service, index) => {
            const isPrimary = index === 0 || index === 3;

            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className={`
                  service-card
                  group
                  relative
                  isolate
                  min-h-[430px]
                  overflow-hidden
                  rounded-2xl
                  bg-brand-midnight

                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-brand-indigo
                  focus-visible:ring-offset-2

                  md:min-h-[470px]

                  ${cardLayouts[index]}
                `}
              >
                {/* ============================================== */}
                {/* IMAGE */}
                {/* ============================================== */}

                <div
                  className="
                    absolute
                    -inset-y-[7%]
                    inset-x-0
                    overflow-hidden
                  "
                >
                  <img
                    src={serviceImages[index]}
                    alt=""
                    loading={index === 0 ? "eager" : "lazy"}
                    className="
                      service-image
                      h-[114%]
                      w-full
                      object-cover

                      transition-transform
                      duration-[900ms]
                      ease-[cubic-bezier(.22,1,.36,1)]

                      group-hover:scale-[1.065]
                    "
                  />
                </div>

                {/* ============================================== */}
                {/* IMAGE TREATMENT */}
                {/* ============================================== */}

                {/* <div
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-[#060b19]/95
                    via-[#060b19]/42
                    to-[#060b19]/5
                  "
                /> */}

                {/* <div
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-r
                    from-[#081026]/50
                    via-transparent
                    to-transparent
                  "
                /> */}

                {/* <div
                  className="
                    absolute
                    inset-0
                    bg-brand-indigo/0
                    transition-colors
                    duration-700
                    group-hover:bg-brand-indigo/[0.10]
                  "
                /> */}

                {/* subtle inner border */}
                {/* <div
                  className="
                    pointer-events-none
                    absolute
                    inset-[1px]
                    rounded-[27px]
                    border
                    border-white/10

                    transition-colors
                    duration-500

                    group-hover:border-white/20
                  "
                /> */}

                {/* ============================================== */}
                {/* TOP META */}
                {/* ============================================== */}

                {/* <div
                  className="
                    absolute
                    inset-x-5
                    top-5
                    z-20

                    flex
                    items-start
                    justify-between

                    sm:inset-x-6
                    sm:top-6
                    lg:inset-x-7
                    lg:top-7
                  "
                >
                  <div
                    className="
                      flex
                      items-center
                      gap-3
                    "
                  >
                    <span
                      className="
                        flex
                        h-9
                        min-w-9
                        items-center
                        justify-center

                        rounded-full

                        border
                        border-white/15

                        bg-black/15

                        px-2

                        text-[11px]
                        font-semibold
                        tracking-[0.16em]
                        text-white/75

                        backdrop-blur-md
                      "
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span
                      className="
                        hidden
                        h-px
                        w-8
                        bg-white/30
                        sm:block
                      "
                    />
                  </div>

                  <div
                    className="
                      flex
                      h-11
                      w-11
                      items-center
                      justify-center

                      rounded-full

                      border
                      border-white/20

                      bg-black/10

                      text-white

                      backdrop-blur-xl

                      transition-all
                      duration-300

                      group-hover:rotate-6
                      group-hover:border-white
                      group-hover:bg-white
                      group-hover:text-brand-midnight
                    "
                  >
                    <ArrowUpRight
                      className="
                        h-[18px]
                        w-[18px]

                        transition-transform
                        duration-300

                        group-hover:-translate-y-0.5
                        group-hover:translate-x-0.5
                      "
                    />
                  </div>
                </div> */}

                {/* ============================================== */}
                {/* CONTENT */}
                {/* ============================================== */}

                <div
                  className="
                    absolute
                    inset-x-2
                    bottom-2
                    z-20

                    sm:inset-x-2.5
                    sm:bottom-2.5
                    lg:inset-x-3
                    lg:bottom-3
                  "
                >
                  <div
                    className="
                      relative
                      overflow-hidden

                      rounded-xl

                      border
                      border-white/15

                      bg-black/20

                      p-3

                      backdrop-blur-md

                      transition-all
                      duration-500

                      group-hover:border-white/25
                      group-hover:bg-[#081126]/40

                      sm:p-6
                      lg:p-7
                    "
                  >
                    {/* tiny glow */}
                    {/* <div
                      className="
                        pointer-events-none
                        absolute
                        -right-20
                        -top-20
                        h-44
                        w-44
                        rounded-full
                        bg-brand-indigo/20
                        blur-[70px]
                      "
                    /> */}

                    <div className="relative z-10">
                      {/* <div
                        className="
                          mb-4
                          flex
                          items-center
                          gap-3
                        "
                      >
                        <span
                          className="
                            rounded-full
                            border
                            border-white/15
                            bg-white/[0.06]
                            px-3
                            py-1.5
                            text-[10px]
                            font-semibold
                            uppercase
                            tracking-[0.17em]
                            text-blue-100/80
                          "
                        >
                          {serviceCategories[index]}
                        </span>
                      </div> */}

                      <h3
                        className={`
                          max-w-[700px]
                          font-medium
                          leading-[1.08]
                          tracking-[-0.03em]
                          text-white

                          ${
                            isPrimary
                              ? "text-[2rem] sm:text-4xl lg:text-[2rem]"
                              : "text-[1.8rem] sm:text-3xl lg:text-[2rem]"
                          }
                        `}
                      >
                        {service.title}
                      </h3>

                      <p
                        className="
                          mt-4
                          max-w-2xl

                          text-[13px]
                          leading-6
                          text-white/60

                          transition-colors
                          duration-300

                          group-hover:text-white/80

                          sm:text-sm
                        "
                      >
                        {service.tagline}
                      </p>

                      {/* footer */}
                      {/* <div
                        className="
                          mt-6
                          flex
                          items-center
                          justify-between
                          gap-4
                          border-t
                          border-white/10
                          pt-5
                        "
                      >
                        <span
                          className="
                            text-[11px]
                            font-semibold
                            uppercase
                            tracking-[0.16em]
                            text-white/45

                            transition-colors
                            duration-300

                            group-hover:text-white/70
                          "
                        >
                          Explore capability
                        </span>

                        <div
                          className="
                            relative
                            h-[2px]
                            w-14
                            overflow-hidden
                            rounded-full
                            bg-white/15
                          "
                        >
                          <span
                            className="
                              absolute
                              inset-0

                              origin-left
                              scale-x-0

                              bg-white

                              transition-transform
                              duration-500
                              ease-out

                              group-hover:scale-x-100
                            "
                          />
                        </div>
                      </div> */}
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* ====================================================== */}
        {/* FOOTER */}
        {/* ====================================================== */}

        {/* <div
          className="
            mt-10
            flex
            flex-col
            gap-6

            rounded-[22px]

            border
            border-brand-midnight/[0.08]

            bg-white/70

            px-5
            py-5

            backdrop-blur-xl

            sm:flex-row
            sm:items-center
            sm:justify-between

            lg:px-7
          "
        >
          <div>
            <p
              className="
                text-[11px]
                font-bold
                uppercase
                tracking-[0.17em]
                text-brand-indigo
              "
            >
              From concept to implementation
            </p>

            <p
              className="
                mt-1.5
                max-w-2xl
                text-sm
                leading-6
                text-body/55
              "
            >
              Engineering support from initial assessment through integration,
              testing and project documentation.
            </p>
          </div>

          <Link
            href="/contact"
            className="
              group
              inline-flex
              shrink-0
              items-center
              gap-3

              text-sm
              font-semibold
              text-brand-midnight

              transition-colors

              hover:text-brand-indigo
            "
          >
            Discuss your project

            <span
              className="
                flex
                h-9
                w-9
                items-center
                justify-center

                rounded-full

                border
                border-brand-midnight/10

                bg-white

                transition-all
                duration-300

                group-hover:border-brand-indigo
                group-hover:bg-brand-indigo
                group-hover:text-white
              "
            >
              <ArrowRight
                className="
                  h-4
                  w-4
                  transition-transform
                  duration-300
                  group-hover:translate-x-0.5
                "
              />
            </span>
          </Link>
        </div> */}
      </Container>
    </section>
  );
}
