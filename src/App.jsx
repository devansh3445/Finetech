import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import DomainSearch from "./pages/DomainSearch";
import EmailSearch from "./pages/EmailSearch";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import URLSearch from "./pages/URLSearch";
import Database from "./pages/Database";
import ErrorBoundary from "./ErrorBoundary";
import LandingPage from "./pages/LandingPage";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

const App = () => {
  const [userEmail, setUserEmail] = useState("");

  const handleLogout = () => {
    setUserEmail("");
  };

  // Fixed Wrapper for dashboard components
  const DashboardWrapper = ({ Component }) => {
    const navigate = useNavigate();

    const Page = Component; // alias to make JSX work without errors

    return (
      <Page
        onLogout={() => {
          handleLogout();
          navigate("/");
        }}
        userEmail={userEmail}
      />
    );
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Landing Page */}
        <Route
          path="/"
          element={
            <ErrorBoundary>
              <LandingPage />
            </ErrorBoundary>
          }
        />

        {/* User Login */}
        <Route
          path="/login"
          element={
            <ErrorBoundary>
              <Login setUserEmail={setUserEmail} />
            </ErrorBoundary>
          }
        />

        {/* User Dashboard */}
        <Route
          path="/user-dashboard"
          element={
            <ErrorBoundary>
              <DashboardWrapper Component={Dashboard} />
            </ErrorBoundary>
          }
        />

        {/* Admin Login */}
        <Route
          path="/admin-login"
          element={
            <ErrorBoundary>
              <AdminLogin setUserEmail={setUserEmail} />
            </ErrorBoundary>
          }
        />

        {/* Admin Dashboard */}
        <Route
          path="/admin-dashboard"
          element={
            <ErrorBoundary>
              <DashboardWrapper Component={AdminDashboard} />
            </ErrorBoundary>
          }
        />

        {/* Other pages */}
        <Route
          path="/database"
          element={
            <ErrorBoundary>
              <Database />
            </ErrorBoundary>
          }
        />

        <Route
          path="/domain"
          element={
            <ErrorBoundary>
              <DomainSearch />
            </ErrorBoundary>
          }
        />

        <Route
          path="/email"
          element={
            <ErrorBoundary>
              <EmailSearch />
            </ErrorBoundary>
          }
        />

        <Route
          path="/signup"
          element={
            <ErrorBoundary>
              <Signup />
            </ErrorBoundary>
          }
        />

        <Route
          path="/url"
          element={
            <ErrorBoundary>
              <URLSearch />
            </ErrorBoundary>
          }
        />

        {/* Redirect unknown paths */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
