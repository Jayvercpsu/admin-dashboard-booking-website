import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import AdminLayout from '../layouts/AdminLayout';
import ProtectedRoute from '../components/ProtectedRoute';

const Login = lazy(() => import('../pages/admin/Login'));
const Dashboard = lazy(() => import('../pages/admin/Dashboard'));
const Bookings = lazy(() => import('../pages/admin/Bookings'));
const BookingDetail = lazy(() => import('../pages/admin/BookingDetail'));
const AdminRentals = lazy(() => import('../pages/admin/Rentals'));
const AdminSales = lazy(() => import('../pages/admin/Sales'));
const SaleDetail = lazy(() => import('../pages/admin/SaleDetail'));
const Subscribers = lazy(() => import('../pages/admin/Subscribers'));
const Messages = lazy(() => import('../pages/admin/Messages'));
const MessageDetail = lazy(() => import('../pages/admin/MessageDetail'));
const RentalDetail = lazy(() => import('../pages/admin/RentalDetail'));
const AddRental = lazy(() => import('../pages/admin/AddRental'));
const AddProduct = lazy(() => import('../pages/admin/AddProduct'));
const Inventory = lazy(() => import('../pages/admin/Inventory'));
const Reviews = lazy(() => import('../pages/admin/Reviews'));
const AdminUsers = lazy(() => import('../pages/admin/Users'));

function RouteLoader() {
  return (
    <div className="min-h-screen bg-brand-dark" aria-label="Loading page" />
  );
}

export default function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<RouteLoader />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/admin/login" element={<Login />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="bookings" element={<Bookings />} />
            <Route path="bookings/:id" element={<BookingDetail />} />
            <Route path="rentals" element={<AdminRentals />} />
            <Route path="rentals/add" element={<AddRental />} />
            <Route path="rentals/:id" element={<RentalDetail />} />
            <Route path="sales" element={<AdminSales />} />
            <Route path="sales/add" element={<AddProduct />} />
            <Route path="sales/:id" element={<SaleDetail />} />
            <Route path="inventory" element={<Inventory />} />
            <Route path="subscribers" element={<Subscribers />} />
            <Route path="reviews" element={<Reviews />} />
            <Route path="messages" element={<Messages />} />
            <Route path="messages/:id" element={<MessageDetail />} />
            <Route path="users" element={<AdminUsers />} />
          </Route>

          <Route path="*" element={<Navigate to="/admin" />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}
