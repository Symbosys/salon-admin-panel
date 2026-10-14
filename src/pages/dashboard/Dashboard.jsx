import { Box, Card, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../constants/api";
import { People, Store, CalendarMonth, Payments } from "@mui/icons-material";
export default function Dashboard() {
  const navigate = useNavigate();
  const [dashboard, setDashboard] = useState({
    totalCustomers: 0,
    totalSalons: 0,
    totalBookings: 0,
    totalRevenue: 0,
    bookingOverview: {
      pending: 0,
      confirmed: 0,
      completed: 0,
      cancelled: 0,
    },
    recentActivity: [],
  });
  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await fetch(`${API_URL}/api/admin/dashboard`);
        if (!response.ok) {
          throw new Error("Failed to fetch dashboard");
        }
        const data = await response.json();
        setDashboard({
          totalCustomers: data.totalCustomers || 0,
          totalSalons: data.totalSalons || 0,
          totalBookings: data.totalBookings || 0,
          totalRevenue: data.totalRevenue || 0,
          bookingOverview: {
            pending: data.bookingOverview?.pending || 0,
            confirmed: data.bookingOverview?.confirmed || 0,
            completed: data.bookingOverview?.completed || 0,
            cancelled: data.bookingOverview?.cancelled || 0,
          },
          recentActivity: Array.isArray(data.recentActivity)
            ? data.recentActivity
            : [],
        });
      } catch (error) {
        console.error("Dashboard fetch error:", error);
      }
    };
    fetchDashboard();
  }, []);
  const stats = [
    {
      title: "Total Customers",
      value: dashboard.totalCustomers.toLocaleString("en-IN"),
      description: "Registered customers",
      icon: <People />,
      path: "/customers",
    },
    {
      title: "Total Salons",
      value: dashboard.totalSalons.toLocaleString("en-IN"),
      description: "Registered salons",
      icon: <Store />,
      path: "/salons",
    },
    {
      title: "Total Bookings",
      value: dashboard.totalBookings.toLocaleString("en-IN"),
      description: "All bookings",
      icon: <CalendarMonth />,
      path: "/bookings",
    },
    {
      title: "Total Revenue",
      value: `₹${Number(dashboard.totalRevenue).toLocaleString("en-IN")}`,
      description: "Platform revenue",
      icon: <Payments />,
      path: "/payments",
    },
  ];
  return (
    <Box
      sx={{
        width: "100%",
        minWidth: 0,
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Box>
          <Typography
            sx={{
              fontSize: { xs: 24, md: 30 },
              fontWeight: 800,
              color: "#191522",
              lineHeight: 1.2,
            }}
          >
            Dashboard
          </Typography>
          <Typography
            sx={{
              fontSize: 13,
              color: "#8A8497",
              mt: 0.6,
            }}
          >
            Overview of your salon platform
          </Typography>
        </Box>
        <Typography
          sx={{
            fontSize: 12,
            color: "#777180",
            mt: 1,
          }}
        >
          Admin Overview
        </Typography>
      </Box>
      <Box
        sx={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            lg: "repeat(4, minmax(0, 1fr))",
          },
          gap: 2.5,
        }}
      >
        {stats.map((item) => (
          <Card
            key={item.title}
            onClick={() => navigate(item.path)}
            sx={{
              width: "100%",
              cursor: "pointer",
              transition: "all 0.2s ease",
              "&:hover": {
                transform: "translateY(-2px)",
                boxShadow: "0 6px 20px rgba(31,25,48,0.08)",
              },
              minWidth: 0,
              borderRadius: 3,
              border: "1px solid #ECEAF1",
              boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
            }}
          >
            <Box
              sx={{
                p: 2.5,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 2,
                minWidth: 0,
              }}
            >
              <Box
                sx={{
                  minWidth: 0,
                  flex: 1,
                }}
              >
                <Typography
                  sx={{
                    fontSize: 13,
                    color: "#777180",
                    fontWeight: 500,
                    whiteSpace: "nowrap",
                  }}
                >
                  {item.title}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 29,
                    fontWeight: 800,
                    color: "#191522",
                    mt: 1,
                    lineHeight: 1.1,
                  }}
                >
                  {item.value}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 11,
                    color: "#9B95A8",
                    mt: 1,
                  }}
                >
                  {item.description}
                </Typography>
              </Box>
              <Box
                sx={{
                  width: 46,
                  height: 46,
                  minWidth: 46,
                  borderRadius: 2,
                  backgroundColor: "#F0EBFF",
                  color: "#5B3CC4",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {item.icon}
              </Box>
            </Box>
          </Card>
        ))}
      </Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(0, 1.3fr) minmax(0, 1fr)",
          },
          gap: 2.5,
          mt: 2.5,
          width: "100%",
        }}
      >
        <Card
          sx={{
            minWidth: 0,
            minHeight: 330,
            borderRadius: 3,
            border: "1px solid #ECEAF1",
            boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
          }}
        >
          <Box sx={{ p: 2.8 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
              }}
            >
              <Box>
                <Typography
                  sx={{
                    fontSize: 17,
                    fontWeight: 750,
                    color: "#191522",
                  }}
                >
                  Booking Overview
                </Typography>
                <Typography
                  sx={{
                    fontSize: 12,
                    color: "#8A8497",
                    mt: 0.5,
                  }}
                >
                  Booking activity will appear here
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                mt: 3,
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr 1fr",
                  sm: "1fr 1fr",
                },
                gap: 2,
              }}
            >
              {[
                {
                  label: "Pending",
                  value: dashboard.bookingOverview.pending,
                  bg: "#FFF7E6",
                  color: "#C47A00",
                },
                {
                  label: "Confirmed",
                  value: dashboard.bookingOverview.confirmed,
                  bg: "#EEF4FF",
                  color: "#4267B2",
                },
                {
                  label: "Completed",
                  value: dashboard.bookingOverview.completed,
                  bg: "#EAF8F0",
                  color: "#21864B",
                },
                {
                  label: "Cancelled",
                  value: dashboard.bookingOverview.cancelled,
                  bg: "#FFF0F0",
                  color: "#C62828",
                },
              ].map((item) => (
                <Box
                  key={item.label}
                  sx={{
                    p: 2,
                    borderRadius: 2.5,
                    backgroundColor: item.bg,
                    textAlign: "center",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 24,
                      fontWeight: 800,
                      color: item.color,
                    }}
                  >
                    {item.value}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 11,
                      color: "#777180",
                      mt: 0.5,
                    }}
                  >
                    {item.label}
                  </Typography>
                </Box>
              ))}
            </Box>
            <Box sx={{ mt: 2.5 }}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 1,
                }}
              >
                <Typography
                  sx={{
                    fontSize: 12,
                    color: "#777180",
                    fontWeight: 600,
                  }}
                >
                  Booking Distribution
                </Typography>
                <Typography
                  sx={{
                    fontSize: 12,
                    color: "#777180",
                  }}
                >
                  {dashboard.totalBookings} total
                </Typography>
              </Box>
              <Box
                sx={{
                  width: "100%",
                  height: 10,
                  display: "flex",
                  overflow: "hidden",
                  borderRadius: 10,
                  backgroundColor: "#F1EFF5",
                }}
              >
                <Box
                  sx={{
                    width: `${
                      (dashboard.bookingOverview.pending /
                        (dashboard.totalBookings || 1)) *
                      100
                    }%`,
                    backgroundColor: "#E9B949",
                  }}
                />
                <Box
                  sx={{
                    width: `${
                      (dashboard.bookingOverview.confirmed /
                        (dashboard.totalBookings || 1)) *
                      100
                    }%`,
                    backgroundColor: "#5B7CC5",
                  }}
                />
                <Box
                  sx={{
                    width: `${
                      (dashboard.bookingOverview.completed /
                        (dashboard.totalBookings || 1)) *
                      100
                    }%`,
                    backgroundColor: "#39A866",
                  }}
                />
                <Box
                  sx={{
                    width: `${
                      (dashboard.bookingOverview.cancelled /
                        (dashboard.totalBookings || 1)) *
                      100
                    }%`,
                    backgroundColor: "#E05252",
                  }}
                />
              </Box>
            </Box>
          </Box>
        </Card>
        <Card
          sx={{
            minWidth: 0,
            minHeight: 330,
            borderRadius: 3,
            border: "1px solid #ECEAF1",
            boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
          }}
        >
          <Box sx={{ p: 2.8 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
              }}
            >
              <Box>
                <Typography
                  sx={{
                    fontSize: 17,
                    fontWeight: 750,
                    color: "#191522",
                  }}
                >
                  Recent Activity
                </Typography>
                <Typography
                  sx={{
                    fontSize: 12,
                    color: "#8A8497",
                    mt: 0.5,
                  }}
                >
                  Latest admin activity
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                mt: 2.5,
              }}
            >
              {dashboard.recentActivity.length === 0 ? (
                <Box
                  sx={{
                    height: 220,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 13,
                      color: "#A29CAC",
                    }}
                  >
                    No recent activity
                  </Typography>
                </Box>
              ) : (
                dashboard.recentActivity.map((activity) => (
                  <Box
                    key={activity.id}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 1.5,
                      py: 1.5,
                      borderBottom: "1px solid #F0EEF4",
                    }}
                  >
                    <Box sx={{ minWidth: 0 }}>
                      <Typography
                        sx={{
                          fontSize: 13,
                          fontWeight: 700,
                          color: "#191522",
                        }}
                      >
                        {activity.customerName}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: 11,
                          color: "#8A8497",
                          mt: 0.3,
                        }}
                      >
                        {activity.bookingId} • {activity.salonName}
                      </Typography>
                    </Box>
                    <Box sx={{ textAlign: "right", flexShrink: 0 }}>
                      <Typography
                        sx={{
                          fontSize: 12,
                          fontWeight: 700,
                          color: "#191522",
                        }}
                      >
                        ₹{Number(activity.amount || 0).toLocaleString("en-IN")}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: 10,
                          color: "#8A8497",
                          mt: 0.3,
                        }}
                      >
                        {activity.status}
                      </Typography>
                    </Box>
                  </Box>
                ))
              )}
            </Box>
          </Box>
        </Card>
      </Box>
    </Box>
  );
}
