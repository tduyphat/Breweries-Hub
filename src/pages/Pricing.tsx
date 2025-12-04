import React, { useState } from "react";
import {
  Container,
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  ToggleButton,
  ToggleButtonGroup,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import { useTheme } from "../contexts/ThemeContext";

const Pricing = () => {
  const { isDarkMode } = useTheme();
  const [billingCycle, setBillingCycle] = useState("monthly");

  const handleBillingChange = (
    _event: React.MouseEvent<HTMLElement>,
    newBilling: string
  ) => {
    if (newBilling !== null) {
      setBillingCycle(newBilling);
    }
  };

  const plans = [
    {
      name: "BASIC",
      price: billingCycle === "monthly" ? 19 : 15,
      description: "For individuals and startups who want to start with domaining",
      features: [
        { text: "Access to All Features", included: true },
        { text: "1 website / per month", included: true },
        { text: "No API Credits", included: false },
        { text: "5 Monitoring Quota", included: true },
        { text: "50 minutes Monitoring Interval", included: true },
        { text: "20% discount on bookorders", included: true },
        { text: "Domain Name Appraisal", included: true, tag: "New" },
        { text: "AI Monitoring", included: true, tag: "New" },
        { text: "Backlink Monitoring", included: true, tag: "New" },
      ],
      buttonText: "Start 14-Day Trial",
      buttonVariant: "outlined" as const,
    },
    {
      name: "PROFESSIONAL",
      price: billingCycle === "monthly" ? 49 : 39,
      description: "For professional domain resellers with a large portfolio",
      features: [
        { text: "Access to All Features", included: true },
        { text: "10 websites / per month", included: true },
        { text: "10 Monitoring Quota", included: true },
        { text: "20% API Credits / month", included: true },
        { text: "40% discount on bookorders", included: true },
        { text: "20% discount on bookorders", included: true },
        { text: "Domain Name Appraisal", included: true, tag: "New" },
        { text: "AI Monitoring", included: true, tag: "New" },
        { text: "Backlink Monitoring", included: true, tag: "New" },
      ],
      buttonText: "Start 14-Day Trial",
      buttonVariant: "contained" as const,
      featured: true,
    },
    {
      name: "ADVANCED",
      price: billingCycle === "monthly" ? 99 : 79,
      description: "For all individuals and startups who want to start with domaining",
      features: [
        { text: "Access to All Features", included: true },
        { text: "15 websites / per month", included: true },
        { text: "10 Monitoring Quota", included: true },
        { text: "30% API Credits / month", included: true },
        { text: "60 minutes Monitoring Interval", included: true },
        { text: "20% discount on bookorders", included: true },
        { text: "Domain Name Appraisal", included: true, tag: "New" },
        { text: "AI Monitoring", included: true, tag: "New" },
        { text: "Backlink Monitoring", included: true, tag: "New" },
      ],
      buttonText: "Start 14-Day Trial",
      buttonVariant: "outlined" as const,
    },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: isDarkMode ? "#121212" : "#FFFEF9",
        py: 6,
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={4}>
          <Grid item xs={12} md={3}>
            <Box
              sx={{
                backgroundColor: "#FFF9CC",
                borderRadius: "8px",
                p: 4,
                height: "100%",
                display: "flex",
                flexDirection: "column",
                gap: 3,
              }}
            >
              <Box>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 700,
                    fontFamily: "Poppins, sans-serif",
                    mb: 2,
                  }}
                >
                  Pick a plan that's right for you
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    mb: 1,
                    color: "#666",
                  }}
                >
                  Pricing plans for businesses at every stage of growth.
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 600,
                    color: "#000",
                  }}
                >
                  Try our risk-free for 14 days. No credit card required.
                </Typography>
              </Box>

              <Box
                sx={{
                  backgroundColor: "#FFF",
                  borderRadius: "8px",
                  p: 3,
                  textAlign: "center",
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    mb: 2,
                  }}
                >
                  Try our 100% free Plan
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    mb: 2,
                    fontSize: "12px",
                  }}
                >
                  Get started with our free plan and enjoy 10 backup per month absolutely free!
                </Typography>
                <Button
                  variant="contained"
                  fullWidth
                  sx={{
                    backgroundColor: "#FFE066",
                    color: "#000",
                    fontWeight: 600,
                    textTransform: "none",
                    "&:hover": {
                      backgroundColor: "#FFD633",
                    },
                  }}
                >
                  Signup for Free
                </Button>
              </Box>

              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: 600,
                    mb: 1,
                  }}
                >
                  Payment Methods
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 1,
                    alignItems: "center",
                  }}
                >
                  <Box
                    sx={{
                      width: 40,
                      height: 25,
                      backgroundColor: "#1434CB",
                      borderRadius: "4px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#FFF",
                      fontWeight: 700,
                      fontSize: "10px",
                    }}
                  >
                    VISA
                  </Box>
                  <Box
                    sx={{
                      width: 40,
                      height: 25,
                      backgroundColor: "#EB001B",
                      borderRadius: "4px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <Box
                      sx={{
                        width: 20,
                        height: 20,
                        borderRadius: "50%",
                        backgroundColor: "#EB001B",
                        position: "absolute",
                        left: 5,
                      }}
                    />
                    <Box
                      sx={{
                        width: 20,
                        height: 20,
                        borderRadius: "50%",
                        backgroundColor: "#F79E1B",
                        position: "absolute",
                        right: 5,
                      }}
                    />
                  </Box>
                  <Box
                    sx={{
                      width: 40,
                      height: 25,
                      backgroundColor: "#0070BA",
                      borderRadius: "4px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#FFF",
                      fontWeight: 700,
                      fontSize: "8px",
                    }}
                  >
                    PayPal
                  </Box>
                  <Box
                    sx={{
                      width: 40,
                      height: 25,
                      border: "1px solid #ccc",
                      borderRadius: "4px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "12px",
                    }}
                  >
                    💳
                  </Box>
                </Box>
                <Typography
                  variant="caption"
                  sx={{
                    display: "block",
                    mt: 2,
                    color: "#666",
                  }}
                >
                  We accept Visa, American Express, Mastercard, Paypal and Gpay
                </Typography>
              </Box>
            </Box>
          </Grid>

          <Grid item xs={12} md={9}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                mb: 4,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  backgroundColor: isDarkMode ? "#1e1e1e" : "#fff",
                  borderRadius: "8px",
                  p: 0.5,
                  border: `1px solid ${isDarkMode ? "#424242" : "#ddd"}`,
                }}
              >
                <ToggleButtonGroup
                  value={billingCycle}
                  exclusive
                  onChange={handleBillingChange}
                  sx={{
                    "& .MuiToggleButton-root": {
                      border: "none",
                      textTransform: "none",
                      px: 2,
                      py: 1,
                      color: isDarkMode ? "#fff" : "#000",
                      "&.Mui-selected": {
                        backgroundColor: "#000",
                        color: "#fff",
                        "&:hover": {
                          backgroundColor: "#333",
                        },
                      },
                    },
                  }}
                >
                  <ToggleButton value="monthly">Monthly</ToggleButton>
                  <ToggleButton value="yearly">Yearly</ToggleButton>
                </ToggleButtonGroup>
                <Chip
                  label="Save 20%"
                  size="small"
                  sx={{
                    backgroundColor: "#FFE066",
                    color: "#000",
                    fontWeight: 600,
                  }}
                />
              </Box>
            </Box>

            <Grid container spacing={3}>
              {plans.map((plan) => (
                <Grid item xs={12} md={4} key={plan.name}>
                  <Card
                    sx={{
                      height: "100%",
                      backgroundColor: plan.featured
                        ? "#1e3a8a"
                        : isDarkMode
                        ? "#1e1e1e"
                        : "#fff",
                      border: plan.featured ? "none" : `1px solid ${isDarkMode ? "#424242" : "#ddd"}`,
                      borderRadius: "12px",
                      position: "relative",
                      transition: "transform 0.2s",
                      "&:hover": {
                        transform: "translateY(-4px)",
                      },
                    }}
                  >
                    {plan.featured && (
                      <Box
                        sx={{
                          position: "absolute",
                          top: 16,
                          right: 16,
                          backgroundColor: "#4c1d95",
                          color: "#fff",
                          px: 2,
                          py: 0.5,
                          borderRadius: "4px",
                          fontSize: "12px",
                          fontWeight: 600,
                        }}
                      >
                        PROFESSIONAL
                      </Box>
                    )}
                    <CardContent sx={{ p: 3 }}>
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 700,
                          mb: 1,
                          color: plan.featured ? "#fff" : isDarkMode ? "#fff" : "#000",
                        }}
                      >
                        {plan.name}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          mb: 3,
                          fontSize: "12px",
                          color: plan.featured ? "#cbd5e1" : isDarkMode ? "#b0b0b0" : "#666",
                          minHeight: "40px",
                        }}
                      >
                        {plan.description}
                      </Typography>
                      <Box sx={{ mb: 3 }}>
                        <Typography
                          variant="h3"
                          sx={{
                            fontWeight: 700,
                            color: plan.featured ? "#fff" : isDarkMode ? "#fff" : "#000",
                          }}
                        >
                          ${plan.price}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            color: plan.featured ? "#cbd5e1" : isDarkMode ? "#b0b0b0" : "#666",
                          }}
                        >
                          Per member, per Month
                        </Typography>
                      </Box>
                      <List dense sx={{ mb: 2 }}>
                        {plan.features.map((feature, index) => (
                          <ListItem key={index} disablePadding sx={{ mb: 0.5 }}>
                            <ListItemIcon sx={{ minWidth: 32 }}>
                              {feature.included ? (
                                <CheckCircleIcon
                                  sx={{
                                    fontSize: 18,
                                    color: plan.featured ? "#60a5fa" : "#4ade80",
                                  }}
                                />
                              ) : (
                                <CancelIcon
                                  sx={{
                                    fontSize: 18,
                                    color: "#ef4444",
                                  }}
                                />
                              )}
                            </ListItemIcon>
                            <ListItemText
                              primary={
                                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                  <Typography
                                    variant="body2"
                                    sx={{
                                      fontSize: "13px",
                                      color: plan.featured ? "#fff" : isDarkMode ? "#fff" : "#000",
                                    }}
                                  >
                                    {feature.text}
                                  </Typography>
                                  {feature.tag && (
                                    <Chip
                                      label={feature.tag}
                                      size="small"
                                      sx={{
                                        height: 18,
                                        fontSize: "10px",
                                        backgroundColor: "#86efac",
                                        color: "#000",
                                      }}
                                    />
                                  )}
                                </Box>
                              }
                            />
                          </ListItem>
                        ))}
                      </List>
                      <Button
                        variant={plan.buttonVariant}
                        fullWidth
                        sx={{
                          mt: 2,
                          py: 1.5,
                          textTransform: "none",
                          fontWeight: 600,
                          ...(plan.featured
                            ? {
                                backgroundColor: "#FFE066",
                                color: "#000",
                                "&:hover": {
                                  backgroundColor: "#FFD633",
                                },
                              }
                            : {
                                borderColor: isDarkMode ? "#424242" : "#000",
                                color: isDarkMode ? "#fff" : "#000",
                                "&:hover": {
                                  borderColor: isDarkMode ? "#666" : "#333",
                                  backgroundColor: isDarkMode ? "#2a2a2a" : "#f5f5f5",
                                },
                              }),
                        }}
                      >
                        {plan.buttonText}
                      </Button>
                      <Typography
                        variant="caption"
                        sx={{
                          display: "block",
                          textAlign: "center",
                          mt: 1,
                          color: plan.featured ? "#cbd5e1" : isDarkMode ? "#888" : "#999",
                        }}
                      >
                        No credit card required
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Pricing;
