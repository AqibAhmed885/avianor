"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { IconRenderer } from "@/components/ui/icon-renderer";

const DESKTOP_WIDTH = 1600;
const DESKTOP_HEIGHT = 920;

const CENTER_X = 800;
const CENTER_Y = 460;

/**
 * Center hub is 240px.
 * So radius is roughly 120.
 *
 * Starting connector lines at 122 means
 * they begin exactly outside the hub.
 */
const HUB_RADIUS = 122;

const capabilityItems = [
  {
    title: "System Design & Integration",
    description:
      "Interface architecture and system integration across avionics and aircraft systems.",
    iconName: "Share2",
    x: 160,
    y: 150,
  },
  {
    title: "Aircraft Modification",
    description:
      "Engineering definition, drawings, and technical support for aircraft modification programs.",
    iconName: "DraftingCompass",
    x: 590,
    y: 115,
  },
  {
    title: "Avionics Troubleshooting",
    description:
      "Systematic fault isolation for avionics and electrical systems.",
    iconName: "SearchCode",
    x: 1010,
    y: 115,
  },
  {
    title: "Electrical Harness Design",
    description:
      "Drawing-controlled wiring harness design, fabrication, and testing.",
    iconName: "Cable",
    x: 1440,
    y: 150,
  },
  {
    title: "Equipment Installation",
    description: "Installation planning, instructions, and technical support.",
    iconName: "Wrench",
    x: 1460,
    y: 500,
  },
  {
    title: "Analog-to-Digital Modernization",
    description:
      "Legacy instrument replacement with modern digital display integration.",
    iconName: "Gauge",
    x: 1440,
    y: 805,
  },
  {
    title: "Aircraft Parts Manufacturing",
    description:
      "Drawing-controlled fabrication of brackets, panels, and components.",
    iconName: "Factory",
    x: 1010,
    y: 840,
  },
  {
    title: "Test-Bench Development",
    description:
      "Custom test bench design and fabrication for avionics and harness testing.",
    iconName: "MonitorCog",
    x: 590,
    y: 840,
  },
  {
    title: "Functional Testing",
    description:
      "Ground and functional testing against project-specific acceptance criteria.",
    iconName: "CheckSquare",
    x: 160,
    y: 805,
  },
  {
    title: "Documentation & Support",
    description:
      "Technical publications, configuration records, and ongoing project support.",
    iconName: "FileCheck2",
    x: 130,
    y: 500,
  },
];

/* ========================================================= */
/* GEOMETRY HELPERS */
/* ========================================================= */

function getConnectorGeometry(x: number, y: number) {
  const dx = x - CENTER_X;
  const dy = y - CENTER_Y;

  const distance = Math.sqrt(dx * dx + dy * dy);

  const unitX = dx / distance;
  const unitY = dy / distance;

  /*
   * Start exactly outside the center hub.
   */
  const startX = CENTER_X + unitX * HUB_RADIUS;
  const startY = CENTER_Y + unitY * HUB_RADIUS;

  /*
   * Line finishes exactly at capability node.
   */
  const endX = x;
  const endY = y;

  /*
   * Arrow stops a little before dot
   * so it doesn't overlap the node.
   */
  const arrowEndX = endX - unitX * 14;
  const arrowEndY = endY - unitY * 14;

  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;

  return {
    startX,
    startY,
    endX,
    endY,
    arrowEndX,
    arrowEndY,
    angle,
  };
}

/* ========================================================= */
/* SECTION */
/* ========================================================= */

export function CapabilitiesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.25,
  });

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#EEF1FA] py-20 sm:py-24 lg:py-28"
      aria-labelledby="capabilities-section-heading"
    >
      <Container className="max-w-[1600px]">
        {/* ================================================ */}
        {/* HEADING */}
        {/* ================================================ */}

        <motion.div
          initial={{
            opacity: 0,
            y: 24,
          }}
          animate={
            isInView
              ? {
                  opacity: 1,
                  y: 0,
                }
              : undefined
          }
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <SectionHeading
            id="capabilities-section-heading"
            label="Engineering Capabilities"
            heading="What Our Engineering Team Covers"
            body="Avionieer Engineering Services applies engineering discipline across the full modification lifecycle — from requirements definition through documentation and continued support."
            className="mx-auto mb-14 max-w-3xl text-center"
          />
        </motion.div>

        {/* ================================================ */}
        {/* DESKTOP */}
        {/* ================================================ */}

        <div className="hidden lg:block">
          <div className="relative mx-auto aspect-[1600/920] w-full max-w-[1600px]">
            {/* ============================================ */}
            {/* SVG CONNECTION SYSTEM */}
            {/* ============================================ */}

            <svg
              viewBox={`0 0 ${DESKTOP_WIDTH} ${DESKTOP_HEIGHT}`}
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              aria-hidden="true"
            >
              {/* ========================================= */}
              {/* CIRCLES */}
              {/* ========================================= */}

              {[150, 250, 350].map((radius, index) => (
                <motion.circle
                  key={radius}
                  cx={CENTER_X}
                  cy={CENTER_Y}
                  r={radius}
                  fill="none"
                  stroke="#DDE4F3"
                  strokeWidth="1.2"
                  initial={{
                    opacity: 0,
                    scale: 0.5,
                  }}
                  animate={
                    isInView
                      ? {
                          opacity: 1,
                          scale: 1,
                        }
                      : undefined
                  }
                  style={{
                    transformOrigin: `${CENTER_X}px ${CENTER_Y}px`,
                  }}
                  transition={{
                    duration: 1,
                    delay: 0.15 + index * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              ))}

              {/* ========================================= */}
              {/* CONNECTOR LINES */}
              {/* ========================================= */}

              {capabilityItems.map((item, index) => {
                const active = hoveredIndex === index;

                const { startX, startY, endX, endY } = getConnectorGeometry(
                  item.x,
                  item.y,
                );

                return (
                  <motion.line
                    key={item.title}
                    x1={startX}
                    y1={startY}
                    x2={endX}
                    y2={endY}
                    fill="none"
                    stroke={active ? "#4964E8" : "#BBC6DE"}
                    strokeWidth={active ? 2.5 : 1.8}
                    strokeLinecap="round"

                    /*
                     * IMPORTANT:
                     * Always dotted.
                     */
                    strokeDasharray="5 9"

                    initial={{
                      pathLength: 0,
                      opacity: 0,
                    }}
                    animate={
                      isInView
                        ? {
                            pathLength: 1,
                            opacity: active ? 1 : 0.65,

                            /*
                             * When hovered the dashed line
                             * itself flows toward the node.
                             */
                            strokeDashoffset: active ? -28 : 0,
                          }
                        : undefined
                    }
                    transition={{
                      pathLength: {
                        duration: 0.8,
                        delay: 0.55 + index * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      },

                      strokeDashoffset: active
                        ? {
                            duration: 0.7,
                            repeat: Infinity,
                            ease: "linear",
                          }
                        : {
                            duration: 0.2,
                          },

                      stroke: {
                        duration: 0.2,
                      },

                      strokeWidth: {
                        duration: 0.2,
                      },

                      opacity: {
                        duration: 0.2,
                      },
                    }}
                  />
                );
              })}

              {/* ========================================= */}
              {/* MOVING HOVER ARROW */}
              {/* ========================================= */}

              <AnimatePresence>
                {hoveredIndex !== null &&
                  (() => {
                    const item = capabilityItems[hoveredIndex];

                    const { startX, startY, arrowEndX, arrowEndY, angle } =
                      getConnectorGeometry(item.x, item.y);

                    return (
                      <motion.path
                        key={`arrow-${hoveredIndex}`}

                        /*
                         * Right-facing arrow.
                         */
                        d="
                          M -8 -5
                          L 7 0
                          L -8 5
                          Z
                        "
                        fill="#4964E8"
                        initial={{
                          x: startX,
                          y: startY,
                          rotate: angle,
                          opacity: 0,
                          scale: 0.8,
                        }}
                        animate={{
                          x: [startX, arrowEndX],
                          y: [startY, arrowEndY],
                          opacity: [0, 1, 1, 0],
                          scale: [0.8, 1, 1, 0.8],
                        }}
                        exit={{
                          opacity: 0,
                        }}
                        transition={{
                          x: {
                            duration: 1.15,
                            repeat: Infinity,
                            ease: "linear",
                          },

                          y: {
                            duration: 1.15,
                            repeat: Infinity,
                            ease: "linear",
                          },

                          opacity: {
                            duration: 1.15,
                            repeat: Infinity,
                            times: [0, 0.1, 0.85, 1],
                          },

                          scale: {
                            duration: 1.15,
                            repeat: Infinity,
                          },
                        }}
                        style={{
                          transformBox: "fill-box",
                          transformOrigin: "center",
                        }}
                      />
                    );
                  })()}
              </AnimatePresence>
            </svg>

            {/* ============================================ */}
            {/* CENTER HUB */}
            {/* ============================================ */}

            <motion.div
              className="absolute z-30"
              style={{
                left: `${(CENTER_X / DESKTOP_WIDTH) * 100}%`,

                top: `${(CENTER_Y / DESKTOP_HEIGHT) * 100}%`,
              }}
              initial={{
                x: "-50%",
                y: "-50%",
                opacity: 0,
                scale: 0.5,
              }}
              animate={
                isInView
                  ? {
                      x: "-50%",
                      y: "-50%",
                      opacity: 1,
                      scale: 1,
                    }
                  : undefined
              }
              transition={{
                duration: 0.75,
                ease: [0.34, 1.56, 0.64, 1],
              }}
            >
              <motion.div
                className="absolute inset-0 rounded-full border border-[#4964E8]/20"
                animate={
                  isInView
                    ? {
                        scale: [1, 1.12, 1.24],
                        opacity: [0.35, 0.12, 0],
                      }
                    : undefined
                }
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  delay: 1.6,
                }}
              />

              <div className="relative flex h-[240px] w-[240px] items-center justify-center rounded-full border border-[#E1E7F5] bg-white shadow-[0_20px_55px_rgba(26,43,80,0.09)]">
                <div className="absolute inset-[18px] rounded-full border border-[#E8EDF8]" />

                <div className="relative text-center">
                  {/* <motion.div
                    initial={{
                      scale: 0,
                      rotate: -35,
                    }}
                    animate={
                      isInView
                        ? {
                          scale: 1,
                          rotate: 0,
                        }
                        : undefined
                    }
                    transition={{
                      duration: 0.6,
                      delay: 0.25,
                      ease: [
                        0.34,
                        1.56,
                        0.64,
                        1,
                      ],
                    }}
                    className="mx-auto mb-6 flex h-[62px] w-[62px] items-center justify-center rounded-[18px] bg-[#4158C9] text-white"
                  >
                    <IconRenderer
                      name="Settings"
                      className="h-7 w-7"
                      strokeWidth={1.9}
                    />
                  </motion.div> */}

                  <p className="mb-2 text-base font-semibold uppercase  text-[#4158C9]">
                    AES
                  </p>

                  <h3 className="text-[22px] font-bold leading-[1.15] text-[#132247]">
                    Engineering
                    <br />
                    Capabilities
                  </h3>
                </div>
              </div>
            </motion.div>

            {/* ============================================ */}
            {/* CAPABILITY NODES */}
            {/* ============================================ */}

            {capabilityItems.map((item, index) => (
              <CapabilityDesktopNode
                key={item.title}
                item={item}
                index={index}
                isInView={isInView}
                isHovered={hoveredIndex === index}
                onHover={() => setHoveredIndex(index)}
                onLeave={() => setHoveredIndex(null)}
              />
            ))}
          </div>
        </div>

        {/* ================================================ */}
        {/* MOBILE */}
        {/* ================================================ */}

        <div className="grid gap-4 sm:grid-cols-2 lg:hidden">
          {capabilityItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{
                opacity: 0,
                y: 28,
                scale: 0.95,
              }}
              animate={
                isInView
                  ? {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                    }
                  : undefined
              }
              transition={{
                duration: 0.5,
                delay: 0.1 + index * 0.06,
              }}
              className="rounded-[22px] border border-[#E4E9F6] bg-white p-5 shadow-[0_8px_24px_rgba(23,41,77,0.05)]"
            >
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F3F5FD] text-[#4158C9]">
                <IconRenderer
                  name={item.iconName}
                  className="h-5 w-5"
                  strokeWidth={1.85}
                />
              </div>

              <h3 className="mb-2 text-[15px] font-bold leading-snug text-[#132247]">
                {item.title}
              </h3>

              <p className="text-sm leading-6 text-[#5C6885]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ========================================================= */
/* DESKTOP NODE */
/* ========================================================= */

function CapabilityDesktopNode({
  item,
  index,
  isInView,
  isHovered,
  onHover,
  onLeave,
}: {
  item: (typeof capabilityItems)[number];
  index: number;
  isInView: boolean;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}) {
  /*
   * Start all cards exactly from center.
   */
  const startingX = CENTER_X - item.x;

  const startingY = CENTER_Y - item.y;

  /*
   * Tooltip horizontal positioning.
   *
   * Left-side cards:
   * tooltip starts at left edge.
   *
   * Right-side cards:
   * tooltip finishes at right edge.
   *
   * Middle:
   * centered normally.
   */
  const isLeftEdge = item.x < DESKTOP_WIDTH * 0.25;

  const isRightEdge = item.x > DESKTOP_WIDTH * 0.75;

  /*
   * Bottom cards show tooltip ABOVE
   * to avoid vertical section overflow.
   */
  const isBottom = item.y > DESKTOP_HEIGHT * 0.68;

  return (
    <div
      className="absolute z-20"
      style={{
        left: `${(item.x / DESKTOP_WIDTH) * 100}%`,

        top: `${(item.y / DESKTOP_HEIGHT) * 100}%`,
      }}
    >
      <motion.div
        initial={{
          x: startingX,
          y: startingY,
          opacity: 0,
          scale: 0.4,
        }}
        animate={
          isInView
            ? {
                x: 0,
                y: 0,
                opacity: 1,
                scale: 1,
              }
            : undefined
        }
        transition={{
          duration: 0.85,
          delay: 0.28 + index * 0.075,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {/* =============================================== */}
        {/* CARD */}
        {/* =============================================== */}

        <div
          onMouseEnter={onHover}
          onMouseLeave={onLeave}

          /*
           * IMPORTANT:
           *
           * bottom-0 means the card's bottom
           * is exactly item.x/item.y.
           *
           * Therefore line + dot + card are
           * physically attached.
           */
          className="group absolute bottom-0 left-1/2 -translate-x-1/2"
        >
          <motion.div
            whileHover={{
              y: -5,
              scale: 1.025,
            }}
            transition={{
              duration: 0.25,
            }}
            className="relative w-[252px]"
          >
            {/* ========================================== */}
            {/* ANIMATED BORDER */}
            {/* ========================================== */}

            <div
              className={`
                pointer-events-none
                absolute
                -inset-[2px]
                overflow-hidden
                rounded-[26px]

                transition-opacity
                duration-300

                ${isHovered ? "opacity-100" : "opacity-0"}
              `}
            >
              <div
                className="
                  absolute
                  left-1/2
                  top-1/2

                  h-[430px]
                  w-[430px]

                  -translate-x-1/2
                  -translate-y-1/2

                  bg-[conic-gradient(from_0deg,transparent_0deg,transparent_230deg,#93A3FF_270deg,#4964E8_310deg,#748AFF_345deg,transparent_360deg)]

                  [animation:spin_2.5s_linear_infinite]
                "
              />
            </div>

            {/* Main card */}
            <div
              className={`
                relative
                z-10

                flex
                h-[84px]
                items-center
                gap-4

                rounded-[24px]

                border
                bg-white
                px-6

                transition-all
                duration-300

                ${
                  isHovered
                    ? `
                      border-transparent
                      shadow-[0_20px_48px_rgba(44,65,135,0.15)]
                    `
                    : `
                      border-[#E4E9F6]
                      shadow-[0_8px_24px_rgba(23,41,77,0.05)]
                    `
                }
              `}
            >
              <motion.div
                animate={{
                  backgroundColor: isHovered ? "#4158C9" : "#F3F5FD",

                  color: isHovered ? "#FFFFFF" : "#4158C9",

                  rotate: isHovered ? -5 : 0,
                }}
                transition={{
                  duration: 0.25,
                }}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
              >
                <IconRenderer
                  name={item.iconName}
                  className="h-5 w-5"
                  strokeWidth={1.85}
                />
              </motion.div>

              <h3 className="text-[15px] font-bold leading-snug text-[#132247]">
                {item.title}
              </h3>
            </div>

            {/* ========================================== */}
            {/* CONNECTION DOT */}
            {/* ========================================== */}

            <motion.div
              animate={{
                scale: isHovered ? [1, 1.35, 1] : 1,

                backgroundColor: isHovered ? "#4964E8" : "#AEBAD5",
              }}
              transition={
                isHovered
                  ? {
                      scale: {
                        duration: 1,
                        repeat: Infinity,
                      },
                    }
                  : {
                      duration: 0.2,
                    }
              }
              className="
                absolute
                -bottom-[5px]
                left-1/2
                z-30

                h-[10px]
                w-[10px]

                -translate-x-1/2

                rounded-full

                ring-[4px]
                ring-[#EEF1FA]
              "
            />

            {/* ========================================== */}
            {/* TOOLTIP */}
            {/* ========================================== */}

            <AnimatePresence>
              {isHovered && (
                <motion.div
                  initial={{
                    opacity: 0,
                    y: isBottom ? 8 : -8,
                    scale: 0.96,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    y: isBottom ? 8 : -8,
                    scale: 0.96,
                  }}
                  transition={{
                    duration: 0.2,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`
                    pointer-events-none
                    absolute
                    z-[100]

                    w-[290px]

                    rounded-[18px]

                    border
                    border-[#DDE4F3]

                    bg-white/95
                    p-4

                    shadow-[0_18px_45px_rgba(20,35,75,0.14)]

                    backdrop-blur-xl

                    ${
                      isBottom
                        ? "bottom-[calc(100%+16px)]"
                        : "top-[calc(100%+16px)]"
                    }

                    ${
                      isLeftEdge
                        ? "left-0"
                        : isRightEdge
                          ? "right-0"
                          : "left-1/2 -translate-x-1/2"
                    }
                  `}
                >
                  {/* tooltip arrow */}
                  <div
                    className={`
                      absolute
                      h-3
                      w-3
                      rotate-45
                      border-[#DDE4F3]
                      bg-white

                      ${
                        isBottom
                          ? `
                            -bottom-[6px]
                            border-b
                            border-r
                          `
                          : `
                            -top-[6px]
                            border-l
                            border-t
                          `
                      }

                      ${
                        isLeftEdge
                          ? "left-[48px]"
                          : isRightEdge
                            ? "right-[48px]"
                            : "left-1/2 -translate-x-1/2"
                      }
                    `}
                  />

                  <p className="relative text-[12px] leading-[1.65] text-[#65708C]">
                    {item.description}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
