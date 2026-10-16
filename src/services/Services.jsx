import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../constants/api";
import {
  Search,
  Visibility,
  ContentCut,
  CheckCircle,
  Category,
} from "@mui/icons-material";
import {
  Box,
  Card,
  Chip,
  Button,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
export default function Services() {
  const [services, setServices] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);
  const navigate = useNavigate();
  const servicesPerPage = 10;
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch(`${API_URL}/api/admin/services`);
        if (!response.ok) {
          throw new Error("Failed to fetch services");
        }
        const data = await response.json();
        setServices(
          data.map((service) => ({
            id: service.id,
            name: service.name,
            category: service.category,
            salons: service.salon ? 1 : 0,
            bookings: service._count?.bookings || 0,
            price: service.price,
            duration: service.duration,
            status: service.isActive ? "Active" : "Inactive",
            isDeleted: service.isDeleted,
            icon: service.icon,
            salon: service.salon,
          })),
        );
      } catch (error) {
        console.error("Fetch Services Error:", error);
      }
    };
    fetchServices();
  }, []);
  const filteredServices = services.filter((service) => {
    if (service.isDeleted) return false;
    const searchText = search.toLowerCase();
    const matchesSearch =
      service.name.toLowerCase().includes(searchText) ||
      service.category.toLowerCase().includes(searchText);
    const matchesStatus = status === "All" || service.status === status;
    return matchesSearch && matchesStatus;
  });
  const totalPages = Math.ceil(filteredServices.length / servicesPerPage);
  const startIndex = (page - 1) * servicesPerPage;
  const paginatedServices = filteredServices.slice(
    startIndex,
    startIndex + servicesPerPage,
  );
  const goToPage = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setPage(newPage);
  };
  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "100%",
        minWidth: 0,
      }}
    >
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
            }}
          >
            Services
          </Typography>
          <Typography
            sx={{
              fontSize: 13,
              color: "#8A8497",
              mt: 0.4,
            }}
          >
            Manage salon services and categories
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
        <SummaryCard title="Total Services" value={services.length} />
        <SummaryCard
          title="Active Services"
          value={
            services.filter((service) => service.status === "Active").length
          }
        />
        <SummaryCard
          title="Categories"
          value={new Set(services.map((service) => service.category)).size}
        />
      </Box>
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
            p: 2,
            display: "flex",
            gap: 1.5,
            alignItems: "center",
            flexWrap: "wrap",
            borderBottom: "1px solid #ECEAF1",
          }}
        >
          <TextField
            size="small"
            placeholder="Search service or category..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            InputProps={{
              startAdornment: (
                <Search
                  sx={{
                    fontSize: 20,
                    color: "#8A8497",
                    mr: 1,
                  }}
                />
              ),
            }}
            sx={{
              flex: 1,
              minWidth: { xs: "100%", sm: 300 },
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
              },
            }}
          />
          <Select
            size="small"
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            sx={{
              minWidth: 130,
              borderRadius: 2,
            }}
          >
            <MenuItem value="All">All Status</MenuItem>
            <MenuItem value="Active">Active</MenuItem>
            <MenuItem value="Inactive">Inactive</MenuItem>
          </Select>
        </Box>
        <Box
          sx={{
            display: { xs: "none", md: "grid" },
            gridTemplateColumns:
              "70px minmax(180px, 1.5fr) minmax(120px, 1fr) 90px 100px 110px 100px 90px",
            gap: 1,
            px: 2.5,
            py: 1.8,
            backgroundColor: "#FAF9FC",
            borderBottom: "1px solid #ECEAF1",
          }}
        >
          <TableHeader>S.No.</TableHeader>
          <TableHeader>Service</TableHeader>
          <TableHeader>Category</TableHeader>
          <TableHeader>Salons</TableHeader>
          <TableHeader>Bookings</TableHeader>
          <TableHeader>Base Price</TableHeader>
          <TableHeader>Status</TableHeader>
          <TableHeader>Action</TableHeader>
        </Box>
        {filteredServices.length === 0 ? (
          <Box
            sx={{
              py: 7,
              textAlign: "center",
            }}
          >
            <Typography
              sx={{
                color: "#8A8497",
                fontSize: 14,
              }}
            >
              No services found
            </Typography>
          </Box>
        ) : (
          paginatedServices.map((service, index) => (
            <Box
              key={service.id}
              sx={{
                borderBottom: "1px solid #F0EEF4",
                px: 2.5,
                py: 1.8,
              }}
            >
              <Box
                sx={{
                  display: { xs: "none", md: "grid" },
                  gridTemplateColumns:
                    "70px minmax(180px, 1.5fr) minmax(120px, 1fr) 90px 100px 110px 100px 90px",
                  gap: 1,
                  alignItems: "center",
                }}
              >
                <Typography
                  sx={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#625D6E",
                  }}
                >
                  {(page - 1) * servicesPerPage + index + 1}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#292431",
                  }}
                >
                  {service.name}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 13,
                    color: "#625D6E",
                  }}
                >
                  {service.category}
                </Typography>
                <Typography sx={cellStyle}>{service.salons}</Typography>
                <Typography sx={cellStyle}>{service.bookings}</Typography>
                <Typography
                  sx={{
                    ...cellStyle,
                    fontWeight: 700,
                    color: "#292431",
                  }}
                >
                  ₹{service.price}
                </Typography>
                <StatusChip status={service.status} />
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<Visibility sx={{ fontSize: 18 }} />}
                  onClick={() =>
                    navigate(`/services/${service.id}`, {
                      state: { service },
                    })
                  }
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
              <Box
                sx={{
                  display: { xs: "block", md: "none" },
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 2,
                  }}
                >
                  <Box>
                    <Typography
                      sx={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: "#625D6E",
                      }}
                    >
                      {(page - 1) * servicesPerPage + index + 1}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: 14,
                        fontWeight: 700,
                        color: "#292431",
                      }}
                    >
                      {service.name}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: 12,
                        color: "#8A8497",
                        mt: 0.3,
                      }}
                    >
                      {service.category}
                    </Typography>
                  </Box>
                  <StatusChip status={service.status} />
                </Box>
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: 1,
                    mt: 2,
                  }}
                >
                  <MobileValue label="Salons" value={service.salons} />
                  <MobileValue label="Bookings" value={service.bookings} />
                  <MobileValue label="Price" value={`₹${service.price}`} />
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    mt: 1,
                  }}
                >
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<Visibility sx={{ fontSize: 18 }} />}
                    onClick={() =>
                      navigate(`/services/${service.id}`, {
                        state: { service },
                      })
                    }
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
            </Box>
          ))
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
            {Math.min(startIndex + servicesPerPage, filteredServices.length)} of{" "}
            {filteredServices.length} services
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
function SummaryCard({ title, value }) {
  return (
    <Card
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
        {title}
      </Typography>
      <Typography
        sx={{
          fontSize: 25,
          fontWeight: 800,
          color: "#191522",
          mt: 0.5,
        }}
      >
        {value}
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
        {title === "Total Services" && <ContentCut sx={{ fontSize: 27 }} />}
        {title === "Active Services" && <CheckCircle sx={{ fontSize: 27 }} />}
        {title === "Categories" && <Category sx={{ fontSize: 27 }} />}
      </Box>
    </Card>
  );
}
function TableHeader({ children }) {
  return (
    <Typography
      sx={{
        fontSize: 11,
        fontWeight: 800,
        color: "#777180",
        textTransform: "uppercase",
      }}
    >
      {children}
    </Typography>
  );
}
function StatusChip({ status }) {
  const active = status === "Active";
  return (
    <Chip
      label={status}
      size="small"
      sx={{
        width: "fit-content",
        fontSize: 11,
        fontWeight: 700,
        backgroundColor: active ? "#E8F7EE" : "#F2F1F4",
        color: active ? "#21864B" : "#777180",
      }}
    />
  );
}
function MobileValue({ label, value }) {
  return (
    <Box>
      <Typography
        sx={{
          fontSize: 10,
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
          mt: 0.3,
        }}
      >
        {value}
      </Typography>
    </Box>
  );
}
const cellStyle = {
  fontSize: 13,
  color: "#625D6E",
};
