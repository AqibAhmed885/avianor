"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu } from "lucide-react";

import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { DesktopNavigation } from "./desktop-navigation";
import { MobileNavigation } from "./mobile-navigation";
import { mainNavigation } from "@/content/navigation";

const COLLAPSE_AFTER = 120;
const SCROLL_THRESHOLD = 7;

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  const reduceMotion = useReducedMotion();

  const navItems = mainNavigation.filter((item) => item.label !== "Home");

  /* ====================================================== */
  /* SCROLL BEHAVIOUR */
  /* ====================================================== */

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const update = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;

      /*
       * Always expanded near the top.
       */
      if (currentY <= 40) {
        setCollapsed(false);
        lastScrollY.current = currentY;
        ticking.current = false;
        return;
      }

      /*
       * Ignore tiny scroll movements.
       */
      if (Math.abs(delta) < SCROLL_THRESHOLD) {
        ticking.current = false;
        return;
      }

      /*
       * Scrolling down.
       */
      if (delta > 0 && currentY > COLLAPSE_AFTER && !mobileOpen) {
        setCollapsed(true);
      }

      /*
       * Scrolling up.
       */
      if (delta < 0) {
        setCollapsed(false);
      }

      lastScrollY.current = currentY;
      ticking.current = false;
    };

    const onScroll = () => {
      if (ticking.current) return;

      ticking.current = true;
      requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      setCollapsed(false);
    }
  }, [mobileOpen]);

  const transition = {
    duration: reduceMotion ? 0 : 0.5,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <>
      <header
        className="
          pointer-events-none
          fixed
          inset-x-0
          top-0
          z-50
          px-3
          pt-3
          sm:px-5
          
          lg:px-6
        "
      >
        <motion.div
          initial={false}
          animate={{
            width: collapsed ? 220 : "100%",
            height: collapsed ? 58 : 72,
            borderRadius: collapsed ? 999 : 20,
          }}
          transition={transition}
          className="
            pointer-events-auto
            relative
            mx-auto
            max-w-[1440px]

            border
            border-white/50

            bg-white/70
            backdrop-blur-md

            shadow-[0_8px_30px_rgba(22,34,70,0.08)]
          "
        >
          {/* ================================================= */}
          {/* EXPANDED HEADER */}
          {/* ================================================= */}

          <AnimatePresence mode="wait">
            {!collapsed && (
              <motion.div
                key="expanded-header"
                initial={{
                  opacity: 0,
                  scale: 0.985,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.985,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.22,
                }}
                className="
                  grid
                  h-full
                  grid-cols-[1fr_auto_1fr] lg:gap-x-3
                  items-center

                  px-4
                  sm:px-5
                  lg:px-6
                "
              >
                {/* =========================================== */}
                {/* LEFT - LOGO */}
                {/* =========================================== */}

                <div className="flex min-w-0 items-center justify-start">
                  <Logo variant="full" />
                </div>

                {/* =========================================== */}
                {/* CENTER - NAVIGATION */}
                {/* =========================================== */}

                <nav
                  className="
                    hidden
                    items-center
                    justify-center
                    lg:flex
                  "
                  aria-label="Main navigation"
                >
                  <DesktopNavigation items={navItems} />
                </nav>

                {/* =========================================== */}
                {/* RIGHT - CTA */}
                {/* =========================================== */}

                <div
                  className="
                    hidden
                    items-center
                    justify-end
                    lg:flex
                  "
                >
                  <Button href="/contact" variant="primary" size="sm">
                    Request a Consultation
                  </Button>
                </div>

                {/* =========================================== */}
                {/* MOBILE BUTTON */}
                {/* =========================================== */}

                <div
                  className="
                    col-start-3
                    row-start-1
                    flex
                    items-center
                    justify-end
                    lg:hidden
                  "
                >
                  <button
                    ref={triggerRef}
                    type="button"
                    aria-expanded={mobileOpen}
                    aria-controls="mobile-navigation"
                    aria-label="Open navigation menu"
                    onClick={() => setMobileOpen(true)}
                    className="
                      flex
                      h-10
                      w-10
                      items-center
                      justify-center

                      rounded-xl

                      border
                      border-brand-mist/80

                      bg-brand-ice/60

                      text-body

                      transition-all
                      duration-200

                      hover:border-brand-indigo/20
                      hover:bg-brand-ice
                      hover:text-brand-indigo

                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-brand-indigo
                    "
                  >
                    <Menu className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ================================================= */}
          {/* COLLAPSED HEADER */}
          {/* ================================================= */}

          <AnimatePresence>
            {collapsed && (
              <motion.div
                key="collapsed-header"
                initial={{
                  opacity: 0,
                  scale: 0.8,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.88,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.3,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="
                  absolute
                  inset-0
                  flex
                  items-center
                  justify-center
                "
              >
                <motion.div
                  initial={{
                    y: -4,
                  }}
                  animate={{
                    y: 0,
                  }}
                  transition={{
                    duration: 0.35,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex items-center justify-center"
                >
                  <Logo variant="full" />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ================================================= */}
          {/* SMALL COLLAPSED GLOW */}
          {/* ================================================= */}

          <AnimatePresence>
            {collapsed && (
              <motion.div
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                exit={{
                  opacity: 0,
                }}
                className="
                  pointer-events-none
                  absolute
                  inset-0
                  -z-10
                  rounded-full

                  bg-gradient-to-r
                  from-brand-indigo/[0.03]
                  via-white
                  to-brand-indigo/[0.03]
                "
              />
            )}
          </AnimatePresence>
        </motion.div>
      </header>

      {/* ==================================================== */}
      {/* MOBILE DRAWER */}
      {/* ==================================================== */}

      <MobileNavigation
        items={mainNavigation}
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        triggerRef={triggerRef}
      />
    </>
  );
}
