import {
  Box,
  Button,
  Card,
  Chip,
  Divider,
  Grid,
  Typography,
  IconButton,
} from "@mui/material";
import {
  ArrowBack,
  CheckCircle,
  Cancel,
  Store,
  Person,
  Phone,
  Email,
  LocationOn,
  Description,
} from "@mui/icons-material";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { API_URL } from "../../constants/api";
export default function SalonDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [salon, setSalon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    fetchSalon();
  }, [id]);
  const fetchSalon = async () => {
    try {
      setLoading(true);
      setError("");
      const token = localStorage.getItem("adminToken");
      const response = await fetch(`${API_URL}/api/admin/salons/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!response.ok) {
        throw new Error("Failed to fetch salon");
      }
      const data = await response.json();
      setSalon(data);
    } catch (error) {
      console.error("Fetch Salon Error:", error);
      setError("Unable to load salon details");
    } finally {
      setLoading(false);
    }
  };
  const handleApprove = async () => {
    try {
      const token = localStorage.getItem("adminToken");
      const response = await fetch(
        `${API_URL}/api/admin/salons/${id}/approve`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.message || "Failed to approve salon");
      }
      setSalon(data.salon);
      alert("Salon approved successfully");
    } catch (error) {
      console.error("Approve Salon Error:", error);
      alert("Failed to approve salon");
    }
  };
  const handleReject = async () => {
    const rejectionReason = window.prompt("Enter rejection reason:");
    if (!rejectionReason || !rejectionReason.trim()) {
      return;
    }
    try {
      const response = await fetch(`${API_URL}/api/admin/salons/${id}/reject`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
        },
        body: JSON.stringify({
          rejectionReason: rejectionReason.trim(),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.message || "Failed to reject salon");
      }
      setSalon(data.salon);
      alert("Salon rejected successfully");
    } catch (error) {
      console.error("Reject Salon Error:", error);
      alert("Failed to reject salon");
    }
  };
  if (loading) {
    return (
      <Box
        sx={{
          width: "100%",
          minHeight: 300,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Typography>Loading salon details...</Typography>
      </Box>
    );
  }
  if (error || !salon) {
    return (
      <Box sx={{ width: "100%" }}>
        <Typography color="error">{error || "Salon not found"}</Typography>
      </Box>
    );
  }
  const ownerName =
    salon.partner?.name || salon.ownerName || salon.owner?.name || "N/A";
  const mobile = salon.partner?.mobile || salon.owner?.mobile || "N/A";
  const email = salon.partner?.email || salon.owner?.email || "N/A";
  const location = [salon.address, salon.city, salon.state, salon.pincode]
    .filter(Boolean)
    .join(", ");
  const status =
    salon.status === "APPROVED"
      ? "Approved"
      : salon.status === "REJECTED"
        ? "Rejected"
        : "Pending";
  return (
    <Box sx={{ width: "100%", minWidth: 0 }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 2,
          mb: 3,
        }}
      >
        <IconButton
          onClick={() => navigate("/salons")}
          sx={{
            width: 44,
            height: 44,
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
            Salon Details
          </Typography>
          <Typography
            sx={{
              fontSize: 13,
              color: "#8A8497",
              mt: 0.3,
            }}
          >
            Review salon information and KYC verification
          </Typography>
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
            p: 3,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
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
                width: 64,
                height: 64,
                borderRadius: 2,
                backgroundColor: "#F0EBFF",
                color: "#5B3CC4",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              {salon.image ? (
                <img
                  src={
                    salon.image.startsWith("http")
                      ? salon.image
                      : `${API_URL}${salon.image}`
                  }
                  alt={salon.name || "Salon"}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              ) : (
                <Store sx={{ fontSize: 32 }} />
              )}
            </Box>
            <Box>
              <Typography
                sx={{
                  fontSize: 20,
                  fontWeight: 800,
                  color: "#191522",
                }}
              >
                {salon.name || "N/A"}
              </Typography>
              <Typography
                sx={{
                  fontSize: 12,
                  color: "#8A8497",
                  mt: 0.4,
                }}
              >
                Salon ID: #{String(salon.id).padStart(4, "0")}
              </Typography>
            </Box>
          </Box>
          <Chip
            label={status}
            sx={{
              fontWeight: 700,
              backgroundColor:
                salon.status === "APPROVED"
                  ? "#E8F7EE"
                  : salon.status === "PENDING"
                    ? "#FFF5DE"
                    : "#FDECEC",
              color:
                salon.status === "APPROVED"
                  ? "#21864B"
                  : salon.status === "PENDING"
                    ? "#A66B00"
                    : "#C43D3D",
            }}
          />
        </Box>
      </Card>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(3, minmax(0, 1fr))",
          },
          gap: 2,
          width: "100%",
        }}
      >
        <Grid item xs={12} md={7}>
          <Card
            sx={{
              borderRadius: 3,
              border: "1px solid #ECEAF1",
              boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
              height: "100%",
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
                Salon Information
              </Typography>
              <Divider sx={{ mb: 2.5 }} />
              <InfoRow icon={<Person />} label="Owner Name" value={ownerName} />
              <InfoRow icon={<Phone />} label="Mobile" value={mobile} />
              <InfoRow icon={<Email />} label="Email" value={email} />
              <InfoRow
                icon={<LocationOn />}
                label="Location"
                value={location || "N/A"}
              />
              <InfoRow
                icon={<Store />}
                label="Salon Type"
                value={salon.category || "N/A"}
              />
            </Box>
          </Card>
        </Grid>
        <Grid item xs={12} md={5}>
          <Card
            sx={{
              borderRadius: 3,
              border: "1px solid #ECEAF1",
              boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
              height: "100%",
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
                KYC Verification
              </Typography>
              <Divider sx={{ mb: 2.5 }} />
              <KycRow
                label="Aadhaar"
                status={salon.aadhaarNumber ? "Submitted" : "Pending"}
              />
              <KycRow
                label="PAN"
                status={salon.panNumber ? "Submitted" : "Pending"}
              />
              <KycRow
                label="Aadhaar Document"
                status={salon.aadhaarDocument ? "Submitted" : "Pending"}
              />
              <KycRow
                label="PAN Document"
                status={salon.panDocument ? "Submitted" : "Pending"}
              />
            </Box>
          </Card>
        </Grid>
        <Grid item xs={12}>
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
                Documents
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 1.5,
                }}
              >
                {[
                  {
                    name: "Aadhaar Document",
                    value: salon.aadhaarDocument,
                  },
                  {
                    name: "PAN Document",
                    value: salon.panDocument,
                  },
                ].map((document) => (
                  <Box
                    key={document}
                    sx={{
                      p: 2,
                      border: "1px solid #ECEAF1",
                      borderRadius: 2,
                      display: "flex",
                      alignItems: "center",
                      gap: 1.5,
                    }}
                  >
                    <Description
                      sx={{
                        color: "#5B3CC4",
                      }}
                    />
                    <Box>
                      <Typography
                        sx={{
                          fontSize: 13,
                          fontWeight: 700,
                          color: "#292431",
                        }}
                      >
                        {document.name}
                      </Typography>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                          mt: 0.5,
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: 11,
                            color: "#8A8497",
                          }}
                        >
                          {document.value
                            ? "Document submitted"
                            : "Document not submitted"}
                        </Typography>
                        {document.value && (
                          <Button
                            size="small"
                            variant="text"
                            onClick={async () => {
                              try {
                                const token =
                                  localStorage.getItem("adminToken");
                                const documentType = document.name.startsWith(
                                  "Aadhaar",
                                )
                                  ? "aadhaar"
                                  : "pan";
                                const response = await fetch(
                                  `${API_URL}/api/admin/salons/${id}/kyc/${documentType}`,
                                  {
                                    headers: {
                                      Authorization: `Bearer ${token}`,
                                    },
                                  },
                                );
                                if (!response.ok) {
                                  throw new Error(
                                    "Document could not be opened",
                                  );
                                }
                                const data = await response.json();
                                if (data.url) {
                                  window.open(
                                    data.url,
                                    "_blank",
                                    "noopener,noreferrer",
                                  );
                                } else {
                                  throw new Error("Document URL not found");
                                }
                              } catch (error) {
                                console.error(
                                  "Open KYC document error:",
                                  error,
                                );
                                alert("The document could not be opened..");
                              }
                            }}
                            sx={{
                              minWidth: "auto",
                              padding: 0,
                              fontSize: 11,
                              fontWeight: 700,
                              textTransform: "none",
                              color: "#5B3CC4",
                            }}
                          >
                            View
                          </Button>
                        )}
                      </Box>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          </Card>
        </Grid>
      </Box>
      {salon.status === "REJECTED" && salon.rejectionReason && (
        <Card
          sx={{
            gridColumn: "1 / -1",
            borderRadius: 3,
            mt: 2,
            border: "1px solid #F1D0D0",
            boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
            backgroundColor: "#FFF9F9",
          }}
        >
          <Box sx={{ p: 2.8 }}>
            <Typography
              sx={{
                fontSize: 17,
                fontWeight: 750,
                color: "#C43D3D",
                mb: 1.5,
              }}
            >
              Rejection Reason
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Typography
              sx={{
                fontSize: 13,
                color: "#625D6E",
                lineHeight: 1.6,
              }}
            >
              {salon.rejectionReason}
            </Typography>
          </Box>
        </Card>
      )}
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          gap: 1.5,
          flexWrap: "wrap",
          mt: 2,
        }}
      >
        {salon.status === "PENDING" && (
          <>
            <Button
              variant="outlined"
              startIcon={<Cancel />}
              onClick={handleReject}
              sx={{
                color: "#C43D3D",
                borderColor: "#E7B8B8",
                textTransform: "none",
                fontWeight: 700,
                backgroundColor: "transparent",
                "&:hover": {
                  backgroundColor: "#FFF5F5",
                  borderColor: "#D99A9A",
                },
              }}
            >
              Reject
            </Button>
            <Button
              variant="contained"
              startIcon={<CheckCircle />}
              onClick={handleApprove}
              sx={{
                backgroundColor: "#5B3CC4",
                textTransform: "none",
                fontWeight: 700,
                boxShadow: "0 3px 10px rgba(91,60,196,0.18)",
                "&:hover": {
                  backgroundColor: "#4A2FA8",
                },
              }}
            >
              Approve Salon
            </Button>
          </>
        )}
      </Box>
    </Box>
  );
}
function InfoRow({ icon, label, value }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        mb: 2.2,
      }}
    >
      <Box
        sx={{
          width: 36,
          height: 36,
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
      <Box>
        <Typography
          sx={{
            fontSize: 11,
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
            mt: 0.2,
          }}
        >
          {value}
        </Typography>
      </Box>
    </Box>
  );
}
function KycRow({ label, status }) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        py: 1.5,
        borderBottom: "1px solid #F0EEF4",
      }}
    >
      <Typography
        sx={{
          fontSize: 13,
          color: "#625D6E",
        }}
      >
        {label}
      </Typography>
      <Chip
        label={status}
        size="small"
        sx={{
          fontSize: 11,
          fontWeight: 700,
          backgroundColor: status === "Submitted" ? "#E8F7EE" : "#FFF5DE",
          color: status === "Submitted" ? "#21864B" : "#A66B00",
        }}
      />
    </Box>
  );
}
