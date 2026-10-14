import {
  Avatar,
  Box,
  Divider,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Badge,
  Popover,
  CircularProgress,
} from "@mui/material";
import {
  CurrencyExchange,
  BarChart,
  CalendarMonth,
  Category,
  Dashboard,
  Logout,
  Menu,
  Notifications,
  Payments,
  People,
  Person,
  RateReview,
  Store,
  Circle,
} from "@mui/icons-material";
import { useEffect, useState } from "react";
import { listenForAdminForegroundNotifications } from "../services/notifications";
import { useLocation, useNavigate } from "react-router-dom";
import { API_URL } from "../constants/api";
const menuItems = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: <Dashboard />,
  },
  {
    label: "Customers",
    path: "/customers",
    icon: <People />,
  },
  {
    label: "Partners",
    path: "/partners",
    icon: <Person />,
  },
  {
    label: "Salons",
    path: "/salons",
    icon: <Store />,
  },
  {
    label: "Bookings",
    path: "/bookings",
    icon: <CalendarMonth />,
  },
  {
    label: "Services / Categories",
    path: "/services",
    icon: <Category />,
  },
  {
    label: "Payments",
    path: "/payments",
    icon: <Payments />,
  },
  {
    label: "Refunds",
    path: "/refunds",
    icon: <CurrencyExchange />,
  },
  {
    label: "Reviews / Complaints",
    path: "/reviews",
    icon: <RateReview />,
  },
  {
    label: "Notifications",
    path: "/notifications",
    icon: <Notifications />,
  },
  {
    label: "Reports / Analytics",
    path: "/reports",
    icon: <BarChart />,
  },
];
const SIDEBAR_WIDTH = 260;
export default function AdminLayout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [notificationAnchor, setNotificationAnchor] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [notificationsLoading, setNotificationsLoading] = useState(false);
  const adminString = localStorage.getItem("admin");
  const adminId = adminString ? Number(JSON.parse(adminString).id) : 0;
  const unreadCount = notifications.filter(
    (notification) => !notification.isRead,
  ).length;
  const notificationPopupOpen = Boolean(notificationAnchor);
  const loadNotifications = async () => {
    if (!adminId) return;
    setNotificationsLoading(true);
    try {
      const response = await fetch(
        `${API_URL}/api/admin/notifications?adminId=${adminId}`,
      );
      if (!response.ok) {
        throw new Error("Failed to fetch notifications");
      }
      const data = await response.json();
      setNotifications(
        Array.isArray(data)
          ? data.filter((notification) => {
              const title = (notification.title || "").toLowerCase();
              return (
                title.includes("new partner registration") ||
                title.includes("partner verification resubmitted")
              );
            })
          : [],
      );
    } catch (error) {
      console.error("Load notifications error:", error);
    } finally {
      setNotificationsLoading(false);
    }
  };
  const handleNotificationClick = async (notification) => {
    try {
      if (!notification.isRead) {
        const response = await fetch(
          `${API_URL}/api/admin/notifications/${notification.id}/status`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ isRead: true }),
          },
        );
        if (!response.ok) {
          throw new Error("Failed to mark notification as read");
        }
        setNotifications((previous) =>
          previous.map((item) =>
            item.id === notification.id ? { ...item, isRead: true } : item,
          ),
        );
      }
    } catch (error) {
      console.error("Read notification error:", error);
    }
    setNotificationAnchor(null);
    const title = (notification.title || "").toLowerCase();
    if (
      title.includes("new partner registration") ||
      title.includes("partner verification resubmitted")
    ) {
      navigate("/salons");
    } else {
      navigate("/notifications");
    }
  };
  useEffect(() => {
    loadNotifications();
  }, []);
  useEffect(() => {
    let mounted = true;
    let unsubscribe;
    listenForAdminForegroundNotifications((title, body) => {
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification(title, {
          body,
          icon: "/favicon.ico",
        });
      }
    })
      .then((cleanup) => {
        if (mounted) {
          unsubscribe = cleanup;
        } else {
          cleanup();
        }
      })
      .catch((error) => {
        console.error("Admin foreground notification error:", error);
      });
    return () => {
      mounted = false;
      unsubscribe?.();
    };
  }, []);
  const handleNavigate = (path) => {
    navigate(path);
    setMobileMenu(false);
  };
  const SidebarContent = () => (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#FFFFFF",
      }}
    >
      <Box
        sx={{
          height: 82,
          px: 2.5,
          display: "flex",
          alignItems: "center",
          flexShrink: 0,
        }}
      >
        <Box
          sx={{
            width: 42,
            height: 42,
            borderRadius: 2.2,
            background: "linear-gradient(135deg, #6C3EF4, #8B5CF6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mr: 1.5,
          }}
        >
          <Store sx={{ color: "#fff", fontSize: 22 }} />
        </Box>
        <Box>
          <Typography
            sx={{
              fontSize: 18,
              fontWeight: 800,
              color: "#191522",
              lineHeight: 1.1,
            }}
          >
            Salon Admin
          </Typography>
          <Typography
            sx={{
              fontSize: 11,
              color: "#8A8497",
              mt: 0.5,
            }}
          >
            Management Panel
          </Typography>
        </Box>
      </Box>
      <Divider />
      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          overflowX: "hidden",
          px: 1.5,
          py: 2,
        }}
      >
        <Typography
          sx={{
            fontSize: 10,
            fontWeight: 800,
            letterSpacing: 1,
            color: "#9B95A8",
            px: 1.2,
            mb: 1,
          }}
        >
          MAIN MENU
        </Typography>
        <List disablePadding>
          {menuItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <ListItemButton
                key={item.path}
                onClick={() => handleNavigate(item.path)}
                sx={{
                  minHeight: 46,
                  borderRadius: 2,
                  mb: 0.5,
                  px: 1.2,
                  color: active ? "#5B3CC4" : "#625D6E",
                  backgroundColor: active ? "#F0EBFF" : "transparent",
                  "&:hover": {
                    backgroundColor: active ? "#F0EBFF" : "#F7F5FB",
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 38,
                    color: "inherit",
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontSize: 13.5,
                    fontWeight: active ? 700 : 500,
                  }}
                />
              </ListItemButton>
            );
          })}
        </List>
      </Box>
      <Divider />
      <Box
        sx={{
          p: 1.5,
          display: "flex",
          alignItems: "center",
          gap: 1.2,
          flexShrink: 0,
        }}
      >
        <Avatar
          sx={{
            width: 38,
            height: 38,
            backgroundColor: "#EDE7FF",
            color: "#5B3CC4",
            fontSize: 15,
            fontWeight: 700,
          }}
        >
          A
        </Avatar>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography
            sx={{
              fontSize: 13,
              fontWeight: 700,
              color: "#282331",
            }}
          >
            Administrator
          </Typography>
          <Typography
            sx={{
              fontSize: 11,
              color: "#8A8497",
            }}
          >
            Super Admin
          </Typography>
        </Box>
        <IconButton
          size="small"
          onClick={() => {
            localStorage.removeItem("admin");
            localStorage.removeItem("adminLoggedIn");
            navigate("/login", { replace: true });
          }}
        >
          <Logout
            sx={{
              fontSize: 19,
              color: "#777180",
            }}
          />
        </IconButton>
      </Box>
    </Box>
  );
  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "100vw",
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          md: `${SIDEBAR_WIDTH}px minmax(0, 1fr)`,
        },
        backgroundColor: "#F7F8FC",
        overflowX: "hidden",
      }}
    >
      <Box
        sx={{
          display: {
            xs: "none",
            md: "block",
          },
          position: "fixed",
          top: 0,
          left: 0,
          bottom: 0,
          width: `${SIDEBAR_WIDTH}px`,
          borderRight: "1px solid #ECEAF1",
          zIndex: 1200,
        }}
      >
        <SidebarContent />
      </Box>
      {mobileMenu && (
        <>
          <Box
            onClick={() => setMobileMenu(false)}
            sx={{
              position: "fixed",
              inset: 0,
              backgroundColor: "rgba(0,0,0,0.35)",
              zIndex: 1300,
            }}
          />
          <Box
            sx={{
              position: "fixed",
              top: 0,
              left: 0,
              bottom: 0,
              width: 270,
              zIndex: 1400,
              boxShadow: "8px 0 30px rgba(0,0,0,0.12)",
            }}
          >
            <SidebarContent />
          </Box>
        </>
      )}
      <Box
        sx={{
          gridColumn: {
            xs: "1",
            md: "2",
          },
          minWidth: 0,
          width: "100%",
          maxWidth: "100%",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          overflowX: "hidden",
        }}
      >
        <Box
          component="header"
          sx={{
            height: 76,
            width: "100%",
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            px: {
              xs: 2,
              sm: 3,
              md: 4,
            },
            backgroundColor: "#FFFFFF",
            borderBottom: "1px solid #ECEAF1",
          }}
        >
          <IconButton
            onClick={() => setMobileMenu(true)}
            sx={{
              display: {
                xs: "flex",
                md: "none",
              },
              mr: 1,
            }}
          >
            <Menu />
          </IconButton>
          <Box sx={{ flex: 1 }}>
            <Typography
              sx={{
                fontSize: 18,
                fontWeight: 700,
                color: "#191522",
              }}
            >
              Admin Panel
            </Typography>
            <Typography
              sx={{
                fontSize: 11,
                color: "#8A8497",
                mt: 0.3,
              }}
            >
              Salon management system
            </Typography>
          </Box>
          <IconButton
            onClick={(event) => {
              setNotificationAnchor(event.currentTarget);
              loadNotifications();
            }}
            aria-label="Open notifications"
          >
            <Badge badgeContent={unreadCount} color="error" max={99}>
              <Notifications
                sx={{
                  fontSize: 23,
                  color: "#625D6E",
                }}
              />
            </Badge>
          </IconButton>
          <Popover
            open={notificationPopupOpen}
            anchorEl={notificationAnchor}
            onClose={() => setNotificationAnchor(null)}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "right",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
            slotProps={{
              paper: {
                sx: {
                  width: { xs: 320, sm: 380 },
                  maxWidth: "calc(100vw - 24px)",
                  maxHeight: 460,
                  borderRadius: 3,
                  mt: 1,
                  boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
                },
              },
            }}
          >
            <Box sx={{ p: 2, borderBottom: "1px solid #ECEAF1" }}>
              <Typography sx={{ fontSize: 16, fontWeight: 700 }}>
                Notifications
              </Typography>
              <Typography sx={{ fontSize: 12, color: "#8A8497", mt: 0.5 }}>
                {unreadCount} unread notifications
              </Typography>
            </Box>
            {notificationsLoading ? (
              <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
                <CircularProgress size={24} />
              </Box>
            ) : notifications.length === 0 ? (
              <Box sx={{ p: 4, textAlign: "center" }}>
                <Notifications sx={{ fontSize: 34, color: "#B8B2C5" }} />
                <Typography sx={{ mt: 1, fontSize: 13, color: "#777180" }}>
                  No notifications yet
                </Typography>
              </Box>
            ) : (
              <List disablePadding sx={{ maxHeight: 350, overflowY: "auto" }}>
                {notifications.map((notification) => (
                  <ListItemButton
                    key={notification.id}
                    onClick={() => handleNotificationClick(notification)}
                    sx={{
                      alignItems: "flex-start",
                      gap: 1.2,
                      py: 1.5,
                      px: 2,
                      backgroundColor: notification.isRead
                        ? "#FFFFFF"
                        : "#F3F0FF",
                      borderBottom: "1px solid #F0EDF5",
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 22, mt: 0.3 }}>
                      {notification.isRead ? (
                        <Circle sx={{ fontSize: 10, color: "#B8B2C5" }} />
                      ) : (
                        <Circle sx={{ fontSize: 10, color: "#6C3EF4" }} />
                      )}
                    </ListItemIcon>
                    <ListItemText
                      primary={notification.title}
                      secondary={
                        <>
                          <Typography
                            component="span"
                            sx={{
                              display: "block",
                              fontSize: 12,
                              color: "#625D6E",
                              mt: 0.5,
                            }}
                          >
                            {notification.message}
                          </Typography>
                          <Typography
                            component="span"
                            sx={{
                              display: "block",
                              fontSize: 11,
                              color: "#8A8497",
                              mt: 0.7,
                            }}
                          >
                            {notification.isRead ? "Read" : "Unread"} ·{" "}
                            {new Date(notification.createdAt).toLocaleString()}
                          </Typography>
                        </>
                      }
                      primaryTypographyProps={{
                        fontSize: 13,
                        fontWeight: notification.isRead ? 500 : 700,
                        color: "#282331",
                      }}
                    />
                  </ListItemButton>
                ))}
              </List>
            )}
          </Popover>
          <Avatar
            sx={{
              ml: 1,
              width: 38,
              height: 38,
              backgroundColor: "#5B3CC4",
              fontSize: 14,
              fontWeight: 700,
            }}
          >
            A
          </Avatar>
        </Box>
        <Box
          sx={{
            width: "100%",
            minWidth: 0,
            flex: 1,
            p: {
              xs: 2,
              sm: 2.5,
              md: 3.5,
            },
            overflowX: "hidden",
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}
