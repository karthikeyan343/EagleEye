import React, { useEffect, useRef, useState } from "react";

import {
  Box,
  Button,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
  useMediaQuery,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import logoSvg from "../../assets/images/common/image360.png";
import { navigationLinks } from "../../data/navigation";

interface HeaderProps {
  onOpenQuote: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenQuote,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 80) {
        setIsScrolled(false);
        setIsHidden(false);

        lastScrollY.current = currentScrollY;
        return;
      }

      setIsScrolled(true);

      const difference =
        currentScrollY - lastScrollY.current;

      if (Math.abs(difference) < 5) {
        return;
      }

      if (currentScrollY > lastScrollY.current) {
        setIsHidden(true);
      }

      if (currentScrollY < lastScrollY.current) {
        setIsHidden(false);
      }

      lastScrollY.current = currentScrollY;
    };

    lastScrollY.current = window.scrollY;

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const isMobile = useMediaQuery(
    "(max-width: 599px)"
  );

  const navLinks = navigationLinks;

  const handleDrawerToggle = () => {
    setMobileOpen((previous) => !previous);
  };

  const handleNavClick = (href: string) => {
    setMobileOpen(false);

    const element = document.querySelector(href);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <>
      <Box
        component="header"
        sx={{

          position: "fixed",

          top: {
            xs: isScrolled ? 10 : 26,
            sm: isScrolled ? 10 : 26,
            md: isScrolled ? 15 : 40,
            lg: isScrolled ? 15 : 45,
          },

          left: 0,
          right: 0,

          width: "100%",

          display: "flex",
          justifyContent: "center",

          px: {
            xs: isScrolled ? 3 : 4,
            sm: isScrolled ? 2 : 3,
            md: isScrolled ? 10 : 9,
            lg: isScrolled ? 5 : 7,
          },

          pointerEvents: isHidden
            ? "none"
            : "auto",

          zIndex: 1200,

          transform: isHidden
            ? "translateY(-150%)"
            : "translateY(0)",

          opacity: isHidden ? 0 : 1,

          transition:
            "transform 0.35s cubic-bezier(0.4, 0, 0.2, 1), " +
            "opacity 0.25s ease",
        }}
      >
        <Box
          sx={{
            width: "100%",

            maxWidth: {
              xs: "none",
              sm: "none",
              md: "1500px",
              lg: "1500px",
            },

            height: {
              xs: "58px",
              sm: "60px",
              md: "65px",
            },

            boxSizing: "border-box",

            display: "flex",
            alignItems: "center",

            px: {
              xs: "12px",
              sm: "16px",
              md: isScrolled ? "28px" : "20px",
            },

            borderRadius: {
              xs: "10px",
              sm: "11px",
              md: "13px",
              lg: "14px",
            },

            backgroundColor: isScrolled
              ? "rgba(10, 20, 34, 0.92)"
              : "rgba(10, 20, 34, 0.42)",

            border: isScrolled
              ? "1px solid rgba(128, 128, 128, 0.30)"
              : "1px solid rgba(12, 11, 11, 0.2)",

            backdropFilter: "blur(14px)",

            WebkitBackdropFilter:
              "blur(14px)",

            boxShadow: isScrolled
              ? "0 10px 30px rgba(0,0,0,0.20)"
              : "none",

            transition:
              "background-color 0.35s ease, " +
              "border-color 0.35s ease, " +
              "box-shadow 0.35s ease, " +
              "padding 0.35s ease",
          }}
        >
          <Box
            component="a"
            href="#hero"
            onClick={(event) => {
              event.preventDefault();
              handleNavClick("#hero");
            }}
            sx={{
              display: "flex",
              alignItems: "center",

              flexShrink: 0,

              height: {
                xs: "40px",
                sm: "42px",
                md: "45px",
                lg: "50px",
              },

              textDecoration: "none",

              maxWidth: {
                xs: "110px",
                sm: "125px",
                md: "145px",
                lg: "170px",
              },
            }}
          >
            <Box
              component="img"
              src={logoSvg}
              alt="EagleEye Solution"
              sx={{
                display: "block",

                width: "90%",
                height: "90%",

                objectFit: "contain",
              }}
            />
          </Box>
          {!isMobile && (
            <Box
              component="nav"
              sx={{
                flex: 1,

                display: "flex",
                alignItems: "center",
                justifyContent: "center",

                gap: {
                  sm: "16px",
                  md: "20px",
                  lg: "28px",
                  xl: "32px",
                },

                mx: {
                  sm: "12px",
                  md: "20px",
                  lg: "30px",
                },

                minWidth: 0,
              }}
            >
              {navLinks.map((link) => (
                <Typography
                  key={link.title}
                  component="a"
                  href={link.href}
                  onClick={(event) => {
                    event.preventDefault();
                    handleNavClick(link.href);
                  }}
                  sx={{
                    fontFamily:
                      "'Manrope', sans-serif",

                    fontSize: {
                      sm: "10px",
                      md: "12px",
                      lg: "14px",
                      xl: "16px",
                    },

                    fontWeight: 500,

                    lineHeight: 1,

                    color: "#FFFFFF",

                    textDecoration: "none",

                    whiteSpace: "nowrap",

                    transition:
                      "opacity 0.2s ease",

                    "&:hover": {
                      opacity: 0.7,
                    },
                  }}
                >
                  {link.title}
                </Typography>
              ))}
            </Box>
          )}

          <Box
            sx={{
              marginLeft: isMobile
                ? "auto"
                : undefined,

              flexShrink: 0,

              display: "flex",
              alignItems: "center",
            }}
          >
            {!isMobile && (
              <Button
                onClick={onOpenQuote}
                sx={{
                  width: {
                    sm: "90px",
                    md: "102px",
                    lg: "126px",
                  },

                  height: {
                    sm: "34px",
                    md: "38px",
                    lg: "40px",
                  },

                  minWidth: 0,

                  px: {
                    sm: "8px",
                    md: "12px",
                    lg: "24px",
                  },

                  borderRadius: {
                    sm: "9px",
                    md: "10px",
                  },

                  backgroundColor: "#FFFFFF",

                  color: "#111111",

                  fontFamily:
                    "'Manrope', sans-serif",

                  fontSize: {
                    sm: "10px",
                    md: "12px",
                    lg: "14px",
                  },

                  fontWeight: 500,

                  textTransform: "none",

                  boxShadow: "none",

                  whiteSpace: "nowrap",

                  "&:hover": {
                    backgroundColor: "#FFFFFF",
                    boxShadow: "none",
                  },
                }}
              >
                Get Quote
              </Button>
            )}

            {isMobile && (
              <IconButton
                onClick={handleDrawerToggle}
                aria-label="open menu"
                sx={{
                  color: "#FFFFFF",
                  p: "5px",
                }}
              >
                <MenuIcon
                  sx={{
                    fontSize: "22px",
                  }}
                />
              </IconButton>
            )}
          </Box>
        </Box>
      </Box>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        PaperProps={{
          sx: {
            width: {
              xs: "280px",
              sm: "320px",
            },

            backgroundColor: "#FFFFFF",

            color: "#000000",

            p: 3,
          },
        }}
      >

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",

            mb: 4,
          }}
        >
          <Typography
            sx={{
              fontFamily:
                "'Manrope', sans-serif",

              fontSize: "20px",

              fontWeight: 700,
            }}
          >
            Menu
          </Typography>

          <IconButton
            onClick={handleDrawerToggle}
            sx={{
              color: "#000000",
            }}
          >
            <CloseIcon />
          </IconButton>
        </Box>

        <List sx={{ p: 0 }}>
          {navLinks.map((link) => (
            <ListItem
              key={link.title}
              disablePadding
              sx={{
                mb: 1,
              }}
            >
              <ListItemButton
                onClick={() =>
                  handleNavClick(link.href)
                }
                sx={{
                  minHeight: "50px",

                  borderRadius: "10px",

                  px: 2,

                  "&:hover": {
                    backgroundColor:
                      "rgba(164, 158, 203, 0.1)",

                    color: "#0052FF",
                  },
                }}
              >
                <ListItemText
                  primary={link.title}
                  primaryTypographyProps={{
                    fontFamily:
                      "'Manrope', sans-serif",

                    fontSize: "17px",

                    fontWeight: 500,
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        <Box sx={{ mt: 4 }}>
          <Button
            fullWidth
            onClick={() => {
              setMobileOpen(false);
              onOpenQuote();
            }}
            endIcon={<ArrowForwardIcon />}
            sx={{
              height: "48px",

              borderRadius: "10px",

              backgroundColor: "#FFFFFF",

              color: "#0052FF",

              fontFamily:
                "'Manrope', sans-serif",

              fontSize: "15px",

              fontWeight: 700,

              textTransform: "none",

              boxShadow: "none",

              "&:hover": {
                backgroundColor: "#FFFFFF",
                boxShadow: "none",
              },
            }}
          >
            Get Quote
          </Button>
        </Box>
      </Drawer>
    </>
  );
};

export default Header;