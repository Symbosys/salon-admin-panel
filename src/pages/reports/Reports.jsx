import {
  Box,
  Card,
  MenuItem,
  Select,
  Typography,
  Button,
} from "@mui/material";

import {
  People,
  Store,
  CalendarMonth,
  Payments,
} from "@mui/icons-material";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../constants/api";

export default function Reports() {
  const navigate = useNavigate();
  const [period, setPeriod] = useState("6");
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(true);

  // ================= FETCH REPORTS =================

  useEffect(() => {
    const fetchReports = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `${API_URL}/api/admin/reports?months=${period}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch reports");
        }

        const data = await response.json();

        setReportData(data);
      } catch (error) {
        console.error("Reports fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, [period]);

  // ================= DATA =================

  const bookingData = reportData?.monthlyBookings || [];

  const revenueData = reportData?.monthlyRevenue || [];

  // ================= HELPERS =================

  const formatCurrency = (value) => {
    return `₹${Number(value || 0).toLocaleString("en-IN")}`;
  };

  const formatGrowth = (value) => {
    const number = Number(value || 0);

    return `${number >= 0 ? "+" : ""}${number}%`;
  };

  // ================= STATS =================

  const stats = [
    {
      title: "Total Customers",
      value: reportData?.totalCustomers ?? 0,
      change: reportData
        ? formatGrowth(reportData.customerGrowth)
        : "—",
      icon: <People />,
      path: "/customers",
    },
    {
      title: "Total Salons",
      value: reportData?.totalSalons ?? 0,
      change: "Current total",
      icon: <Store />,
      path: "/salons",
    },
    {
      title: "Total Bookings",
      value: reportData?.totalBookings ?? 0,
      change: reportData
        ? formatGrowth(reportData.bookingGrowth)
        : "—",
      icon: <CalendarMonth />,
      path: "/bookings",
    },
    {
      title: "Total Revenue",
      value: formatCurrency(reportData?.totalRevenue),
      change: reportData
        ? formatGrowth(reportData.revenueGrowth)
        : "—",
      icon: <Payments />,
      path: "/payments",
    },
  ];

  // ================= LOADING =================

  if (loading && !reportData) {
    return (
      <Box
        sx={{
          width: "100%",
          minWidth: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: 300,
        }}
      >
        <Typography
          sx={{
            fontSize: 14,
            color: "#8A8497",
          }}
        >
          Loading reports...
        </Typography>
      </Box>
    );
  }

  // ================= BOOKING STATUS =================

  const bookingStatus = [
    ["Confirmed", reportData?.confirmedBookings ?? 0],
    ["Pending", reportData?.pendingBookings ?? 0],
    ["Completed", reportData?.completedBookings ?? 0],
    ["Cancelled", reportData?.cancelledBookings ?? 0],
  ];

  // ================= TOP SALONS =================

  const topSalons = reportData?.topSalons || [];

  return (
    <Box sx={{ width: "100%", minWidth: 0 }}>

      {/* =====================================================
          HEADER
      ===================================================== */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", md: "center" },
          mb: 3,
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        {/* Left - Title */}

        <Box>
          <Typography
            sx={{
              fontSize: { xs: 24, md: 30 },
              fontWeight: 800,
              color: "#191522",
              lineHeight: 1.2,
            }}
          >
            Reports / Analytics
          </Typography>

          <Typography
            sx={{
              fontSize: 13,
              color: "#8A8497",
              mt: 0.6,
            }}
          >
            Monitor platform performance and business analytics
          </Typography>
        </Box>

        {/* Right - Filter + Export */}

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            flexWrap: "wrap",
            marginLeft: "auto",
          }}
        >
          <Select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            size="small"
            sx={{
              minWidth: 160,
              height: 42,
              backgroundColor: "#FFFFFF",
              borderRadius: 2,
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#E2DFE9",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#5B3CC4",
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: "#5B3CC4",
              },
            }}
          >
            <MenuItem value="3">Last 3 Months</MenuItem>
            <MenuItem value="6">Last 6 Months</MenuItem>
            <MenuItem value="12">Last 12 Months</MenuItem>
          </Select>

          <Button
            variant="contained"
            sx={{
              height: 42,
              backgroundColor: "#5B3CC4",
              textTransform: "none",
              fontWeight: 700,
              borderRadius: 2,
              px: 2.2,
              boxShadow: "0 4px 12px rgba(91,60,196,0.18)",
              "&:hover": {
                backgroundColor: "#4B30AA",
              },
            }}
          >
            Export Report
          </Button>
        </Box>
      </Box>

      {/* =====================================================
          STATS
      ===================================================== */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(4, 1fr)",
          },
          gap: 2.5,
          mb: 2.5,
        }}
      >
        {stats.map((item) => (
          <Card
  key={item.title}
  onClick={() => navigate(item.path)}
  sx={{
    p: 2.5,
    borderRadius: 3,
    border: "1px solid #ECEAF1",
    boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
    cursor: "pointer",
    transition: "all 0.2s ease",
    "&:hover": {
      transform: "translateY(-2px)",
      boxShadow: "0 6px 20px rgba(31,25,48,0.08)",
    },
  }}
>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Box>
                <Typography
                  sx={{
                    fontSize: 12,
                    color: "#8A8497",
                  }}
                >
                  {item.title}
                </Typography>

                <Typography
                  sx={{
                    fontSize: 27,
                    fontWeight: 800,
                    color: "#191522",
                    mt: 0.8,
                  }}
                >
                  {item.value}
                </Typography>

                <Typography
                  sx={{
                    fontSize: 11,
                    color: "#21864B",
                    fontWeight: 700,
                    mt: 0.7,
                  }}
                >
                  {item.change} from previous period
                </Typography>
              </Box>

              <Box
                sx={{
                  width: 44,
                  height: 44,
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

      {/* =====================================================
          CHARTS
      ===================================================== */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "1.4fr 1fr",
          },
          gap: 2.5,
        }}
      >
        {/* Booking Chart */}

        <Card
          sx={{
            borderRadius: 3,
            border: "1px solid #ECEAF1",
            boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
          }}
        >
          <Box sx={{ p: 2.8 }}>
            <Typography
              sx={{
                fontSize: 17,
                fontWeight: 750,
                color: "#191522",
              }}
            >
              Booking Trends
            </Typography>

            <Typography
              sx={{
                fontSize: 12,
                color: "#8A8497",
                mt: 0.5,
                mb: 2,
              }}
            >
              Monthly booking performance
            </Typography>

            <Box sx={{ width: "100%", height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={bookingData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#ECEAF1"
                  />

                  <XAxis
                    dataKey="month"
                    tick={{
                      fontSize: 11,
                      fill: "#8A8497",
                    }}
                  />

                  <YAxis
                    tick={{
                      fontSize: 11,
                      fill: "#8A8497",
                    }}
                  />

                  <Tooltip />

                  <Line
                    type="monotone"
                    dataKey="bookings"
                    stroke="#5B3CC4"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </Box>
        </Card>

        {/* Revenue Chart */}

        <Card
          sx={{
            borderRadius: 3,
            border: "1px solid #ECEAF1",
            boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
          }}
        >
          <Box sx={{ p: 2.8 }}>
            <Typography
              sx={{
                fontSize: 17,
                fontWeight: 750,
                color: "#191522",
              }}
            >
              Revenue Overview
            </Typography>

            <Typography
              sx={{
                fontSize: 12,
                color: "#8A8497",
                mt: 0.5,
                mb: 2,
              }}
            >
              Monthly platform revenue
            </Typography>

            <Box sx={{ width: "100%", height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#ECEAF1"
                  />

                  <XAxis
                    dataKey="month"
                    tick={{
                      fontSize: 11,
                      fill: "#8A8497",
                    }}
                  />

                  <YAxis
                    tick={{
                      fontSize: 11,
                      fill: "#8A8497",
                    }}
                  />

                  <Tooltip />

                  <Bar
                    dataKey="revenue"
                    fill="#5B3CC4"
                    radius={[5, 5, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Box>
        </Card>
      </Box>

      {/* =====================================================
          ADDITIONAL ANALYTICS
      ===================================================== */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(3, 1fr)",
          },
          gap: 2.5,
          mt: 2.5,
        }}
      >
        {/* Customer Growth */}

        <Card
          sx={{
            p: 2.5,
            borderRadius: 3,
            border: "1px solid #ECEAF1",
            boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
          }}
        >
          <Typography
            sx={{
              fontSize: 15,
              fontWeight: 750,
              color: "#191522",
            }}
          >
            Customer Growth
          </Typography>

          <Typography
            sx={{
              fontSize: 28,
              fontWeight: 800,
              color: "#191522",
              mt: 1.5,
            }}
          >
            {formatGrowth(reportData?.customerGrowth)}
          </Typography>

          <Typography
            sx={{
              fontSize: 12,
              color: "#21864B",
              mt: 0.5,
            }}
          >
            Growing compared to previous period
          </Typography>
        </Card>

        {/* Average Booking Value */}

        <Card
          sx={{
            p: 2.5,
            borderRadius: 3,
            border: "1px solid #ECEAF1",
            boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
          }}
        >
          <Typography
            sx={{
              fontSize: 15,
              fontWeight: 750,
              color: "#191522",
            }}
          >
            Average Booking Value
          </Typography>

          <Typography
            sx={{
              fontSize: 28,
              fontWeight: 800,
              color: "#191522",
              mt: 1.5,
            }}
          >
            {formatCurrency(reportData?.averageBookingValue)}
          </Typography>

          <Typography
            sx={{
              fontSize: 12,
              color: "#21864B",
              mt: 0.5,
            }}
          >
            Average value for selected period
          </Typography>
        </Card>

        {/* Platform Growth */}

        <Card
          sx={{
            p: 2.5,
            borderRadius: 3,
            border: "1px solid #ECEAF1",
            boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
          }}
        >
          <Typography
            sx={{
              fontSize: 15,
              fontWeight: 750,
              color: "#191522",
            }}
          >
            Platform Growth
          </Typography>

          <Typography
            sx={{
              fontSize: 28,
              fontWeight: 800,
              color: "#191522",
              mt: 1.5,
            }}
          >
            {formatGrowth(reportData?.revenueGrowth)}
          </Typography>

          <Typography
            sx={{
              fontSize: 12,
              color: "#21864B",
              mt: 0.5,
            }}
          >
            Overall platform growth
          </Typography>
        </Card>
      </Box>

      {/* =====================================================
          MANAGEMENT REPORTS
      ===================================================== */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "1fr 1fr",
          },
          gap: 2.5,
          mt: 2.5,
        }}
      >
        {/* Booking Status */}

        <Card
          sx={{
            p: 2.5,
            borderRadius: 3,
            border: "1px solid #ECEAF1",
            boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
          }}
        >
          <Typography
            sx={{
              fontSize: 17,
              fontWeight: 750,
              color: "#191522",
            }}
          >
            Booking Status
          </Typography>

          <Box sx={{ mt: 2 }}>
            {bookingStatus.map(([status, count]) => (
              <Box
                key={status}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  py: 1.2,
                  borderBottom: "1px solid #F0EEF4",
                }}
              >
                <Typography
                  sx={{
                    fontSize: 13,
                    color: "#6F6A78",
                  }}
                >
                  {status}
                </Typography>

                <Typography
                  sx={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#191522",
                  }}
                >
                  {count}
                </Typography>
              </Box>
            ))}
          </Box>
        </Card>

        {/* Top Salons */}

        <Card
          sx={{
            p: 2.5,
            borderRadius: 3,
            border: "1px solid #ECEAF1",
            boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
          }}
        >
          <Typography
            sx={{
              fontSize: 17,
              fontWeight: 750,
              color: "#191522",
            }}
          >
            Top Salons
          </Typography>

          <Box sx={{ mt: 2 }}>
            {topSalons.length > 0 ? (
              topSalons.map((item) => (
                <Box
                  key={item.salonId}
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    py: 1.2,
                    borderBottom: "1px solid #F0EEF4",
                  }}
                >
                  <Box>
                    <Typography
                      sx={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: "#191522",
                      }}
                    >
                      {item.salon}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: 11,
                        color: "#8A8497",
                        mt: 0.3,
                      }}
                    >
                      {item.bookings} bookings
                    </Typography>
                  </Box>

                  <Typography
                    sx={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#5B3CC4",
                    }}
                  >
                    {formatCurrency(item.revenue)}
                  </Typography>
                </Box>
              ))
            ) : (
              <Typography
                sx={{
                  fontSize: 13,
                  color: "#8A8497",
                  py: 2,
                }}
              >
                No salon data available
              </Typography>
            )}
          </Box>
        </Card>
      </Box>
    </Box>
  );
}