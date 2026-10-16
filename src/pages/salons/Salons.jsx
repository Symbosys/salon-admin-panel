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
  Store,
  Verified,
  Schedule,
  HighlightOff,
} from "@mui/icons-material";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../constants/api";
export default function Salons() {
  const [salons, setSalons] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const salonsPerPage = 10;
  useEffect(() => {
    fetchSalons();
  }, []);
  const fetchSalons = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await fetch(`${API_URL}/api/admin/salons`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
        },
      });
      if (!response.ok) {
        throw new Error("Failed to fetch salons");
      }
      const data = await response.json();
      setSalons(data);
    } catch (error) {
      console.error("Fetch Salons Error:", error);
      setError("Unable to load salons");
    } finally {
      setLoading(false);
    }
  };
  const filteredSalons = salons.filter((salon) => {
    const searchText = search.toLowerCase();
    const ownerName = salon.partner?.name || salon.ownerName || "";
    const location = [salon.city, salon.state].filter(Boolean).join(", ");
    const mobile = salon.partner?.mobile || "";
    const matchesSearch =
      salon.name.toLowerCase().includes(searchText) ||
      ownerName.toLowerCase().includes(searchText) ||
      location.toLowerCase().includes(searchText) ||
      mobile.includes(search);
    const matchesStatus = status === "ALL" || salon.status === status;
    return matchesSearch && matchesStatus;
  });
  const totalPages = Math.ceil(filteredSalons.length / salonsPerPage);
  const startIndex = (page - 1) * salonsPerPage;
  const paginatedSalons = filteredSalons.slice(
    startIndex,
    startIndex + salonsPerPage,
  );
  const goToPage = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setPage(newPage);
  };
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
            Salons
          </Typography>
          <Typography
            sx={{
              fontSize: 13,
              color: "#8A8497",
              mt: 0.5,
            }}
          >
            Manage registered salons and their verification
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
          <Store sx={{ fontSize: 20 }} />
          <Typography
            sx={{
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            {salons.length} Salons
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
            title: "Total Salons",
            value: salons.length,
          },
          {
            title: "Approved",
            value: salons.filter((salon) => salon.status === "APPROVED").length,
          },
          {
            title: "Pending",
            value: salons.filter((salon) => salon.status === "PENDING").length,
          },
          {
            title: "Rejected",
            value: salons.filter((salon) => salon.status === "REJECTED").length,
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
              {item.title === "Total Salons" && <Store sx={{ fontSize: 27 }} />}
              {item.title === "Approved" && <Verified sx={{ fontSize: 27 }} />}
              {item.title === "Pending" && <Schedule sx={{ fontSize: 27 }} />}
              {item.title === "Rejected" && (
                <HighlightOff sx={{ fontSize: 27 }} />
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
            placeholder="Search salon, owner, location or mobile..."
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
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            size="small"
            sx={{
              minWidth: 150,
            }}
          >
            <MenuItem value="ALL">All Status</MenuItem>
            <MenuItem value="APPROVED">Approved</MenuItem>
            <MenuItem value="PENDING">Pending</MenuItem>
            <MenuItem value="REJECTED">Rejected</MenuItem>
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
        <Box
          sx={{
            overflowX: "auto",
          }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns:
                "70px minmax(200px, 1.5fr) minmax(150px, 1fr) minmax(120px, 1fr) minmax(130px, 1fr) 80px 90px 110px 100px 90px",
              minWidth: 1050,
              px: 2.5,
              py: 1.8,
              backgroundColor: "#FAF9FC",
              borderBottom: "1px solid #ECEAF1",
            }}
          >
            {[
              "S.No.",
              "Salon",
              "Owner",
              "Location",
              "Mobile",
              "Rating",
              "Bookings",
              "KYC",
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
          {filteredSalons.length === 0 ? (
            <Box
              sx={{
                py: 8,
                textAlign: "center",
              }}
            >
              <Store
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
                No salons found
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
            paginatedSalons.map((salon, index) => (
              <Box
                key={salon.id}
                sx={{
                  display: "grid",
                  gridTemplateColumns:
                    "70px minmax(200px, 1.5fr) minmax(150px, 1fr) minmax(120px, 1fr) minmax(130px, 1fr) 80px 90px 110px 100px 90px",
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
                  {(page - 1) * salonsPerPage + index + 1}
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.2,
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
                    <Store sx={{ fontSize: 20 }} />
                  </Box>
                  <Box>
                    <Typography
                      sx={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: "#292431",
                      }}
                    >
                      {salon.name}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: 11,
                        color: "#9B95A8",
                        mt: 0.3,
                      }}
                    >
                      ID #{salon.id.toString().padStart(4, "0")}
                    </Typography>
                  </Box>
                </Box>
                <Typography
                  sx={{
                    fontSize: 13,
                    color: "#625D6E",
                  }}
                >
                  {salon.partner?.name || salon.ownerName || "N/A"}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 13,
                    color: "#625D6E",
                  }}
                >
                  {[salon.city, salon.state].filter(Boolean).join(", ") ||
                    "N/A"}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 13,
                    color: "#625D6E",
                  }}
                >
                  {salon.partner?.mobile || "N/A"}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#292431",
                  }}
                >
                  ⭐ {salon.rating}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#292431",
                  }}
                >
                  {salon.bookings}
                </Typography>
                <Chip
                  label={salon.kyc}
                  size="small"
                  sx={{
                    width: "fit-content",
                    fontSize: 11,
                    fontWeight: 700,
                    backgroundColor:
                      salon.kyc === "Verified"
                        ? "#E8F7EE"
                        : salon.kyc === "Pending"
                          ? "#FFF5DE"
                          : "#FDECEC",
                    color:
                      salon.kyc === "Verified"
                        ? "#21864B"
                        : salon.kyc === "Pending"
                          ? "#A66B00"
                          : "#C43D3D",
                  }}
                />
                <Chip
                  label={
                    salon.status === "APPROVED"
                      ? "Approved"
                      : salon.status === "REJECTED"
                        ? "Rejected"
                        : "Pending"
                  }
                  size="small"
                  sx={{
                    width: "fit-content",
                    fontSize: 11,
                    fontWeight: 700,
                    backgroundColor:
                      salon.status === "APPROVED"
                        ? "#E8F7EE"
                        : salon.status === "PENDING"
                          ? "#FFF5DE"
                          : "#F3F3F5",
                    color:
                      salon.status === "APPROVED"
                        ? "#21864B"
                        : salon.status === "PENDING"
                          ? "#A66B00"
                          : "#777180",
                  }}
                />
                <Box>
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<Visibility sx={{ fontSize: 18 }} />}
                    onClick={() => navigate(`/salons/${salon.id}`)}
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
            {Math.min(startIndex + salonsPerPage, filteredSalons.length)} of{" "}
            {filteredSalons.length} salons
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
