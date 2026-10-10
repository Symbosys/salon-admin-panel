import {
  Box,
  Card,
  Typography,
  Button,
  IconButton,
} from "@mui/material";

import {
  ArrowBack,
  Star,
  Person,
  Store,
  RateReview,
} from "@mui/icons-material";

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { API_URL } from "../../constants/api";

export default function ReviewDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReview = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/admin/reviews/${id}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch review");
        }

        const data = await response.json();

        setReview(data);
      } catch (error) {
        console.error("Review details fetch error:", error);
        setReview(null);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchReview();
    }
  }, [id]);

  const formatDate = (value) => {
    if (!value) return "-";

    return new Date(value).toLocaleDateString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <Box
        sx={{
          width: "100%",
          minHeight: 400,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Typography
          sx={{
            fontSize: 15,
            color: "#777180",
          }}
        >
          Loading review details...
        </Typography>
      </Box>
    );
  }

  if (!review) {
    return (
      <Box
        sx={{
          width: "100%",
          minHeight: 400,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 2,
        }}
      >
        <Typography
          sx={{
            fontSize: 18,
            fontWeight: 700,
            color: "#191522",
          }}
        >
          Review not found
        </Typography>

        <Button
          variant="outlined"
          onClick={() => navigate("/reviews")}
          sx={{
            textTransform: "none",
            borderRadius: 2,
          }}
        >
          Back to Reviews
        </Button>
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
      {/* ================= PAGE HEADER ================= */}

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
            {/* Back Button */}

            <IconButton
              onClick={() => navigate("/reviews")}
              sx={{
                width: 44,
                height: 44,
                flexShrink: 0,
                borderRadius: "50%",
                border: "1px solid #E6E1F2",
                backgroundColor: "#FFFFFF",
                color: "#5B3CC4",
                boxShadow:
                  "0 2px 8px rgba(31,25,48,0.06)",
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
              Review Details
            </Typography>
          </Box>

          <Typography
            sx={{
              fontSize: 13,
              color: "#8A8497",
              mt: 0.7,
              ml: { xs: 0, sm: 7.5 },
            }}
          >
            View complete customer review information
          </Typography>
        </Box>
      </Box>

      {/* ================= REVIEW HEADER ================= */}

      <Card
        sx={{
          p: { xs: 2, md: 3 },
          borderRadius: 3,
          border: "1px solid #ECEAF1",
          boxShadow:
            "0 3px 15px rgba(31,25,48,0.04)",
          mb: 2.5,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: {
              xs: "flex-start",
              md: "center",
            },
            justifyContent: "space-between",
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
            }}
          >
            <Box
              sx={{
                width: 56,
                height: 56,
                borderRadius: 2,
                backgroundColor: "#FFF5DE",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <RateReview
                sx={{
                  color: "#A66B00",
                  fontSize: 28,
                }}
              />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontSize: {
                    xs: 20,
                    md: 24,
                  },
                  fontWeight: 800,
                  color: "#191522",
                }}
              >
                {review.customer?.name || "Customer"}
              </Typography>

              <Typography
                sx={{
                  fontSize: 14,
                  color: "#777180",
                  mt: 0.4,
                }}
              >
                Review ID:{" "}
                <Box
                  component="span"
                  sx={{
                    fontWeight: 700,
                    color: "#5B3CC4",
                  }}
                >
                  {review.id}
                </Box>
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
            }}
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                sx={{
                  fontSize: 23,
                  color:
                    star <= Number(review.rating)
                      ? "#F4B400"
                      : "#DDD9E5",
                }}
              />
            ))}
          </Box>
        </Box>
      </Card>

      {/* ================= MAIN CONTENT ================= */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "1fr 1fr",
          },
          gap: 2.5,
        }}
      >
        {/* ================= CUSTOMER INFORMATION ================= */}

        <Card
          sx={{
            p: { xs: 2, md: 3 },
            borderRadius: 3,
            border: "1px solid #ECEAF1",
            boxShadow:
              "0 3px 15px rgba(31,25,48,0.04)",
          }}
        >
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
                width: 38,
                height: 38,
                borderRadius: 1.5,
                backgroundColor: "#F0EBFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Person
                sx={{
                  color: "#5B3CC4",
                  fontSize: 21,
                }}
              />
            </Box>

            <Typography
              sx={{
                fontSize: 17,
                fontWeight: 800,
                color: "#191522",
              }}
            >
              Customer Information
            </Typography>
          </Box>

          <Box
            sx={{
              height: "1px",
              backgroundColor: "#ECEAF1",
              mb: 1,
            }}
          />

          <InfoRow
            label="Customer Name"
            value={review.customer?.name || "Customer"}
          />

          <InfoRow
            label="Customer ID"
            value={review.customer?.id || "-"}
          />

          <InfoRow
            label="Mobile"
            value={review.customer?.mobile || "-"}
          />

          <InfoRow
            label="Review Date"
            value={formatDate(review.createdAt)}
            last
          />
        </Card>

        {/* ================= SALON INFORMATION ================= */}

        <Card
          sx={{
            p: { xs: 2, md: 3 },
            borderRadius: 3,
            border: "1px solid #ECEAF1",
            boxShadow:
              "0 3px 15px rgba(31,25,48,0.04)",
          }}
        >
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
                width: 38,
                height: 38,
                borderRadius: 1.5,
                backgroundColor: "#F0EBFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Store
                sx={{
                  color: "#5B3CC4",
                  fontSize: 21,
                }}
              />
            </Box>

            <Typography
              sx={{
                fontSize: 17,
                fontWeight: 800,
                color: "#191522",
              }}
            >
              Salon Information
            </Typography>
          </Box>

          <Box
            sx={{
              height: "1px",
              backgroundColor: "#ECEAF1",
              mb: 1,
            }}
          />

          <InfoRow
            label="Salon Name"
            value={review.salon?.name || "Salon"}
          />

          <InfoRow
            label="Salon ID"
            value={review.salon?.id || "-"}
          />

          <InfoRow
            label="Booking ID"
            value={review.booking?.bookingId || "-"}
          />

          <InfoRow
            label="Review Date"
            value={formatDate(review.createdAt)}
            last
          />
        </Card>

        {/* ================= RATING ================= */}

        <Card
          sx={{
            p: { xs: 2, md: 3 },
            borderRadius: 3,
            border: "1px solid #ECEAF1",
            boxShadow:
              "0 3px 15px rgba(31,25,48,0.04)",
          }}
        >
          <Typography
            sx={{
              fontSize: 17,
              fontWeight: 800,
              color: "#191522",
              mb: 2,
            }}
          >
            Rating
          </Typography>

          <Box
            sx={{
              height: "1px",
              backgroundColor: "#ECEAF1",
              mb: 2.5,
            }}
          />

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              flexWrap: "wrap",
            }}
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                sx={{
                  fontSize: 30,
                  color:
                    star <= Number(review.rating)
                      ? "#F4B400"
                      : "#DDD9E5",
                }}
              />
            ))}

            <Typography
              sx={{
                fontSize: 19,
                fontWeight: 800,
                ml: 1,
                color: "#191522",
              }}
            >
              {Number(review.rating || 0).toFixed(1)} / 5
            </Typography>
          </Box>
        </Card>

        {/* ================= BOOKING INFORMATION ================= */}

        <Card
          sx={{
            p: { xs: 2, md: 3 },
            borderRadius: 3,
            border: "1px solid #ECEAF1",
            boxShadow:
              "0 3px 15px rgba(31,25,48,0.04)",
          }}
        >
          <Typography
            sx={{
              fontSize: 17,
              fontWeight: 800,
              color: "#191522",
              mb: 2,
            }}
          >
            Booking Information
          </Typography>

          <Box
            sx={{
              height: "1px",
              backgroundColor: "#ECEAF1",
              mb: 1,
            }}
          />

          <InfoRow
            label="Booking ID"
            value={review.booking?.bookingId || "-"}
          />

          <InfoRow
            label="Booking Status"
            value={review.booking?.status || "-"}
          />

          <InfoRow
            label="Booking Date"
            value={review.booking?.date
              ? formatDate(review.booking.date)
              : "-"}
          />

          <InfoRow
            label="Booking Time"
            value={review.booking?.time || "-"}
            last
          />
        </Card>

        {/* ================= CUSTOMER REVIEW ================= */}

        <Card
          sx={{
            p: { xs: 2, md: 3 },
            borderRadius: 3,
            border: "1px solid #ECEAF1",
            boxShadow:
              "0 3px 15px rgba(31,25,48,0.04)",
            gridColumn: {
              xs: "auto",
              lg: "1 / -1",
            },
          }}
        >
          <Typography
            sx={{
              fontSize: 17,
              fontWeight: 800,
              color: "#191522",
              mb: 2,
            }}
          >
            Customer Review
          </Typography>

          <Box
            sx={{
              height: "1px",
              backgroundColor: "#ECEAF1",
              mb: 2,
            }}
          />

          <Box
            sx={{
              backgroundColor: "#FAF9FC",
              borderRadius: 2,
              p: { xs: 2, md: 2.5 },
              border: "1px solid #F0EEF4",
            }}
          >
            <Typography
              sx={{
                fontSize: 15,
                lineHeight: 1.8,
                color: "#4E4958",
              }}
            >
              {review.comment || "No comment provided."}
            </Typography>
          </Box>
        </Card>
      </Box>
    </Box>
  );
}

function InfoRow({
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
        gap: 2,
        py: 1.4,
        borderBottom: last
          ? "none"
          : "1px solid #F0EEF4",
      }}
    >
      <Typography
        sx={{
          fontSize: 13,
          color: "#777180",
        }}
      >
        {label}
      </Typography>

      <Typography
        component="div"
        sx={{
          fontSize: 14,
          fontWeight: 700,
          color: "#191522",
          textAlign: "right",
          wordBreak: "break-word",
        }}
      >
        {value}
      </Typography>
    </Box>
  );
}