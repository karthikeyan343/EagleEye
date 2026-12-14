import React from 'react';
import { Box, Container, Typography } from '@mui/material';

import anprImg from '../../assets/images/products/images1.jpg';
import breathImg from '../../assets/images/products/Camera.png';
import cctvImg from '../../assets/images/products/images3.jpg';

interface FeaturedCardData {
  image: string;
  imageAlt: string;
  title: string;
  description?: string;
  badgeText?: string;
  background?: string;

  width: {
    xs: string;
    sm?: string;
    md: string;
    lg?: string;
  };

  height?: {
    xs: string;
    sm?: string;
    md: string;
    lg?: string;
  };

  objectFit?: 'cover' | 'contain';
  objectPosition?: string;
  contentPosition?: 'top' | 'bottom';
}

interface FeaturedCardProps
  extends FeaturedCardData { }

const FeaturedCard: React.FC<
  FeaturedCardProps
> = ({
  image,
  imageAlt,
  title,
  description,
  badgeText =
  'Ready to Harvest | 5–7 day grow cycle',
  background = '#FFFFFF',
  width,
  height = {
    xs: '220px',
    sm: '280px',
    md: '380px',
    lg: '440px',
  },
  objectFit = 'cover',
  objectPosition = 'center',
  contentPosition = 'bottom',
}) => {
    return (
      <Box
        className="featured-card"
        sx={{
          position: 'relative',

          width,

          height,

          minWidth: 0,

          maxWidth: '100%',

          flexShrink: 0,

          overflow: 'hidden',

          borderRadius: {
            xs: '14px',
            sm: '16px',
            md: '18px',
          },

          background,

          boxSizing: 'border-box',

          isolation: 'isolate',

          transition:
            'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',

          '&:hover': {
            transform:
              'translateY(-6px)',
          },

          '@media (prefers-reduced-motion: reduce)':
          {
            transition: 'none',

            '&:hover': {
              transform: 'none',
            },
          },

          '&:hover .featured-card-image': {
            transform: 'scale(1.05)',
          },

          '&:hover .featured-card-gradient': {
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.02) 30%, rgba(0,0,0,0.82) 100%)',
          },

          '&:hover .featured-card-content': {
            transform:
              'translateY(-5px)',
          },
        }}
      >
        {/* IMAGE */}
        <Box
          className="featured-card-image"
          component="img"
          src={image}
          alt={imageAlt}
          sx={{
            position: 'absolute',

            inset: 0,

            width: '100%',

            height: '100%',

            display: 'block',

            objectFit,

            objectPosition,

            zIndex: 1,

            transform:
              'scale(1)',

            transition:
              'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)',

            willChange:
              'transform',

            '@media (prefers-reduced-motion: reduce)':
            {
              transition: 'none',
            },
          }}
        />

        {/* GRADIENT */}
        <Box
          className="featured-card-gradient"
          sx={{
            position: 'absolute',

            inset: 0,

            background:
              'linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.75) 100%)',

            zIndex: 2,

            pointerEvents: 'none',

            transition:
              'background 0.5s ease',

            '@media (prefers-reduced-motion: reduce)':
            {
              transition: 'none',
            },
          }}
        />

        {/* CONTENT */}
        <Box
          className="featured-card-content"
          sx={{
            position: 'absolute',

            left: 0,

            right: 0,

            zIndex: 3,

            ...(contentPosition === 'top'
              ? {
                top: 0,
                bottom: 'auto',
              }
              : {
                top: 'auto',
                bottom: 0,
              }),

            display: 'flex',

            flexDirection: 'column',

            alignItems: 'flex-start',

            gap: {
              xs: '7px',
              sm: '8px',
              md: '10px',
            },

            px: {
              xs: '12px',
              sm: '16px',
              md: '20px',
              lg: '24px',
            },

            pb: {
              xs: '12px',
              sm: '16px',
              md: '20px',
              lg: '24px',
            },

            boxSizing:
              'border-box',

            transition:
              'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',

            '@media (prefers-reduced-motion: reduce)':
            {
              transition: 'none',
            },
          }}
        >
          {/* TITLE */}
          <Typography
            component="h3"
            sx={{
              margin: 0,

              padding: 0,

              width: '100%',

              maxWidth: '100%',

              fontFamily:
                "'Trueno', 'Inter', sans-serif",

              fontWeight: 700,

              fontSize: {
                xs: '17px',
                sm: '20px',
                md: '23px',
                lg: '24px',
              },

              lineHeight: {
                xs: '120%',
                sm: '115%',
                md: '110%',
                lg: '105%',
              },

              letterSpacing:
                '-0.025em',

              color: '#FFFFFF',

              whiteSpace: 'normal',

              overflowWrap:
                'break-word',

              wordBreak:
                'normal',

              transition:
                'letter-spacing 0.4s ease',

              '.featured-card:hover &':
              {
                letterSpacing:
                  '-0.025em',
              },

              '@media (prefers-reduced-motion: reduce)':
              {
                transition: 'none',
              },
            }}
          >
            {title}
          </Typography>

          {/* DESCRIPTION */}
          {description && (
            <Typography
              sx={{
                margin: 0,

                padding: 0,

                width: '100%',

                maxWidth: {
                  xs: '100%',
                  sm: '90%',
                  md: '482px',
                },

                fontFamily:
                  "'Sora', 'Inter', sans-serif",

                fontWeight: 400,

                fontSize: {
                  xs: '10px',
                  sm: '12px',
                  md: '14px',
                },

                lineHeight:
                  '140%',

                color:
                  'rgba(255,255,255,0.9)',

                overflowWrap:
                  'break-word',
              }}
            >
              {description}
            </Typography>
          )}

          {/* BADGE */}
          {badgeText && (
            <Box
              sx={{
                minHeight: {
                  xs: '24px',
                  sm: '26px',
                  md: '28px',
                },

                width: 'fit-content',

                maxWidth: '100%',

                display: 'flex',

                alignItems: 'center',

                justifyContent:
                  'center',

                px: {
                  xs: '9px',
                  sm: '10px',
                  md: '12px',
                },

                py: {
                  xs: '4px',
                  sm: '5px',
                  md: '6px',
                },

                borderRadius: '46px',

                border:
                  '1px solid rgba(255, 255, 255, 0.3)',

                background:
                  'rgba(255, 255, 255, 0.04)',

                backdropFilter:
                  'blur(12px)',

                WebkitBackdropFilter:
                  'blur(12px)',

                boxSizing:
                  'border-box',

                transition:
                  'background 0.4s ease, border-color 0.4s ease, transform 0.4s ease',

                '.featured-card:hover &':
                {
                  background:
                    'rgba(255, 255, 255, 0.10)',

                  borderColor:
                    'rgba(255, 255, 255, 0.5)',

                  transform:
                    'translateY(-2px)',
                },

                '@media (prefers-reduced-motion: reduce)':
                {
                  transition: 'none',
                },
              }}
            >
              <Typography
                sx={{
                  margin: 0,

                  padding: 0,

                  fontFamily:
                    "'Inter', sans-serif",

                  fontSize: {
                    xs: '8px',
                    sm: '9px',
                    md: '10px',
                    lg: '11px',
                  },

                  fontWeight: 500,

                  lineHeight:
                    '12px',

                  color: '#FFFFFF',

                  whiteSpace:
                    'nowrap',

                  maxWidth:
                    '100%',
                }}
              >
                {badgeText}
              </Typography>
            </Box>
          )}
        </Box>
      </Box>
    );
  };

export const FeaturedWorks: React.FC =
  () => {
    const description =
      "Every variety follows its own growing rhythm. Reserve your batch and we'll harvest it when it's ready not when it's convenient.";

    const cards: FeaturedCardData[] = [
      {
        image: anprImg,

        imageAlt:
          'AI ANPR Camera',

        title:
          'AI ANPR Camera',

        badgeText:
          'Ready to Harvest | 5–7 day grow cycle',

        background:
          '#F97316',

        width: {
          xs: '100%',
          sm: '100%',
          md: '100%',
          lg: '100%',
        },

        height: {
          xs: '280px',
          sm: '350px',
          md: '100%',
          lg: '100%',
        },

        contentPosition:
          'bottom',
      },

      {
        image: breathImg,

        imageAlt:
          'AI ANPR Combo',

        title:
          'AI ANPR Combo',

        badgeText:
          'Ready to Harvest | 5–7 day grow cycle',

        background:
          '#2563EB',

        width: {
          xs: '100%',
          sm: '100%',
          md: '100%',
          lg: '100%',
        },

        height: {
          xs: '280px',
          sm: '350px',
          md: '100%',
          lg: '100%',
        },

        contentPosition:
          'bottom',
      },

      {
        image: cctvImg,

        imageAlt:
          'AI CCTV Camera',

        title:
          'AI CCTV Camera',

        badgeText:
          'Ready to Harvest | 5–7 day grow cycle',

        background:
          '#DC2626',

        width: {
          xs: '100%',
          sm: '100%',
          md: '100%',
          lg: '100%',
        },

        height: {
          xs: '280px',
          sm: '350px',
          md: '100%',
          lg: '100%',
        },

        objectFit:
          'cover',

        objectPosition:
          'center 55%',

        contentPosition:
          'bottom',
      },
    ];

    return (
      <Box
        id="featured-works"
        component="section"
        sx={{
          width: '100%',

          maxWidth: '100%',

          /*
           * Increased desktop section height
           * so the cards receive more vertical space.
           */
        my: {
          xs: 2,
          md: 4,
          lg: 6,
        },
          height: {
            xs: 'auto',
            sm: 'auto',
            md: '110dvh',
            lg: '110dvh',
          },

          minHeight: {
            xs: 'auto',
            sm: 'auto',
            md: '110dvh',
            lg: '110dvh',
          },

          backgroundColor:
            '#FFFFFF',

          overflow:
            'hidden',

          boxSizing:
            'border-box',

          /*
           * Slightly smaller vertical padding
           * gives the cards additional space.
           */
          py: {
            xs: '28px',
            sm: '32px',
            md: '22px',
            lg: '26px',
          },
        }}
      >
        <Container
          maxWidth={false}
          disableGutters
          sx={{
            /*
             * Increased available width on desktop.
             */
            width: {
              xs: 'calc(100% - 30px)',
              sm: 'calc(100% - 40px)',
              md: 'calc(100% - 56px)',
              lg: 'calc(100% - 72px)',
            },

            maxWidth:
              '1552px',

            mx: 'auto',

            height: {
              xs: 'auto',
              sm: 'auto',
              md: '100%',
              lg: '100%',
            },

            display: {
              xs: 'block',
              sm: 'block',
              md: 'flex',
              lg: 'flex',
            },

            flexDirection: {
              md: 'column',
              lg: 'column',
            },

            minHeight: {
              xs: 'auto',
              sm: 'auto',
              md: 0,
              lg: 0,
            },

            px: 0,

            boxSizing:
              'border-box',

            backgroundColor:
              '#FFFFFF',
          }}
        >
          {/* HEADER */}
          <Box
            sx={{
              width: '100%',

              maxWidth:
                '100%',

              display: 'flex',

              flexDirection:
                'column',

              alignItems:
                'flex-start',

              flexShrink: 0,

              mb: {
                xs: '18px',
                sm: '18px',
                md: '14px',
                lg: '16px',
              },
            }}
          >
            {/* HEADING */}
            <Typography
              component="h1"
              sx={{
                margin: 0,

                padding: 0,

                width: '100%',

                fontFamily:
                  "'Trueno', 'Inter', sans-serif",

                fontWeight: 600,

                fontSize: {
                  xs: '25px',
                  sm: '29px',
                  md: '34px',
                  lg: '36px',
                },

                lineHeight: {
                  xs: '115%',
                  sm: '110%',
                  md: '105%',
                  lg: '100%',
                },

                letterSpacing:
                  '-0.02em',

                color:
                  '#111827',

                overflowWrap:
                  'break-word',
              }}
            >
              Our Featured{' '}
              <Box
                component="span"
                sx={{
                  color:
                    'blue',
                }}
              >
                Works
              </Box>
            </Typography>

            {/* SUBTITLE */}
            <Typography
              sx={{
                width: {
                  xs: '100%',
                  sm: '100%',
                  md: '536px',
                  lg: '536px',
                },

                maxWidth:
                  '100%',

                margin: 0,

                marginTop: {
                  xs: '10px',
                  sm: '12px',
                  md: '12px',
                },

                fontFamily:
                  "'Trueno', 'Inter', sans-serif",

                fontWeight: 400,

                fontSize: {
                  xs: '12px',
                  sm: '13px',
                  md: '15px',
                  lg: '16px',
                },

                lineHeight: {
                  xs: '145%',
                  sm: '140%',
                  md: '135%',
                  lg: '125%',
                },

                letterSpacing:
                  '0%',

                color:
                  '#6B7280',

                overflowWrap:
                  'break-word',
              }}
            >
              {description}
            </Typography>
          </Box>

          {/* FEATURED CARDS */}
          <Box
            sx={{
              width: '100%',

              maxWidth:
                '100%',

              display:
                'grid',

              gridTemplateColumns:
              {
                xs: '1fr',
                sm: '1fr',
                md: '1.25fr 1fr',
                lg: '1.25fr 1fr',
              },

              gridTemplateRows:
              {
                xs: 'auto',
                sm: 'auto',
                md: 'minmax(0, 1fr) minmax(0, 1fr)',
                lg: 'minmax(0, 1fr) minmax(0, 1fr)',
              },

              /*
               * Cards consume all remaining
               * vertical space.
               */
              flex: {
                xs: 'none',
                sm: 'none',
                md: '1 1 0%',
                lg: '1 1 0%',
              },

              height: {
                xs: 'auto',
                sm: 'auto',
                md: 'auto',
                lg: 'auto',
              },

              minHeight: {
                xs: 'auto',
                sm: 'auto',
                md: 0,
                lg: 0,
              },

              gap: {
                xs: '14px',
                sm: '18px',
                md: '22px',
                lg: '26px',
              },

              boxSizing:
                'border-box',

              alignItems:
                'stretch',
            }}
          >
            {cards.map(
              (card, index) => (
                <Box
                  key={`${card.title}-${index}`}
                  sx={{
                    width: '100%',

                    /*
                     * Increased mobile/tablet
                     * card dimensions.
                     *
                     * Desktop remains 100% so
                     * the grid determines the size.
                     */
                    height: {
                      xs: '280px',
                      sm: '350px',
                      md: '100%',
                      lg: '100%',
                    },

                    minWidth: 0,

                    minHeight: 0,

                    overflow:
                      'hidden',

                    boxSizing:
                      'border-box',

                    /*
                     * First card:
                     * large left card spanning
                     * both right-side rows.
                     */
                    ...(index === 0 && {
                      gridColumn: {
                        xs: '1',
                        sm: '1',
                        md: '1',
                        lg: '1',
                      },

                      gridRow: {
                        xs: 'auto',
                        sm: 'auto',
                        md: '1 / 3',
                        lg: '1 / 3',
                      },
                    }),

                    /*
                     * Second card:
                     * top-right.
                     */
                    ...(index === 1 && {
                      gridColumn: {
                        xs: '1',
                        sm: '1',
                        md: '2',
                        lg: '2',
                      },

                      gridRow: {
                        xs: 'auto',
                        sm: 'auto',
                        md: '1',
                        lg: '1',
                      },
                    }),

                    /*
                     * Third card:
                     * bottom-right.
                     */
                    ...(index === 2 && {
                      gridColumn: {
                        xs: '1',
                        sm: '1',
                        md: '2',
                        lg: '2',
                      },

                      gridRow: {
                        xs: 'auto',
                        sm: 'auto',
                        md: '2',
                        lg: '2',
                      },
                    }),
                  }}
                >
                  <FeaturedCard
                    {...card}

                    width={{
                      xs: '100%',
                      sm: '100%',
                      md: '100%',
                      lg: '100%',
                    }}

                    height={{
                      xs: '280px',
                      sm: '350px',
                      md: '100%',
                      lg: '100%',
                    }}
                  />
                </Box>
              )
            )}
          </Box>
        </Container>
      </Box>
    );
  };

export default FeaturedWorks;