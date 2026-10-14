import {
  Box,
  Button,
  Card,
  Chip,
  InputAdornment,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import {
  Search,
  Visibility,
  CalendarMonth,
  EventAvailable,
  Schedule,
  CheckCircle,
} from "@mui/icons-material";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../constants/api";
export default function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await fetch(`${API_URL}/api/admin/bookings`);
      if (!response.ok) {
        throw new Error("Failed to fetch bookings");
      }
      const data = await response.json();
      setBookings(
        data.map((booking) => ({
          id: booking.bookingId,
          dbId: booking.id,
          customer: booking.customer?.name || "N/A",
          salon: booking.salon?.name || "N/A",
          service: booking.service?.name || "N/A",
          date: new Date(booking.date).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
          time: booking.time || "N/A",
          bookingFee: `₹${Number(booking.bookingFee ?? 0).toLocaleString(
            "en-IN",
          )}`,
          salonAmount: `₹${Math.max(
            0,
            Number(booking.amount ?? 0) - Number(booking.discount ?? 0),
          ).toLocaleString("en-IN")}`,
          status:
            booking.status?.charAt(0).toUpperCase() +
              booking.status?.slice(1).toLowerCase() || "Pending",
        })),
      );
    } catch (error) {
      console.error("Fetch Bookings Error:", error);
      setError("Unable to load bookings");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchBookings();
  }, []);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;
  const navigate = useNavigate();
  const filteredBookings = bookings.filter((booking) => {
    const searchText = search.toLowerCase();
    const matchesSearch =
      booking.id.toLowerCase().includes(searchText) ||
      booking.customer.toLowerCase().includes(searchText) ||
      booking.salon.toLowerCase().includes(searchText) ||
      booking.service.toLowerCase().includes(searchText);
    const matchesStatus =
      status === "ALL" || booking.status.toUpperCase() === status;
    return matchesSearch && matchesStatus;
  });
  const totalPages = Math.ceil(filteredBookings.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const paginatedBookings = filteredBookings.slice(
    startIndex,
    startIndex + rowsPerPage,
  );
  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };
  const getStatusStyle = (bookingStatus) => {
    switch (bookingStatus) {
      case "Confirmed":
        return {
          backgroundColor: "#E8F7EE",
          color: "#21864B",
        };
      case "Completed":
        return {
          backgroundColor: "#E8F0FF",
          color: "#3767B1",
        };
      case "Pending":
        return {
          backgroundColor: "#FFF5DE",
          color: "#A66B00",
        };
      case "Cancelled":
        return {
          backgroundColor: "#FDECEC",
          color: "#C43D3D",
        };
      default:
        return {
          backgroundColor: "#F3F3F5",
          color: "#777180",
        };
    }
  };
  if (loading) {
    return (
      <Box
        sx={{
          width: "100%",
          minHeight: 300,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Typography>Loading bookings...</Typography>
      </Box>
    );
  }
  if (error) {
    return (
      <Box sx={{ width: "100%" }}>
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }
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
          gap: 2,
        }}
      >
        <Box>
          <Typography
            sx={{
              fontSize: { xs: 24, md: 30 },
              fontWeight: 800,
              color: "#191522",
            }}
          >
            Bookings
          </Typography>
          <Typography
            sx={{
              fontSize: 13,
              color: "#8A8497",
              mt: 0.5,
            }}
          >
            Manage and monitor all salon bookings
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            px: 2,
            py: 1,
            borderRadius: 2,
            backgroundColor: "#F0EBFF",
            color: "#5B3CC4",
          }}
        >
          <CalendarMonth sx={{ fontSize: 20 }} />
          <Typography
            sx={{
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            {bookings.length} Bookings
          </Typography>
        </Box>
      </Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(4, 1fr)",
          },
          gap: 2,
          mb: 2.5,
        }}
      >
        {[
          {
            title: "Total Bookings",
            value: bookings.length,
          },
          {
            title: "Confirmed",
            value: bookings.filter(
              (booking) => booking.status?.toUpperCase() === "CONFIRMED",
            ).length,
          },
          {
            title: "Pending",
            value: bookings.filter(
              (booking) => booking.status?.toUpperCase() === "PENDING",
            ).length,
          },
          {
            title: "Completed",
            value: bookings.filter(
              (booking) => booking.status?.toUpperCase() === "COMPLETED",
            ).length,
          },
        ].map((item) => (
          <Card
            key={item.title}
            sx={{
              p: 2.5,
              minHeight: 115,
              borderRadius: 3,
              border: "1px solid #ECEAF1",
              boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <Typography
              sx={{
                fontSize: 12,
                color: "#8A8497",
                fontWeight: 600,
              }}
            >
              {item.title}
            </Typography>
            <Typography
              sx={{
                fontSize: 27,
                fontWeight: 800,
                color: "#191522",
                mt: 0.7,
                lineHeight: 1.2,
              }}
            >
              {item.value}
            </Typography>
            <Box
              sx={{
                position: "absolute",
                right: 20,
                top: "50%",
                transform: "translateY(-50%)",
                width: 52,
                height: 52,
                borderRadius: 2.5,
                backgroundColor: "#F0EBFF",
                color: "#5B3CC4",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {item.title === "Total Bookings" && (
                <CalendarMonth sx={{ fontSize: 27 }} />
              )}
              {item.title === "Confirmed" && (
                <EventAvailable sx={{ fontSize: 27 }} />
              )}
              {item.title === "Pending" && <Schedule sx={{ fontSize: 27 }} />}
              {item.title === "Completed" && (
                <CheckCircle sx={{ fontSize: 27 }} />
              )}
            </Box>
          </Card>
        ))}
      </Box>
      <Card
        sx={{
          borderRadius: 3,
          border: "1px solid #ECEAF1",
          boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
          mb: 2.5,
        }}
      >
        <Box
          sx={{
            p: 2,
            display: "flex",
            gap: 2,
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <TextField
            placeholder="Search booking, customer, salon or service..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            size="small"
            sx={{
              flex: 1,
              minWidth: { xs: "100%", sm: 300 },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search
                    sx={{
                      color: "#8A8497",
                      fontSize: 21,
                    }}
                  />
                </InputAdornment>
              ),
            }}
          />
          <Select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            size="small"
            sx={{
              minWidth: 160,
            }}
          >
            <MenuItem value="ALL">All Status</MenuItem>
            <MenuItem value="CONFIRMED">Confirmed</MenuItem>
            <MenuItem value="PENDING">Pending</MenuItem>
            <MenuItem value="COMPLETED">Completed</MenuItem>
            <MenuItem value="CANCELLED">Cancelled</MenuItem>
          </Select>
        </Box>
      </Card>
      <Card
        sx={{
          borderRadius: 3,
          border: "1px solid #ECEAF1",
          boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
          overflow: "hidden",
        }}
      >
        <Box sx={{ overflowX: "auto" }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns:
                "70px 150px minmax(150px, 1fr) minmax(150px, 1fr) minmax(130px, 1fr) 120px 110px 120px 110px 100px",
              columnGap: 4,
              minWidth: 1050,
              px: 2.5,
              py: 1.8,
              backgroundColor: "#FAF9FC",
              borderBottom: "1px solid #ECEAF1",
            }}
          >
            {[
              "S.No.",
              "Booking ID",
              "Customer Name",
              "Salon",
              "Service",
              "Date & Time",
              "Booking Fee",
              "Salon Amount",
              "Status",
              "Action",
            ].map((heading) => (
              <Typography
                key={heading}
                sx={{
                  fontSize: 11,
                  fontWeight: 800,
                  color: "#8A8497",
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                  whiteSpace: "nowrap",
                }}
              >
                {heading}
              </Typography>
            ))}
          </Box>
          {filteredBookings.length === 0 ? (
            <Box
              sx={{
                py: 8,
                textAlign: "center",
              }}
            >
              <CalendarMonth
                sx={{
                  fontSize: 48,
                  color: "#D8D0F5",
                  mb: 1,
                }}
              />
              <Typography
                sx={{
                  fontSize: 15,
                  fontWeight: 700,
                  color: "#5E5968",
                }}
              >
                No bookings found
              </Typography>
              <Typography
                sx={{
                  fontSize: 12,
                  color: "#9B95A8",
                  mt: 0.5,
                }}
              >
                Try changing your search or filter.
              </Typography>
            </Box>
          ) : (
            paginatedBookings.map((booking, index) => (
              <Box
                key={booking.id}
                sx={{
                  display: "grid",
                  gridTemplateColumns:
                    "70px 150px minmax(150px, 1fr) minmax(150px, 1fr) minmax(130px, 1fr) 120px 110px 120px 110px 100px",
                  columnGap: 4,
                  minWidth: 1050,
                  px: 2.5,
                  py: 2,
                  alignItems: "center",
                  borderBottom: "1px solid #F0EEF4",
                  "&:hover": {
                    backgroundColor: "#FCFBFE",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#625D6E",
                  }}
                >
                  {(currentPage - 1) * rowsPerPage + index + 1}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 12,
                    fontWeight: 800,
                    color: "#5B3CC4",
                  }}
                >
                  {booking.id}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#292431",
                  }}
                >
                  {booking.customer}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 13,
                    color: "#625D6E",
                  }}
                >
                  {booking.salon}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 13,
                    color: "#625D6E",
                  }}
                >
                  {booking.service}
                </Typography>
                <Box>
                  <Typography
                    sx={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: "#292431",
                    }}
                  >
                    {booking.date}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 11,
                      color: "#9B95A8",
                      mt: 0.3,
                    }}
                  >
                    {booking.time}
                  </Typography>
                </Box>
                <Typography
                  sx={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#292431",
                  }}
                >
                  {booking.bookingFee}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#292431",
                  }}
                >
                  {booking.salonAmount}
                </Typography>
                <Chip
                  label={booking.status}
                  size="small"
                  sx={{
                    width: "fit-content",
                    fontSize: 11,
                    fontWeight: 700,
                    ...getStatusStyle(booking.status),
                  }}
                />
                <Box>
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<Visibility sx={{ fontSize: 18 }} />}
                    onClick={() => navigate(`/bookings/${booking.dbId}`)}
                    sx={{
                      height: 36,
                      minWidth: 84,
                      borderColor: "#DDD5F5",
                      color: "#5B3CC4",
                      textTransform: "none",
                      fontWeight: 700,
                      fontSize: 13,
                      borderRadius: 2,
                      px: 1.5,
                      "&:hover": {
                        borderColor: "#5B3CC4",
                        backgroundColor: "#F0EBFF",
                      },
                    }}
                  >
                    View
                  </Button>
                </Box>
              </Box>
            ))
          )}
        </Box>
      </Card>
      {totalPages > 1 && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mt: 2,
            px: 1,
            flexWrap: "wrap",
            gap: 1.5,
          }}
        >
          <Typography
            sx={{
              fontSize: 12,
              color: "#8A8497",
            }}
          >
            Showing {startIndex + 1}-
            {Math.min(startIndex + rowsPerPage, filteredBookings.length)} of{" "}
            {filteredBookings.length} bookings
          </Typography>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.7,
            }}
          >
            <Button
              variant="outlined"
              size="small"
              disabled={currentPage === 1}
              onClick={() => goToPage(currentPage - 1)}
              sx={{
                textTransform: "none",
                minWidth: 80,
              }}
            >
              Previous
            </Button>
            {Array.from({ length: totalPages }, (_, index) => {
              const page = index + 1;
              return (
                <Button
                  key={page}
                  variant={currentPage === page ? "contained" : "outlined"}
                  size="small"
                  onClick={() => goToPage(page)}
                  sx={{
                    minWidth: 36,
                    width: 36,
                    height: 32,
                    padding: 0,
                    textTransform: "none",
                    ...(currentPage === page && {
                      backgroundColor: "#5B3CC4",
                      "&:hover": {
                        backgroundColor: "#4A2FA8",
                      },
                    }),
                  }}
                >
                  {page}
                </Button>
              );
            })}
            <Button
              variant="outlined"
              size="small"
              disabled={currentPage === totalPages}
              onClick={() => goToPage(currentPage + 1)}
              sx={{
                textTransform: "none",
                minWidth: 60,
              }}
            >
              Next
            </Button>
          </Box>
        </Box>
      )}
    </Box>
  );
}
