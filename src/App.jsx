import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./routes/ProtectedRoute";

import Login from "./pages/auth/Login";
import Dashboard from "./pages/dashboard/Dashboard";
import AdminLayout from "./layouts/AdminLayout";
import Customers from "./pages/customers/Customers";
import Salons from "./pages/salons/Salons";
import Bookings from "./pages/bookings/Bookings";
import Services from "./services/Services";
import Payments from "./pages/payments/Payments";
import Refunds from "./pages/refunds/Refunds";
import Reviews from "./pages/reviews/Reviews";
import Notifications from "./pages/notifications/Notifications";
import Reports from "./pages/reports/Reports";
import Partners from "./pages/partners/Partners";
import PartnerDetails from "./pages/partners/PartnerDetails";
import SalonDetails from "./pages/salons/SalonDetails";
import CustomerDetails from "./pages/customers/CustomerDetails";
import BookingDetails from "./pages/bookings/BookingDetails";
import ServiceDetails from "./services/ServiceDetails";
import PaymentDetails from "./pages/payments/PaymentDetails";
import ReviewDetails from "./pages/reviews/ReviewDetails";
import NotificationDetails from "./pages/notifications/NotificationDetails";
import RefundDetails from "./pages/refunds/RefundDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Root */}
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        {/* Login */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Dashboard />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        {/* Customers */}
        <Route
          path="/customers"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Customers />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/customers/:id"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <CustomerDetails />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        {/* Partners */}
        <Route
          path="/partners"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Partners />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/partners/:id"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <PartnerDetails />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        {/* Salons */}
        <Route
          path="/salons"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Salons />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/salons/:id"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <SalonDetails />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        {/* Bookings */}
        <Route
          path="/bookings"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Bookings />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/bookings/:id"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <BookingDetails />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        {/* Services */}
        <Route
          path="/services"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Services />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/services/:id"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <ServiceDetails />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        {/* Payments */}
        <Route
          path="/payments"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Payments />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/payments/:id"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <PaymentDetails />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        {/* Refunds */}
        <Route
          path="/refunds"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Refunds />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/refunds/:id"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <RefundDetails />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        {/* Reviews */}
        <Route
          path="/reviews"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Reviews />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/reviews/:id"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <ReviewDetails />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        {/* Notifications */}
        <Route
          path="/notifications"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Notifications />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/notifications/:id"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <NotificationDetails />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        {/* Reports */}
        <Route
          path="/reports"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Reports />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        {/* Unknown route */}
        <Route
          path="*"
          element={<Navigate to="/dashboard" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;