"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";
import type { NavItem } from "@/content/navigation";

interface DesktopNavigationProps {
  items: NavItem[];
}

export function DesktopNavigation({ items }: DesktopNavigationProps) {
  const pathname = usePathname();

  const [openSlug, setOpenSlug] = useState<string | null>(null);

  const close = useCallback(() => {
    setOpenSlug(null);
  }, []);

  /* ===================================================== */
  /* CLOSE ON ESCAPE */
  /* ===================================================== */

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [close]);

  /* ===================================================== */
  /* CLOSE WHEN ROUTE CHANGES */
  /* ===================================================== */

  useEffect(() => {
    close();
  }, [pathname, close]);

  return (
    <nav aria-label="Main navigation" className="flex items-center">
      <ul
        className="
          flex
          items-center
          gap-1
          xl:gap-1.5
        "
      >
        {items.map((item) => {
          const hasChildren = !!item.children?.length;

          const isOpen = openSlug === item.label;

          const isActive = checkIsActive(pathname, item);

          return (
            <li
              key={item.label}
              className="relative"
              onMouseEnter={() => {
                if (hasChildren) {
                  setOpenSlug(item.label);
                }
              }}
              onMouseLeave={() => {
                if (hasChildren) {
                  close();
                }
              }}
            >
              {hasChildren ? (
                <>
                  {/* ====================================== */}
                  {/* DROPDOWN TRIGGER */}
                  {/* ====================================== */}

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    onClick={() => setOpenSlug(isOpen ? null : item.label)}
                    className={cn(
                      `
                        group
                        relative

                        flex
                        h-10
                        items-center
                        gap-1.5

                        rounded-xl

                        px-3.5

                        text-[14px]
                        font-medium
                        tracking-[-0.01em]

                        outline-none

                        transition-colors
                        duration-200

                        focus-visible:ring-2
                        focus-visible:ring-brand-indigo/40
                        focus-visible:ring-offset-2
                      `,

                      isActive || isOpen
                        ? `
                          bg-brand-ice/80
                          text-brand-midnight
                        `
                        : `
                          text-body/80

                          hover:bg-brand-ice/60
                          hover:text-brand-midnight
                        `,
                    )}
                  >
                    {/* active / hover background */}
                    {(isActive || isOpen) && (
                      <motion.span
                        layoutId="nav-background"
                        className="
                          absolute
                          inset-0
                          -z-10
                          rounded-xl
                        "
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                      />
                    )}

                    <span className="relative">{item.label}</span>

                    <motion.span
                      animate={{
                        rotate: isOpen ? 180 : 0,
                      }}
                      transition={{
                        duration: 0.25,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="
                        relative
                        flex
                        items-center
                        justify-center
                      "
                    >
                      <ChevronDown
                        className="
                          h-3.5
                          w-3.5
                          stroke-[2]
                        "
                        aria-hidden="true"
                      />
                    </motion.span>

                    {/* active indicator */}
                    {isActive && (
                      <motion.span
                        layoutId="active-nav-indicator"
                        className="
                          absolute
                          -bottom-[3px]
                          left-1/2

                          h-[2px]
                          w-5

                          -translate-x-1/2

                          rounded-full
                          bg-brand-indigo
                        "
                      />
                    )}
                  </button>

                  {/* ====================================== */}
                  {/* DROPDOWN */}
                  {/* ====================================== */}

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        role="menu"
                        initial={{
                          opacity: 0,
                          y: 8,
                          scale: 0.97,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                          scale: 1,
                        }}
                        exit={{
                          opacity: 0,
                          y: 6,
                          scale: 0.98,
                        }}
                        transition={{
                          duration: 0.2,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="
                          absolute
                          left-1/2
                          top-[calc(100%+10px)]
                          z-50

                          w-[270px]

                          -translate-x-1/2

                          overflow-hidden

                          rounded-[18px]

                          border
                          border-brand-mist/80

                          bg-white/95
                          p-2

                          shadow-[0_18px_50px_rgba(20,35,70,0.13)]

                          backdrop-blur-xl
                        "
                      >
                        {/* small top pointer */}
                        <div
                          className="
                            absolute
                            -top-[5px]
                            left-1/2

                            h-2.5
                            w-2.5

                            -translate-x-1/2
                            rotate-45

                            border-l
                            border-t
                            border-brand-mist/80

                            bg-white
                          "
                        />

                        <div className="relative space-y-1">
                          {item.children!.map((child, index) => {
                            const childActive =
                              pathname === child.href ||
                              pathname.startsWith(`${child.href}/`);

                            return (
                              <motion.div
                                key={child.href}
                                initial={{
                                  opacity: 0,
                                  x: -5,
                                }}
                                animate={{
                                  opacity: 1,
                                  x: 0,
                                }}
                                transition={{
                                  duration: 0.2,
                                  delay: index * 0.025,
                                }}
                              >
                                <Link
                                  href={child.href}
                                  role="menuitem"
                                  onClick={close}
                                  className={cn(
                                    `
                                        group/item

                                        relative

                                        flex
                                        min-h-11
                                        items-center

                                        rounded-xl

                                        px-3.5
                                        py-2.5

                                        text-[13.5px]
                                        font-medium

                                        outline-none

                                        transition-all
                                        duration-200

                                        focus-visible:ring-2
                                        focus-visible:ring-inset
                                        focus-visible:ring-brand-indigo/40
                                      `,

                                    childActive
                                      ? `
                                          bg-brand-ice
                                          text-brand-midnight
                                        `
                                      : `
                                          text-body/75

                                          hover:bg-brand-ice/70
                                          hover:text-brand-midnight
                                        `,
                                  )}
                                >
                                  {/* left active bar */}
                                  <span
                                    className={cn(
                                      `
                                          mr-3

                                          h-5
                                          w-[2px]

                                          rounded-full

                                          transition-all
                                          duration-200
                                        `,

                                      childActive
                                        ? `
                                            bg-brand-indigo
                                            opacity-100
                                          `
                                        : `
                                            bg-brand-indigo/30
                                            opacity-0

                                            group-hover/item:opacity-100
                                          `,
                                    )}
                                  />

                                  <span>{child.label}</span>
                                </Link>
                              </motion.div>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              ) : (
                /* ======================================== */
                /* NORMAL LINK */
                /* ======================================== */

                <Link
                  href={item.href}
                  className={cn(
                    `
                      relative

                      flex
                      h-10
                      items-center

                      rounded-xl

                      px-3.5

                      text-[14px]
                      font-medium
                      tracking-[-0.01em]

                      outline-none

                      transition-colors
                      duration-200

                      focus-visible:ring-2
                      focus-visible:ring-brand-indigo/40
                      focus-visible:ring-offset-2
                    `,

                    isActive
                      ? `
                        bg-brand-ice/80
                        text-brand-midnight
                      `
                      : `
                        text-body/80

                        hover:bg-brand-ice/60
                        hover:text-brand-midnight
                      `,
                  )}
                >
                  {item.label}

                  {/* active indicator */}
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-indicator"
                      className="
                        absolute
                        -bottom-[3px]
                        left-1/2

                        h-[2px]
                        w-5

                        -translate-x-1/2

                        rounded-full
                        bg-brand-indigo
                      "
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                    />
                  )}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/* ========================================================= */
/* ACTIVE ROUTE */
/* ========================================================= */

function checkIsActive(pathname: string, item: NavItem) {
  if (
    item.href &&
    item.href !== "/" &&
    (pathname === item.href || pathname.startsWith(`${item.href}/`))
  ) {
    return true;
  }

  if (item.children?.length) {
    return item.children.some(
      (child) =>
        pathname === child.href || pathname.startsWith(`${child.href}/`),
    );
  }

  return false;
}
