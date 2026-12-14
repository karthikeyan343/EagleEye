import React from 'react';

import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Divider,
  IconButton,
  Typography,
} from '@mui/material';

import HomeIcon from '@mui/icons-material/Home';
import SecurityIcon from '@mui/icons-material/Security';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import ContactMailOutlinedIcon from '@mui/icons-material/ContactMailOutlined';
import CloseIcon from '@mui/icons-material/Close';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

import logoSvg from '../../assets/logos/Logo1.png';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  open,
  onClose,
}) => {
  const navItems = [
    {
      label: 'Home',
      icon: <HomeIcon />,
      href: '#hero',
    },
    {
      label: 'Products',
      icon: <SecurityIcon />,
      href: '#products',
    },
    {
      label: 'Services',
      icon: <SecurityIcon />,
      href: '#services',
    },
    {
      label: 'Featured Works',
      icon: <WorkOutlineIcon />,
      href: '#featured-works',
    },
    {
      label: 'Who We Are',
      icon: <InfoOutlinedIcon />,
      href: '#who-we-are',
    },
    {
      label: 'Contact',
      icon: <ContactMailOutlinedIcon />,
      href: '#contact',
    },
  ];

  const handleNav = (href: string) => {
    onClose();

    const el = document.querySelector(href);

    if (el) {
      el.scrollIntoView({
        behavior: 'smooth',
      });
    }
  };

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: {
            xs: '82vw',
            sm: '320px',
          },

          maxWidth: '320px',

          background:
            'linear-gradient(180deg, #080B12 0%, #0D111A 55%, #080B12 100%)',

          color: '#FFFFFF',

          borderRight:
            '1px solid rgba(255,255,255,0.08)',

          boxShadow:
            '12px 0 40px rgba(0,0,0,0.35)',

          overflow: 'hidden',

          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      {/* ===================================================== */}
      {/* HEADER */}
      {/* ===================================================== */}

      <Box
        sx={{
          px: {
            xs: '20px',
            sm: '24px',
          },

          pt: {
            xs: '20px',
            sm: '24px',
          },

          pb: {
            xs: '18px',
            sm: '20px',
          },

          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* LOGO */}
        <Box
          component="img"
          src={logoSvg}
          alt="Eagle Eye Solution"
          sx={{
            height: {
              xs: '38px',
              sm: '42px',
            },

            width: 'auto',

            objectFit: 'contain',
          }}
        />

        {/* CLOSE BUTTON */}
        <IconButton
          onClick={onClose}
          aria-label="Close navigation"
          sx={{
            width: '38px',
            height: '38px',

            borderRadius: '12px',

            color: 'rgba(255,255,255,0.75)',

            backgroundColor:
              'rgba(255,255,255,0.05)',

            border:
              '1px solid rgba(255,255,255,0.08)',

            transition:
              'all 0.25s ease',

            '&:hover': {
              color: '#FFFFFF',

              backgroundColor:
                'rgba(0,82,255,0.18)',

              borderColor:
                'rgba(0,82,255,0.35)',
            },
          }}
        >
          <CloseIcon
            sx={{
              fontSize: '20px',
            }}
          />
        </IconButton>
      </Box>

      {/* ===================================================== */}
      {/* DIVIDER */}
      {/* ===================================================== */}

      <Divider
        sx={{
          mx: '20px',

          borderColor:
            'rgba(255,255,255,0.08)',
        }}
      />

      {/* ===================================================== */}
      {/* NAVIGATION LABEL */}
      {/* ===================================================== */}

      <Box
        sx={{
          px: {
            xs: '20px',
            sm: '24px',
          },

          pt: '24px',
          pb: '10px',
        }}
      >
        <Typography
          sx={{
            fontFamily:
              "'Manrope', sans-serif",

            fontSize: '11px',

            fontWeight: 600,

            letterSpacing: '0.12em',

            textTransform: 'uppercase',

            color:
              'rgba(255,255,255,0.42)',
          }}
        >
          Navigation
        </Typography>
      </Box>

      {/* ===================================================== */}
      {/* NAVIGATION ITEMS */}
      {/* ===================================================== */}

      <List
        disablePadding
        sx={{
          px: {
            xs: '14px',
            sm: '16px',
          },

          flex: 1,
        }}
      >
        {navItems.map((item) => (
          <ListItem
            key={item.label}
            disablePadding
            sx={{
              mb: '6px',
            }}
          >
            <ListItemButton
              onClick={() =>
                handleNav(item.href)
              }
              sx={{
                minHeight: '52px',

                px: {
                  xs: '14px',
                  sm: '16px',
                },

                borderRadius: '14px',

                border:
                  '1px solid transparent',

                color:
                  'rgba(255,255,255,0.82)',

                transition:
                  'all 0.25s ease',

                '&:hover': {
                  background:
                    'linear-gradient(90deg, rgba(0,82,255,0.18), rgba(0,82,255,0.05))',

                  borderColor:
                    'rgba(0,82,255,0.22)',

                  color: '#FFFFFF',

                  transform:
                    'translateX(3px)',

                  '& .nav-icon': {
                    color: '#FFFFFF',

                    backgroundColor:
                      '#0052FF',

                    transform:
                      'scale(1.05)',
                  },

                  '& .nav-arrow': {
                    opacity: 1,

                    transform:
                      'translateX(0)',
                  },
                },
              }}
            >
              {/* ICON */}
              <ListItemIcon
                className="nav-icon"
                sx={{
                  minWidth: '42px',

                  width: '34px',
                  height: '34px',

                  mr: '12px',

                  borderRadius: '10px',

                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',

                  color: '#4D8DFF',

                  backgroundColor:
                    'rgba(0,82,255,0.10)',

                  transition:
                    'all 0.25s ease',

                  '& svg': {
                    fontSize: '20px',
                  },
                }}
              >
                {item.icon}
              </ListItemIcon>

              {/* TEXT */}
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  fontFamily:
                    "'Manrope', sans-serif",

                  fontWeight: 500,

                  fontSize: {
                    xs: '14px',
                    sm: '15px',
                  },

                  lineHeight: 1.2,
                }}
              />

              {/* ARROW */}
              <ArrowForwardIosIcon
                className="nav-arrow"
                sx={{
                  fontSize: '12px',

                  color:
                    'rgba(255,255,255,0.35)',

                  opacity: 0,

                  transform:
                    'translateX(-5px)',

                  transition:
                    'all 0.25s ease',
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      {/* ===================================================== */}
      {/* BOTTOM BRANDING */}
      {/* ===================================================== */}

      <Box
        sx={{
          px: {
            xs: '20px',
            sm: '24px',
          },

          pb: {
            xs: '20px',
            sm: '24px',
          },

          pt: '16px',
        }}
      >
        <Divider
          sx={{
            mb: '18px',

            borderColor:
              'rgba(255,255,255,0.08)',
          }}
        />

        <Box
          sx={{
            p: '14px',

            borderRadius: '14px',

            background:
              'linear-gradient(135deg, rgba(0,82,255,0.12), rgba(255,255,255,0.03))',

            border:
              '1px solid rgba(255,255,255,0.07)',
          }}
        >
          <Typography
            sx={{
              fontFamily:
                "'Manrope', sans-serif",

              fontSize: '12px',

              fontWeight: 600,

              color: '#FFFFFF',

              mb: '4px',
            }}
          >
            EagleEye Solution
          </Typography>

          <Typography
            sx={{
              fontFamily:
                "'Manrope', sans-serif",

              fontSize: '10px',

              lineHeight: 1.5,

              color:
                'rgba(255,255,255,0.45)',
            }}
          >
            Intelligent security & technology
            solutions.
          </Typography>
        </Box>
      </Box>
    </Drawer>
  );
};

export default Sidebar;