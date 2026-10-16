import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { API_URL } from "../../constants/api";
import {
  ArrowBack,
  Payments as PaymentsIcon,
  Person,
  Storefront,
  CalendarMonth,
  Receipt,
  CreditCard,
  CheckCircle,
  Phone,
  Email,
  ContentCut,
  AccessTime,
  ConfirmationNumber,
} from "@mui/icons-material";
import {
  Box,
  Button,
  Card,
  Chip,
  Divider,
  Typography,
  IconButton,
} from "@mui/material";
export default function PaymentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [payment, setPayment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    const fetchPayment = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_URL}/api/admin/payments/${id}`);
        if (!response.ok) {
          throw new Error("Failed to fetch payment");
        }
        const data = await response.json();
        const booking = data.booking;
        const formatDbDate = (value) => {
          if (!value) return "-";
          return new Date(value).toLocaleDateString("en-IN", {
            timeZone: "Asia/Kolkata",
            day: "2-digit",
            month: "short",
            year: "numeric",
          });
        };
        const formatDbTime = (value) => {
          if (!value) return "-";
          return new Date(value).toLocaleTimeString("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          });
        };
        setPayment({
          id: `PAY${String(data.id).padStart(4, "0")}`,
          bookingId: booking?.bookingId || "-",
          customer: booking?.customer?.name || "-",
          mobile: booking?.customer?.mobile || "-",
          email: booking?.customer?.email || "-",
          salon: booking?.salon?.name || "-",
          service: booking?.service?.name || "-",
          salonAmount: Number(data.salonAmount || 0),
          bookingFee: Number(data.bookingFee || 0),
          discount: Number(data.discount || 0),
          totalPaid: Number(data.totalPaid || 0),
          method: data.paymentMethod || "-",
          date: formatDbDate(data.createdAt),
          time: formatDbTime(data.createdAt),
          transactionId: data.transactionId || "-",
          status:
            data.status === "SUCCESS"
              ? "Success"
              : data.status === "FAILED"
                ? "Failed"
                : "Pending",
        });
      } catch (error) {
        console.error("Fetch Payment Details Error:", error);
        setError("Unable to load payment details.");
      } finally {
        setLoading(false);
      }
    };
    fetchPayment();
  }, [id]);

  if (loading) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography>Loading payment details...</Typography>
      </Box>
    );
  }
  if (error || !payment) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography color="error">{error || "Payment not found"}</Typography>
      </Box>
    );
  }
  const getStatusStyle = (status) => {
    switch (status) {
      case "Success":
        return {
          backgroundColor: "#E8F7EE",
          color: "#21864B",
        };
      case "Pending":
        return {
          backgroundColor: "#FFF5DE",
          color: "#A66B00",
        };
      case "Failed":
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
  return (
    <Box sx={{ width: "100%", minWidth: 0 }}>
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
        <Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
            }}
          >
            <IconButton
              onClick={() => navigate("/payments")}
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
            <Typography
              sx={{
                fontSize: { xs: 24, md: 30 },
                fontWeight: 800,
                color: "#191522",
              }}
            >
              Payment Details
            </Typography>
          </Box>
          <Typography
            sx={{
              fontSize: 13,
              color: "#8A8497",
              mt: 0.5,
              ml: { xs: 0, sm: 7.5 },
            }}
          >
            View complete payment and transaction information
          </Typography>
        </Box>
        <Chip
          label={payment.status}
          sx={{
            fontWeight: 800,
            ...getStatusStyle(payment.status),
          }}
        />
      </Box>
      <Card
        sx={{
          p: { xs: 2, md: 3 },
          borderRadius: 3,
          border: "1px solid #ECEAF1",
          boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
          mb: 2.5,
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
              lg: "repeat(4, 1fr)",
            },
            gap: 2,
          }}
        >
          <SummaryItem
            icon={<PaymentsIcon />}
            label="Payment ID"
            value={payment.id}
          />
          <SummaryItem
            icon={<Receipt />}
            label="Booking ID"
            value={payment.bookingId}
          />
          <SummaryItem
            icon={<CreditCard />}
            label="Payment Method"
            value={payment.method}
          />
          <SummaryItem
            icon={<PaymentsIcon />}
            label="Salon Amount"
            value={`₹${Number(payment.salonAmount || 0).toLocaleString("en-IN")}`}
          />
          <SummaryItem
            icon={<PaymentsIcon />}
            label="Booking Fee"
            value={`₹${Number(payment.bookingFee || 0).toLocaleString("en-IN")}`}
          />
          <SummaryItem
            icon={<Receipt />}
            label="Discount"
            value={`₹${Number(payment.discount || 0).toLocaleString("en-IN")}`}
          />
          <SummaryItem
            icon={<PaymentsIcon />}
            label="Total Paid"
            value={`₹${Number(payment.totalPaid || 0).toLocaleString("en-IN")}`}
            highlight
          />
        </Box>
      </Card>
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
        <Card
          sx={{
            p: 3,
            borderRadius: 3,
            border: "1px solid #ECEAF1",
            boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
          }}
        >
          <SectionTitle icon={<Person />} title="Customer Information" />
          <Divider sx={{ my: 2 }} />
          <InfoRow
            icon={<Person sx={{ fontSize: 19 }} />}
            label="Name"
            value={payment.customer}
          />
          <InfoRow
            icon={<Phone sx={{ fontSize: 18 }} />}
            label="Mobile"
            value={payment.mobile}
          />
          <InfoRow
            icon={<Email sx={{ fontSize: 18 }} />}
            label="Email"
            value={payment.email}
          />
        </Card>
        <Card
          sx={{
            p: 3,
            borderRadius: 3,
            border: "1px solid #ECEAF1",
            boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
          }}
        >
          <SectionTitle icon={<Storefront />} title="Salon Information" />
          <Divider sx={{ my: 2 }} />
          <InfoRow
            icon={<Storefront sx={{ fontSize: 18 }} />}
            label="Salon"
            value={payment.salon}
          />
          <InfoRow
            icon={<ContentCut sx={{ fontSize: 18 }} />}
            label="Service"
            value={payment.service}
          />
          <InfoRow
            icon={<ConfirmationNumber sx={{ fontSize: 18 }} />}
            label="Booking ID"
            value={payment.bookingId}
          />
        </Card>
      </Box>
      <Card
        sx={{
          p: 3,
          borderRadius: 3,
          border: "1px solid #ECEAF1",
          boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
          mb: 2.5,
        }}
      >
        <SectionTitle
          icon={<CalendarMonth />}
          title="Transaction Information"
        />
        <Divider sx={{ my: 2 }} />
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              lg: "repeat(4, 1fr)",
            },
            gap: 3,
          }}
        >
          <InfoRow
            icon={<Receipt sx={{ fontSize: 18 }} />}
            label="Transaction ID"
            value={payment.transactionId}
          />
          <InfoRow
            icon={<CalendarMonth sx={{ fontSize: 18 }} />}
            label="Date"
            value={payment.date}
          />
          <InfoRow
            icon={<AccessTime sx={{ fontSize: 18 }} />}
            label="Time"
            value={payment.time}
          />
          <InfoRow
            icon={<CheckCircle sx={{ fontSize: 18 }} />}
            label="Status"
            value={payment.status}
          />
        </Box>
      </Card>
      <Card
        sx={{
          p: 3,
          borderRadius: 3,
          border: "1px solid #ECEAF1",
          boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
        }}
      >
        <SectionTitle icon={<CheckCircle />} title="Payment Timeline" />
        <Divider sx={{ my: 2 }} />
        <TimelineItem
          title="Payment Initiated"
          description={`${payment.date} • ${payment.time}`}
        />
        <TimelineItem
          title="Payment Method"
          description={`Payment made through ${payment.method}`}
        />
        <TimelineItem
          title={`Payment ${payment.status}`}
          description={`Transaction ID: ${payment.transactionId}`}
          last
        />
      </Card>
    </Box>
  );
}
function SummaryItem({ icon, label, value, highlight }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        p: 1.8,
        borderRadius: 2.5,
        backgroundColor: highlight ? "#F5F1FF" : "#FAF9FC",
        border: highlight ? "1px solid #E1D7FF" : "1px solid #F0EDF5",
        minWidth: 0,
        transition: "all 0.2s ease",
        "&:hover": {
          backgroundColor: "#F5F1FF",
          borderColor: "#DDD2FA",
        },
      }}
    >
      <Box
        sx={{
          width: 40,
          height: 40,
          borderRadius: 2,
          backgroundColor: "#EDE7FF",
          color: "#5B3CC4",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {icon}
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography
          sx={{
            fontSize: 11,
            color: "#8A8497",
            fontWeight: 700,
            lineHeight: 1.2,
            mb: 0.5,
          }}
        >
          {label}
        </Typography>
        <Typography
          sx={{
            fontSize: 16,
            fontWeight: 800,
            color: highlight ? "#5B3CC4" : "#292431",
            lineHeight: 1.2,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {value}
        </Typography>
      </Box>
    </Box>
  );
}
function SectionTitle({ icon, title }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
      }}
    >
      <Box
        sx={{
          width: 38,
          height: 38,
          borderRadius: 2,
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
          color: "#292431",
        }}
      >
        {title}
      </Typography>
    </Box>
  );
}
function InfoRow({ icon, label, value }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        mb: 1.8,
        p: 1.2,
        borderRadius: 2,
        backgroundColor: "#FAF9FC",
        border: "1px solid #F0EDF5",
      }}
    >
      <Box
        sx={{
          width: 34,
          height: 34,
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
      <Box sx={{ minWidth: 0, flex: 1 }}>
        <Typography
          sx={{
            fontSize: 10,
            color: "#8A8497",
            fontWeight: 700,
            mb: 0.2,
          }}
        >
          {label}
        </Typography>
        <Typography
          sx={{
            fontSize: 13,
            fontWeight: 700,
            color: "#292431",
            wordBreak: "break-word",
          }}
        >
          {value}
        </Typography>
      </Box>
    </Box>
  );
}
function TimelineItem({ title, description, last }) {
  return (
    <Box sx={{ display: "flex", gap: 2 }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            backgroundColor: "#5B3CC4",
            mt: 0.5,
          }}
        />
        {!last && (
          <Box
            sx={{
              width: 2,
              flex: 1,
              minHeight: 35,
              backgroundColor: "#E6E1F5",
              mt: 0.5,
            }}
          />
        )}
      </Box>
      <Box sx={{ pb: last ? 0 : 2 }}>
        <Typography
          sx={{
            fontSize: 14,
            fontWeight: 800,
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
          {description}
        </Typography>
      </Box>
    </Box>
  );
}
