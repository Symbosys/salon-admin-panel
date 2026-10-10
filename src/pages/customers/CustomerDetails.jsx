import {
  Box,
  Card,
  Chip,
  Divider,
  IconButton,
   Button,
  Typography,
  CircularProgress,
} from "@mui/material";

import {
  ArrowBack,
  Person,
  Phone,
  Email,
  CalendarMonth,
  Payments,
  CheckCircle,
  Visibility,
  Block,
} from "@mui/icons-material";

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { API_URL } from "../../constants/api";

export default function CustomerDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [bookingPage, setBookingPage] = useState(1);
const bookingsPerPage = 10;

  useEffect(() => {
    fetchCustomer();
  }, [id]);

  const fetchCustomer = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/api/admin/customers/${id}`
      );

      console.log(
        "Customer Details API Status:",
        response.status
      );

      if (!response.ok) {
        throw new Error("Failed to fetch customer details");
      }

      const data = await response.json();

      console.log("Customer Details:", data);

      setCustomer(data);
    } catch (error) {
      console.error("Customer Details Error:", error);
      setError(
        error.message || "Unable to load customer details"
      );
    } finally {
      setLoading(false);
    }
  };
const handleSuspendAccount = async () => {
  if (!customer) return;

  const isSuspended =
    String(customer.status || "").toUpperCase() === "SUSPENDED";

  const confirmed = window.confirm(
    isSuspended
      ? "Are you sure you want to reactivate this customer account?"
      : "Are you sure you want to suspend this customer account?"
  );

  if (!confirmed) return;

  const newStatus = isSuspended ? "ACTIVE" : "SUSPENDED";

  try {
    const response = await fetch(
      `${API_URL}/api/admin/customers/${customer.id}/status`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: newStatus }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || "Failed to update customer status"
      );
    }

    if (newStatus === "ACTIVE") {
      navigate("/customers", { replace: true });
      return;
    }

    setCustomer((prev) =>
      prev ? { ...prev, status: newStatus } : prev
    );

    alert("Customer account suspended successfully");
  } catch (error) {
    console.error("Update Customer Status Error:", error);

    alert(
      error instanceof Error
        ? error.message
        : "Failed to update customer account status"
    );
  }
};

  const formatCurrency = (amount) => {
    return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
  };

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getBookingAmount = (booking) => {
    return Number(
      booking?.finalAmount ??
        booking?.amount ??
        0
    );
  };

  const getCompletedBookings = () => {
    if (!customer?.bookings) return 0;

    return customer.bookings.filter(
      (booking) =>
        String(booking.status || "").toUpperCase() ===
        "COMPLETED"
    ).length;
  };

  const getCancelledBookings = () => {
    if (!customer?.bookings) return 0;

    return customer.bookings.filter(
      (booking) =>
        String(booking.status || "").toUpperCase() ===
        "CANCELLED"
    ).length;
  };

  const getTotalSpent = () => {
    if (!customer?.bookings) return 0;

    return customer.bookings.reduce(
      (total, booking) =>
        total + getBookingAmount(booking),
      0
    );
  };

  /* ================= LOADING ================= */

  if (loading) {
    return (
      <Box
        sx={{
          width: "100%",
          minHeight: 500,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 1.5,
        }}
      >
        <CircularProgress
          size={32}
          sx={{ color: "#5B3CC4" }}
        />

        <Typography
          sx={{
            fontSize: 13,
            color: "#8A8497",
          }}
        >
          Loading customer details...
        </Typography>
      </Box>
    );
  }

  /* ================= ERROR ================= */

  if (error || !customer) {
    return (
      <Box
        sx={{
          width: "100%",
          minHeight: 500,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 1,
        }}
      >
        <Typography
          sx={{
            fontSize: 16,
            fontWeight: 700,
            color: "#C43D3D",
          }}
        >
          {error || "Customer not found"}
        </Typography>

        <Typography
          sx={{
            fontSize: 13,
            color: "#8A8497",
          }}
        >
          Unable to load customer information.
        </Typography>
      </Box>
    );
  }

  const bookings = customer.bookings || [];
  const bookingTotalPages = Math.ceil(
  bookings.length / bookingsPerPage
);

const bookingStartIndex =
  (bookingPage - 1) * bookingsPerPage;

const paginatedBookings = bookings.slice(
  bookingStartIndex,
  bookingStartIndex + bookingsPerPage
);

const goToBookingPage = (newPage) => {
  if (newPage < 1 || newPage > bookingTotalPages) return;
  setBookingPage(newPage);
};
  const completedBookings = getCompletedBookings();
  const cancelledBookings = getCancelledBookings();
  const totalSpent = getTotalSpent();

  return (
    <Box
      sx={{
        width: "100%",
        minWidth: 0,
        maxWidth: "100%",
      }}
    >
      {/* =====================================================
          HEADER
      ===================================================== */}

      <Box
  sx={{
    display: "flex",
    alignItems: { xs: "flex-start", sm: "center" },
    justifyContent: "space-between",
    gap: 2,
    mb: 3,
    flexWrap: "wrap",
  }}
>
  {/* Left side */}
  <Box>
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 2,
      }}
    >
      {/* Back Button */}
      <IconButton
        onClick={() => navigate("/customers")}
        sx={{
          width: 48,
          height: 48,
          flexShrink: 0,
          borderRadius: "50%",
          border: "1px solid #E6E1F2",
          backgroundColor: "#FFFFFF",
          color: "#5B3CC4",
          boxShadow: "0 2px 8px rgba(31,25,48,0.06)",
          "&:hover": {
            backgroundColor: "#F5F1FF",
            borderColor: "#D8CFF2",
          },
        }}
      >
        <ArrowBack sx={{ fontSize: 22 }} />
      </IconButton>

      <Box>
        <Typography
          sx={{
            fontSize: { xs: 24, md: 30 },
            fontWeight: 800,
            color: "#191522",
            lineHeight: 1.1,
          }}
        >
          Customer Details
        </Typography>

        <Typography
          sx={{
            fontSize: 13,
            color: "#8A8497",
            mt: 0.7,
          }}
        >
          View customer information and booking history
        </Typography>
      </Box>
    </Box>
  </Box>

  {/* Right side */}
  <Button
    variant="outlined"
    onClick={handleSuspendAccount}
    startIcon={
      String(customer?.status || "").toUpperCase() === "SUSPENDED"
        ? <CheckCircle sx={{ fontSize: 18 }} />
        : <Block sx={{ fontSize: 18 }} />
    }
    sx={{
      height: 40,
      flexShrink: 0,
      borderColor:
        String(customer?.status || "").toUpperCase() === "SUSPENDED"
          ? "#B7DEC5"
          : "#F0C9C9",
      color:
        String(customer?.status || "").toUpperCase() === "SUSPENDED"
          ? "#21864B"
          : "#C43D3D",
      backgroundColor: "#FFFFFF",
      textTransform: "none",
      fontWeight: 700,
      fontSize: 13,
      borderRadius: 2,
      px: 2,
      "&:hover": {
        backgroundColor:
          String(customer?.status || "").toUpperCase() === "SUSPENDED"
            ? "#F1FAF4"
            : "#FFF5F5",
      },
    }}
  >
    {String(customer?.status || "").toUpperCase() === "SUSPENDED"
      ? "Revert Suspension"
      : "Suspend Account"}
  </Button>
</Box>

      {/* =====================================================
          CUSTOMER HEADER
      ===================================================== */}

      <Card
        sx={{
          borderRadius: 3,
          border: "1px solid #ECEAF1",
          boxShadow:
            "0 3px 15px rgba(31,25,48,0.04)",
          mb: 2.5,
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            p: { xs: 2.5, md: 3 },
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
            flexWrap: "wrap",
            background:
              "linear-gradient(135deg, #FBFAFF 0%, #F7F3FF 100%)",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              minWidth: 0,
            }}
          >
            <Box
              sx={{
                width: 64,
                height: 64,
                minWidth: 64,
                borderRadius: "50%",
                backgroundColor: "#EDE7FF",
                color: "#5B3CC4",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 25,
                fontWeight: 800,
              }}
            >
              {customer.name
                ? customer.name.charAt(0).toUpperCase()
                : "?"}
            </Box>

            <Box sx={{ minWidth: 0 }}>
              <Typography
                sx={{
                  fontSize: {
                    xs: 19,
                    md: 21,
                  },
                  fontWeight: 800,
                  color: "#191522",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {customer.name || "-"}
              </Typography>

              <Typography
                sx={{
                  fontSize: 12,
                  color: "#8A8497",
                  mt: 0.4,
                }}
              >
                Customer ID: #{customer.id}
              </Typography>
            </Box>
          </Box>

          <Chip
            label="Customer"
            sx={{
              fontWeight: 700,
              backgroundColor: "#F0EBFF",
              color: "#5B3CC4",
              border: "1px solid #DED5FA",
            }}
          />
        </Box>
      </Card>

      {/* =====================================================
          SUMMARY CARDS
      ===================================================== */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(3, minmax(0, 1fr))",
          },
          gap: 2.5,
          mb: 2.5,
        }}
      >
        <SummaryCard
          icon={<CalendarMonth />}
          title="Total Bookings"
          value={bookings.length}
        />

        <SummaryCard
          icon={<Payments />}
          title="Total Spent"
          value={formatCurrency(totalSpent)}
        />

        <SummaryCard
          icon={<CheckCircle />}
          title="Completed"
          value={completedBookings}
        />
      </Box>

      {/* =====================================================
          INFORMATION GRID
      ===================================================== */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "1fr 1fr",
          },
          gap: 2.5,
          mb: 2.5,
        }}
      >
        {/* Personal Information */}

        <Card
          sx={{
            borderRadius: 3,
            border: "1px solid #ECEAF1",
            boxShadow:
              "0 3px 15px rgba(31,25,48,0.04)",
            height: "100%",
          }}
        >
          <Box sx={{ p: { xs: 2.5, md: 2.8 } }}>
            <SectionTitle
              icon={<Person />}
              title="Personal Information"
            />

            <InfoRow
              icon={<Person />}
              label="Full Name"
              value={customer.name || "-"}
            />

            <InfoRow
              icon={<Phone />}
              label="Mobile"
              value={customer.mobile || "-"}
            />

            <InfoRow
              icon={<Email />}
              label="Email"
              value={customer.email || "-"}
            />

            <InfoRow
              icon={<CalendarMonth />}
              label="Registered On"
              value={formatDate(customer.createdAt)}
              last
            />
          </Box>
        </Card>

        {/* Account Information */}

        <Card
          sx={{
            borderRadius: 3,
            border: "1px solid #ECEAF1",
            boxShadow:
              "0 3px 15px rgba(31,25,48,0.04)",
            height: "100%",
          }}
        >
          <Box sx={{ p: { xs: 2.5, md: 2.8 } }}>
            <SectionTitle
              icon={<CheckCircle />}
              title="Account Information"
            />

            <AccountRow
              label="Account Type"
              value={customer.role || "CUSTOMER"}
            />

            <AccountRow
              label="Total Bookings"
              value={bookings.length}
            />

            <AccountRow
              label="Completed Bookings"
              value={completedBookings}
            />

            <AccountRow
              label="Cancelled Bookings"
              value={cancelledBookings}
            />

            <AccountRow
              label="Total Spent"
              value={formatCurrency(totalSpent)}
            />

            <AccountRow
              label="Member Since"
              value={formatDate(customer.createdAt)}
              last
            />
          </Box>
        </Card>
      </Box>

      {/* =====================================================
          ADDRESS
      ===================================================== */}

      {(customer.address ||
        customer.city ||
        customer.state ||
        customer.pincode) && (
        <Card
          sx={{
            borderRadius: 3,
            border: "1px solid #ECEAF1",
            boxShadow:
              "0 3px 15px rgba(31,25,48,0.04)",
            mb: 2.5,
          }}
        >
          <Box sx={{ p: { xs: 2.5, md: 2.8 } }}>
            <SectionTitle
              icon={<Person />}
              title="Address Information"
            />

            <Typography
              sx={{
                fontSize: 14,
                color: "#4E4958",
                lineHeight: 1.8,
              }}
            >
              {[
                customer.address,
                customer.city,
                customer.state,
                customer.pincode,
              ]
                .filter(Boolean)
                .join(", ")}
            </Typography>
          </Box>
        </Card>
      )}

      {/* =====================================================
          BOOKING HISTORY
      ===================================================== */}

      <Card
        sx={{
          borderRadius: 3,
          border: "1px solid #ECEAF1",
          boxShadow:
            "0 3px 15px rgba(31,25,48,0.04)",
          overflow: "hidden",
        }}
      >
        <Box sx={{ p: { xs: 2.5, md: 2.8 } }}>
          <Typography
            sx={{
              fontSize: 17,
              fontWeight: 800,
              color: "#191522",
              mb: 0.5,
            }}
          >
            Booking History
          </Typography>

          <Typography
            sx={{
              fontSize: 12,
              color: "#8A8497",
              mb: 2,
            }}
          >
            All bookings made by this customer
          </Typography>

          <Divider sx={{ mb: 2 }} />

          {bookings.length === 0 ? (
            <Box
              sx={{
                py: 7,
                textAlign: "center",
              }}
            >
              <CalendarMonth
                sx={{
                  fontSize: 45,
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
                This customer has not made any bookings yet.
              </Typography>
            </Box>
          ) : (
            <Box sx={{ overflowX: "auto" }}>
              {/* Table Header */}

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns:
  "60px 130px minmax(180px, 1fr) minmax(160px, 1fr) 130px 120px 120px 70px",
                  minWidth: 920,
                  px: 1,
                  py: 1.5,
                  backgroundColor: "#FAF9FC",
                  borderRadius: 2,
                  border: "1px solid #F0EEF4",
                }}
              >
                {[
                  "S.No.",
                  "Booking ID",
                  "Salon",
                  "Service",
                  "Date",
                  "Amount",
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
                      letterSpacing: 0.4,
                    }}
                  >
                    {heading}
                  </Typography>
                ))}
              </Box>

              {/* Rows */}

              {paginatedBookings.map((booking, index) => {
                const status =
                  booking.status || "PENDING";

                const normalizedStatus =
                  String(status).toUpperCase();

                const isCompleted =
                  normalizedStatus === "COMPLETED";

                return (
                  <Box
                    key={booking.id}
                    sx={{
                      display: "grid",
                      gridTemplateColumns:
  "60px 130px minmax(180px, 1fr) minmax(160px, 1fr) 130px 120px 120px 70px",
                      minWidth: 920,
                      px: 1,
                      py: 2,
                      alignItems: "center",
                      borderBottom:
                        "1px solid #F0EEF4",
                      "&:hover": {
                        backgroundColor: "#FCFBFE",
                      },
                      "&:last-child": {
                        borderBottom: "none",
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
  {bookingStartIndex + index + 1}
</Typography>
                    <Typography
                      sx={{
                        fontSize: 12,
                        fontWeight: 800,
                        color: "#5B3CC4",
                      }}
                    >
                      {booking.bookingId ||
                        `BK${booking.id}`}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: "#292431",
                      }}
                    >
                      {booking.salon?.name || "-"}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: 13,
                        color: "#625D6E",
                      }}
                    >
                      {booking.service?.name || "-"}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: 12,
                        color: "#625D6E",
                      }}
                    >
                      {formatDate(booking.date)}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: "#292431",
                      }}
                    >
                      {formatCurrency(
                        getBookingAmount(booking)
                      )}
                    </Typography>

                    <Chip
                      label={status}
                      size="small"
                      sx={{
                        width: "fit-content",
                        fontSize: 10.5,
                        fontWeight: 700,
                        backgroundColor: isCompleted
                          ? "#E8F7EE"
                          : normalizedStatus ===
                            "CANCELLED"
                          ? "#FDECEC"
                          : "#FFF5DE",
                        color: isCompleted
                          ? "#21864B"
                          : normalizedStatus ===
                            "CANCELLED"
                          ? "#C43D3D"
                          : "#A66B00",
                      }}
                    />

                    <IconButton
                      size="small"
                      onClick={() =>
                        navigate(
                          `/bookings/${booking.id}`
                        )
                      }
                      sx={{
                        color: "#5B3CC4",
                        "&:hover": {
                          backgroundColor: "#F0EBFF",
                        },
                      }}
                    >
                      <Visibility
                        sx={{ fontSize: 19 }}
                      />
                    </IconButton>
                  </Box>
                );
              })}
              {bookingTotalPages > 1 && (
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
      Showing {bookingStartIndex + 1}-
      {Math.min(
        bookingStartIndex + bookingsPerPage,
        bookings.length
      )}{" "}
      of {bookings.length} bookings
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
        disabled={bookingPage === 1}
        onClick={() => goToBookingPage(bookingPage - 1)}
        sx={{
          textTransform: "none",
          minWidth: 80,
        }}
      >
        Previous
      </Button>

      {Array.from(
        { length: bookingTotalPages },
        (_, index) => {
          const pageNumber = index + 1;

          return (
            <Button
              key={pageNumber}
              variant={
                bookingPage === pageNumber
                  ? "contained"
                  : "outlined"
              }
              size="small"
              onClick={() => goToBookingPage(pageNumber)}
              sx={{
                minWidth: 36,
                width: 36,
                height: 32,
                padding: 0,
                textTransform: "none",
                ...(bookingPage === pageNumber && {
                  backgroundColor: "#5B3CC4",
                  "&:hover": {
                    backgroundColor: "#4A2FA8",
                  },
                }),
              }}
            >
              {pageNumber}
            </Button>
          );
        }
      )}

      <Button
        variant="outlined"
        size="small"
        disabled={bookingPage === bookingTotalPages}
        onClick={() => goToBookingPage(bookingPage + 1)}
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
          )}
        </Box>
      </Card>
    </Box>
  );
}

/* =========================================================
   SECTION TITLE
========================================================= */

function SectionTitle({ icon, title }) {
  return (
    <>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.2,
          mb: 2,
        }}
      >
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: 1.8,
            backgroundColor: "#F0EBFF",
            color: "#5B3CC4",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          {icon}
        </Box>

        <Typography
          sx={{
            fontSize: 16,
            fontWeight: 800,
            color: "#191522",
          }}
        >
          {title}
        </Typography>
      </Box>

      <Divider sx={{ mb: 2 }} />
    </>
  );
}

/* =========================================================
   SUMMARY CARD
========================================================= */

function SummaryCard({ icon, title, value }) {
  return (
    <Card
      sx={{
        p: 2.5,
        borderRadius: 3,
        border: "1px solid #ECEAF1",
        boxShadow:
          "0 3px 15px rgba(31,25,48,0.04)",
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
            {title}
          </Typography>

          <Typography
            sx={{
              fontSize: 25,
              fontWeight: 800,
              color: "#191522",
              mt: 0.7,
            }}
          >
            {value}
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
          {icon}
        </Box>
      </Box>
    </Card>
  );
}

/* =========================================================
   PERSONAL INFORMATION ROW
========================================================= */

function InfoRow({
  icon,
  label,
  value,
  last = false,
}) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        mb: last ? 0 : 2,
        pb: last ? 0 : 2,
        borderBottom: last
          ? "none"
          : "1px solid #F0EEF4",
      }}
    >
      <Box
        sx={{
          width: 36,
          height: 36,
          minWidth: 36,
          borderRadius: 1.5,
          backgroundColor: "#F7F5FC",
          color: "#5B3CC4",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </Box>

      <Box sx={{ minWidth: 0 }}>
        <Typography
          sx={{
            fontSize: 11,
            color: "#8A8497",
          }}
        >
          {label}
        </Typography>

        <Typography
          sx={{
            fontSize: 13,
            fontWeight: 700,
            color: "#292431",
            mt: 0.2,
            wordBreak: "break-word",
          }}
        >
          {value}
        </Typography>
      </Box>
    </Box>
  );
}

/* =========================================================
   ACCOUNT ROW
========================================================= */

function AccountRow({
  label,
  value,
  last = false,
}) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        py: 1.45,
        borderBottom: last
          ? "none"
          : "1px solid #F0EEF4",
        gap: 2,
      }}
    >
      <Typography
        sx={{
          fontSize: 13,
          color: "#625D6E",
        }}
      >
        {label}
      </Typography>

      <Typography
        sx={{
          fontSize: 13,
          fontWeight: 700,
          color: "#292431",
          textAlign: "right",
        }}
      >
        {value}
      </Typography>
    </Box>
  );
}