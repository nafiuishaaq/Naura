import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import SplashScreen from './components/SplashScreen';
import Login from './components/Login';
import ForgotPassword from './components/ForgotPassword';
import DriverDashboard from './components/driver/DriverDashboard';
import DriverLoadHistory from './components/driver/DriverLoadHistory';
import DriverReportIssue from './components/driver/DriverReportIssue';
import DriverSettings from './components/driver/DriverSettings';
import FleetDashboard from './components/fleet/FleetDashboard';
import FleetVehicleList from './components/fleet/FleetVehicleList';
import FleetVehicleDetail from './components/fleet/FleetVehicleDetail';
import FleetAlertsCenter from './components/fleet/FleetAlertsCenter';
import FleetAnalytics from './components/fleet/FleetAnalytics';
import FleetDriverManagement from './components/fleet/FleetDriverManagement';
import FleetVehicleManagement from './components/fleet/FleetVehicleManagement';
import FleetReports from './components/fleet/FleetReports';
import AgencyDashboard from './components/agency/AgencyDashboard';
import AgencyIncidentLog from './components/agency/AgencyIncidentLog';
import AgencyCompliance from './components/agency/AgencyCompliance';
import AgencyEnforcement from './components/agency/AgencyEnforcement';
import AdminDashboard from './components/admin/AdminDashboard';
import AdminUserManagement from './components/admin/AdminUserManagement';
import AdminDeviceManagement from './components/admin/AdminDeviceManagement';
import AdminSystemLogs from './components/admin/AdminSystemLogs';

export type UserRole = 'driver' | 'fleet' | 'agency' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  vehicleId?: string;
}

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  if (showSplash) {
    return <SplashScreen />;
  }

  return (
    <Router>
      <Routes>
        <Route path="/login" element={
          currentUser ? <Navigate to={`/${currentUser.role}`} /> : <Login onLogin={handleLogin} />
        } />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        
        {/* Driver Routes */}
        <Route path="/driver" element={
          currentUser?.role === 'driver' ? <DriverDashboard user={currentUser} onLogout={handleLogout} /> : <Navigate to="/login" />
        } />
        <Route path="/driver/history" element={
          currentUser?.role === 'driver' ? <DriverLoadHistory user={currentUser} onLogout={handleLogout} /> : <Navigate to="/login" />
        } />
        <Route path="/driver/report-issue" element={
          currentUser?.role === 'driver' ? <DriverReportIssue user={currentUser} onLogout={handleLogout} /> : <Navigate to="/login" />
        } />
        <Route path="/driver/settings" element={
          currentUser?.role === 'driver' ? <DriverSettings user={currentUser} onLogout={handleLogout} /> : <Navigate to="/login" />
        } />
        
        {/* Fleet Manager Routes */}
        <Route path="/fleet" element={
          currentUser?.role === 'fleet' ? <FleetDashboard user={currentUser} onLogout={handleLogout} /> : <Navigate to="/login" />
        } />
        <Route path="/fleet/vehicles" element={
          currentUser?.role === 'fleet' ? <FleetVehicleList user={currentUser} onLogout={handleLogout} /> : <Navigate to="/login" />
        } />
        <Route path="/fleet/vehicle/:id" element={
          currentUser?.role === 'fleet' ? <FleetVehicleDetail user={currentUser} onLogout={handleLogout} /> : <Navigate to="/login" />
        } />
        <Route path="/fleet/alerts" element={
          currentUser?.role === 'fleet' ? <FleetAlertsCenter user={currentUser} onLogout={handleLogout} /> : <Navigate to="/login" />
        } />
        <Route path="/fleet/analytics" element={
          currentUser?.role === 'fleet' ? <FleetAnalytics user={currentUser} onLogout={handleLogout} /> : <Navigate to="/login" />
        } />
        <Route path="/fleet/drivers" element={
          currentUser?.role === 'fleet' ? <FleetDriverManagement user={currentUser} onLogout={handleLogout} /> : <Navigate to="/login" />
        } />
        <Route path="/fleet/vehicle-management" element={
          currentUser?.role === 'fleet' ? <FleetVehicleManagement user={currentUser} onLogout={handleLogout} /> : <Navigate to="/login" />
        } />
        <Route path="/fleet/reports" element={
          currentUser?.role === 'fleet' ? <FleetReports user={currentUser} onLogout={handleLogout} /> : <Navigate to="/login" />
        } />
        
        {/* Government Agency Routes */}
        <Route path="/agency" element={
          currentUser?.role === 'agency' ? <AgencyDashboard user={currentUser} onLogout={handleLogout} /> : <Navigate to="/login" />
        } />
        <Route path="/agency/incidents" element={
          currentUser?.role === 'agency' ? <AgencyIncidentLog user={currentUser} onLogout={handleLogout} /> : <Navigate to="/login" />
        } />
        <Route path="/agency/compliance" element={
          currentUser?.role === 'agency' ? <AgencyCompliance user={currentUser} onLogout={handleLogout} /> : <Navigate to="/login" />
        } />
        <Route path="/agency/enforcement" element={
          currentUser?.role === 'agency' ? <AgencyEnforcement user={currentUser} onLogout={handleLogout} /> : <Navigate to="/login" />
        } />
        
        {/* System Admin Routes */}
        <Route path="/admin" element={
          currentUser?.role === 'admin' ? <AdminDashboard user={currentUser} onLogout={handleLogout} /> : <Navigate to="/login" />
        } />
        <Route path="/admin/users" element={
          currentUser?.role === 'admin' ? <AdminUserManagement user={currentUser} onLogout={handleLogout} /> : <Navigate to="/login" />
        } />
        <Route path="/admin/devices" element={
          currentUser?.role === 'admin' ? <AdminDeviceManagement user={currentUser} onLogout={handleLogout} /> : <Navigate to="/login" />
        } />
        <Route path="/admin/logs" element={
          currentUser?.role === 'admin' ? <AdminSystemLogs user={currentUser} onLogout={handleLogout} /> : <Navigate to="/login" />
        } />
        
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
