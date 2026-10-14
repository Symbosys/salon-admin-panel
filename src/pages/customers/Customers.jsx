import {
  Box,
  Card,
  Button,
  InputAdornment,
  TextField,
  Typography,
  CircularProgress,
} from "@mui/material";
import {
  Search,
  Visibility,
  People,
  Person,
  Block,
  PersonOff,
} from "@mui/icons-material";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../constants/api";
export default function Customers() {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const customersPerPage = 10;
  useEffect(() => {
    fetchCustomers();
  }, []);
  const fetchCustomers = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await fetch(`${API_URL}/api/admin/customers`);
      if (!response.ok) {
        throw new Error("Failed to fetch customers");
      }
      const data = await response.json();
      setCustomers(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Customers API Error:", error);
      setError("Unable to load customers");
      setCustomers([]);
    } finally {
      setLoading(false);
    }
  };
  const filteredCustomers = useMemo(() => {
    const searchText = search.trim().toLowerCase();
    return customers.filter((customer) => {
      const matchesSearch =
        !searchText ||
        String(customer.name || "")
          .toLowerCase()
          .includes(searchText) ||
        String(customer.mobile || "")
          .toLowerCase()
          .includes(searchText) ||
        String(customer.email || "")
          .toLowerCase()
          .includes(searchText);
      const matchesStatus =
        status === "ALL" ||
        String(customer.status || "").toUpperCase() === status;
      return matchesSearch && matchesStatus;
    });
  }, [customers, search, status]);
  const totalPages = Math.ceil(filteredCustomers.length / customersPerPage);
  const startIndex = (page - 1) * customersPerPage;
  const paginatedCustomers = filteredCustomers.slice(
    startIndex,
    startIndex + customersPerPage,
  );
  const goToPage = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setPage(newPage);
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
          alignItems: { xs: "flex-start", sm: "center" },
          mb: 3,
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        <Box>
          <Typography
            sx={{
              fontSize: { xs: 24, md: 30 },
              fontWeight: 800,
              color: "#191522",
              lineHeight: 1.2,
            }}
          >
            Customers
          </Typography>
          <Typography
            sx={{
              fontSize: 13,
              color: "#8A8497",
              mt: 0.6,
            }}
          >
            Manage all registered customers
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            px: 2,
            py: 1.1,
            borderRadius: 2,
            backgroundColor: "#F0EBFF",
            color: "#5B3CC4",
            border: "1px solid #E4DDF8",
          }}
        >
          <People sx={{ fontSize: 20 }} />
          <Typography
            sx={{
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            {customers.length} Customers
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
            title: "Total Customers",
            value: customers.length,
          },
          {
            title: "Active",
            value: customers.filter(
              (customer) =>
                String(customer.status || "").toUpperCase() === "ACTIVE",
            ).length,
          },
          {
            title: "Suspended",
            value: customers.filter(
              (customer) =>
                String(customer.status || "").toUpperCase() === "SUSPENDED",
            ).length,
          },
          {
            title: "Inactive",
            value: customers.filter(
              (customer) =>
                String(customer.status || "").toUpperCase() === "INACTIVE",
            ).length,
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
              {item.title === "Total Customers" && (
                <People sx={{ fontSize: 27 }} />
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
            placeholder="Search customer, mobile or email..."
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
          borderRadius: 3,
          border: "1px solid #ECEAF1",
          boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
          overflow: "hidden",
        }}
      >
        {loading ? (
          <Box
            sx={{
              minHeight: 350,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 1.5,
            }}
          >
            <CircularProgress
              size={30}
              sx={{
                color: "#5B3CC4",
              }}
            />
            <Typography
              sx={{
                fontSize: 13,
                color: "#8A8497",
              }}
            >
              Loading customers...
            </Typography>
          </Box>
        ) : error ? (
          <Box
            sx={{
              minHeight: 350,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
              px: 2,
            }}
          >
            <Typography
              sx={{
                fontSize: 15,
                fontWeight: 700,
                color: "#C43D3D",
              }}
            >
              {error}
            </Typography>
            <Typography
              sx={{
                fontSize: 12,
                color: "#8A8497",
              }}
            >
              Please check the backend connection.
            </Typography>
          </Box>
        ) : (
          <Box sx={{ overflowX: "auto" }}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns:
                  "70px minmax(200px, 1.5fr) minmax(130px, 1fr) minmax(200px, 1.4fr) 100px 120px 120px 100px",
                minWidth: 1000,
                px: 2.5,
                py: 1.8,
                backgroundColor: "#FAF9FC",
                borderBottom: "1px solid #ECEAF1",
              }}
            >
              {[
                "S.No.",
                "Customer",
                "Mobile",
                "Email",
                "Bookings",
                "Spent",
                "Joined",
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
            {filteredCustomers.length === 0 ? (
              <Box
                sx={{
                  py: 8,
                  textAlign: "center",
                }}
              >
                <People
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
                  No customers found
                </Typography>
                <Typography
                  sx={{
                    fontSize: 12,
                    color: "#9B95A8",
                    mt: 0.5,
                  }}
                >
                  Try changing your search.
                </Typography>
              </Box>
            ) : (
              paginatedCustomers.map((customer, index) => (
                <Box
                  key={customer.id}
                  sx={{
                    display: "grid",
                    gridTemplateColumns:
                      "70px minmax(200px, 1.5fr) minmax(130px, 1fr) minmax(200px, 1.4fr) 100px 120px 120px 100px",
                    minWidth: 1000,
                    px: 2.5,
                    py: 2,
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
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#625D6E",
                    }}
                  >
                    {(page - 1) * customersPerPage + index + 1}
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
                        width: 38,
                        height: 38,
                        flexShrink: 0,
                        borderRadius: "50%",
                        backgroundColor: "#F0EBFF",
                        color: "#5B3CC4",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 800,
                        fontSize: 14,
                      }}
                    >
                      {customer.name
                        ? customer.name.charAt(0).toUpperCase()
                        : "?"}
                    </Box>
                    <Box sx={{ minWidth: 0 }}>
                      <Typography
                        sx={{
                          fontSize: 13,
                          fontWeight: 700,
                          color: "#292431",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {customer.name || "-"}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: 11,
                          color: "#9B95A8",
                          mt: 0.2,
                        }}
                      >
                        ID: {customer.id}
                      </Typography>
                    </Box>
                  </Box>
                  <Typography
                    sx={{
                      fontSize: 13,
                      color: "#625D6E",
                    }}
                  >
                    {customer.mobile || "-"}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 13,
                      color: "#625D6E",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      pr: 2,
                    }}
                  >
                    {customer.email || "-"}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#292431",
                    }}
                  >
                    {customer.bookings || 0}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#292431",
                    }}
                  >
                    {formatCurrency(customer.spent)}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 12,
                      color: "#625D6E",
                    }}
                  >
                    {formatDate(customer.createdAt)}
                  </Typography>
                  <Box>
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<Visibility sx={{ fontSize: 18 }} />}
                      onClick={() => navigate(`/customers/${customer.id}`)}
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
        )}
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
            {Math.min(startIndex + customersPerPage, filteredCustomers.length)}{" "}
            of {filteredCustomers.length} customers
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
