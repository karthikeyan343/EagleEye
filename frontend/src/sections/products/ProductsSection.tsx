import React, {
  useRef,
  useEffect,
  useCallback,
} from "react";

import {
  Typography,
  Button,
  Box,
} from "@mui/material";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  productsData,
} from "../../data/products";

import { ProductCard } from "../../components/cards/ProductCard";

import Camera from "../../assets/images/products/Camera.png";
import Breathe from "../../assets/images/products/breathe.png";
import ANPR from "../../assets/images/products/anpr.png";

gsap.registerPlugin(ScrollTrigger);

export const ProductsSection: React.FC = () => {
  const sectionRef =
    useRef<HTMLDivElement>(null);

  const trackRef =
    useRef<HTMLDivElement>(null);

  const scrollTo = useCallback(
    (id: string) => {
      const element =
        document.getElementById(id);

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    },
    []
  );

  const productImages = [
    ANPR,
    Breathe,
    Camera,
  ];

  useEffect(() => {
    const section =
      sectionRef.current;

    const track =
      trackRef.current;

    if (!section || !track) {
      return;
    }

    const ctx = gsap.context(() => {
      const mm =
        gsap.matchMedia();

      /*
       * ============================================================
       * DESKTOP / TABLET
       * ============================================================
       */

      mm.add(
        "(min-width: 768px)",
        () => {
          const calculateDistance =
            () => {
              const trackWidth =
                track.scrollWidth;

              const viewportWidth =
                window.innerWidth;

              return Math.max(
                0,
                trackWidth -
                  viewportWidth +
                  (viewportWidth > 1200
                    ? 120
                    : 60)
              );
            };

          const initialDistance =
            calculateDistance();

          if (
            initialDistance <= 0
          ) {
            return;
          }

          /*
           * Main horizontal movement.
           */
          const horizontalTween =
            gsap.to(track, {
              x: () =>
                -calculateDistance(),

              ease: "none",

              scrollTrigger: {
                trigger: section,

                pin: true,

                scrub: 0.8,

                start: "top top",

                end: () =>
                  `+=${calculateDistance()}`,

                anticipatePin: 1,

                invalidateOnRefresh: true,
              },
            });

          /*
           * Product image parallax.
           */
          const cardImages =
            track.querySelectorAll<HTMLElement>(
              ".product-parallax-img"
            );

          cardImages.forEach(
            (img) => {
              gsap.fromTo(
                img,
                {
                  xPercent: -5,
                },
                {
                  xPercent: 5,

                  ease: "none",

                  scrollTrigger: {
                    trigger: section,

                    start: "top top",

                    end: () =>
                      `+=${calculateDistance()}`,

                    scrub: 0.8,

                    invalidateOnRefresh: true,
                  },
                }
              );
            }
          );

          return () => {
            horizontalTween.kill();
          };
        }
      );

      /*
       * ============================================================
       * MOBILE
       * ============================================================
       *
       * IMPORTANT:
       *
       * The user does NOT drag the cards horizontally.
       *
       * The user continues normal vertical scrolling.
       *
       * When the Products section reaches the top:
       *
       *       section becomes pinned
       *
       *       vertical scroll UP
       *              ↓
       *       cards move LEFT
       *
       *       vertical scroll DOWN
       *              ↓
       *       cards move RIGHT
       *
       * After the last card:
       *
       *       section releases
       *              ↓
       *       normal page scrolling
       */

      mm.add(
        "(max-width: 767px)",
        () => {
          /*
           * Calculate the actual horizontal
           * distance required by the product track.
           */
          const calculateMobileDistance =
            () => {
              const trackWidth =
                track.scrollWidth;

              const viewportWidth =
                section.clientWidth;

              /*
               * Keep the same left/right visual
               * padding used by the mobile layout.
               */
              const horizontalPadding =
                36;

              return Math.max(
                0,
                trackWidth -
                  viewportWidth +
                  horizontalPadding
              );
            };

          /*
           * Always start mobile animation
           * from the first product.
           */
          gsap.set(track, {
            x: 0,
          });

          const initialDistance =
            calculateMobileDistance();

          if (
            initialDistance <= 0
          ) {
            return;
          }

          /*
           * ========================================================
           * MOBILE MAIN HORIZONTAL MOVEMENT
           * ========================================================
           */

          const mobileHorizontalTween =
            gsap.to(track, {
              x: () =>
                -calculateMobileDistance(),

              ease: "none",

              scrollTrigger: {
                trigger: section,

                /*
                 * THIS IS THE IMPORTANT PART.
                 *
                 * The entire Products section
                 * stays fixed while the user continues
                 * scrolling vertically.
                 */
                pin: true,

                /*
                 * Makes vertical scroll directly control
                 * horizontal product movement.
                 */
                scrub: 0.8,

                /*
                 * Pin starts when Products section
                 * reaches the top of viewport.
                 */
                start: "top top",

                /*
                 * Vertical scroll distance.
                 *
                 * The longer the product track,
                 * the longer the section remains pinned.
                 */
                end: () =>
                  `+=${calculateMobileDistance()}`,

                anticipatePin: 1,

                invalidateOnRefresh: true,

                /*
                 * Do not let a fast mobile swipe
                 * immediately skip the entire section.
                 */
                fastScrollEnd: false,

                /*
                 * Better behavior when the browser
                 * refreshes or recalculates layout.
                 */
                pinSpacing: true,
              },
            });

          /*
           * ========================================================
           * MOBILE PRODUCT IMAGE PARALLAX
           * ========================================================
           */

          const cardImages =
            track.querySelectorAll<HTMLElement>(
              ".product-parallax-img"
            );

          cardImages.forEach(
            (img) => {
              gsap.fromTo(
                img,
                {
                  xPercent: -4,
                },
                {
                  xPercent: 4,

                  ease: "none",

                  scrollTrigger: {
                    trigger: section,

                    start: "top top",

                    end: () =>
                      `+=${calculateMobileDistance()}`,

                    scrub: 0.8,

                    invalidateOnRefresh: true,
                  },
                }
              );
            }
          );

          /*
           * Refresh after mobile layout has settled.
           */
          requestAnimationFrame(() => {
            ScrollTrigger.refresh();
          });

          return () => {
            mobileHorizontalTween.kill();
          };
        }
      );
    }, sectionRef);

    /*
     * ============================================================
     * RESIZE
     * ============================================================
     */

    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener(
      "resize",
      handleResize
    );

    /*
     * ============================================================
     * ORIENTATION CHANGE
     * ============================================================
     */

    window.addEventListener(
      "orientationchange",
      handleResize
    );

    /*
     * ============================================================
     * CLEANUP
     * ============================================================
     */

    return () => {
      ctx.revert();

      window.removeEventListener(
        "resize",
        handleResize
      );

      window.removeEventListener(
        "orientationchange",
        handleResize
      );
    };
  }, []);

  return (
    <Box
      id="products"
      ref={sectionRef}
      component="section"
      sx={{
        width: "100%",

        backgroundColor: "#FFFFFF",

        minHeight: "100vh",
        height: "100vh",

        display: "flex",
        flexDirection: "column",

        justifyContent: "space-between",

        /*
         * Important:
         *
         * Do NOT use horizontal auto scrolling.
         *
         * GSAP controls the track movement.
         */
        overflow: "hidden",

        position: "relative",

        boxSizing: "border-box",

        pt: {
          xs: "45px",
          sm: "50px",
          md: "60px",
        },

        pb: {
          sm: 2.5,
          md: 3.5,
        },
      }}
    >
      {/* ==========================================================
          HEADER
          ========================================================== */}

      <Box
        sx={{
          width: "100%",

          px: {
            xs: "18px",
            sm: "22px",
            md: "24px",
            lg: "40px",
          },

          display: "flex",

          flexDirection: {
            xs: "column",
            md: "row",
          },

          justifyContent:
            "space-between",

          alignItems: {
            xs: "flex-start",
            md: "flex-end",
          },

          gap: 2,

          mb: {
            xs: 1.5,
            md: 2,
          },

          boxSizing: "border-box",
        }}
      >
        <Box
          sx={{
            maxWidth: {
              xs: "100%",
              md: "680px",
            },
          }}
        >
          <Typography
            component="h2"
            sx={{
              margin: 0,

              fontFamily:
                '"Trueno", "Plus Jakarta Sans", "Outfit", "Montserrat", sans-serif',

              fontSize: {
                xs: "22px",
                sm: "24px",
                md: "28px",
              },

              fontWeight: 500,

              fontStyle: "normal",

              color: "#303030",

              lineHeight: 1.15,

              letterSpacing: "0%",
            }}
          >
            Proactive physical security,
            <br />

            <Box
              component="span"
              sx={{
                color: "#0052FF",

                fontWeight: 500,
              }}
            >
              powered by AI.
            </Box>
          </Typography>

          <Typography
            component="p"
            sx={{
              margin: 0,

              marginTop: "12px",

              fontFamily:
                '"Manrope", sans-serif',

              color: "#737373",

              fontSize: {
                xs: "0.875rem",
                sm: "0.9375rem",
                md: "0.9rem",
              },

              fontWeight: 400,

              lineHeight: 1.5,

              maxWidth: "520px",
            }}
          >
            Transforming raw surveillance feeds
            into actionable, real-time intelligence.
            Detect anomalies, prevent incidents, and
            protect critical assets.
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",

            alignItems: "center",

            flexShrink: 0,
          }}
        >
          <Button
            onClick={() =>
              scrollTo("services")
            }
            endIcon={
              <ArrowForwardIcon
                sx={{
                  fontSize: 18,
                }}
              />
            }
            sx={{
              borderRadius: "12px",

              backgroundColor: "#0C0F19",

              color: "#FFFFFF",

              fontFamily:
                '"Manrope", sans-serif',

              fontWeight: 600,

              fontSize: "14px",

              px: {
                xs: 2.5,
                sm: 3,
                md: 3.5,
              },

              py: 1.5,

              minHeight: "48px",

              whiteSpace: "nowrap",

              textTransform: "none",

              cursor: "pointer",

              gap: "8px",

              boxShadow: "none",

              "& .MuiButton-endIcon": {
                marginLeft: "8px",

                marginRight: 0,

                "& svg": {
                  fontSize: "18px",
                },
              },

              "&:hover": {
                backgroundColor:
                  "#1E293B",

                color: "#FFFFFF",

                boxShadow: "none",

                transform:
                  "translateY(-2px)",
              },

              transition:
                "transform 0.25s ease, background-color 0.25s ease",
            }}
          >
            Explore Services
          </Button>
        </Box>
      </Box>

      {/* ==========================================================
          PRODUCT TRACK CONTAINER
          ========================================================== */}

      <Box
        sx={{
          width: "100%",

          /*
           * IMPORTANT:
           *
           * Keep overflow visible here.
           * We are NOT using native horizontal scrolling.
           */
          overflow: "visible",

          position: "relative",

          px: {
            xs: "18px",
            sm: "22px",
            md: "32px",
            lg: "40px",
          },

          my: "auto",

          boxSizing: "border-box",

          pb: {
            xs: "15px",
            sm: "20px",
            md: "25px",
          },
        }}
      >
        {/* ========================================================
            HORIZONTAL PRODUCT TRACK
            ======================================================== */}

        <Box
          ref={trackRef}
          sx={{
            display: "flex",

            gap: {
              xs: "20px",
              sm: "24px",
              md: "28px",
            },

            /*
             * Critical:
             *
             * The track must keep its full width.
             */
            width: "max-content",

            minWidth: "max-content",

            alignItems: "flex-start",

            py: 0,

            /*
             * GSAP changes transform: translateX(...)
             */
            willChange: "transform",

            pb: {
              xs: "25px",
              sm: "30px",
              md: "35px",
            },
          }}
        >
          {productsData.map(
            (
              product,
              index
            ) => {
              const productWithImage =
                index <
                productImages.length
                  ? {
                      ...product,

                      image:
                        productImages[
                          index
                        ],
                    }
                  : product;

              return (
                <Box
                  key={product.id}
                  sx={{
                    width: {
                      xs: "340px",
                      sm: "320px",
                      md: "350px",
                      lg: "360px",
                    },

                    height: {
                      xs: "445px",
                      sm: "385px",
                      md: "415px",
                      lg: "435px",
                    },

                    borderRadius: {
                      xs: "22px",
                      md: "26px",
                    },

                    overflow: "visible",

                    position: "relative",

                    /*
                     * Prevent cards from shrinking.
                     */
                    flexShrink: 0,

                    boxSizing:
                      "border-box",
                  }}
                >
                  <ProductCard
                    product={
                      productWithImage
                    }
                  />
                </Box>
              );
            }
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default ProductsSection;