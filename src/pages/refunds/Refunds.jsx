import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  MenuItem,
  CircularProgress,
} from "@mui/material";
import {
  Search,
  Visibility,
  CurrencyExchange,
  Schedule,
  CheckCircle,
  AccountBalanceWallet,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../constants/api";
const Refunds = () => {
  const navigate = useNavigate();
  const [refunds, setRefunds] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const refundsPerPage = 10;
  useEffect(() => {
    fetchRefunds();
  }, []);
  const fetchRefunds = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/api/admin/refunds`);
      if (!response.ok) {
        throw new Error("Failed to fetch refunds");
      }
      const data = await response.json();
      setRefunds(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Refunds fetch error:", error);
      setRefunds([]);
    } finally {
      setLoading(false);
    }
  };
  const formattedRefunds = useMemo(() => {
    return refunds.map((refund) => ({
      id: `REF${String(refund.id).padStart(4, "0")}`,
      refundId: refund.id,
      bookingId: refund.booking?.bookingId || "-",
      customer: refund.booking?.customer?.name || "-",
      salon: refund.booking?.salon?.name || "-",
      amount: Number(refund.refundAmount || 0),
      reason:
        refund.refundReason === "CUSTOMER_CANCELLED"
          ? "Customer Cancelled"
          : refund.refundReason === "SALON_REJECTED"
            ? "Salon Rejected"
            : refund.refundReason || "-",
      paymentMethod: refund.paymentMethod || "-",
      transactionId: refund.transactionId || "-",
      status:
        refund.refundStatus === "COMPLETED"
          ? "Completed"
          : refund.refundStatus === "FAILED"
            ? "Failed"
            : "Pending",
      date: refund.createdAt,
    }));
  }, [refunds]);
  const filteredRefunds = useMemo(() => {
    return formattedRefunds.filter((refund) => {
      const searchText = search.toLowerCase();
      const matchesSearch =
        refund.id.toLowerCase().includes(searchText) ||
        refund.bookingId.toLowerCase().includes(searchText) ||
        refund.customer.toLowerCase().includes(searchText) ||
        refund.salon.toLowerCase().includes(searchText) ||
        refund.transactionId.toLowerCase().includes(searchText);
      const matchesStatus =
        status === "ALL" || refund.status.toUpperCase() === status;
      return matchesSearch && matchesStatus;
    });
  }, [formattedRefunds, search, status]);
  const totalPages = Math.ceil(filteredRefunds.length / refundsPerPage);
  const startIndex = (page - 1) * refundsPerPage;
  const paginatedRefunds = filteredRefunds.slice(
    startIndex,
    startIndex + refundsPerPage,
  );
  const goToPage = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setPage(newPage);
  };
  const totalRefunds = formattedRefunds.length;
  const pendingRefunds = formattedRefunds.filter(
    (refund) => refund.status === "Pending",
  ).length;
  const completedRefunds = formattedRefunds.filter(
    (refund) => refund.status === "Completed",
  ).length;
  const totalRefundAmount = formattedRefunds.reduce(
    (sum, refund) => sum + refund.amount,
    0,
  );
  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };
  const getStatusStyle = (value) => {
    if (value === "Completed") {
      return {
        backgroundColor: "#E8F7EE",
        color: "#16834B",
      };
    }
    if (value === "Failed") {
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
  return (
    <Box
      sx={{
        p: 3,
        backgroundColor: "#F8F7FA",
        minHeight: "100%",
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
              fontSize: 24,
              fontWeight: 800,
              color: "#292431",
            }}
          >
            Refunds
          </Typography>
          <Typography
            sx={{
              fontSize: 13,
              color: "#8A8497",
              mt: 0.5,
            }}
          >
            Manage customer refund requests and refund transactions
          </Typography>
        </Box>
        <Box
          sx={{
            width: 46,
            height: 46,
            borderRadius: 2.5,
            backgroundColor: "#F0EBFF",
            color: "#5B3CC4",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CurrencyExchange />
        </Box>
      </Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
          gap: 2,
          mb: 3,
        }}
      >
        {[
          {
            label: "Total Refunds",
            value: totalRefunds,
          },
          {
            label: "Pending",
            value: pendingRefunds,
          },
          {
            label: "Completed",
            value: completedRefunds,
          },
          {
            label: "Refund Amount",
            value: `₹${totalRefundAmount.toLocaleString("en-IN")}`,
          },
        ].map((item) => (
          <Box
            key={item.label}
            sx={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #ECE9F1",
              borderRadius: 3,
              p: 2.2,
              position: "relative",
            }}
          >
            <Typography
              sx={{
                fontSize: 11,
                fontWeight: 700,
                color: "#8A8497",
                textTransform: "uppercase",
              }}
            >
              {item.label}
            </Typography>
            <Typography
              sx={{
                fontSize: 22,
                fontWeight: 800,
                color: "#292431",
                mt: 0.7,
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
              {item.label === "Total Refunds" && (
                <CurrencyExchange sx={{ fontSize: 27 }} />
              )}
              {item.label === "Pending" && <Schedule sx={{ fontSize: 27 }} />}
              {item.label === "Completed" && (
                <CheckCircle sx={{ fontSize: 27 }} />
              )}
              {item.label === "Refund Amount" && (
                <AccountBalanceWallet sx={{ fontSize: 27 }} />
              )}
            </Box>
          </Box>
        ))}
      </Box>
      <Box
        sx={{
          backgroundColor: "#FFFFFF",
          border: "1px solid #ECE9F1",
          borderRadius: 3,
          p: 2,
          mb: 2,
          display: "flex",
          gap: 2,
          alignItems: "center",
        }}
      >
        <TextField
          size="small"
          placeholder="Search refund, booking, customer..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          sx={{
            flex: 1,
            "& .MuiOutlinedInput-root": {
              borderRadius: 2,
              backgroundColor: "#FAF9FC",
            },
          }}
          InputProps={{
            startAdornment: (
              <Search
                sx={{
                  color: "#8A8497",
                  mr: 1,
                  fontSize: 20,
                }}
              />
            ),
          }}
        />
        <TextField
          select
          size="small"
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
          sx={{
            width: 170,
            "& .MuiOutlinedInput-root": {
              borderRadius: 2,
              backgroundColor: "#FAF9FC",
            },
          }}
        >
          <MenuItem value="ALL">All Status</MenuItem>
          <MenuItem value="PENDING">Pending</MenuItem>
          <MenuItem value="COMPLETED">Completed</MenuItem>
          <MenuItem value="FAILED">Failed</MenuItem>
        </TextField>
      </Box>
      <Box
        sx={{
          backgroundColor: "#FFFFFF",
          border: "1px solid #ECE9F1",
          borderRadius: 3,
          overflowX: "auto",
          overflowY: "hidden",
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns:
              "70px 110px 155px 180px 180px 120px 170px 120px 120px 100px",
            minWidth: 1260,
            px: 2,
            py: 1.8,
            backgroundColor: "#FAF9FC",
            borderBottom: "1px solid #ECE9F1",
          }}
        >
          {[
            "S.No.",
            "Refund ID",
            "Booking ID",
            "Customer",
            "Salon",
            "Amount",
            "Reason",
            "Payment",
            "Status",
            "Action",
          ].map((header) => (
            <Typography
              key={header}
              sx={{
                fontSize: 11,
                fontWeight: 800,
                color: "#777080",
                whiteSpace: "nowrap",
              }}
            >
              {header}
            </Typography>
          ))}
        </Box>
        {loading ? (
          <Box
            sx={{
              py: 8,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <CircularProgress size={28} />
          </Box>
        ) : filteredRefunds.length === 0 ? (
          <Box
            sx={{
              py: 8,
              textAlign: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: 14,
                fontWeight: 700,
                color: "#777080",
              }}
            >
              No refunds found
            </Typography>
          </Box>
        ) : (
          paginatedRefunds.map((refund, index) => (
            <Box
              key={refund.refundId}
              sx={{
                display: "grid",
                gridTemplateColumns:
                  "70px 110px 155px 180px 180px 120px 170px 120px 120px 100px",
                minWidth: 1260,
                px: 2,
                py: 1.8,
                alignItems: "center",
                borderBottom: "1px solid #F0EDF5",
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
                {(page - 1) * refundsPerPage + index + 1}
              </Typography>
              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 800,
                  color: "#5B3CC4",
                }}
              >
                {refund.id}
              </Typography>
              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: "#292431",
                }}
              >
                {refund.bookingId}
              </Typography>
              <Typography
                sx={{
                  fontSize: 13,
                  color: "#292431",
                  fontWeight: 600,
                  pr: 2,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {refund.customer}
              </Typography>
              <Typography
                sx={{
                  fontSize: 13,
                  color: "#292431",
                  fontWeight: 600,
                  pr: 2,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {refund.salon}
              </Typography>
              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 800,
                  color: "#292431",
                }}
              >
                ₹{refund.amount.toLocaleString("en-IN")}
              </Typography>
              <Typography
                sx={{
                  fontSize: 12,
                  color: "#625C6D",
                }}
              >
                {refund.reason}
              </Typography>
              <Typography
                sx={{
                  fontSize: 12,
                  color: "#625C6D",
                }}
              >
                {refund.paymentMethod}
              </Typography>
              <Box>
                <Box
                  sx={{
                    display: "inline-flex",
                    px: 1.2,
                    py: 0.5,
                    borderRadius: 5,
                    fontSize: 11,
                    fontWeight: 800,
                    ...getStatusStyle(refund.status),
                  }}
                >
                  {refund.status}
                </Box>
              </Box>
              <Box>
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<Visibility sx={{ fontSize: 18 }} />}
                  onClick={() => navigate(`/refunds/${refund.refundId}`)}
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
            {Math.min(startIndex + refundsPerPage, filteredRefunds.length)} of{" "}
            {filteredRefunds.length} refunds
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
              disabled={page === 1}
              onClick={() => goToPage(page - 1)}
              sx={{
                textTransform: "none",
                minWidth: 80,
              }}
            >
              Previous
            </Button>
            {Array.from({ length: totalPages }, (_, index) => {
              const pageNumber = index + 1;
              return (
                <Button
                  key={pageNumber}
                  variant={page === pageNumber ? "contained" : "outlined"}
                  size="small"
                  onClick={() => goToPage(pageNumber)}
                  sx={{
                    minWidth: 36,
                    width: 36,
                    height: 32,
                    padding: 0,
                    textTransform: "none",
                    ...(page === pageNumber && {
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
            })}
            <Button
              variant="outlined"
              size="small"
              disabled={page === totalPages}
              onClick={() => goToPage(page + 1)}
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
};
export default Refunds;
