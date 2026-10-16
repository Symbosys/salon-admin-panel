import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { API_URL } from "../constants/api";
import {
  ArrowBack,
  CalendarMonth,
  Category,
  ContentCut,
  EventAvailable,
  Payments,
  Storefront,
  AccessTime,
  CheckCircle,
  BadgeOutlined,
} from "@mui/icons-material";
import {
  Box,
  Card,
  Chip,
  Divider,
  Typography,
  IconButton,
} from "@mui/material";
export default function ServiceDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    const fetchService = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_URL}/api/admin/services/${id}`);
        if (!response.ok) {
          throw new Error("Failed to fetch service");
        }
        const data = await response.json();
        setService({
          id: data.id,
          name: data.name,
          category: data.category,
          icon: data.icon,
          price: data.price,
          duration: data.duration,
          salons: data.salon ? 1 : 0,
          bookings: data._count?.bookings || 0,
          status: data.isActive ? "Active" : "Inactive",
        });
      } catch (error) {
        console.error("Fetch Service Error:", error);
        setError("Unable to load service details.");
      } finally {
        setLoading(false);
      }
    };
    fetchService();
  }, [id]);
  if (loading) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography>Loading service details...</Typography>
      </Box>
    );
  }
  if (error || !service) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography color="error">{error || "Service not found"}</Typography>
      </Box>
    );
  }
  return (
    <>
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
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            mb: 3,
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
            <IconButton
              onClick={() => navigate("/services")}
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
            <Box>
              <Typography
                sx={{
                  fontSize: { xs: 24, md: 30 },
                  fontWeight: 800,
                  color: "#191522",
                }}
              >
                Service Details
              </Typography>
              <Typography
                sx={{
                  fontSize: 13,
                  color: "#8A8497",
                  mt: 0.3,
                }}
              >
                View complete service information
              </Typography>
            </Box>
          </Box>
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
              p: { xs: 2.5, md: 3 },
              display: "flex",
              alignItems: "center",
              gap: 2.5,
              flexWrap: "wrap",
            }}
          >
            <Box
              sx={{
                width: 80,
                height: 80,
                minWidth: 80,
                borderRadius: 3,
                backgroundColor: "#F4F0FF",
                border: "1px solid #E2D9FF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 42,
              }}
            >
              {service.icon}
            </Box>
            <Box sx={{ flex: 1, minWidth: 180 }}>
              <Typography
                sx={{
                  fontSize: { xs: 22, md: 26 },
                  fontWeight: 800,
                  color: "#191522",
                }}
              >
                {service.name}
              </Typography>
              <Typography
                sx={{
                  fontSize: 13,
                  color: "#8A8497",
                  mt: 0.5,
                }}
              >
                {service.category} Service
              </Typography>
            </Box>
            <Chip
              icon={<CheckCircle />}
              label={service.status}
              sx={{
                backgroundColor: "#E8F7EE",
                color: "#21864B",
                fontWeight: 700,
              }}
            />
          </Box>
        </Card>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              lg: "repeat(4, 1fr)",
            },
            gap: 2,
            mb: 2.5,
          }}
        >
          <StatCard
            icon={<Payments />}
            title="Base Price"
            value={`₹${service.price}`}
          />
          <StatCard
            icon={<AccessTime />}
            title="Duration"
            value={`${service.duration} min`}
          />
          <StatCard
            icon={<Storefront />}
            title="Available at"
            value={`${service.salons} Salons`}
          />
          <StatCard
            icon={<EventAvailable />}
            title="Total Bookings"
            value={service.bookings}
          />
        </Box>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr",
            },
            gap: 2.5,
          }}
        >
          <InfoCard title="Basic Information">
            <InfoRow
              icon={<ContentCut />}
              label="Service Name"
              value={service.name}
            />
            <InfoRow
              icon={<Category />}
              label="Category"
              value={service.category}
            />
            <InfoRow
              icon={<BadgeOutlined />}
              label="Service ID"
              value={`SRV-${String(service.id).padStart(4, "0")}`}
            />
            <InfoRow
              icon={<CheckCircle />}
              label="Status"
              value={service.status}
              status
            />
          </InfoCard>
          <InfoCard title="Pricing & Duration">
            <InfoRow
              icon={<Payments />}
              label="Base Price"
              value={`₹${service.price}`}
            />
            <InfoRow
              icon={<AccessTime />}
              label="Duration"
              value={`${service.duration} minutes`}
            />
            <InfoRow
              icon={<Storefront />}
              label="Total Salons"
              value={service.salons}
            />
            <InfoRow
              icon={<CalendarMonth />}
              label="Total Bookings"
              value={service.bookings}
            />
          </InfoCard>
          <Box
            sx={{
              gridColumn: "1 / -1",
            }}
          >
            <Card
              sx={{
                borderRadius: 3,
                border: "1px solid #ECEAF1",
                boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
              }}
            >
              <Box sx={{ p: 2.8 }}>
                <Typography
                  sx={{
                    fontSize: 17,
                    fontWeight: 750,
                    color: "#191522",
                    mb: 2,
                  }}
                >
                  Service Usage Overview
                </Typography>
                <Divider sx={{ mb: 2.5 }} />
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "1fr",
                      sm: "repeat(2, 1fr)",
                    },
                    gap: 2,
                  }}
                >
                  <UsageBox
                    icon={<Storefront />}
                    title="Salon Availability"
                    value={`${service.salons} salons`}
                    description="Salons currently offering this service"
                  />
                  <UsageBox
                    icon={<EventAvailable />}
                    title="Booking Usage"
                    value={`${service.bookings} bookings`}
                    description="Total bookings received"
                  />
                </Box>
              </Box>
            </Card>
          </Box>
        </Box>
      </Box>
    </>
  );
}
function StatCard({ icon, title, value }) {
  return (
    <Card
      sx={{
        p: 2.5,
        borderRadius: 3,
        border: "1px solid #ECEAF1",
        boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Box>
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
              fontSize: 22,
              fontWeight: 800,
              color: "#191522",
              mt: 0.5,
            }}
          >
            {value}
          </Typography>
        </Box>
        <Box
          sx={{
            width: 44,
            height: 44,
            borderRadius: 2,
            backgroundColor: "#F4F0FF",
            color: "#5B3CC4",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {icon}
        </Box>
      </Box>
    </Card>
  );
}
function InfoCard({ title, children }) {
  return (
    <Card
      sx={{
        borderRadius: 3,
        border: "1px solid #ECEAF1",
        boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
      }}
    >
      <Box sx={{ p: 2.8 }}>
        <Typography
          sx={{
            fontSize: 17,
            fontWeight: 750,
            color: "#191522",
            mb: 2,
          }}
        >
          {title}
        </Typography>
        <Divider sx={{ mb: 1 }} />
        {children}
      </Box>
    </Card>
  );
}
function InfoRow({ icon, label, value, status = false }) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 2,
        py: 1.5,
        borderBottom: "1px solid #F0EEF4",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.2,
          minWidth: 0,
        }}
      >
        {icon && (
          <Box
            sx={{
              width: 32,
              height: 32,
              minWidth: 32,
              borderRadius: 1.5,
              backgroundColor: "#F7F5FC",
              color: "#5B3CC4",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {icon}
          </Box>
        )}
        <Typography
          sx={{
            fontSize: 13,
            color: "#625D6E",
          }}
        >
          {label}
        </Typography>
      </Box>
      {status ? (
        <Chip
          label={value}
          size="small"
          sx={{
            backgroundColor: "#E8F7EE",
            color: "#21864B",
            fontWeight: 700,
            fontSize: 11,
          }}
        />
      ) : (
        <Typography
          sx={{
            fontSize: 13,
            fontWeight: 700,
            color: "#292431",
            textAlign: "right",
          }}
        >
          {value}
        </Typography>
      )}
    </Box>
  );
}
function UsageBox({ icon, title, value, description }) {
  return (
    <Box
      sx={{
        p: 2,
        borderRadius: 2,
        backgroundColor: "#FAF9FC",
        border: "1px solid #F0EEF4",
        display: "flex",
        alignItems: "center",
        gap: 1.5,
      }}
    >
      <Box
        sx={{
          width: 44,
          height: 44,
          minWidth: 44,
          borderRadius: 2,
          backgroundColor: "#F0EBFF",
          color: "#5B3CC4",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </Box>
      <Box sx={{ minWidth: 0 }}>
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
            fontSize: 16,
            fontWeight: 800,
            color: "#292431",
            mt: 0.2,
          }}
        >
          {value}
        </Typography>
        <Typography
          sx={{
            fontSize: 11,
            color: "#8A8497",
            mt: 0.2,
          }}
        >
          {description}
        </Typography>
      </Box>
    </Box>
  );
}
