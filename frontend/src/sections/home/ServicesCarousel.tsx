import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";

import {
  Box,
  Container,
  Typography,
  IconButton,
} from "@mui/material";

import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

import { servicesData } from "../../data/solutions";

import Frame12 from "../../assets/images/products/Camera.png";
import ANPR from "../../assets/images/products/anpr.png";
import Breathe from "../../assets/images/products/breathe.png";
import AiSurvilance from "../../assets/images/products/images1.jpg";
import Weight from "../../assets/images/products/images2.jpg";
import Drone from "../../assets/images/products/images3.jpg";

export const ServicesCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const currentIndexRef = useRef(0);

  const dragStartXRef = useRef(0);
  const dragScrollLeftRef = useRef(0);
  const isDraggingRef = useRef(false);

  const rafRef = useRef<number | null>(null);
  const scrollAnimationRef = useRef<number | null>(null);
  const scrollStopTimerRef = useRef<number | null>(null);

  /*
   * Stores the last viewport width.
   *
   * On mobile, opening/closing the browser address bar can
   * trigger a resize event even though the viewport width
   * has not changed.
   *
   * We ignore those height-only resize events.
   */
  const lastViewportWidthRef = useRef(0);

  /*
   * ------------------------------------------------------------
   * SERVICE DATA
   * ------------------------------------------------------------
   */

  const modifiedServicesData = servicesData.map(
    (service, index) => {
      if (index === 0) {
        return {
          ...service,
          image: Frame12,
        };
      }

      if (index === 1) {
        return {
          ...service,
          image: ANPR,
        };
      }

      if (index === 2) {
        return {
          ...service,
          image: AiSurvilance,
        };
      }

      if (index === 3) {
        return {
          ...service,
          image: Breathe,
        };
      }

      if (index === 4) {
        return {
          ...service,
          image: Weight,
        };
      }

      if (index === 5) {
        return {
          ...service,
          image: Drone,
        };
      }

      return service;
    }
  );

  const totalServices = modifiedServicesData.length;

  /*
   * ------------------------------------------------------------
   * INFINITE CAROUSEL
   * ------------------------------------------------------------
   */

  const COPY_COUNT = 5;
  const MIDDLE_COPY = 2;

  const infiniteServicesData = Array.from(
    {
      length: COPY_COUNT,
    },
    () => modifiedServicesData
  ).flat();

  /*
   * ------------------------------------------------------------
   * ACTIVE INDEX
   * ------------------------------------------------------------
   */

  const setActiveIndex = useCallback(
    (index: number) => {
      currentIndexRef.current = index;
      setCurrentIndex(index);
    },
    []
  );

  /*
   * ------------------------------------------------------------
   * GET CARD ELEMENTS
   * ------------------------------------------------------------
   */

  const getCardElements = useCallback(() => {
    if (!containerRef.current) {
      return [] as HTMLElement[];
    }

    return Array.from(
      containerRef.current.children
    ) as HTMLElement[];
  }, []);

  /*
   * ------------------------------------------------------------
   * NORMALIZE INFINITE INDEX
   * ------------------------------------------------------------
   */

  const getNormalizedIndex = useCallback(
    (
      index: number,
      total: number
    ) => {
      if (total <= 0) {
        return 0;
      }

      const baseIndex =
        ((index % total) + total) % total;

      return (
        total * MIDDLE_COPY +
        baseIndex
      );
    },
    []
  );

  /*
   * ------------------------------------------------------------
   * SCROLL TO CARD
   * ------------------------------------------------------------
   */

  const scrollToCard = useCallback(
    (
      index: number,
      behavior: ScrollBehavior = "smooth"
    ) => {
      const container = containerRef.current;

      if (!container) {
        return;
      }

      const cards = container.children;

      const card = cards[index] as
        | HTMLElement
        | undefined;

      if (!card) {
        return;
      }

      const isMobile = window.innerWidth < 900;

      const targetLeft = isMobile
        ? card.offsetLeft -
          (container.clientWidth -
            card.offsetWidth) /
            2
        : card.offsetLeft;

      if (
        scrollAnimationRef.current !== null
      ) {
        window.cancelAnimationFrame(
          scrollAnimationRef.current
        );

        scrollAnimationRef.current = null;
      }

      if (behavior === "auto") {
        container.style.scrollSnapType = "none";
        container.style.scrollBehavior = "auto";

        container.scrollLeft = targetLeft;

        container.style.scrollSnapType =
          "x mandatory";

        return;
      }

      const startLeft = container.scrollLeft;
      const distance = targetLeft - startLeft;

      if (Math.abs(distance) < 1) {
        container.scrollLeft = targetLeft;
        setActiveIndex(index);
        return;
      }

      container.style.scrollSnapType = "none";
      container.style.scrollBehavior = "auto";

      const duration = 650;
      const startTime = performance.now();

      const easeOutCubic = (t: number) =>
        1 - Math.pow(1 - t, 3);

      const animate = (now: number) => {
        const elapsed = now - startTime;

        const progress = Math.min(
          elapsed / duration,
          1
        );

        const easedProgress =
          easeOutCubic(progress);

        container.scrollLeft =
          startLeft +
          distance * easedProgress;

        if (progress < 1) {
          scrollAnimationRef.current =
            window.requestAnimationFrame(
              animate
            );

          return;
        }

        container.scrollLeft = targetLeft;

        scrollAnimationRef.current = null;

        container.style.scrollSnapType =
          "x mandatory";

        container.style.scrollBehavior = "auto";

        setActiveIndex(index);
      };

      scrollAnimationRef.current =
        window.requestAnimationFrame(
          animate
        );
    },
    [setActiveIndex]
  );

  /*
   * ------------------------------------------------------------
   * FIND CLOSEST CARD
   * ------------------------------------------------------------
   */

  const findClosestCardIndex = useCallback(
    () => {
      const container = containerRef.current;

      if (!container) {
        return 0;
      }

      const cards = Array.from(
        container.children
      ) as HTMLElement[];

      let closestIndex =
        currentIndexRef.current;

      let closestDistance = Infinity;

      const containerCenter =
        container.scrollLeft +
        container.clientWidth / 2;

      cards.forEach((card, index) => {
        const cardCenter =
          card.offsetLeft +
          card.offsetWidth / 2;

        const distance = Math.abs(
          cardCenter - containerCenter
        );

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      return closestIndex;
    },
    []
  );

  /*
   * ------------------------------------------------------------
   * RECENTER INFINITE CAROUSEL
   * ------------------------------------------------------------
   */

  const recenterIfNeeded = useCallback(
    () => {
      const container = containerRef.current;

      if (
        !container ||
        totalServices <= 0 ||
        isDraggingRef.current
      ) {
        return;
      }

      const currentIdx =
        currentIndexRef.current;

      const normalizedIdx =
        getNormalizedIndex(
          currentIdx,
          totalServices
        );

      if (
        currentIdx === normalizedIdx
      ) {
        return;
      }

      const cards = getCardElements();

      const currentCard =
        cards[currentIdx];

      const targetCard =
        cards[normalizedIdx];

      if (
        !currentCard ||
        !targetCard
      ) {
        return;
      }

      const scrollOffset =
        targetCard.offsetLeft -
        currentCard.offsetLeft;

      container.style.scrollBehavior =
        "auto";

      container.style.scrollSnapType =
        "none";

      container.scrollLeft += scrollOffset;

      void container.offsetWidth;

      container.style.scrollSnapType =
        "x mandatory";

      container.style.scrollBehavior =
        "auto";

      setActiveIndex(normalizedIdx);
    },
    [
      getCardElements,
      getNormalizedIndex,
      setActiveIndex,
      totalServices,
    ]
  );

  /*
   * ------------------------------------------------------------
   * UPDATE ACTIVE CARD
   * ------------------------------------------------------------
   */

  const updateActiveFromScroll =
    useCallback(() => {
      if (!containerRef.current) {
        return;
      }

      if (
        scrollAnimationRef.current !== null
      ) {
        return;
      }

      const nearest =
        findClosestCardIndex();

      if (
        nearest !==
        currentIndexRef.current
      ) {
        setActiveIndex(nearest);
      }
    }, [
      findClosestCardIndex,
      setActiveIndex,
    ]);

  /*
   * ------------------------------------------------------------
   * SCROLL HANDLER
   * ------------------------------------------------------------
   */

  const handleScroll = useCallback(() => {
    if (rafRef.current !== null) {
      return;
    }

    rafRef.current =
      window.requestAnimationFrame(() => {
        rafRef.current = null;
        updateActiveFromScroll();
      });

    if (
      scrollStopTimerRef.current !== null
    ) {
      window.clearTimeout(
        scrollStopTimerRef.current
      );
    }

    scrollStopTimerRef.current =
      window.setTimeout(() => {
        if (!isDraggingRef.current) {
          recenterIfNeeded();
        }
      }, 180);
  }, [
    updateActiveFromScroll,
    recenterIfNeeded,
  ]);

  /*
   * ------------------------------------------------------------
   * PREVIOUS
   * ------------------------------------------------------------
   */

  const handlePrevious = useCallback(() => {
    const current =
      currentIndexRef.current;

    const previous = current - 1;

    scrollToCard(
      previous,
      "smooth"
    );
  }, [scrollToCard]);

  /*
   * ------------------------------------------------------------
   * NEXT
   * ------------------------------------------------------------
   */

  const handleNext = useCallback(() => {
    const current =
      currentIndexRef.current;

    const next = current + 1;

    scrollToCard(
      next,
      "smooth"
    );
  }, [scrollToCard]);

  /*
   * ------------------------------------------------------------
   * POINTER DOWN
   * ------------------------------------------------------------
   */

  const handlePointerDown =
    useCallback(
      (
        event: React.PointerEvent<HTMLDivElement>
      ) => {
        /*
         * Do not interfere with native
         * mobile touch scrolling.
         */

        if (
          event.pointerType === "touch"
        ) {
          return;
        }

        const container =
          containerRef.current;

        if (!container) {
          return;
        }

        isDraggingRef.current = true;
        setIsDragging(true);

        dragStartXRef.current =
          event.clientX;

        dragScrollLeftRef.current =
          container.scrollLeft;

        container.style.scrollSnapType =
          "none";

        container.style.scrollBehavior =
          "auto";

        container.setPointerCapture(
          event.pointerId
        );
      },
      []
    );

  /*
   * ------------------------------------------------------------
   * POINTER MOVE
   * ------------------------------------------------------------
   */

  const handlePointerMove =
    useCallback(
      (
        event: React.PointerEvent<HTMLDivElement>
      ) => {
        if (
          event.pointerType === "touch"
        ) {
          return;
        }

        if (!isDraggingRef.current) {
          return;
        }

        const container =
          containerRef.current;

        if (!container) {
          return;
        }

        const delta =
          event.clientX -
          dragStartXRef.current;

        container.scrollLeft =
          dragScrollLeftRef.current -
          delta;
      },
      []
    );

  /*
   * ------------------------------------------------------------
   * POINTER UP
   * ------------------------------------------------------------
   */

  const handlePointerUp =
    useCallback(
      (
        event?: React.PointerEvent<HTMLDivElement>
      ) => {
        if (
          event &&
          event.pointerType === "touch"
        ) {
          return;
        }

        if (!isDraggingRef.current) {
          return;
        }

        const container =
          containerRef.current;

        isDraggingRef.current = false;
        setIsDragging(false);

        if (
          container &&
          event
        ) {
          try {
            container.releasePointerCapture(
              event.pointerId
            );
          } catch {
            // Pointer capture may already be released.
          }
        }

        if (!container) {
          return;
        }

        container.style.scrollSnapType =
          "x mandatory";

        const nearest =
          findClosestCardIndex();

        scrollToCard(
          nearest,
          "smooth"
        );

        setActiveIndex(nearest);

        window.setTimeout(() => {
          recenterIfNeeded();
        }, 700);
      },
      [
        findClosestCardIndex,
        recenterIfNeeded,
        scrollToCard,
        setActiveIndex,
      ]
    );

  /*
   * ------------------------------------------------------------
   * POINTER CANCEL
   * ------------------------------------------------------------
   */

  const handlePointerCancel =
    useCallback(
      (
        event: React.PointerEvent<HTMLDivElement>
      ) => {
        handlePointerUp(event);
      },
      [handlePointerUp]
    );

  /*
   * ------------------------------------------------------------
   * INITIAL POSITION
   * ------------------------------------------------------------
   */

  useEffect(() => {
    const container =
      containerRef.current;

    if (!container) {
      return;
    }

    const initialIndex =
      getNormalizedIndex(
        0,
        totalServices
      );

    const timer =
      window.setTimeout(() => {
        scrollToCard(
          initialIndex,
          "auto"
        );

        setActiveIndex(
          initialIndex
        );
      }, 50);

    return () => {
      window.clearTimeout(timer);
    };
  }, [
    getNormalizedIndex,
    scrollToCard,
    setActiveIndex,
    totalServices,
  ]);

  /*
   * ------------------------------------------------------------
   * RESIZE
   *
   * FIX:
   * Only react when WIDTH actually changes.
   *
   * Mobile browsers can fire resize events when the
   * address bar expands/collapses. Those events can change
   * height but not width. Ignoring them prevents the
   * carousel from being repositioned while scrolling.
   * ------------------------------------------------------------
   */

  useEffect(() => {
    lastViewportWidthRef.current =
      window.innerWidth;

    const handleResize = () => {
      const currentWidth =
        window.innerWidth;

      if (
        currentWidth ===
        lastViewportWidthRef.current
      ) {
        return;
      }

      lastViewportWidthRef.current =
        currentWidth;

      const container =
        containerRef.current;

      if (!container) {
        return;
      }

      const index =
        currentIndexRef.current;

      window.requestAnimationFrame(() => {
        scrollToCard(
          index,
          "auto"
        );
      });
    };

    window.addEventListener(
      "resize",
      handleResize
    );

    return () => {
      window.removeEventListener(
        "resize",
        handleResize
      );

      if (
        rafRef.current !== null
      ) {
        window.cancelAnimationFrame(
          rafRef.current
        );
      }

      if (
        scrollAnimationRef.current !==
        null
      ) {
        window.cancelAnimationFrame(
          scrollAnimationRef.current
        );
      }

      if (
        scrollStopTimerRef.current !==
        null
      ) {
        window.clearTimeout(
          scrollStopTimerRef.current
        );
      }
    };
  }, [scrollToCard]);

  /*
   * ------------------------------------------------------------
   * NAVIGATION BUTTONS
   * ------------------------------------------------------------
   */

  const renderNavigationButtons = (
    <Box
      sx={{
        display: "flex",
        gap: {
          xs: "10px",
          sm: "12px",
          md: "14px",
        },
      }}
    >
      <IconButton
        onClick={handlePrevious}
        aria-label="Previous service"
        sx={{
          width: {
            xs: "36px",
            sm: "38px",
            md: "42px",
          },

          height: {
            xs: "36px",
            sm: "38px",
            md: "42px",
          },

          borderRadius: "10px",

          backgroundColor:
            "#FFFFFF",

          color: "#111111",

          flexShrink: 0,

          "&:hover": {
            backgroundColor:
              "#F2F2F2",
          },
        }}
      >
        <ArrowBackIosNewIcon
          sx={{
            fontSize: {
              xs: "18px",
              md: "20px",
            },
          }}
        />
      </IconButton>

      <IconButton
        onClick={handleNext}
        aria-label="Next service"
        sx={{
          width: {
            xs: "36px",
            sm: "38px",
            md: "42px",
          },

          height: {
            xs: "36px",
            sm: "38px",
            md: "42px",
          },

          borderRadius: "10px",

          backgroundColor:
            "#FFFFFF",

          color: "#111111",

          flexShrink: 0,

          "&:hover": {
            backgroundColor:
              "#F2F2F2",
          },
        }}
      >
        <ArrowForwardIosIcon
          sx={{
            fontSize: {
              xs: "18px",
              md: "20px",
            },
          }}
        />
      </IconButton>
    </Box>
  );

  /*
   * ============================================================
   * MAIN UI
   * ============================================================
   */

  return (
    <Box
      id="services"
      sx={{
        width: "100%",
        mt:{
          xs:'30px'
        },
        /*
         * ========================================================
         * STABLE VIEWPORT HEIGHT
         * ========================================================
         *
         * 100vh is the fallback.
         *
         * 100svh is used where supported.
         *
         * IMPORTANT:
         *
         * Do NOT use 100dvh here.
         *
         * 100dvh changes whenever the mobile browser UI
         * expands or collapses while the user scrolls.
         *
         * 100svh provides a stable viewport height.
         */

height: {
  xs: "85vh",
  sm: "85vh",
  md: "85vh",
  lg: "85vh",
},

minHeight: {
  xs: "85vh",
  sm: "85vh",
  md: "85vh",
  lg: "85vh",
},

maxHeight: {
  xs: "85vh",
  sm: "85vh",
  md: "85vh",
  lg: "85vh",
},

"@supports (height: 100svh)": {
  height: "85svh",
  minHeight: "95svh",
  maxHeight: "100svh",
},

        backgroundColor: "#FFFFFF",

        overflow: "hidden",

        boxSizing: "border-box",

        px: {
          xs: 0,
          sm: 0,
          md: 0,
          lg: 0,
        },

        py: {
          xs: "8px",
          sm: "10px",
          md: "12px",
          lg: "14px",
        },
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          width: "100%",

          height: "100%",

          maxWidth: "1552px",

          px: {
            xs: "16px",
            sm: "20px",
            md: "24px",
            lg: "32px",
          },

          mx: "auto",

          boxSizing: "border-box",
        }}
      >
        <Box
          sx={{
            position: "relative",

            width: "100%",

            height: "100%",

            minHeight: 0,

            maxHeight: "100%",

            backgroundColor: "#090909",

            borderRadius: {
              xs: "24px",
              sm: "28px",
              md: "32px",
              lg: "36px",
            },

            color: "#FFFFFF",

            overflow: "hidden",

            boxSizing: "border-box",

            display: "flex",

            flexDirection: "column",

            px: {
              xs: "18px",
              sm: "24px",
              md: "32px",
              lg: "40px",
            },

            py: {
              xs: "16px",
              sm: "20px",
              md: "24px",
              lg: "28px",
            },
          }}
        >
          {/* ================================================== */}
          {/* HEADER */}
          {/* ================================================== */}

          <Box
            sx={{
              position: "relative",

              width: "100%",

              flexShrink: 0,

              pr: {
                xs: 0,
                sm: 0,
                md: "130px",
                lg: "150px",
              },
            }}
          >
            <Box
              sx={{
                maxWidth: {
                  xs: "100%",
                  md: "650px",
                  lg: "680px",
                },
              }}
            >
              <Typography
                component="h2"
                sx={{
                  fontFamily:
                    "'Trueno', 'Plus Jakarta Sans', sans-serif",

                  fontWeight: 600,

                  fontSize: {
                    xs: "22px",
                    sm: "26px",
                  },

                  lineHeight: 1.1,

                  letterSpacing:
                    "-0.02em",

                  color: "#FFFFFF",
          
                  marginY: {
                    xs:3,
                    sm:0,
                  },
                }}
              >
                Proactive physical security,
                <br />
                powered by AI
              </Typography>

              <Typography
                component="p"
                sx={{
                  margin: 0,

                  marginTop: {
                    xs: "8px",
                    sm: "10px",
                    md: "12px",
                  },

                  maxWidth: {
                    xs: "100%",
                    md: "600px",
                    lg: "650px",
                  },

                  fontFamily:
                    "'Manrope', sans-serif",

                  color:
                    "rgba(255,255,255,0.72)",

                  fontSize: {
                    xs: "11px",
                    sm: "11px",
                    md: "12px",
                    lg: "14px",
                  },

                  fontWeight: 400,

                  lineHeight: 1.4,
                }}
              >
                Every variety follows its own
                growing rhythm. Reserve your
                batch and we'll harvest it when
                it's ready not when it's
                convenient.
              </Typography>
            </Box>

            {/* DESKTOP NAVIGATION */}

            <Box
              sx={{
                display: {
                  xs: "none",
                  sm: "none",
                  md: "flex",
                },

                position: "absolute",

                right: 0,

                bottom: 0,
              }}
            >
              {renderNavigationButtons}
            </Box>
          </Box>

          {/* ================================================== */}
          {/* CAROUSEL */}
          {/* ================================================== */}

          <Box
            ref={containerRef}
            onScroll={handleScroll}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
            sx={{
              width: "100%",

              /*
               * The carousel takes all remaining
               * vertical space.
               */

              flex: 1,

              minHeight: 0,

              height: 0,

              display: "flex",

              alignItems: "stretch",

              gap: {
                xs: 0,
                sm: 0,
                md: "28px",
                lg: "32px",
              },

              overflowX: "auto",

              overflowY: "hidden",

              scrollSnapType:
                "x mandatory",

              scrollBehavior: "auto",

              cursor: {
                xs: "default",
                sm: "default",
                md: isDragging
                  ? "grabbing"
                  : "grab",
                lg: isDragging
                  ? "grabbing"
                  : "grab",
              },

              scrollbarWidth: "none",

              "&::-webkit-scrollbar": {
                display: "none",
              },

              WebkitOverflowScrolling:
                "touch",

              /*
               * Preserve native mobile swipe.
               */

touchAction: {
  xs: "pan-x pan-y",
  sm: "pan-x pan-y",
  md: "pan-x",
  lg: "pan-x",
},

              boxSizing: "border-box",

              position: "relative",

              px: {
                xs: 0,
                sm: 0,
                md: "8px",
                lg: "8px",
              },

              pt: {
                xs: "18px",
                sm: "20px",
                md: "24px",
                lg: "26px",
              },

              pb: {
                xs: "4px",
                sm: "6px",
                md: "8px",
                lg: "8px",
              },

              mt: {
                xs: "12px",
                sm: "16px",
                md: "20px",
                lg: "22px",
              },

              userSelect: {
                xs: "auto",
                sm: "auto",
                md: isDragging
                  ? "none"
                  : "auto",
                lg: isDragging
                  ? "none"
                  : "auto",
              },
            }}
          >
            {infiniteServicesData.map(
              (service, index) => (
                <Box
                  key={`${service.title}-${index}`}
                  sx={{
                    /*
                     * ==================================================
                     * CARD WIDTH
                     * ==================================================
                     */

                    flex: {
                      xs: "0 0 100%",
                      sm: "0 0 100%",
                      md: "0 0 calc(100% - 180px)",
                      lg: "0 0 calc(100% - 350px)",
                    },

                    width: {
                      xs: "100%",
                      sm: "100%",
                      md: "calc(100% - 180px)",
                      lg: "calc(100% - 350px)",
                    },

                    maxWidth: {
                      xs: "100%",
                      sm: "100%",
                      md: "calc(100% - 180px)",
                      lg: "calc(100% - 350px)",
                    },

                    minWidth: 0,

                    /*
                     * ==================================================
                     * FIXED CARD HEIGHT
                     * ==================================================
                     *
                     * The card now always fills the available
                     * carousel height.
                     *
                     * Previously:

                     *
                     * This could leave inconsistent vertical space
                     * on different mobile viewport heights.
                     */

                    height: "100%",
                    //  height :{
                    //  xs: '85%',
                    //   sm: '95%',
                    //   md: '100%',
                    //   },
                    minHeight: 0,

                    maxHeight: "100%",

                    display: "grid",

                    gridTemplateColumns: {
                      xs: "1fr",
                      sm: "1fr",
                      md: "1fr 1.08fr",
                      lg: "minmax(0, 1fr) minmax(0, 1.08fr)",
                    },

                    gridTemplateRows: {
                      xs: "minmax(0, 44%) minmax(0, 56%)",
                      sm: "minmax(0, 46%) minmax(0, 54%)",
                      md: "1fr",
                      lg: "1fr",
                    },

                    gap: {
                      xs: "12px",
                      sm: "14px",
                      md: "24px",
                      lg: "28px",
                    },

                    alignItems: "stretch",

                    p: {
                      xs: "10px",
                      sm: "12px",
                      md: "14px",
                      lg: "12px",
                    },

                    borderRadius: {
                      xs: "16px",
                      sm: "18px",
                      md: "16px",
                      lg: "16px",
                    },

                    border:
                      "1px solid rgba(255,255,255,0.14)",

                    backgroundColor:
                      "rgba(18,18,18,0.72)",

                    scrollSnapAlign: {
                      xs: "center",
                      sm: "center",
                      md: "start",
                      lg: "start",
                    },

                    boxSizing: "border-box",

                    userSelect: {
                      xs: "auto",
                      sm: "auto",
                      md: "none",
                      lg: "none",
                    },

                    overflow: "hidden",

                    flexShrink: 0,

                    transition:
                      "transform 450ms cubic-bezier(0.22,1,0.36,1), opacity 450ms ease",
                  }}
                >
                  {/* ================================================== */}
                  {/* IMAGE */}
                  {/* ================================================== */}

                  <Box
                    sx={{
                      width: "100%",

                      height: "100%",

                      minHeight: 0,

                      maxHeight: "100%",

                      borderRadius: {
                        xs: "14px",
                        sm: "14px",
                        md: "16px",
                        lg: "16px",
                      },

                      overflow: "hidden",

                      display: "flex",

                      alignItems: "center",

                      justifyContent: "center",

                      boxSizing: "border-box",

                      flexShrink: 0,
                    }}
                  >
<Box
  component="img"
  src={service.image}
  alt={service.title}
  draggable={false}
  sx={{
    width: "100%",

    height: "100%",

    objectFit: "cover",

    objectPosition: "center",

    display: "block",

    borderRadius: {
      xs: "14px",
      sm: "14px",
      md: "16px",
      lg: "16px",
    },

    /*
     * Prevent the image itself from becoming
     * the target of mobile drag interactions.
     * This allows the user's touch gesture to
     * pass through to the carousel/page.
     */
    pointerEvents: "none",

    userSelect: "none",

    WebkitUserDrag: "none",

    WebkitTouchCallout: "none",
  }}
/>
                  </Box>
                  <Box
                    sx={{
                      width: "100%",

                      minWidth: 0,

                      minHeight: 0,

                      height: "100%",

                      display: "flex",

                      flexDirection:
                        "column",

                      justifyContent:
                        "flex-start",

                      boxSizing: "border-box",

                      /*
                       * Content scrolls internally on short screens.
                       */

                      overflowY: "auto",

                      overflowX: "hidden",

                      scrollbarWidth: "none",

                      "&::-webkit-scrollbar": {
                        display: "none",
                      },

                      pr: {
                        xs: "2px",
                        sm: "2px",
                        md: "4px",
                        lg: "4px",
                      },
                    }}
                  >
                    {/* ================================================== */}
                    {/* TITLE + DESCRIPTION */}
                    {/* ================================================== */}

                    <Box
                      sx={{
                        display: "flex",

                        flexDirection:
                          "column",

                        gap: {
                          xs: "6px",
                          sm: "8px",
                          md: "10px",
                          lg: "10px",
                        },

                        flexShrink: 0,

                        width: "100%",
                      }}
                    >
                      <Typography
                        component="h3"
                        sx={{
                          fontFamily:
                            "'Trueno', 'Plus Jakarta Sans', sans-serif",

                          fontWeight: 600,

                          fontSize: {
                            xs: "clamp(20px, 5vw, 21px)",
                            sm: "clamp(21px, 3vw, 22px)",
                            md: "clamp(21px, 2vw, 22px)",
                            lg: "clamp(22px, 1.2vw, 24px)",
                          },

                          lineHeight: 1.12,

                          letterSpacing:
                            "-0.02em",

                          color: "#FFFFFF",

                          margin: 0,

                          width: "100%",

                          whiteSpace: "normal",

                          overflowWrap:
                            "break-word",
                        }}
                      >
                        {service.title}
                      </Typography>

                      <Typography
                        component="p"
                        sx={{
                          fontFamily:
                            "'Manrope', sans-serif",

                          color:
                            "rgba(255,255,255,0.70)",

                          fontSize: {
                            xs: "clamp(10px, 2.8vw, 12px)",
                            sm: "clamp(10.5px, 2vw, 12px)",
                            md: "11px",
                            lg: "11px",
                          },

                          fontWeight: 400,

                          lineHeight: 1.4,

                          margin: 0,

                          maxWidth: "100%",

                          display:
                            "-webkit-box",

                          WebkitLineClamp: {
                            xs: 4,
                            sm: 4,
                            md: 5,
                            lg: 5,
                          },

                          WebkitBoxOrient:
                            "vertical",

                          overflow: "hidden",

                          textOverflow:
                            "ellipsis",
                        }}
                      >
                        {service.description}
                      </Typography>
                    </Box>

                    {/* ================================================== */}
                    {/* CAPABILITY PILLS */}
                    {/* ================================================== */}

                    <Box
                      sx={{
                        display: "flex",

                        flexWrap: "wrap",

                        alignContent:
                          "flex-start",

                        alignItems:
                          "flex-start",

                        width: "100%",

                        minWidth: 0,

                        columnGap: {
                          xs: "6px",
                          sm: "7px",
                          md: "9px",
                          lg: "10px",
                        },

                        rowGap: {
                          xs: "6px",
                          sm: "7px",
                          md: "9px",
                          lg: "10px",
                        },

                        marginTop: {
                          xs: "12px",
                          sm: "13px",
                          md: "15px",
                          lg: "16px",
                        },

                        flexShrink: 0,

                        overflow: "visible",

                        boxSizing: "border-box",

                        pb: {
                          xs: "4px",
                          sm: "4px",
                          md: "6px",
                          lg: "6px",
                        },
                      }}
                    >
                      {service.capabilities?.map(
                        (
                          pill: string,
                          idx: number
                        ) => (
                          <Box
                            key={idx}
                            sx={{
                              minHeight: {
                                xs: "28px",
                                sm: "30px",
                                md: "32px",
                                lg: "34px",
                              },

                              height: "auto",

                              width: "fit-content",

                              maxWidth: "100%",

                              backgroundColor:
                                "transparent",

                              border:
                                "1px solid rgba(255,255,255,0.32)",

                              borderRadius:
                                "999px",

                              px: {
                                xs: "9px",
                                sm: "10px",
                                md: "12px",
                                lg: "13px",
                              },

                              py: {
                                xs: "5px",
                                sm: "5px",
                                md: "6px",
                                lg: "6px",
                              },

                              display:
                                "inline-flex",

                              alignItems:
                                "center",

                              justifyContent:
                                "center",

                              boxSizing:
                                "border-box",

                              flexShrink: 0,

                              transition:
                                "background-color 0.25s ease, border-color 0.25s ease",

                              cursor: "default",

                              "&:hover": {
                                backgroundColor:
                                  "rgba(255,255,255,0.08)",

                                borderColor:
                                  "rgba(255,255,255,0.55)",
                              },
                            }}
                          >
                            <Typography
                              component="span"
                              sx={{
                                fontFamily:
                                  "'Manrope', sans-serif",

                                fontWeight: 500,

                                fontSize: {
                                  xs: "8.5px",
                                  sm: "9px",
                                  md: "9.5px",
                                  lg: "10px",
                                },

                                lineHeight: 1.2,

                                color: "#FFFFFF",

                                textAlign:
                                  "center",

                                whiteSpace:
                                  "nowrap",

                                overflow:
                                  "hidden",

                                textOverflow:
                                  "ellipsis",

                                maxWidth:
                                  "100%",
                              }}
                            >
                              {pill}
                            </Typography>
                          </Box>
                        )
                      )}
                    </Box>
                  </Box>
                </Box>
              )
            )}
          </Box>

          {/* ================================================== */}
          {/* MOBILE NAVIGATION */}
          {/* ================================================== */}

          <Box
            sx={{
              display: {
                xs: "flex",
                sm: "flex",
                md: "none",
              },

              justifyContent: "center",

              width: "100%",

              mt: {
                xs: "10px",
                sm: "12px",
              },

              flexShrink: 0,
            }}
          >
            {renderNavigationButtons}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default ServicesCarousel;