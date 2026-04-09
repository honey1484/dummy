import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './components/Pages/Auth/Login';
import Signup from './components/Pages/Auth/Signup';
import Layout from './components/Layout/Layout';
import Dashboard from './components/Pages/Dashboard';
import NewScan from './components/Pages/NewScan';
import ScanHistory from './components/Pages/ScanHistory';
import ScanDetails from './components/Pages/ScanDetails';
import Reports from './components/Pages/Reports';
import ReportDetail from './components/Pages/ReportDetail';
import Settings from './components/Pages/Settings';
import NotFound from './components/Pages/NotFound';
import './styles/globals.css';
import './styles/auth.css';

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Public Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected Routes */}
          <Route
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route path="/" element={<Dashboard />} />
            <Route path="/scan" element={<NewScan />} />
            <Route path="/scan/:id" element={<ScanDetails />} />
            <Route path="/history" element={<ScanHistory />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/reports/:id" element={<ReportDetail />} />
            <Route path="/settings" element={<Settings />} />
          </Route>

          {/* Redirects & 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}
