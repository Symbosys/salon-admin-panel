import {
  Box,
  Card,
  Chip,
  Button,
  InputAdornment,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import {
  Search,
  Visibility,
  Payments as PaymentsIcon,
  AccountBalanceWallet,
  ReceiptLong,
  Store,
} from "@mui/icons-material";
import { useEffect, useState } from "react";
import { API_URL } from "../../constants/api";
import { useNavigate } from "react-router-dom";
export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const paymentsPerPage = 10;
  const navigate = useNavigate();
  useEffect(() => {
    const fetchPayments = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_URL}/api/admin/payments`);
        if (!response.ok) {
          throw new Error("Failed to fetch payments");
        }
        const data = await response.json();
        const formattedPayments = data.map((payment) => ({
          id: `PAY${String(payment.id).padStart(4, "0")}`,
          paymentId: payment.id,
          bookingId: payment.booking?.bookingId || "-",
          customer: payment.booking?.customer?.name || "-",
          salon: payment.booking?.salon?.name || "-",
          amount: Number(payment.salonAmount || 0),
          bookingFee: Number(payment.bookingFee || 0),
          discount: Number(payment.discount || 0),
          totalPaid: Number(payment.totalPaid || 0),
          method: payment.paymentMethod || "-",
          date: payment.createdAt,
          status:
            payment.status === "SUCCESS"
              ? "Success"
              : payment.status === "FAILED"
                ? "Failed"
                : "Pending",
        }));
        setPayments(formattedPayments);
      } catch (error) {
        console.error("Fetch Payments Error:", error);
        setPayments([]);
      } finally {
        setLoading(false);
      }
    };
    fetchPayments();
  }, []);
  const filteredPayments = payments.filter((payment) => {
    const searchText = search.toLowerCase();
    const matchesSearch =
      payment.id.toLowerCase().includes(searchText) ||
      payment.bookingId.toLowerCase().includes(searchText) ||
      payment.customer.toLowerCase().includes(searchText) ||
      payment.salon.toLowerCase().includes(searchText);
    const matchesStatus =
      status === "ALL" || payment.status.toUpperCase() === status;
    return matchesSearch && matchesStatus;
  });
  const totalPages = Math.ceil(filteredPayments.length / paymentsPerPage);
  const startIndex = (page - 1) * paymentsPerPage;
  const paginatedPayments = filteredPayments.slice(
    startIndex,
    startIndex + paymentsPerPage,
  );
  const goToPage = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setPage(newPage);
  };
  const totalPaid = payments.reduce(
    (sum, payment) => sum + payment.totalPaid,
    0,
  );
  const totalBookingFees = payments.reduce(
    (sum, payment) => sum + payment.bookingFee,
    0,
  );
  const totalSalonAmount = payments.reduce(
    (sum, payment) => sum + payment.amount,
    0,
  );
  const getStatusStyle = (paymentStatus) => {
    switch (paymentStatus) {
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
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          gap: 2,
          mb: 3,
          flexWrap: "wrap",
        }}
      >
        <Box>
          <Typography
            sx={{
              fontSize: { xs: 24, md: 30 },
              fontWeight: 800,
              color: "#191522",
              lineHeight: 1.1,
            }}
          >
            Payments
          </Typography>
          <Typography
            sx={{
              fontSize: 13,
              color: "#8A8497",
              mt: 0.5,
            }}
          >
            Monitor customer payments and transaction status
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
            minHeight: 40,
          }}
        >
          <PaymentsIcon sx={{ fontSize: 20 }} />
          <Typography
            sx={{
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            {payments.length} Transactions
          </Typography>
        </Box>
      </Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(3, 1fr)",
          },
          gap: 2,
          mb: 2.5,
        }}
      >
        {[
          {
            title: "Total Paid",
            value: `₹${totalPaid.toLocaleString("en-IN")}`,
          },
          {
            title: "Total Booking Fees",
            value: `₹${totalBookingFees.toLocaleString("en-IN")}`,
          },
          {
            title: "Total Salon Amount",
            value: `₹${totalSalonAmount.toLocaleString("en-IN")}`,
          },
        ].map((item) => (
          <Card
            key={item.title}
            sx={{
              p: 2.5,
              borderRadius: 3,
              border: "1px solid #ECEAF1",
              boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
              position: "relative",
            }}
          >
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
                fontSize: 25,
                fontWeight: 800,
                color: "#191522",
                mt: 0.8,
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
              {item.title === "Total Paid" && (
                <PaymentsIcon sx={{ fontSize: 27 }} />
              )}
              {item.title === "Total Booking Fees" && (
                <ReceiptLong sx={{ fontSize: 27 }} />
              )}
              {item.title === "Total Salon Amount" && (
                <Store sx={{ fontSize: 27 }} />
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
            placeholder="Search payment, booking, customer or salon..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            size="small"
            sx={{
              flex: 1,
              minWidth: { xs: "100%", sm: 300 },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search sx={{ color: "#8A8497", fontSize: 21 }} />
                </InputAdornment>
              ),
            }}
          />
          <Select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            size="small"
            sx={{ minWidth: 150 }}
          >
            <MenuItem value="ALL">All Status</MenuItem>
            <MenuItem value="SUCCESS">Success</MenuItem>
            <MenuItem value="PENDING">Pending</MenuItem>
            <MenuItem value="FAILED">Failed</MenuItem>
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
                "70px 120px 140px minmax(160px, 1fr) minmax(160px, 1fr) 130px 120px 110px 120px 100px 100px 100px",
              minWidth: 1350,
              px: 2.5,
              py: 1.8,
              backgroundColor: "#FAF9FC",
              borderBottom: "1px solid #ECEAF1",
            }}
          >
            {[
              "S.No.",
              "Payment ID",
              "Booking ID",
              "Customer",
              "Salon",
              "Salon Amount",
              "Booking Fee",
              "Discount",
              "Total Paid",
              "Method",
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
                }}
              >
                {heading}
              </Typography>
            ))}
          </Box>
          {filteredPayments.length === 0 ? (
            <Box sx={{ py: 8, textAlign: "center" }}>
              <PaymentsIcon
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
                No payments found
              </Typography>
            </Box>
          ) : (
            paginatedPayments.map((payment, index) => (
              <Box
                key={payment.id}
                sx={{
                  display: "grid",
                  gridTemplateColumns:
                    "70px 120px 140px minmax(160px, 1fr) minmax(160px, 1fr) 130px 120px 110px 120px 100px 100px 100px",
                  minWidth: 1350,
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
                  {(page - 1) * paymentsPerPage + index + 1}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 12,
                    fontWeight: 800,
                    color: "#5B3CC4",
                  }}
                >
                  {payment.id}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#625D6E",
                  }}
                >
                  {payment.bookingId}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#292431",
                  }}
                >
                  {payment.customer}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 13,
                    color: "#625D6E",
                  }}
                >
                  {payment.salon}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#292431",
                  }}
                >
                  ₹{payment.amount.toLocaleString("en-IN")}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#625D6E",
                  }}
                >
                  ₹{payment.bookingFee.toLocaleString("en-IN")}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#C43D3D",
                  }}
                >
                  ₹{payment.discount.toLocaleString("en-IN")}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 13,
                    fontWeight: 800,
                    color: "#292431",
                  }}
                >
                  ₹{payment.totalPaid.toLocaleString("en-IN")}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 13,
                    color: "#625D6E",
                  }}
                >
                  {payment.method}
                </Typography>
                <Chip
                  label={payment.status}
                  size="small"
                  sx={{
                    width: "fit-content",
                    fontSize: 11,
                    fontWeight: 700,
                    ...getStatusStyle(payment.status),
                  }}
                />
                <Box>
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<Visibility sx={{ fontSize: 18 }} />}
                    onClick={() => navigate(`/payments/${payment.paymentId}`)}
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
            {Math.min(startIndex + paymentsPerPage, filteredPayments.length)} of{" "}
            {filteredPayments.length} payments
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
}
