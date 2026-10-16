import {
  Box,
  Card,
  Chip,
  Button,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import {
  Search,
  Visibility,
  NotificationsActive,
  MarkEmailRead,
  MarkEmailUnread,
} from "@mui/icons-material";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../constants/api";
export default function Notifications() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [notifications, setNotifications] = useState([]);
  const [page, setPage] = useState(1);
  const notificationsPerPage = 10;
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const adminString = localStorage.getItem("admin");
        const adminId = adminString ? Number(JSON.parse(adminString).id) : 0;
        const response = await fetch(
          `${API_URL}/api/admin/notifications?adminId=${adminId}`,
        );
        if (!response.ok) {
          throw new Error("Failed to fetch notifications");
        }
        const data = await response.json();
        setNotifications(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Notifications fetch error:", error);
        setNotifications([]);
      } finally {
        setLoading(false);
      }
    };
    fetchNotifications();
  }, []);
  const filteredNotifications = notifications.filter((notification) => {
    const searchText = search.toLowerCase();
    const notificationId = String(notification.id || "");
    const title = notification.title || "";
    const message = notification.message || "";
    const recipient =
      notification.user?.name || notification.user?.email || "User";
    const matchesSearch =
      notificationId.toLowerCase().includes(searchText) ||
      title.toLowerCase().includes(searchText) ||
      message.toLowerCase().includes(searchText) ||
      recipient.toLowerCase().includes(searchText);
    const notificationStatus = notification.isRead ? "READ" : "UNREAD";
    const matchesStatus = status === "ALL" || notificationStatus === status;
    return matchesSearch && matchesStatus;
  });
  const totalPages = Math.ceil(
    filteredNotifications.length / notificationsPerPage,
  );
  const startIndex = (page - 1) * notificationsPerPage;
  const paginatedNotifications = filteredNotifications.slice(
    startIndex,
    startIndex + notificationsPerPage,
  );
  const goToPage = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setPage(newPage);
  };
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
  const formatDate = (value) => {
    if (!value) return "-";
    return new Date(value).toLocaleDateString("en-IN", {
      timeZone: "Asia/Kolkata",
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
          alignItems: { xs: "flex-start", md: "center" },
          justifyContent: "space-between",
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
              lineHeight: 1.2,
            }}
          >
            Notifications
          </Typography>
          <Typography
            sx={{
              fontSize: 13,
              color: "#8A8497",
              mt: 0.7,
            }}
          >
            View all system notifications
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            px: 1.8,
            py: 1.1,
            borderRadius: 2,
            backgroundColor: "#F0EBFF",
            color: "#5B3CC4",
            border: "1px solid #E4DDF8",
            minHeight: 42,
          }}
        >
          <NotificationsActive sx={{ fontSize: 19 }} />
          <Typography
            sx={{
              fontSize: 13,
              fontWeight: 700,
              whiteSpace: "nowrap",
            }}
          >
            {notifications.length} Notifications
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
            title: "Total Notifications",
            value: notifications.length,
          },
          {
            title: "Read",
            value: notifications.filter((item) => item.isRead === true).length,
          },
          {
            title: "Unread",
            value: notifications.filter((item) => item.isRead !== true).length,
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
              {item.title === "Total Notifications" && (
                <NotificationsActive sx={{ fontSize: 27 }} />
              )}
              {item.title === "Read" && <MarkEmailRead sx={{ fontSize: 27 }} />}
              {item.title === "Unread" && (
                <MarkEmailUnread sx={{ fontSize: 27 }} />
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
            gap: 1.5,
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <TextField
            placeholder="Search notification, recipient or message..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            size="small"
            sx={{
              flex: 1,
              minWidth: { xs: "100%", sm: 300 },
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
            <option value="READ">Read</option>
            <option value="UNREAD">Unread</option>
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
        <Box sx={{ overflowX: "auto" }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns:
                "70px 135px minmax(190px, 1.2fr) minmax(240px, 1.8fr) minmax(180px, 1fr) 130px 110px 70px",
              minWidth: 1120,
              px: 2.5,
              py: 1.8,
              backgroundColor: "#FAF9FC",
              borderBottom: "1px solid #ECEAF1",
            }}
          >
            {[
              "S.No.",
              "Notification ID",
              "Title",
              "Message",
              "Recipient",
              "Date",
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
                  whiteSpace: "nowrap",
                }}
              >
                {heading}
              </Typography>
            ))}
          </Box>
          {loading ? (
            <Box
              sx={{
                py: 8,
                textAlign: "center",
              }}
            >
              <Typography
                sx={{
                  fontSize: 15,
                  fontWeight: 600,
                  color: "#777180",
                }}
              >
                Loading notifications...
              </Typography>
            </Box>
          ) : filteredNotifications.length === 0 ? (
            <Box
              sx={{
                py: 8,
                textAlign: "center",
              }}
            >
              <NotificationsActive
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
                No notifications found
              </Typography>
            </Box>
          ) : (
            paginatedNotifications.map((notification, index) => {
              const recipient =
                notification.user?.name || notification.user?.email || "User";
              return (
                <Box
                  key={notification.id}
                  sx={{
                    display: "grid",
                    gridTemplateColumns:
                      "70px 135px minmax(190px, 1.2fr) minmax(240px, 1.8fr) minmax(180px, 1fr) 130px 110px 70px",
                    minWidth: 1120,
                    px: 2.5,
                    py: 2,
                    alignItems: "center",
                    borderBottom: "1px solid #F0EEF4",
                    transition: "background-color 0.15s ease",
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
                    {(page - 1) * notificationsPerPage + index + 1}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 12,
                      fontWeight: 800,
                      color: "#5B3CC4",
                      whiteSpace: "nowrap",
                    }}
                  >
                    #{notification.id}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#292431",
                      pr: 2,
                    }}
                  >
                    {notification.title || "-"}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 12,
                      color: "#625D6E",
                      pr: 2,
                      maxWidth: 260,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {notification.message || "-"}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 13,
                      color: "#625D6E",
                    }}
                  >
                    {recipient}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 12,
                      color: "#625D6E",
                    }}
                  >
                    {formatDate(notification.createdAt)}
                  </Typography>
                  <Chip
                    label={notification.isRead ? "Read" : "Unread"}
                    size="small"
                    sx={{
                      width: "fit-content",
                      fontSize: 11,
                      fontWeight: 700,
                      borderRadius: 1.5,
                      ...getStatusStyle(notification.isRead),
                    }}
                  />
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<Visibility sx={{ fontSize: 18 }} />}
                      onClick={() =>
                        navigate(`/notifications/${notification.id}`)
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
              );
            })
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
            {Math.min(
              startIndex + notificationsPerPage,
              filteredNotifications.length,
            )}{" "}
            of {filteredNotifications.length} notifications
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
