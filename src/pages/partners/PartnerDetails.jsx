import {
  Box,
  Card,
  Typography,
  Button,
  Chip,
} from "@mui/material";

import {
  ArrowBack,
  Person,
  Phone,
  Email,
  Store,
} from "@mui/icons-material";

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { API_URL } from "../../constants/api";

export default function PartnerDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [partner, setPartner] = useState(null);
  const [loading, setLoading] = useState(true);

  // =====================================================
  // FETCH PARTNER DETAILS
  // =====================================================

  useEffect(() => {
    const fetchPartner = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `${API_URL}/api/admin/partners/${id}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch partner details");
        }

        const data = await response.json();

        setPartner(data);
      } catch (error) {
        console.error("Partner details fetch error:", error);
        setPartner(null);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchPartner();
    }
  }, [id]);

  // =====================================================
// SUSPEND PARTNER
// =====================================================

const handleSuspendPartner = async () => {
  if (!partner) return;

  const isSuspended = partner.status === "SUSPENDED";

  const confirmed = window.confirm(
    isSuspended
      ? "Are you sure you want to revert this partner's suspension?"
      : "Are you sure you want to suspend this partner?"
  );

  if (!confirmed) return;

  const newStatus = isSuspended ? "ACTIVE" : "SUSPENDED";

  try {
    const response = await fetch(
  `${API_URL}/api/admin/partners/${partner.id}/status`,
  {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      status: newStatus,
    }),
  }
);

console.log("STATUS UPDATE RESPONSE:", response.status);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update partner status");
    }

    setPartner((prev) => ({
      ...prev,
      status: newStatus,
    }));

    alert(
      isSuspended
        ? "Partner suspension reverted successfully"
        : "Partner suspended successfully"
    );
  } catch (error) {
    console.error("Update Partner Status Error:", error);
    alert(error.message || "Failed to update partner status");
  }
};

  // =====================================================
  // DATE FORMAT
  // =====================================================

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

  // =====================================================
  // STATUS
  // =====================================================

  const getStatusStyle = (status) => {
    switch (status) {
      case "APPROVED":
        return {
          backgroundColor: "#E8F7EE",
          color: "#21864B",
        };

      case "REJECTED":
        return {
          backgroundColor: "#FDECEC",
          color: "#C62828",
        };

      case "PENDING":
        return {
          backgroundColor: "#FFF5DC",
          color: "#A66A00",
        };

      default:
        return {
          backgroundColor: "#F0EEF4",
          color: "#625D6E",
        };
    }
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <Box
        sx={{
          width: "100%",
          minHeight: 300,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Typography
          sx={{
            fontSize: 14,
            color: "#8A8497",
          }}
        >
          Loading partner details...
        </Typography>
      </Box>
    );
  }

  // =====================================================
  // NOT FOUND
  // =====================================================

  if (!partner) {
    return (
      <Box sx={{ width: "100%" }}>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate("/partners")}
          sx={{
            color: "#5B3CC4",
            textTransform: "none",
            fontWeight: 700,
            mb: 2,
          }}
        >
          Back to Partners
        </Button>

        <Card
          sx={{
            p: 4,
            borderRadius: 3,
            border: "1px solid #ECEAF1",
            textAlign: "center",
          }}
        >
          <Typography
            sx={{
              fontSize: 15,
              color: "#8A8497",
            }}
          >
            Partner not found
          </Typography>
        </Card>
      </Box>
    );
  }

  // =====================================================
  // UI
  // =====================================================

  return (
    <Box sx={{ width: "100%", minWidth: 0 }}>

{/* HEADER */}

<Box
  sx={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 2,
    mb: 3,
  }}
>
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      gap: 2,
    }}
  >
    <Button
      onClick={() => navigate(-1)}
      sx={{
        minWidth: 48,
        width: 48,
        height: 48,
        borderRadius: "50%",
        color: "#5B3CC4",
        backgroundColor: "#FFFFFF",
        border: "1px solid #E8E3F5",
        boxShadow: "0 2px 6px rgba(91, 60, 196, 0.08)",
        p: 0,
        "&:hover": {
          backgroundColor: "#F3F0FF",
        },
      }}
    >
      <ArrowBack />
    </Button>

    <Box>
      <Typography
        sx={{
          fontSize: "32px",
          fontWeight: 800,
          color: "#101828",
          lineHeight: 1.2,
        }}
      >
        Partner Details
      </Typography>

      <Typography
        sx={{
          mt: 0.5,
          fontSize: "14px",
          color: "#8A7FA8",
        }}
      >
        View partner information and associated salons
      </Typography>
    </Box>
  </Box>

  <Button
  variant="outlined"
  onClick={handleSuspendPartner}
  sx={{
    height: 40,
    borderColor:
      partner.status === "SUSPENDED" ? "#21864B" : "#D64545",
    color:
      partner.status === "SUSPENDED" ? "#21864B" : "#D64545",
    textTransform: "none",
    fontWeight: 700,
    borderRadius: 2,
    px: 2.2,
    "&:hover": {
      borderColor:
        partner.status === "SUSPENDED" ? "#176B3B" : "#B83232",
      backgroundColor:
        partner.status === "SUSPENDED" ? "#F1FFF6" : "#FFF5F5",
    },
  }}
>
  {partner.status === "SUSPENDED"
    ? "Revert Suspension"
    : "Suspend Partner"}
</Button>
</Box>

      {/* PARTNER INFORMATION */}

      <Card
        sx={{
          p: 3,
          borderRadius: 3,
          border: "1px solid #ECEAF1",
          boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
          mb: 2.5,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            mb: 3,
          }}
        >
          <Box
            sx={{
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
            <Person />
          </Box>

          <Box>
            <Typography
              sx={{
                fontSize: 18,
                fontWeight: 800,
                color: "#191522",
              }}
            >
              {partner.name || "-"}
            </Typography>

            <Typography
              sx={{
                fontSize: 12,
                color: "#8A8497",
                mt: 0.3,
              }}
            >
              Partner ID: #{partner.id}
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              lg: "repeat(4, 1fr)",
            },
            gap: 2,
          }}
        >
          {/* MOBILE */}

          <Box
            sx={{
              p: 2,
              borderRadius: 2,
              backgroundColor: "#FAF9FC",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                mb: 0.8,
              }}
            >
              <Phone
                sx={{
                  fontSize: 17,
                  color: "#5B3CC4",
                }}
              />

              <Typography
                sx={{
                  fontSize: 11,
                  color: "#8A8497",
                  fontWeight: 700,
                }}
              >
                MOBILE
              </Typography>
            </Box>

            <Typography
              sx={{
                fontSize: 13,
                fontWeight: 700,
                color: "#191522",
              }}
            >
              {partner.mobile || "-"}
            </Typography>
          </Box>

          {/* EMAIL */}

          <Box
            sx={{
              p: 2,
              borderRadius: 2,
              backgroundColor: "#FAF9FC",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                mb: 0.8,
              }}
            >
              <Email
                sx={{
                  fontSize: 17,
                  color: "#5B3CC4",
                }}
              />

              <Typography
                sx={{
                  fontSize: 11,
                  color: "#8A8497",
                  fontWeight: 700,
                }}
              >
                EMAIL
              </Typography>
            </Box>

            <Typography
              sx={{
                fontSize: 13,
                fontWeight: 700,
                color: "#191522",
                wordBreak: "break-word",
              }}
            >
              {partner.email || "-"}
            </Typography>
          </Box>

          {/* REGISTERED */}

          <Box
            sx={{
              p: 2,
              borderRadius: 2,
              backgroundColor: "#FAF9FC",
            }}
          >
            <Typography
              sx={{
                fontSize: 11,
                color: "#8A8497",
                fontWeight: 700,
                mb: 0.8,
              }}
            >
              REGISTERED DATE
            </Typography>

            <Typography
              sx={{
                fontSize: 13,
                fontWeight: 700,
                color: "#191522",
              }}
            >
              {formatDate(partner.createdAt)}
            </Typography>
          </Box>

          {/* TOTAL SALONS */}

          <Box
            sx={{
              p: 2,
              borderRadius: 2,
              backgroundColor: "#FAF9FC",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                mb: 0.8,
              }}
            >
              <Store
                sx={{
                  fontSize: 17,
                  color: "#5B3CC4",
                }}
              />

              <Typography
                sx={{
                  fontSize: 11,
                  color: "#8A8497",
                  fontWeight: 700,
                }}
              >
                TOTAL SALONS
              </Typography>
            </Box>

            <Typography
              sx={{
                fontSize: 20,
                fontWeight: 800,
                color: "#191522",
              }}
            >
              {partner.totalSalons ?? 0}
            </Typography>
          </Box>
        </Box>
      </Card>

      {/* ASSOCIATED SALONS */}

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
            p: 2.5,
            borderBottom: "1px solid #ECEAF1",
          }}
        >
          <Typography
            sx={{
              fontSize: 17,
              fontWeight: 750,
              color: "#191522",
            }}
          >
            Associated Salons
          </Typography>

          <Typography
            sx={{
              fontSize: 12,
              color: "#8A8497",
              mt: 0.5,
            }}
          >
            Salons registered under this partner
          </Typography>
        </Box>

        {partner.salons?.length > 0 ? (
          <Box sx={{ overflowX: "auto" }}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns:
  "80px minmax(180px, 1.5fr) 160px minmax(280px, 2fr) 130px 110px",
                minWidth: 900,
                px: 2,
                py: 1.6,
                backgroundColor: "#FAF9FC",
                borderBottom: "1px solid #ECEAF1",
              }}
            >
              <Typography sx={headerStyle}>
                ID
              </Typography>

              <Typography sx={headerStyle}>
                Salon
              </Typography>

              <Typography sx={headerStyle}>
                Category
              </Typography>

              <Typography sx={headerStyle}>
                Location
              </Typography>

              <Typography sx={headerStyle}>
                Status
              </Typography>

              <Typography sx={headerStyle}>
                Live
              </Typography>
            </Box>

            {partner.salons.map((salon) => (
              <Box
                key={salon.id}
                sx={{
                  display: "grid",
                  gridTemplateColumns:
  "80px minmax(180px, 1.5fr) 160px minmax(280px, 2fr) 130px 110px",
                  minWidth: 900,
                  px: 2,
                  py: 1.8,
                  alignItems: "center",
                  borderBottom: "1px solid #F0EEF4",

                  "&:last-child": {
                    borderBottom: "none",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: "#5B3CC4",
                  }}
                >
                  #{salon.id}
                </Typography>

                <Typography
                  sx={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#191522",
                  }}
                >
                  {salon.name || "-"}
                </Typography>

                <Typography
                  sx={{
                    fontSize: 12.5,
                    color: "#625D6E",
                  }}
                >
                  {salon.category || "-"}
                </Typography>

                <Typography
  sx={{
    fontSize: 12.5,
    color: "#625D6E",
    lineHeight: 1.5,
    pr: 1,
  }}
>
  {[
    salon.address,
    salon.city,
    salon.state,
    salon.pincode,
  ]
    .filter(Boolean)
    .join(", ") || "-"}
</Typography>

                <Box>
                  <Chip
                    label={salon.status || "UNKNOWN"}
                    size="small"
                    sx={{
                      height: 26,
                      fontSize: 11,
                      fontWeight: 700,
                      ...getStatusStyle(salon.status),
                    }}
                  />
                </Box>

                <Typography
                  sx={{
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: salon.isLive
                      ? "#21864B"
                      : "#8A8497",
                  }}
                >
                  {salon.isLive ? "Live" : "Offline"}
                </Typography>
              </Box>
            ))}
          </Box>
        ) : (
          <Box
            sx={{
              py: 5,
              textAlign: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: 13,
                color: "#8A8497",
              }}
            >
              No salons associated with this partner
            </Typography>
          </Box>
        )}
      </Card>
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