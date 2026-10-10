import {
  Box,
  Card,
  Chip,
  IconButton,
  Typography,
} from "@mui/material";

import {
  ArrowBack,
  NotificationsActive,
  Person,
  Store,
} from "@mui/icons-material";

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { API_URL } from "../../constants/api";

export default function NotificationDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [notification, setNotification] = useState(null);
  const [loading, setLoading] = useState(true);

  // ================= FETCH NOTIFICATION =================
  useEffect(() => {
    const fetchNotification = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/admin/notifications/${id}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch notification");
        }

        const data = await response.json();

        setNotification(data);
      } catch (error) {
        console.error("Notification details fetch error:", error);
        setNotification(null);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchNotification();
    }
  }, [id]);

  // ================= DATE =================
  const formatDate = (value) => {
    if (!value) return "-";

    return new Date(value).toLocaleDateString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // ================= STATUS =================
  const getStatusStyle = (isRead) => {
    if (isRead) {
      return {
        backgroundColor: "#E8F7EE",
        color: "#21864B",
        border: "1px solid #CDEED9",
      };
    }

    return {
      backgroundColor: "#FFF5DE",
      color: "#A66B00",
      border: "1px solid #F5DEAE",
    };
  };

  // ================= LOADING =================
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
          Loading notification details...
        </Typography>
      </Box>
    );
  }

  // ================= NOT FOUND =================
  if (!notification) {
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
            fontWeight: 800,
            color: "#191522",
          }}
        >
          Notification not found
        </Typography>

        <button
          onClick={() => navigate("/notifications")}
          style={{
            border: "1px solid #D8D0F5",
            backgroundColor: "#F0EBFF",
            color: "#5B3CC4",
            padding: "9px 18px",
            borderRadius: 8,
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Back to Notifications
        </button>
      </Box>
    );
  }

  const recipient =
    notification.user?.name ||
    notification.user?.email ||
    "User";

  const recipientType = notification.user
    ? "Individual"
    : "User";

  const statusLabel = notification.isRead ? "Read" : "Unread";

  return (
    <Box
      sx={{
        width: "100%",
        minWidth: 0,
      }}
    >
      {/* =====================================================
          PAGE HEADER
      ===================================================== */}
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
            <IconButton
              onClick={() => navigate("/notifications")}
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

            <Typography
              sx={{
                fontSize: { xs: 24, md: 30 },
                fontWeight: 800,
                color: "#191522",
                lineHeight: 1.2,
              }}
            >
              Notification Details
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
            View complete notification information
          </Typography>
        </Box>

        {/* Status */}
        <Chip
          label={statusLabel}
          sx={{
            ...getStatusStyle(notification.isRead),
            fontWeight: 700,
            borderRadius: 2,
            px: 0.8,
            height: 34,
          }}
        />
      </Box>

      {/* =====================================================
          NOTIFICATION SUMMARY
      ===================================================== */}
      <Card
        sx={{
          borderRadius: 3,
          border: "1px solid #ECEAF1",
          boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
          mb: 2.5,
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            p: { xs: 2.5, md: 3 },
            display: "flex",
            alignItems: { xs: "flex-start", sm: "center" },
            gap: 2,
            background:
              "linear-gradient(135deg, #FBFAFF 0%, #F7F3FF 100%)",
            borderBottom: "1px solid #ECEAF1",
          }}
        >
          <Box
            sx={{
              width: 56,
              height: 56,
              flexShrink: 0,
              borderRadius: 2.5,
              backgroundColor: "#EDE7FF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <NotificationsActive
              sx={{
                color: "#5B3CC4",
                fontSize: 28,
              }}
            />
          </Box>

          <Box sx={{ minWidth: 0 }}>
            <Typography
              sx={{
                fontSize: { xs: 20, md: 23 },
                fontWeight: 800,
                color: "#191522",
                lineHeight: 1.3,
              }}
            >
              {notification.title || "Notification"}
            </Typography>

            <Typography
              sx={{
                fontSize: 13,
                color: "#777180",
                mt: 0.5,
              }}
            >
              Notification ID:{" "}
              <Box
                component="span"
                sx={{
                  color: "#5B3CC4",
                  fontWeight: 700,
                }}
              >
                #{notification.id}
              </Box>
            </Typography>
          </Box>
        </Box>

        {/* Quick information */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(3, 1fr)",
            },
          }}
        >
          <QuickInfo
            label="Notification Type"
            value="General"
          />

          <QuickInfo
            label="Recipient"
            value={recipient}
          />

          <QuickInfo
            label="Date"
            value={formatDate(notification.createdAt)}
            last
          />
        </Box>
      </Card>

      {/* =====================================================
          INFORMATION CARDS
      ===================================================== */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "1fr 1fr",
          },
          gap: 2.5,
          mb: 2.5,
        }}
      >
        {/* Notification Information */}
        <Card
          sx={{
            p: { xs: 2.5, md: 3 },
            borderRadius: 3,
            border: "1px solid #ECEAF1",
            boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
          }}
        >
          <SectionHeader
            icon={<NotificationsActive />}
            title="Notification Information"
          />

          <InfoRow
            label="Notification ID"
            value={`#${notification.id}`}
          />

          <InfoRow
            label="Title"
            value={notification.title || "-"}
          />

          <InfoRow
            label="Type"
            value="General"
          />

          <InfoRow
            label="Date"
            value={formatDate(notification.createdAt)}
          />

          <InfoRow
            label="Status"
            value={
              <Chip
                label={statusLabel}
                size="small"
                sx={{
                  ...getStatusStyle(notification.isRead),
                  fontWeight: 700,
                  borderRadius: 1.5,
                }}
              />
            }
            last
          />
        </Card>

        {/* Recipient Information */}
        <Card
          sx={{
            p: { xs: 2.5, md: 3 },
            borderRadius: 3,
            border: "1px solid #ECEAF1",
            boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
          }}
        >
          <SectionHeader
            icon={<Person />}
            title="Recipient Information"
          />

          <InfoRow
            label="Recipient"
            value={recipient}
          />

          <InfoRow
            label="Recipient Type"
            value={recipientType}
          />

          <InfoRow
            label="User ID"
            value={notification.user?.id || "-"}
          />

          <InfoRow
            label="Email"
            value={notification.user?.email || "-"}
            last
          />
        </Card>
      </Box>

      {/* =====================================================
          NOTIFICATION MESSAGE
      ===================================================== */}
      <Card
        sx={{
          p: { xs: 2.5, md: 3 },
          borderRadius: 3,
          border: "1px solid #ECEAF1",
          boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
          mb: 2.5,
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
          Notification Message
        </Typography>

        <Box
          sx={{
            p: { xs: 2, md: 2.5 },
            borderRadius: 2.5,
            backgroundColor: "#FAF9FC",
            border: "1px solid #F0EEF4",
          }}
        >
          <Typography
            sx={{
              fontSize: 14,
              color: "#4E4958",
              lineHeight: 1.8,
            }}
          >
            {notification.message || "No message available."}
          </Typography>
        </Box>
      </Card>

      {/* =====================================================
          DELIVERY INFORMATION
      ===================================================== */}
      <Card
        sx={{
          p: { xs: 2.5, md: 3 },
          borderRadius: 3,
          border: "1px solid #ECEAF1",
          boxShadow: "0 3px 15px rgba(31,25,48,0.04)",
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
          Delivery Information
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(3, 1fr)",
            },
            gap: 2,
          }}
        >
          <InfoBox
            label="Delivery Status"
            value={statusLabel}
            status={notification.isRead}
          />

          <InfoBox
            label="Notification Type"
            value="General"
          />

          <InfoBox
            label="Sent Date"
            value={formatDate(notification.createdAt)}
          />
        </Box>
      </Card>
    </Box>
  );
}

/* =========================================================
   SECTION HEADER
========================================================= */

function SectionHeader({ icon, title }) {
  return (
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
          width: 36,
          height: 36,
          borderRadius: 1.8,
          backgroundColor: "#F0EBFF",
          color: "#5B3CC4",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {icon}
      </Box>

      <Typography
        sx={{
          fontSize: 16,
          fontWeight: 800,
          color: "#191522",
        }}
      >
        {title}
      </Typography>
    </Box>
  );
}

/* =========================================================
   INFO ROW
========================================================= */

function InfoRow({ label, value, last = false }) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 2,
        py: 1.45,
        borderBottom: last
          ? "none"
          : "1px solid #F0EEF4",
      }}
    >
      <Typography
        sx={{
          fontSize: 13,
          color: "#777180",
          flexShrink: 0,
        }}
      >
        {label}
      </Typography>

      <Typography
        component="div"
        sx={{
          fontSize: 13.5,
          fontWeight: 700,
          color: "#191522",
          textAlign: "right",
          maxWidth: "65%",
          wordBreak: "break-word",
        }}
      >
        {value}
      </Typography>
    </Box>
  );
}

/* =========================================================
   QUICK INFO
========================================================= */

function QuickInfo({ label, value, last = false }) {
  return (
    <Box
      sx={{
        p: 2,
        borderRight: {
          xs: "none",
          sm: last ? "none" : "1px solid #ECEAF1",
        },
        borderBottom: {
          xs: last ? "none" : "1px solid #ECEAF1",
          sm: "none",
        },
      }}
    >
      <Typography
        sx={{
          fontSize: 11,
          fontWeight: 700,
          color: "#8A8497",
          textTransform: "uppercase",
          letterSpacing: 0.4,
          mb: 0.6,
        }}
      >
        {label}
      </Typography>

      <Typography
        sx={{
          fontSize: 14,
          fontWeight: 700,
          color: "#292431",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {value}
      </Typography>
    </Box>
  );
}

/* =========================================================
   INFO BOX
========================================================= */

function InfoBox({ label, value, status }) {
  const getStatusStyle = (isRead) => {
    if (isRead) {
      return {
        backgroundColor: "#E8F7EE",
        color: "#21864B",
      };
    }

    return {
      backgroundColor: "#FFF5DE",
      color: "#A66B00",
    };
  };

  return (
    <Box
      sx={{
        p: 2,
        borderRadius: 2.5,
        backgroundColor: "#FAF9FC",
        border: "1px solid #F0EEF4",
        minHeight: 82,
      }}
    >
      <Typography
        sx={{
          fontSize: 11,
          fontWeight: 700,
          color: "#8A8497",
          textTransform: "uppercase",
          letterSpacing: 0.4,
          mb: 0.8,
        }}
      >
        {label}
      </Typography>

      {typeof status === "boolean" ? (
        <Chip
          label={value}
          size="small"
          sx={{
            ...getStatusStyle(status),
            fontSize: 11,
            fontWeight: 700,
            borderRadius: 1.5,
          }}
        />
      ) : (
        <Typography
          sx={{
            fontSize: 14,
            fontWeight: 700,
            color: "#191522",
          }}
        >
          {value}
        </Typography>
      )}
    </Box>
  );
}