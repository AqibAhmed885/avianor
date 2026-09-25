"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown, X } from "lucide-react";

import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/content/navigation";

interface MobileNavigationProps {
  items: NavItem[];
  isOpen: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
}

export function MobileNavigation({
  items,
  isOpen,
  onClose,
  triggerRef,
}: MobileNavigationProps) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const [openGroup, setOpenGroup] = useState<string | null>(null);

  /* ====================================================== */
  /* CLOSE */
  /* ====================================================== */

  const handleClose = useCallback(() => {
    onClose();

    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, [onClose, triggerRef]);

  /* ====================================================== */
  /* BODY SCROLL LOCK */
  /* ====================================================== */

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  /* ====================================================== */
  /* INITIAL FOCUS */
  /* ====================================================== */

  useEffect(() => {
    if (!isOpen) return;

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 100);

    return () => {
      window.clearTimeout(timer);
    };
  }, [isOpen]);

  /* ====================================================== */
  /* CLOSE AFTER ROUTE CHANGE */
  /* ====================================================== */

  useEffect(() => {
    if (isOpen) {
      onClose();
    }

    setOpenGroup(null);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  /* ====================================================== */
  /* AUTO OPEN ACTIVE GROUP */
  /* ====================================================== */

  useEffect(() => {
    if (!isOpen) return;

    const activeParent = items.find((item) =>
      item.children?.some((child) => isPathActive(pathname, child.href)),
    );

    if (activeParent) {
      setOpenGroup(activeParent.label);
    }
  }, [isOpen, items, pathname]);

  /* ====================================================== */
  /* ESCAPE + FOCUS TRAP */
  /* ====================================================== */

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleClose();
        return;
      }

      if (event.key !== "Tab") return;

      const panel = panelRef.current;

      if (!panel) return;

      const focusableElements = panel.querySelectorAll<HTMLElement>(
        `
          a[href],
          button:not([disabled]),
          [tabindex]:not([tabindex="-1"])
        `,
      );

      if (!focusableElements.length) return;

      const first = focusableElements[0];
      const last = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleClose]);

  const animationDuration = reduceMotion ? 0 : 0.4;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* ================================================= */}
          {/* BACKDROP */}
          {/* ================================================= */}

          <motion.button
            type="button"
            aria-label="Close navigation menu"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.3,
            }}
            onClick={handleClose}
            className="
              fixed
              inset-0
              z-40

              bg-[#101936]/45

              backdrop-blur-[6px]

              lg:hidden
            "
          />

          {/* ================================================= */}
          {/* DRAWER */}
          {/* ================================================= */}

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Main navigation"
            initial={{
              x: "105%",
              opacity: 0,
              scale: 0.96,
            }}
            animate={{
              x: 0,
              opacity: 1,
              scale: 1,
            }}
            exit={{
              x: "105%",
              opacity: 0,
              scale: 0.97,
            }}
            transition={{
              duration: animationDuration,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              fixed
              bottom-3
              right-3
              top-3
              z-50

              flex
              w-[calc(100%-24px)]
              max-w-[420px]
              flex-col

              overflow-hidden

              rounded-[28px]

              border
              border-white/80

              bg-white/95

              shadow-[0_30px_100px_rgba(12,26,58,0.28)]

              backdrop-blur-2xl

              sm:bottom-4
              sm:right-4
              sm:top-4
              sm:w-[390px]

              lg:hidden
            "
          >
            {/* =============================================== */}
            {/* HEADER */}
            {/* =============================================== */}

            <div
              className="
                relative

                flex
                min-h-[76px]
                shrink-0
                items-center
                justify-between

                border-b
                border-brand-mist/70

                px-5
              "
            >
              <div className="flex min-w-0 items-center">
                <Logo variant="full" />
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleClose}
                aria-label="Close navigation menu"
                className="
                  flex
                  h-10
                  w-10
                  shrink-0
                  items-center
                  justify-center

                  rounded-xl

                  border
                  border-brand-mist/80

                  bg-brand-ice/50

                  text-brand-midnight

                  transition-all
                  duration-200

                  hover:rotate-90
                  hover:border-brand-indigo/20
                  hover:bg-brand-ice
                  hover:text-brand-indigo

                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-brand-indigo/40
                  focus-visible:ring-offset-2
                "
              >
                <X
                  className="h-[18px] w-[18px]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* =============================================== */}
            {/* NAVIGATION */}
            {/* =============================================== */}

            <nav
              aria-label="Mobile navigation"
              className="
                min-h-0
                flex-1

                overflow-y-auto
                overscroll-contain

                px-4
                py-5

                [scrollbar-width:none]
                [&::-webkit-scrollbar]:hidden
              "
            >
              <motion.ul
                initial="hidden"
                animate="visible"
                className="space-y-1.5"
              >
                {items.map((item, index) => {
                  const hasChildren = !!item.children?.length;

                  const isGroupOpen = openGroup === item.label;

                  const isActive = checkItemActive(pathname, item);

                  return (
                    <motion.li
                      key={item.label}
                      variants={{
                        hidden: {
                          opacity: 0,
                          x: 18,
                        },
                        visible: {
                          opacity: 1,
                          x: 0,
                          transition: {
                            duration: reduceMotion ? 0 : 0.35,
                            delay: reduceMotion ? 0 : index * 0.045 + 0.08,
                            ease: [0.22, 1, 0.36, 1],
                          },
                        },
                      }}
                    >
                      {hasChildren ? (
                        <div>
                          {/* ================================= */}
                          {/* GROUP BUTTON */}
                          {/* ================================= */}

                          <button
                            type="button"
                            aria-expanded={isGroupOpen}
                            onClick={() =>
                              setOpenGroup(isGroupOpen ? null : item.label)
                            }
                            className={cn(
                              `
                                group/nav
                                relative

                                flex
                                min-h-[52px]
                                w-full
                                items-center
                                justify-between

                                overflow-hidden

                                rounded-2xl

                                px-4

                                text-left

                                text-[15px]
                                font-semibold
                                tracking-[-0.01em]

                                transition-colors
                                duration-200

                                focus-visible:outline-none
                                focus-visible:ring-2
                                focus-visible:ring-brand-indigo/40
                              `,

                              isActive || isGroupOpen
                                ? `
                                  bg-brand-ice
                                  text-brand-midnight
                                `
                                : `
                                  text-brand-midnight/85

                                  hover:bg-brand-ice/60
                                  hover:text-brand-midnight
                                `,
                            )}
                          >
                            {/* active accent */}
                            {isActive && (
                              <motion.span
                                layoutId="mobile-active-parent"
                                className="
                                  absolute
                                  bottom-2
                                  left-0
                                  top-2

                                  w-[3px]

                                  rounded-r-full

                                  bg-brand-indigo
                                "
                              />
                            )}

                            <span className="relative">{item.label}</span>

                            <motion.span
                              animate={{
                                rotate: isGroupOpen ? 180 : 0,
                              }}
                              transition={{
                                duration: 0.25,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="
                                flex
                                h-8
                                w-8
                                items-center
                                justify-center

                                rounded-lg

                                bg-white/70

                                text-body/70

                                transition-colors

                                group-hover/nav:text-brand-indigo
                              "
                            >
                              <ChevronDown
                                className="h-4 w-4"
                                aria-hidden="true"
                              />
                            </motion.span>
                          </button>

                          {/* ================================= */}
                          {/* SUBMENU */}
                          {/* ================================= */}

                          <AnimatePresence initial={false}>
                            {isGroupOpen && (
                              <motion.div
                                initial={{
                                  height: 0,
                                  opacity: 0,
                                }}
                                animate={{
                                  height: "auto",
                                  opacity: 1,
                                }}
                                exit={{
                                  height: 0,
                                  opacity: 0,
                                }}
                                transition={{
                                  height: {
                                    duration: reduceMotion ? 0 : 0.32,
                                    ease: [0.22, 1, 0.36, 1],
                                  },
                                  opacity: {
                                    duration: reduceMotion ? 0 : 0.22,
                                  },
                                }}
                                className="overflow-hidden"
                              >
                                <ul
                                  className="
                                    relative
                                    ml-5
                                    mt-1.5
                                    space-y-1

                                    border-l
                                    border-brand-mist

                                    pb-1
                                    pl-3
                                  "
                                >
                                  {item.children!.map((child, childIndex) => {
                                    const childActive = isPathActive(
                                      pathname,
                                      child.href,
                                    );

                                    return (
                                      <motion.li
                                        key={child.href}
                                        initial={{
                                          opacity: 0,
                                          x: 10,
                                        }}
                                        animate={{
                                          opacity: 1,
                                          x: 0,
                                        }}
                                        transition={{
                                          duration: reduceMotion ? 0 : 0.25,
                                          delay: reduceMotion
                                            ? 0
                                            : childIndex * 0.035,
                                        }}
                                      >
                                        <Link
                                          href={child.href}
                                          onClick={handleClose}
                                          className={cn(
                                            `
                                                group/child
                                                relative

                                                flex
                                                min-h-[44px]
                                                items-center

                                                rounded-xl

                                                px-3
                                                py-2

                                                text-[14px]
                                                font-medium

                                                transition-all
                                                duration-200

                                                focus-visible:outline-none
                                                focus-visible:ring-2
                                                focus-visible:ring-brand-indigo/40
                                              `,

                                            childActive
                                              ? `
                                                  bg-brand-ice/80
                                                  text-brand-midnight
                                                `
                                              : `
                                                  text-body/75

                                                  hover:bg-brand-ice/60
                                                  hover:text-brand-midnight
                                                `,
                                          )}
                                        >
                                          {/* child dot */}
                                          <span
                                            className={cn(
                                              `
                                                  mr-3

                                                  h-1.5
                                                  w-1.5

                                                  shrink-0

                                                  rounded-full

                                                  transition-all
                                                  duration-200
                                                `,

                                              childActive
                                                ? `
                                                    scale-100
                                                    bg-brand-indigo
                                                  `
                                                : `
                                                    bg-brand-midnight/20

                                                    group-hover/child:bg-brand-indigo/50
                                                  `,
                                            )}
                                          />

                                          {child.label}
                                        </Link>
                                      </motion.li>
                                    );
                                  })}
                                </ul>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        /* ================================= */
                        /* NORMAL ITEM */
                        /* ================================= */

                        <Link
                          href={item.href}
                          onClick={handleClose}
                          className={cn(
                            `
                              group
                              relative

                              flex
                              min-h-[52px]
                              items-center

                              overflow-hidden

                              rounded-2xl

                              px-4

                              text-[15px]
                              font-semibold
                              tracking-[-0.01em]

                              transition-all
                              duration-200

                              focus-visible:outline-none
                              focus-visible:ring-2
                              focus-visible:ring-brand-indigo/40
                            `,

                            isActive
                              ? `
                                bg-brand-ice
                                text-brand-midnight
                              `
                              : `
                                text-brand-midnight/85

                                hover:bg-brand-ice/60
                                hover:text-brand-midnight
                              `,
                          )}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="mobile-active-parent"
                              className="
                                absolute
                                bottom-2
                                left-0
                                top-2

                                w-[3px]

                                rounded-r-full

                                bg-brand-indigo
                              "
                            />
                          )}

                          <span>{item.label}</span>
                        </Link>
                      )}
                    </motion.li>
                  );
                })}
              </motion.ul>
            </nav>

            {/* =============================================== */}
            {/* BOTTOM CTA */}
            {/* =============================================== */}

            <div
              className="
                shrink-0

                border-t
                border-brand-mist/70

                bg-white/80

                px-4
                pb-[max(16px,env(safe-area-inset-bottom))]
                pt-4

                backdrop-blur-xl
              "
            >
              <Link
                href="/contact"
                onClick={handleClose}
                className="
                  group

                  relative

                  flex
                  min-h-[52px]
                  w-full
                  items-center
                  justify-center
                  gap-2

                  overflow-hidden

                  rounded-2xl

                  bg-brand-gradient

                  px-5

                  text-[14px]
                  font-semibold
                  text-white

                  shadow-[0_10px_30px_rgba(75,88,210,0.22)]

                  transition-all
                  duration-300

                  hover:-translate-y-0.5
                  hover:shadow-[0_14px_34px_rgba(75,88,210,0.3)]

                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-brand-indigo
                  focus-visible:ring-offset-2
                "
              >
                <span>Request a Consultation</span>

                <ArrowUpRight
                  className="
                    h-4
                    w-4

                    transition-transform
                    duration-300

                    group-hover:-translate-y-0.5
                    group-hover:translate-x-0.5
                  "
                  aria-hidden="true"
                />
              </Link>

              <p
                className="
                  mt-3
                  text-center
                  text-[11px]
                  leading-5
                  text-body/45
                "
              >
                Engineering support for your next aircraft project.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/* ========================================================= */
/* ACTIVE ROUTE HELPERS */
/* ========================================================= */

function isPathActive(pathname: string, href?: string) {
  if (!href) return false;

  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

function checkItemActive(pathname: string, item: NavItem) {
  if (item.href && isPathActive(pathname, item.href)) {
    return true;
  }

  return (
    item.children?.some((child) => isPathActive(pathname, child.href)) ?? false
  );
}
