import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { API_URL } from "../../constants/api";
import {
  Box,
  Button,
  Card,
  Chip,
  Divider,
  Typography,
  IconButton,
} from "@mui/material";
import {
  ArrowBack,
  Person,
  Storefront,
  ContentCut,
  CalendarMonth,
  AccessTime,
  Payments,
  ReceiptLong,
  CheckCircle,
  Phone,
  Email,
  LocationOn,
  Category,
  Badge,
  AttachMoney,
  Payment,
} from "@mui/icons-material";
export default function BookingDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    const fetchBooking = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await fetch(`${API_URL}/api/admin/bookings/${id}`);
        if (!response.ok) {
          throw new Error("Failed to fetch booking");
        }
        const data = await response.json();
        setBooking(data);
      } catch (error) {
        console.error("Fetch Booking Error:", error);
        setError("Unable to load booking details");
      } finally {
        setLoading(false);
      }
    };
    if (id) {
      fetchBooking();
    }
  }, [id]);
  const handleCancelBooking = async () => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) {
      return;
    }
    try {
      const response = await fetch(
        `${API_URL}/api/admin/bookings/${booking.id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: "CANCELLED",
          }),
        },
      );
      if (!response.ok) {
        throw new Error("Failed to cancel booking");
      }
      setBooking((prev) => ({
        ...prev,
        status: "CANCELLED",
      }));
    } catch (error) {
      console.error("Cancel Booking Error:", error);
      alert("Unable to cancel booking");
    }
  };
  const formatTimelineDate = (date) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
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
        <Typography>Loading booking details...</Typography>
      </Box>
    );
  }
  if (error || !booking) {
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
        <Typography color="error">{error || "Booking not found"}</Typography>
      </Box>
    );
  }
  return (
    <Box
      sx={{
        width: "100%",
        minWidth: 0,
        maxWidth: "100%",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 2,
          mb: 3,
          flexWrap: "wrap",
        }}
      >
        <IconButton
          onClick={() => navigate("/bookings")}
          sx={{
            width: 44,
            height: 44,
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
          <ArrowBack sx={{ fontSize: 21 }} />
        </IconButton>
        <Box sx={{ flex: 1 }}>
          <Typography
            sx={{
              fontSize: { xs: 24, md: 30 },
              fontWeight: 800,
              color: "#191522",
            }}
          >
            Booking Details
          </Typography>
          <Typography
            sx={{
              fontSize: 13,
              color: "#8A8497",
              mt: 0.3,
            }}
          >
            View complete booking information
          </Typography>
        </Box>
        {["PENDING", "ACCEPTED"].includes(booking?.status?.toUpperCase()) && (
          <Button
            variant="outlined"
            onClick={handleCancelBooking}
            sx={{
              color: "#C43D3D",
              borderColor: "#E7B8B8",
              textTransform: "none",
              fontWeight: 700,
              px: 2.5,
              "&:hover": {
                borderColor: "#C43D3D",
                backgroundColor: "#FFF5F5",
              },
            }}
          >
            Cancel Booking
          </Button>
        )}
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
            p: 3,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: 12,
                color: "#8A8497",
                mb: 0.5,
              }}
            >
              Booking ID
            </Typography>
            <Typography
              sx={{
                fontSize: 22,
                fontWeight: 800,
                color: "#5B3CC4",
              }}
            >
              {booking.bookingId}
            </Typography>
          </Box>
          <Chip
            label={booking.status}
            sx={{
              fontWeight: 700,
              backgroundColor: "#EAF2FF",
              color: "#3568B8",
            }}
          />
        </Box>
      </Card>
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
          title="Appointment Date"
          value={new Date(booking.date).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        />
        <SummaryCard
          icon={<AccessTime />}
          title="Appointment Time"
          value={booking.time || "N/A"}
        />
        <SummaryCard
          icon={<Payments />}
          title="Booking Amount"
          value={`₹${
            booking.payment?.amount ??
            booking.finalAmount ??
            booking.amount ??
            0
          }`}
        />
      </Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "1fr 1fr",
          },
          gap: 2.5,
        }}
      >
        <InfoCard title="Customer Information" icon={<Person />}>
          <InfoRow
            icon={<Person />}
            label="Name"
            value={booking.customer.name}
          />
          <InfoRow
            icon={<Phone />}
            label="Mobile"
            value={booking.customer.mobile}
          />
          <InfoRow
            icon={<Email />}
            label="Email"
            value={booking.customer.email || "N/A"}
          />
        </InfoCard>
        <InfoCard title="Payment Information" icon={<Payments />}>
          <InfoRow
            icon={<ReceiptLong />}
            label="Amount"
            value={`₹${
              booking.payment?.amount ??
              booking.finalAmount ??
              booking.amount ??
              0
            }`}
          />
          <InfoRow
            icon={<Payment />}
            label="Payment Method"
            value={booking.payment?.paymentMethod || "N/A"}
          />
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              py: 1.5,
            }}
          >
            <Typography
              sx={{
                fontSize: 13,
                color: "#625D6E",
              }}
            >
              Payment Status
            </Typography>
            <Chip
              icon={<CheckCircle />}
              label={booking.payment?.status || "N/A"}
              size="small"
              sx={{
                backgroundColor: "#E8F7EE",
                color: "#21864B",
                fontWeight: 700,
                fontSize: 11,
              }}
            />
          </Box>
        </InfoCard>
        <InfoCard title="Salon Information" icon={<Storefront />}>
          <InfoRow
            icon={<Storefront />}
            label="Salon"
            value={booking.salon.name}
          />
          <InfoRow
            icon={<Person />}
            label="Owner"
            value={
              booking.salon.partner?.name ||
              booking.salon.ownerName ||
              booking.salon.owner?.name ||
              "N/A"
            }
          />
          <InfoRow
            icon={<LocationOn />}
            label="Location"
            value={
              [
                booking.salon.address,
                booking.salon.city,
                booking.salon.state,
                booking.salon.pincode,
              ]
                .filter(Boolean)
                .join(", ") || "N/A"
            }
          />
          <InfoRow
            icon={<Phone />}
            label="Mobile"
            value={
              booking.salon.partner?.mobile ||
              booking.salon.owner?.mobile ||
              "N/A"
            }
          />
        </InfoCard>
        <InfoCard title="Service Information" icon={<ContentCut />}>
          <InfoRow
            icon={<ContentCut />}
            label="Service"
            value={booking.service.name}
          />
          <InfoRow
            icon={<Category />}
            label="Category"
            value={booking.service.category}
          />
          <InfoRow
            icon={<Badge />}
            label="Staff"
            value={booking.staff?.name || "N/A"}
          />
          <InfoRow
            icon={<AccessTime />}
            label="Duration"
            value={booking.service.duration}
          />
          <InfoRow
            icon={<AttachMoney />}
            label="Price"
            value={`₹${booking.service.price}`}
          />
        </InfoCard>
        <Box
          sx={{
            gridColumn: "1 / -1",
          }}
        >
          <InfoCard title="Appointment Details" icon={<CalendarMonth />}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                },
                gap: 2,
              }}
            >
              <AppointmentItem
                icon={<CalendarMonth />}
                label="Date"
                value={new Date(booking.date).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              />

              <AppointmentItem
                icon={<AccessTime />}
                label="Time"
                value={booking.time || "N/A"}
              />
            </Box>
          </InfoCard>
        </Box>
        {booking.status === "CANCELLED" && booking.cancelReason && (
          <Box
            sx={{
              gridColumn: "1 / -1",
            }}
          >
            <InfoCard title="Cancel Reason" icon={<CheckCircle />}>
              <InfoRow
                icon={<CheckCircle />}
                label="Reason"
                value={booking.cancelReason}
              />
            </InfoCard>
          </Box>
        )}
        <Box
          sx={{
            gridColumn: "1 / -1",
          }}
        >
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
                  mb: 2,
                }}
              >
                Booking Timeline
              </Typography>
              <Divider sx={{ mb: 3 }} />
              <TimelineItem
                title="Booking Created"
                date={formatTimelineDate(booking.createdAt)}
                completed
              />
              <TimelineItem
                title="Payment Completed"
                date={
                  booking.payment?.status?.toUpperCase() === "COMPLETED"
                    ? formatTimelineDate(booking.payment.createdAt)
                    : "Payment not completed"
                }
                completed={
                  booking.payment?.status?.toUpperCase() === "COMPLETED"
                }
              />
              {booking.status === "CANCELLED" ? (
                <TimelineItem
                  title="Booking Cancelled"
                  date={
                    booking.cancelledAt
                      ? formatTimelineDate(booking.cancelledAt)
                      : "Cancellation time not available"
                  }
                  completed
                  last
                />
              ) : (
                <>
                  <TimelineItem
                    title={
                      ["ACCEPTED", "COMPLETED"].includes(
                        booking.status?.toUpperCase(),
                      )
                        ? "Booking Confirmed"
                        : "Booking Pending"
                    }
                    date={
                      booking.acceptedAt
                        ? formatTimelineDate(booking.acceptedAt)
                        : "Waiting for confirmation"
                    }
                    completed={["ACCEPTED", "COMPLETED"].includes(
                      booking.status?.toUpperCase(),
                    )}
                  />
                  <TimelineItem
                    title="Appointment"
                    date={`${new Date(booking.date).toLocaleDateString(
                      "en-GB",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      },
                    )} • ${booking.time || "N/A"}`}
                    completed={booking.status?.toUpperCase() === "COMPLETED"}
                    current={["PENDING", "ACCEPTED"].includes(
                      booking.status?.toUpperCase(),
                    )}
                    last={booking.status?.toUpperCase() !== "COMPLETED"}
                  />
                  {booking.status?.toUpperCase() === "COMPLETED" && (
                    <TimelineItem
                      title="Booking Completed"
                      date="Appointment completed"
                      completed
                      last
                    />
                  )}
                </>
              )}
            </Box>
          </Card>
        </Box>
      </Box>
    </Box>
  );
}
function InfoCard({ title, icon, children }) {
  return (
    <Card
      sx={{
        borderRadius: 3,
        border: "1px solid #ECEAF1",
        boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
        height: "100%",
      }}
    >
      <Box sx={{ p: 2.8 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mb: 2,
          }}
        >
          <Box
            sx={{
              width: 34,
              height: 34,
              borderRadius: 1.5,
              backgroundColor: "#F0EBFF",
              color: "#5B3CC4",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {icon}
          </Box>
          <Typography
            sx={{
              fontSize: 17,
              fontWeight: 750,
              color: "#191522",
            }}
          >
            {title}
          </Typography>
        </Box>
        <Divider sx={{ mb: 1.5 }} />
        {children}
      </Box>
    </Card>
  );
}
function InfoRow({ icon, label, value }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        py: 1.3,
        borderBottom: "1px solid #F0EEF4",
      }}
    >
      {icon && (
        <Box
          sx={{
            width: 32,
            height: 32,
            minWidth: 32,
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
      )}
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
function SummaryCard({ icon, title, value }) {
  return (
    <Card
      sx={{
        p: 2.5,
        borderRadius: 3,
        border: "1px solid #ECEAF1",
        boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Box sx={{ minWidth: 0 }}>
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
              fontSize: 20,
              fontWeight: 800,
              color: "#191522",
              mt: 0.7,
              wordBreak: "break-word",
            }}
          >
            {value}
          </Typography>
        </Box>
        <Box
          sx={{
            width: 44,
            height: 44,
            minWidth: 44,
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
function AppointmentItem({ icon, label, value }) {
  return (
    <Box
      sx={{
        p: 2,
        borderRadius: 2,
        backgroundColor: "#FAF9FC",
        display: "flex",
        alignItems: "center",
        gap: 1.5,
      }}
    >
      <Box
        sx={{
          width: 40,
          height: 40,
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
      <Box>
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
            fontSize: 14,
            fontWeight: 700,
            color: "#292431",
            mt: 0.3,
          }}
        >
          {value}
        </Typography>
      </Box>
    </Box>
  );
}
function TimelineItem({ title, date, completed, current, last }) {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        position: "relative",
        pb: last ? 0 : 3,
      }}
    >
      {!last && (
        <Box
          sx={{
            position: "absolute",
            left: 11,
            top: 24,
            width: 2,
            height: "calc(100% - 10px)",
            backgroundColor: completed ? "#D8D0F2" : "#ECEAF1",
          }}
        />
      )}
      <Box
        sx={{
          width: 24,
          height: 24,
          minWidth: 24,
          borderRadius: "50%",
          backgroundColor: completed || current ? "#5B3CC4" : "#ECEAF1",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1,
        }}
      >
        {(completed || current) && (
          <CheckCircle
            sx={{
              fontSize: 15,
              color: "#fff",
            }}
          />
        )}
      </Box>
      <Box>
        <Typography
          sx={{
            fontSize: 14,
            fontWeight: 700,
            color: "#292431",
          }}
        >
          {title}
        </Typography>
        <Typography
          sx={{
            fontSize: 12,
            color: "#8A8497",
            mt: 0.3,
          }}
        >
          {date}
        </Typography>
      </Box>
    </Box>
  );
}
