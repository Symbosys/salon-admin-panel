import {
  Box,
  Card,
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
  Star,
  Reviews as ReviewsIcon,
  StarRate,
  Assessment,
} from "@mui/icons-material";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../constants/api";
export default function Reviews() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [reviews, setReviews] = useState([]);
  const [page, setPage] = useState(1);
  const reviewsPerPage = 10;
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await fetch(`${API_URL}/api/admin/reviews`);
        if (!response.ok) {
          throw new Error("Failed to fetch reviews");
        }
        const data = await response.json();
        setReviews(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Reviews fetch error:", error);
        setReviews([]);
      }
    };
    fetchReviews();
  }, []);
  const filteredReviews = reviews.filter((review) => {
    const searchText = search.toLowerCase();
    const customerName = review.customer?.name || "";
    const salonName = review.salon?.name || "";
    const comment = review.comment || "";
    const reviewId = String(review.id || "");
    const bookingId = review.booking?.bookingId || "";
    const matchesSearch =
      reviewId.toLowerCase().includes(searchText) ||
      bookingId.toLowerCase().includes(searchText) ||
      customerName.toLowerCase().includes(searchText) ||
      salonName.toLowerCase().includes(searchText) ||
      comment.toLowerCase().includes(searchText);
    return matchesSearch;
  });
  const totalPages = Math.ceil(filteredReviews.length / reviewsPerPage);
  const startIndex = (page - 1) * reviewsPerPage;
  const paginatedReviews = filteredReviews.slice(
    startIndex,
    startIndex + reviewsPerPage,
  );
  const goToPage = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setPage(newPage);
  };
  return (
    <Box sx={{ width: "100%", minWidth: 0 }}>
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
            Reviews / Complaints
          </Typography>
          <Typography
            sx={{
              fontSize: 13,
              color: "#8A8497",
              mt: 0.5,
            }}
          >
            Manage customer reviews, reports and complaints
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
            backgroundColor: "#FFF5DE",
            color: "#A66B00",
          }}
        >
          <Star sx={{ fontSize: 20 }} />
          <Typography sx={{ fontSize: 13, fontWeight: 700 }}>
            {reviews.length} Reviews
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
            title: "Total Reviews",
            value: reviews.length,
          },
          {
            title: "5 Star Reviews",
            value: reviews.filter((item) => Number(item.rating) === 5).length,
          },
          {
            title: "Average Rating",
            value:
              reviews.length > 0
                ? (
                    reviews.reduce(
                      (sum, item) => sum + Number(item.rating || 0),
                      0,
                    ) / reviews.length
                  ).toFixed(1)
                : "0.0",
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
              {item.title === "Total Reviews" && (
                <ReviewsIcon sx={{ fontSize: 27 }} />
              )}
              {item.title === "5 Star Reviews" && (
                <StarRate sx={{ fontSize: 27 }} />
              )}

              {item.title === "Average Rating" && (
                <Assessment sx={{ fontSize: 27 }} />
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
            placeholder="Search customer, salon or review..."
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
                "70px 110px minmax(150px, 1fr) minmax(150px, 1fr) 100px minmax(250px, 2fr) 120px 80px",
              minWidth: 1100,
              px: 2.5,
              py: 1.8,
              backgroundColor: "#FAF9FC",
              borderBottom: "1px solid #ECEAF1",
            }}
          >
            {[
              "S.No.",
              "Review ID",
              "Customer",
              "Salon",
              "Rating",
              "Comment",
              "Date",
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
          {filteredReviews.length === 0 ? (
            <Box sx={{ py: 8, textAlign: "center" }}>
              <Star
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
                No reviews found
              </Typography>
            </Box>
          ) : (
            paginatedReviews.map((review, index) => (
              <Box
                key={review.id}
                sx={{
                  display: "grid",
                  gridTemplateColumns:
                    "70px 110px minmax(150px, 1fr) minmax(150px, 1fr) 100px minmax(250px, 2fr) 120px 80px",
                  minWidth: 1100,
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
                  {(page - 1) * reviewsPerPage + index + 1}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 12,
                    fontWeight: 800,
                    color: "#5B3CC4",
                  }}
                >
                  {review.id}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#292431",
                  }}
                >
                  {review.customer?.name || "Customer"}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 13,
                    color: "#625D6E",
                  }}
                >
                  {review.salon?.name || "Salon"}
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.3,
                  }}
                >
                  <Star
                    sx={{
                      fontSize: 17,
                      color: "#F4B400",
                    }}
                  />
                  <Typography
                    sx={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#292431",
                    }}
                  >
                    {Number(review.rating || 0).toFixed(1)}
                  </Typography>
                </Box>
                <Typography
                  sx={{
                    fontSize: 12,
                    color: "#625D6E",
                    pr: 2,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {review.comment || "No comment"}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 12,
                    color: "#625D6E",
                  }}
                >
                  {review.createdAt
                    ? new Date(review.createdAt).toLocaleDateString("en-IN", {
                        timeZone: "Asia/Kolkata",
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })
                    : "-"}
                </Typography>
                <Box>
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<Visibility sx={{ fontSize: 18 }} />}
                    onClick={() => navigate(`/reviews/${review.id}`)}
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
            {Math.min(startIndex + reviewsPerPage, filteredReviews.length)} of{" "}
            {filteredReviews.length} reviews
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
