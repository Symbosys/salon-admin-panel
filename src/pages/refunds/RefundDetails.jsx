import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  CircularProgress,
  Button,
  Select,
  MenuItem,
} from "@mui/material";
import {
  ArrowBack,
  Person,
  Phone,
  Email,
  Storefront,
  Receipt,
  CurrencyExchange,
  CreditCard,
  ConfirmationNumber,
  CalendarMonth,
  AccessTime,
  CheckCircle,
} from "@mui/icons-material";
import { useNavigate, useParams } from "react-router-dom";
import { API_URL } from "../../constants/api";

function InfoRow({ icon, label, value }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        mb: 1.5,
        p: 1.3,
        borderRadius: 2,
        backgroundColor: "#FAF9FC",
        border: "1px solid #F0EDF5",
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

      <Box sx={{ minWidth: 0, flex: 1 }}>
        <Typography
          sx={{
            fontSize: 10,
            color: "#8A8497",
            fontWeight: 700,
            mb: 0.3,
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
          {value || "-"}
        </Typography>
      </Box>
    </Box>
  );
}

const RefundDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [refund, setRefund] = useState(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchRefund();
  }, [id]);

  const fetchRefund = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}/api/admin/refunds/${id}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch refund");
      }

      const data = await response.json();

      setRefund(data);
      setStatus(data.refundStatus || "PENDING");
    } catch (error) {
      console.error("Refund details error:", error);
      setRefund(null);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async () => {
    try {
      setUpdating(true);

      const response = await fetch(
        `${API_URL}/api/admin/refunds/${id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            refundStatus: status,
            paymentMethod: refund?.paymentMethod || null,
            transactionId: refund?.transactionId || null,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update refund status");
      }

      const updatedRefund = await response.json();

      setRefund((prev) => ({
        ...prev,
        ...updatedRefund,
      }));

      setStatus(updatedRefund.refundStatus);
    } catch (error) {
      console.error("Update refund error:", error);
    } finally {
      setUpdating(false);
    }
  };

const formatDate = (value) => {
  if (!value) return "-";

  return new Date(value).toLocaleDateString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatTime = (value) => {
  if (!value) return "-";

  return new Date(value).toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

  const getReason = (reason) => {
    if (reason === "CUSTOMER_CANCELLED") {
      return "Customer Cancelled";
    }

    if (reason === "SALON_REJECTED") {
      return "Salon Rejected";
    }

    return reason || "-";
  };

  const getStatusStyle = (value) => {
    if (value === "COMPLETED") {
      return {
        backgroundColor: "#E8F7EE",
        color: "#16834B",
      };
    }

    if (value === "FAILED") {
      return {
        backgroundColor: "#FDECEC",
        color: "#D32F2F",
      };
    }

    return {
      backgroundColor: "#FFF5DD",
      color: "#B77900",
    };
  };

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: 400,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircularProgress size={30} />
      </Box>
    );
  }

  if (!refund) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography
          sx={{
            fontSize: 20,
            fontWeight: 800,
            color: "#292431",
            mb: 2,
          }}
        >
          Refund not found
        </Typography>

        <Button
          variant="outlined"
          startIcon={<ArrowBack />}
          onClick={() => navigate("/refunds")}
        >
          Back to Refunds
        </Button>
      </Box>
    );
  }

  const booking = refund.booking;
  const customer = booking?.customer;
  const salon = booking?.salon;

  return (
    <Box
      sx={{
        p: 3,
        backgroundColor: "#F8F7FA",
        minHeight: "100%",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          mb: 3,
        }}
      >
        <Box
          onClick={() => navigate("/refunds")}
          sx={{
            width: 40,
            height: 40,
            borderRadius: 2,
            backgroundColor: "#FFFFFF",
            border: "1px solid #ECE9F1",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: "#5B3CC4",
          }}
        >
          <ArrowBack fontSize="small" />
        </Box>

        <Box sx={{ flex: 1 }}>
          <Typography
            sx={{
              fontSize: 24,
              fontWeight: 800,
              color: "#292431",
            }}
          >
            Refund Details
          </Typography>

          <Typography
            sx={{
              fontSize: 13,
              color: "#8A8497",
              mt: 0.3,
            }}
          >
            REF{String(refund.id).padStart(4, "0")}
          </Typography>
        </Box>

        <Box
          sx={{
            px: 1.5,
            py: 0.8,
            borderRadius: 5,
            fontSize: 12,
            fontWeight: 800,
            ...getStatusStyle(refund.refundStatus),
          }}
        >
          {refund.refundStatus === "COMPLETED"
            ? "Completed"
            : refund.refundStatus === "FAILED"
            ? "Failed"
            : "Pending"}
        </Box>
      </Box>

      {/* Main Grid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "1.3fr 0.7fr",
          },
          gap: 2.5,
        }}
      >
        {/* Left */}
        <Box>
          {/* Refund Summary */}
          <Box
            sx={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #ECE9F1",
              borderRadius: 3,
              p: 2.5,
              mb: 2.5,
            }}
          >
            <Typography
              sx={{
                fontSize: 16,
                fontWeight: 800,
                color: "#292431",
                mb: 2,
              }}
            >
              Refund Summary
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "1fr 1fr",
                },
                gap: 1.5,
              }}
            >
              <InfoRow
                icon={<CurrencyExchange fontSize="small" />}
                label="Refund ID"
                value={`REF${String(refund.id).padStart(4, "0")}`}
              />

              <InfoRow
                icon={<Receipt fontSize="small" />}
                label="Booking ID"
                value={booking?.bookingId}
              />

              <InfoRow
                icon={<CurrencyExchange fontSize="small" />}
                label="Refund Amount"
                value={`₹${Number(
                  refund.refundAmount || 0
                ).toLocaleString("en-IN")}`}
              />

              <InfoRow
                icon={<CheckCircle fontSize="small" />}
                label="Refund Reason"
                value={getReason(refund.refundReason)}
              />

              <InfoRow
                icon={<CreditCard fontSize="small" />}
                label="Payment Method"
                value={refund.paymentMethod}
              />

              <InfoRow
                icon={<ConfirmationNumber fontSize="small" />}
                label="Transaction ID"
                value={refund.transactionId}
              />

              <InfoRow
                icon={<CalendarMonth fontSize="small" />}
                label="Created Date"
                value={formatDate(refund.createdAt)}
              />

              <InfoRow
                icon={<AccessTime fontSize="small" />}
                label="Created Time"
                value={formatTime(refund.createdAt)}
              />

              <InfoRow
                icon={<CalendarMonth fontSize="small" />}
                label="Refunded Date"
                value={formatDate(refund.refundedAt)}
              />
            </Box>
          </Box>

          {/* Customer */}
          <Box
            sx={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #ECE9F1",
              borderRadius: 3,
              p: 2.5,
              mb: 2.5,
            }}
          >
            <Typography
              sx={{
                fontSize: 16,
                fontWeight: 800,
                color: "#292431",
                mb: 2,
              }}
            >
              Customer Information
            </Typography>

            <InfoRow
              icon={<Person fontSize="small" />}
              label="Customer"
              value={customer?.name}
            />

            <InfoRow
              icon={<Phone fontSize="small" />}
              label="Mobile"
              value={customer?.mobile}
            />

            <InfoRow
              icon={<Email fontSize="small" />}
              label="Email"
              value={customer?.email}
            />
          </Box>

          {/* Salon */}
          <Box
            sx={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #ECE9F1",
              borderRadius: 3,
              p: 2.5,
            }}
          >
            <Typography
              sx={{
                fontSize: 16,
                fontWeight: 800,
                color: "#292431",
                mb: 2,
              }}
            >
              Salon Information
            </Typography>

            <InfoRow
              icon={<Storefront fontSize="small" />}
              label="Salon"
              value={salon?.name}
            />
          </Box>
        </Box>

        {/* Right */}
        <Box>
          {/* Amount Card */}
          <Box
            sx={{
              background:
                "linear-gradient(135deg, #5B3CC4, #7B61D8)",
              borderRadius: 3,
              p: 3,
              color: "#FFFFFF",
              mb: 2.5,
            }}
          >
            <Typography
              sx={{
                fontSize: 12,
                opacity: 0.8,
                fontWeight: 700,
              }}
            >
              REFUND AMOUNT
            </Typography>

            <Typography
              sx={{
                fontSize: 32,
                fontWeight: 800,
                mt: 1,
              }}
            >
              ₹{Number(
                refund.refundAmount || 0
              ).toLocaleString("en-IN")}
            </Typography>

            <Typography
              sx={{
                fontSize: 12,
                opacity: 0.8,
                mt: 1,
              }}
            >
              {getReason(refund.refundReason)}
            </Typography>
          </Box>

          {/* Status Update */}
          <Box
            sx={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #ECE9F1",
              borderRadius: 3,
              p: 2.5,
            }}
          >
            <Typography
              sx={{
                fontSize: 16,
                fontWeight: 800,
                color: "#292431",
                mb: 2,
              }}
            >
              Refund Status
            </Typography>

            <Typography
              sx={{
                fontSize: 11,
                fontWeight: 700,
                color: "#8A8497",
                mb: 0.7,
              }}
            >
              STATUS
            </Typography>

            <Select
  fullWidth
  size="small"
  value={status}
  disabled={
    refund?.refundStatus === "COMPLETED" ||
    refund?.refundStatus === "FAILED"
  }
  onChange={(e) => setStatus(e.target.value)}
              sx={{
                borderRadius: 2,
                mb: 2,
              }}
            >
              <MenuItem value="PENDING">
                Pending
              </MenuItem>

              <MenuItem value="COMPLETED">
                Completed
              </MenuItem>

              <MenuItem value="FAILED">
                Failed
              </MenuItem>
            </Select>

            <Button
              fullWidth
              variant="contained"
              disabled={
  updating ||
  status === refund.refundStatus ||
  refund?.refundStatus === "COMPLETED" ||
  refund?.refundStatus === "FAILED"
}
              onClick={updateStatus}
              sx={{
                textTransform: "none",
                fontWeight: 700,
                borderRadius: 2,
                backgroundColor: "#5B3CC4",
                "&:hover": {
                  backgroundColor: "#4B2FB0",
                },
              }}
            >
              {updating ? "Updating..." : "Update Status"}
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default RefundDetails;