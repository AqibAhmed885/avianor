import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";

interface InnerPageHeroProps {
  id: string;
  label: string;
  title: ReactNode;
  description: string;
  imageSrc: string;
  imageAlt: string;
  children?: ReactNode;
}

export function InnerPageHero({
  id,
  label,
  title,
  description,
  imageSrc,
  imageAlt,
  children,
}: InnerPageHeroProps) {
  return (
    <section
      className="relative overflow-hidden bg-violet-vector"
      aria-labelledby={id}
    >
      

      {/* <Container className="relative z-10 min-h-[80vh] "> */}
        <div className="grid items-center gap-10  lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14 xl:gap-10">
          <div className="mx-auto max-w-2xl px-6 text-center lg:mx-0 lg:max-w-xl lg:text-left">
            {/* <p className="mb-4 text-xs font-bold uppercase tracking-widest text-violet-vector">
              {label}
            </p> */}
            <h1
              id={id}
              className="max-w-3xl text-4xl font-semibold tracking-tight text-white  sm:text-5xl lg:text-6xl"
            >
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
              {description}
            </p>
            {/* {children && <div className="mt-8">{children}</div>} */}
          </div>

          <div className="relative mx-auto w-full max-w-2xl lg:max-w-none">
            {/* <div
              className="absolute -inset-3 rounded-[2rem] border border-white/10 bg-white/5"
              aria-hidden="true"
            /> */}
            <div className="relative aspect-[4/4] overflow-hidden ">
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 46vw"
                className="object-cover"
              />
              {/* <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-brand-midnight/35 via-transparent to-violet-vector/10"
                aria-hidden="true"
              /> */}
            </div>
            {/* <div
              className="absolute -bottom-4 -left-4 h-20 w-20 rounded-2xl border border-violet-vector/25 bg-brand-midnight/70 backdrop-blur"
              aria-hidden="true"
            /> */}
          </div>
        </div>
      {/* </Container> */}
    </section>
  );
}
