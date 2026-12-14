import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Alert,
  CircularProgress,
  Snackbar,
  Stack,
} from "@mui/material";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

import { GoogleMap } from "./GoogleMap";
import submitContactInquiry from "../../services/contact.service";
import {
  isValidEmail,
  isValidPhone,
  isValidName,
} from "../../utils/validation";
import {
  ContactFormData,
  FormErrors,
} from "../../types/contact";

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Your name is required";
    } else if (!isValidName(formData.name)) {
      newErrors.name =
        "Please enter a valid name using letters only.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!isValidEmail(formData.email)) {
      newErrors.email =
        "Please enter a valid email address";
    }

    if (formData.phone.trim()) {
      if (!isValidPhone(formData.phone)) {
        newErrors.phone =
          "Phone number must be exactly 10 digits";
      }
    }

    if (!formData.message.trim()) {
      newErrors.message =
        "Please provide a message or inquiry details";
    } else if (formData.message.trim().length < 5) {
      newErrors.message =
        "Message must be at least 5 characters";
    } else if (formData.message.trim().length > 2000) {
      newErrors.message =
        "Message cannot exceed 2000 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleNameChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = e.target.value.replace(
      /[^A-Za-zÀ-ÖØ-öø-ÿ' -]/g,
      ""
    );

    setFormData((prev) => ({
      ...prev,
      name: value,
    }));

    if (errors.name) {
      setErrors((prev) => ({
        ...prev,
        name: undefined,
      }));
    }
  };

  const handlePhoneChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = e.target.value
      .replace(/\D/g, "")
      .slice(0, 10);

    setFormData((prev) => ({
      ...prev,
      phone: value,
    }));

    if (errors.phone) {
      setErrors((prev) => ({
        ...prev,
        phone: undefined,
      }));
    }
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    setErrorMessage(null);
    setSubmitSuccess(false);

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
      await submitContactInquiry(formData);

      setSubmitSuccess(true);

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });

      setErrors({});
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Network error. Please try again.";

      setErrorMessage(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box
      id="contact"
      component="section"
      sx={{
        width: "100%",
        minHeight: {
          xs: "100svh",
          sm: "100vh",
          md: "100vh",
          lg: "100vh",
        },
        py: {
          xs: 4,
          sm: 6,
          md: 10,
          lg: 10,
        },
        backgroundColor: "#FFFFFF",
        overflow: "hidden",
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Container
        maxWidth="xl"
        sx={{
          width: "100%",
          px: {
            xs: 2,
            sm: 3,
            md: 5,
            lg: 6,
          },
          boxSizing: "border-box",
        }}
      >
        <Box
          sx={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr",
              md: "1fr",
              lg: "repeat(2, minmax(0, 1fr))",
            },
            gap: {
              xs: 4,
              sm: 5,
              md: 8,
              lg: 10,
            },
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              maxWidth: "680px",
              boxSizing: "border-box",
            }}
          >
            <Box
              sx={{
                mb: {
                  xs: 3,
                  sm: 4,
                  md: 5,
                },
              }}
            >
              <Typography
                variant="h2"
                component="h2"
                sx={{
                  fontFamily:
                    "'Trueno', 'Plus Jakarta Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: {
                    xs: "20px",
                    sm: "24px",
                    md: "26px",
                  },
                  lineHeight: {
                    xs: 1.2,
                    sm: 1.2,
                    md: 1.2,
                  },
                  
                  letterSpacing: "0%",
                  color: "#000000",
                  mb: 1.5,
                  ml: {
  xs: "-4px",
  sm: "-5px",
},
                }}
              >
                Get in touch with us.
                <br />
                We're here to assist you.
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  fontFamily: "'Manrope', sans-serif",
                  color: "#64748B",
                  fontSize: {
                    xs: "13px",
                    sm: "14px",
                    md: "14.5px",
                  },
                  lineHeight: 1.6,
                  maxWidth: "560px",
                }}
              >
                Fill out the form below and our security
                engineers will respond within 24 hours.
              </Typography>
            </Box>

            {errorMessage && (
              <Alert
                severity="error"
                sx={{
                  mb: 3,
                  borderRadius: "12px",
                  fontFamily: "'Manrope', sans-serif",
                }}
                onClose={() => setErrorMessage(null)}
              >
                {errorMessage}
              </Alert>
            )}

            {submitSuccess && (
              <Alert
                icon={
                  <CheckCircleOutlineIcon
                    fontSize="inherit"
                  />
                }
                severity="success"
                sx={{
                  mb: 3,
                  borderRadius: "12px",
                  fontFamily: "'Manrope', sans-serif",
                }}
                onClose={() => setSubmitSuccess(false)}
              >
                Thank you! Your message has been received.
                Our team will contact you shortly.
              </Alert>
            )}

            <Box
              component="form"
              onSubmit={handleSubmit}
              noValidate
              sx={{
                width: "100%",
              }}
            >
              <Stack
                spacing={{
                  xs: 2.5,
                  sm: 3,
                  md: 3,
                }}
              >
                <Box
                  sx={{
                    width: "100%",
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "1fr",
                      sm: "repeat(2, minmax(0, 1fr))",
                    },
                    columnGap: {
                      xs: 0,
                      sm: 2,
                      md: 2,
                      lg: 2,
                    },
                    rowGap: {
                      xs: 2.5,
                      sm: 0,
                      md: 0,
                      lg: 0,
                    },
                  }}
                >
                  <TextField
                    fullWidth
                    id="contact-name"
                    name="name"
                    label="Your Name"
                    placeholder="e.g. John Doe"
                    value={formData.name}
                    onChange={handleNameChange}
                    error={Boolean(errors.name)}
                    helperText={errors.name}
                    variant="standard"
                    inputProps={{
                      maxLength: 100,
                    }}
                    InputLabelProps={{
                      shrink: true,
                    }}
                    InputProps={{
                      sx: {
                        fontFamily:
                          "'Manrope', sans-serif",
                        fontSize: "12px",

                      },
                    }}
                    sx={{
                      minWidth: 0,
                    }}
                  />

                  <TextField
                    fullWidth
                    id="contact-email"
                    name="email"
                    type="email"
                    label="Email Address"
                    placeholder="e.g. john@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    error={Boolean(errors.email)}
                    helperText={errors.email}
                    variant="standard"
                    inputProps={{
                      maxLength: 254,
                    }}
                    InputLabelProps={{
                      shrink: true,
                    }}
                    InputProps={{
                      sx: {
                        fontFamily:
                          "'Manrope', sans-serif",
                        fontSize: "12px",
                      },
                    }}
                    sx={{
                      minWidth: 0,
                    }}
                  />
                </Box>

                <TextField
                  fullWidth
                  id="contact-phone"
                  name="phone"
                  label="Phone Number (Optional)"
                  placeholder="9876543210"
                  value={formData.phone}
                  onChange={handlePhoneChange}
                  error={Boolean(errors.phone)}
                  helperText={errors.phone}
                  variant="standard"
                  inputProps={{
                    maxLength: 10,
                    inputMode: "numeric",
                  }}
                  InputLabelProps={{
                    shrink: true,
                  }}
                  InputProps={{
                    sx: {
                      fontFamily:
                        "'Manrope', sans-serif",
                      fontSize: "12px",
                      py: 1,
                    },
                  }}
                />

                <TextField
                  fullWidth
                  id="contact-message"
                  name="message"
                  label="Message"
                  placeholder="Tell us about your security requirements..."
                  multiline
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  error={Boolean(errors.message)}
                  helperText={
                    errors.message ||
                    `${formData.message.length}/2000`
                  }
                  variant="standard"
                  inputProps={{
                    maxLength: 2000,
                  }}
                  InputLabelProps={{
                    shrink: true,
                  }}
                  InputProps={{
                    sx: {
                      fontFamily:
                        "'Manrope', sans-serif",
                      fontSize: "12px",
                      py: 1,
                    },
                  }}
                />

                <Box
                  sx={{
                    pt: {
                      xs: 0,
                      sm: 1,
                    },
                  }}
                >
                  <Button
                    type="submit"
                    variant="contained"
                    disabled={isSubmitting}
                    endIcon={
                      isSubmitting ? (
                        <CircularProgress
                          size={18}
                          color="inherit"
                        />
                      ) : (
                        <ArrowForwardIcon />
                      )
                    }
                    sx={{
                      backgroundColor: "#0052FF",
                      color: "#FFFFFF",
                      height: "46px",
                      borderRadius: "12px",
                      px: "24px",
                      py: "12px",
                      fontFamily:
                        "'Manrope', sans-serif",
                      fontWeight: 600,
                      fontSize: "14px",
                      textTransform: "none",
                      transition:
                        "all 0.25s ease",
                      boxShadow:
                        "0 8px 20px rgba(0, 82, 255, 0.18)",

                      "&:hover": {
                        backgroundColor: "#0042D0",
                        transform:
                          "translateY(-2px)",
                        boxShadow:
                          "0 12px 25px rgba(0, 82, 255, 0.25)",
                      },

                      "&:disabled": {
                        backgroundColor: "#94A3B8",
                        color: "#FFFFFF",
                      },
                    }}
                  >
                    {isSubmitting
                      ? "Sending..."
                      : "Reach Us"}
                  </Button>
                </Box>
              </Stack>
            </Box>
          </Box>

          <Box
            sx={{
              width: "100%",
              height: "100%",
              minHeight: {
                xs: "260px",
                sm: "320px",
                md: "380px",
                lg: "400px",
              },
              borderRadius: {
                xs: "18px",
                sm: "20px",
                md: "22px",
                lg: "24px",
              },
              overflow: "hidden",
              transform: {
                xs: "translateY(0)",
                sm: "translateY(12px)",
                md: "translateY(18px)",
              },
            }}
          >
            <GoogleMap />
          </Box>
        </Box>
      </Container>

      <Snackbar
        open={submitSuccess}
        autoHideDuration={6000}
        onClose={() => setSubmitSuccess(false)}
        message="Your inquiry has been successfully transmitted to Eagle Eye Solution."
      />
    </Box>
  );
};

export default ContactSection;