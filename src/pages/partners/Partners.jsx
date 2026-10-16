import {
  Box,
  Card,
  Typography,
  Button,
  TextField,
  InputAdornment,
} from "@mui/material";
import {
  Search,
  Visibility,
  Storefront,
  Person,
  Block,
  PersonOff,
} from "@mui/icons-material";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../constants/api";
export default function Partners() {
  const navigate = useNavigate();
  const [partners, setPartners] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const partnersPerPage = 10;
  useEffect(() => {
    const fetchPartners = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_URL}/api/admin/partners`);
        if (!response.ok) {
          throw new Error("Failed to fetch partners");
        }
        const data = await response.json();
        setPartners(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Partners fetch error:", error);
        setPartners([]);
      } finally {
        setLoading(false);
      }
    };
    fetchPartners();
  }, []);
  const filteredPartners = partners.filter((partner) => {
    const searchText = search.toLowerCase().trim();
    const matchesSearch =
      !searchText ||
      String(partner.id || "")
        .toLowerCase()
        .includes(searchText) ||
      String(partner.name || "")
        .toLowerCase()
        .includes(searchText) ||
      String(partner.mobile || "")
        .toLowerCase()
        .includes(searchText) ||
      String(partner.email || "")
        .toLowerCase()
        .includes(searchText);
    const matchesStatus = status === "ALL" || partner.status === status;
    return matchesSearch && matchesStatus;
  });
  const totalPages = Math.ceil(filteredPartners.length / partnersPerPage);
  const startIndex = (page - 1) * partnersPerPage;
  const paginatedPartners = filteredPartners.slice(
    startIndex,
    startIndex + partnersPerPage,
  );
  const goToPage = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setPage(newPage);
  };
  const formatDate = (date) => {
    if (!date) {
      return "-";
    }
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };
  return (
    <Box sx={{ width: "100%", minWidth: 0 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: {
            xs: "flex-start",
            md: "center",
          },
          gap: 2,
          mb: 3,
          flexWrap: "wrap",
        }}
      >
        <Box>
          <Typography
            sx={{
              fontSize: {
                xs: 24,
                md: 30,
              },
              fontWeight: 800,
              color: "#191522",
              lineHeight: 1.2,
            }}
          >
            Partners
          </Typography>
          <Typography
            sx={{
              fontSize: 13,
              color: "#8A8497",
              mt: 0.6,
            }}
          >
            Manage registered salon partners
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
          <Storefront
            sx={{
              fontSize: 19,
              color: "#5B3CC4",
            }}
          />
          <Typography
            sx={{
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            {partners.length} Partners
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
            title: "Total Partners",
            value: partners.length,
          },
          {
            title: "Active",
            value: partners.filter((partner) => partner.status === "ACTIVE")
              .length,
          },
          {
            title: "Suspended",
            value: partners.filter((partner) => partner.status === "SUSPENDED")
              .length,
          },
          {
            title: "Inactive",
            value: partners.filter((partner) => partner.status === "INACTIVE")
              .length,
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
              {item.title === "Total Partners" && (
                <Storefront sx={{ fontSize: 27 }} />
              )}
              {item.title === "Active" && <Person sx={{ fontSize: 27 }} />}
              {item.title === "Suspended" && <Block sx={{ fontSize: 27 }} />}
              {item.title === "Inactive" && <PersonOff sx={{ fontSize: 27 }} />}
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
            size="small"
            placeholder="Search partner, mobile or email..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            sx={{
              flex: 1,
              minWidth: {
                xs: "100%",
                sm: 300,
              },
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                backgroundColor: "#FFFFFF",
              },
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
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            style={{
              height: 40,
              minWidth: 160,
              border: "1px solid #D8D5DE",
              borderRadius: 8,
              padding: "0 12px",
              backgroundColor: "#FFFFFF",
              color: "#4F4A59",
              fontSize: 14,
              outline: "none",
            }}
          >
            <option value="ALL">All Status</option>
            <option value="ACTIVE">Active</option>
            <option value="SUSPENDED">Suspended</option>
            <option value="INACTIVE">Inactive</option>
          </select>
        </Box>
      </Card>
      <Card
        sx={{
          width: "100%",
          borderRadius: 3,
          border: "1px solid #ECEAF1",
          boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns:
              "70px 100px minmax(180px, 1.3fr) 150px minmax(200px, 1.4fr) 150px 110px 100px",
            minWidth: 1100,
            px: 2,
            py: 1.7,
            backgroundColor: "#FAF9FC",
            borderBottom: "1px solid #ECEAF1",
            alignItems: "center",
          }}
        >
          <Typography sx={headerStyle}>S.No.</Typography>
          <Typography sx={headerStyle}>Partner ID</Typography>
          <Typography sx={headerStyle}>Partner Name</Typography>
          <Typography sx={headerStyle}>Mobile</Typography>
          <Typography sx={headerStyle}>Email</Typography>
          <Typography sx={headerStyle}>Registered Date</Typography>
          <Typography sx={headerStyle}>Salons</Typography>
          <Typography
            sx={{
              ...headerStyle,
              textAlign: "center",
            }}
          >
            Action
          </Typography>
        </Box>
        <Box
          sx={{
            overflowX: "auto",
          }}
        >
          {loading ? (
            <Box
              sx={{
                py: 6,
                textAlign: "center",
              }}
            >
              <Typography
                sx={{
                  fontSize: 14,
                  color: "#8A8497",
                }}
              >
                Loading partners...
              </Typography>
            </Box>
          ) : filteredPartners.length === 0 ? (
            <Box
              sx={{
                py: 6,
                textAlign: "center",
              }}
            >
              <Typography
                sx={{
                  fontSize: 14,
                  color: "#8A8497",
                }}
              >
                No partners found
              </Typography>
            </Box>
          ) : (
            paginatedPartners.map((partner, index) => (
              <Box
                key={partner.id}
                sx={{
                  display: "grid",
                  gridTemplateColumns:
                    "70px 100px minmax(180px, 1.3fr) 150px minmax(200px, 1.4fr) 150px 110px 100px",
                  minWidth: 1100,
                  px: 2,
                  py: 1.8,
                  alignItems: "center",
                  borderBottom: "1px solid #F0EEF4",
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
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: "#625D6E",
                  }}
                >
                  {(page - 1) * partnersPerPage + index + 1}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: "#5B3CC4",
                  }}
                >
                  #{partner.id}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#191522",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    pr: 2,
                  }}
                >
                  {partner.name || "-"}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 12.5,
                    color: "#625D6E",
                    whiteSpace: "nowrap",
                  }}
                >
                  {partner.mobile || "-"}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 12.5,
                    color: "#625D6E",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    pr: 2,
                  }}
                >
                  {partner.email || "-"}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 12.5,
                    color: "#625D6E",
                    whiteSpace: "nowrap",
                  }}
                >
                  {formatDate(partner.createdAt)}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#191522",
                  }}
                >
                  {partner.totalSalons ?? 0}
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={
                      <Visibility
                        sx={{
                          fontSize: 17,
                        }}
                      />
                    }
                    onClick={() => navigate(`/partners/${partner.id}`)}
                    sx={{
                      minWidth: 78,
                      height: 32,
                      borderColor: "#DDD7EC",
                      color: "#5B3CC4",
                      textTransform: "none",
                      fontSize: 12,
                      fontWeight: 700,
                      borderRadius: 1.8,
                      "&:hover": {
                        borderColor: "#5B3CC4",
                        backgroundColor: "#F7F3FF",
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
            {Math.min(startIndex + partnersPerPage, filteredPartners.length)} of{" "}
            {filteredPartners.length} partners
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
const headerStyle = {
  fontSize: 11,
  fontWeight: 800,
  color: "#8A8497",
  textTransform: "uppercase",
  letterSpacing: 0.3,
};
