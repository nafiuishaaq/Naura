import { LayoutDashboard, Truck, Bell, BarChart3, Users, Settings, MapPin, TrendingUp, AlertTriangle, CheckCircle, Activity } from 'lucide-react';
import DashboardLayout from '../DashboardLayout';
import type { User } from '../../App';

interface FleetDashboardProps {
  user: User;
  onLogout: () => void;
}

const navigation = [
  { name: 'Dashboard', path: '/fleet', icon: <LayoutDashboard className="w-5 h-5" /> },
  { name: 'Vehicles', path: '/fleet/vehicles', icon: <Truck className="w-5 h-5" /> },
  { name: 'Alerts', path: '/fleet/alerts', icon: <Bell className="w-5 h-5" /> },
  { name: 'Analytics', path: '/fleet/analytics', icon: <BarChart3 className="w-5 h-5" /> },
  { name: 'Drivers', path: '/fleet/drivers', icon: <Users className="w-5 h-5" /> },
  { name: 'Vehicle Management', path: '/fleet/vehicle-management', icon: <Settings className="w-5 h-5" /> },
  { name: 'Reports', path: '/fleet/reports', icon: <BarChart3 className="w-5 h-5" /> },
];

const mockVehicles = [
  { id: 'V001', driver: 'John Adamu', weight: 15200, maxWeight: 18000, status: 'safe', location: 'Kaduna Central', battery: 85 },
  { id: 'V002', driver: 'Mary Usman', weight: 17800, maxWeight: 18000, status: 'warning', location: 'Zaria Road', battery: 92 },
  { id: 'V003', driver: 'Ibrahim Sani', weight: 19200, maxWeight: 18000, status: 'overload', location: 'Kawo', battery: 78 },
  { id: 'V004', driver: 'Grace Musa', weight: 14500, maxWeight: 18000, status: 'safe', location: 'Barnawa', battery: 88 },
  { id: 'V005', driver: 'Daniel Yusuf', weight: 16900, maxWeight: 18000, status: 'warning', location: 'Ungwan Rimi', battery: 95 },
  { id: 'V006', driver: 'Fatima Hassan', weight: 13800, maxWeight: 18000, status: 'safe', location: 'Sabon Gari', battery: 82 },
];

export default function FleetDashboard({ user, onLogout }: FleetDashboardProps) {
  const activeVehicles = mockVehicles.length;
  const overloadCases = mockVehicles.filter(v => v.status === 'overload').length;
  const complianceRate = ((mockVehicles.filter(v => v.status === 'safe').length / mockVehicles.length) * 100).toFixed(1);
  const avgLoad = Math.round(mockVehicles.reduce((sum, v) => sum + v.weight, 0) / mockVehicles.length);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'safe': return 'bg-green-500';
      case 'warning': return 'bg-yellow-500';
      case 'overload': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'safe': return 'Safe';
      case 'warning': return 'Warning';
      case 'overload': return 'Overload';
      default: return 'Unknown';
    }
  };

  const recentAlerts = [
    { id: 1, vehicle: 'V003', driver: 'Ibrahim Sani', message: 'Vehicle overloaded - 19,200 kg', time: '5 mins ago', severity: 'critical' },
    { id: 2, vehicle: 'V002', driver: 'Mary Usman', message: 'Approaching weight limit', time: '15 mins ago', severity: 'warning' },
    { id: 3, vehicle: 'V005', driver: 'Daniel Yusuf', message: 'Sensor battery low (20%)', time: '1 hour ago', severity: 'warning' },
  ];

  return (
    <DashboardLayout user={user} onLogout={onLogout} navigation={navigation}>
      <div className="space-y-6">
        {/* Summary Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Truck className="w-6 h-6 text-blue-600" />
              </div>
              <Activity className="w-5 h-5 text-green-500" />
            </div>
            <div className="text-3xl font-bold mb-1">{activeVehicles}</div>
            <p className="text-gray-600">Active Vehicles</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-red-100 p-3 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">{overloadCases}</div>
            <p className="text-gray-600">Overload Cases Today</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-100 p-3 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">{complianceRate}%</div>
            <p className="text-gray-600">Compliance Rate</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-purple-100 p-3 rounded-lg">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">{avgLoad.toLocaleString()}</div>
            <p className="text-gray-600">Average Load (kg)</p>
          </div>
        </div>

        {/* Live Vehicle Map */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="mb-6">Live Vehicle Tracking</h2>
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl h-96 flex items-center justify-center relative overflow-hidden">
            {/* Simplified map visualization */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-emerald-200 rounded-full blur-3xl"></div>
              <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-teal-200 rounded-full blur-3xl"></div>
            </div>
            
            <div className="relative z-10 grid grid-cols-2 md:grid-cols-3 gap-4 p-8 w-full">
              {mockVehicles.map((vehicle, index) => (
                <div
                  key={vehicle.id}
                  className="bg-white rounded-lg shadow-md p-4 border-2 border-gray-200 hover:shadow-lg transition-shadow"
                  style={{
                    gridColumn: index === mockVehicles.length - 1 && mockVehicles.length % 3 === 1 ? 'span 3' : 'auto'
                  }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-emerald-600" />
                      <span className="font-bold">{vehicle.id}</span>
                    </div>
                    <div className={`w-3 h-3 rounded-full ${getStatusColor(vehicle.status)} animate-pulse`}></div>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{vehicle.driver}</p>
                  <p className="text-xs text-gray-500">{vehicle.location}</p>
                  <div className="mt-2 pt-2 border-t border-gray-200">
                    <p className="text-xs text-gray-600">
                      {vehicle.weight.toLocaleString()} / {vehicle.maxWeight.toLocaleString()} kg
                    </p>
                    <div className="h-1.5 bg-gray-200 rounded-full mt-1 overflow-hidden">
                      <div
                        className={`h-full ${getStatusColor(vehicle.status)}`}
                        style={{ width: `${(vehicle.weight / vehicle.maxWeight) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-4 flex items-center justify-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded-full"></div>
              <span className="text-gray-600">Safe</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
              <span className="text-gray-600">Warning</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded-full"></div>
              <span className="text-gray-600">Overload</span>
            </div>
          </div>
        </div>

        {/* Recent Alerts */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h3>Recent Alerts</h3>
            <a href="/fleet/alerts" className="text-emerald-600 hover:underline">View All</a>
          </div>
          <div className="space-y-3">
            {recentAlerts.map((alert) => (
              <div
                key={alert.id}
                className={`flex items-start gap-4 p-4 rounded-lg border-2 ${
                  alert.severity === 'critical' 
                    ? 'bg-red-50 border-red-200' 
                    : 'bg-yellow-50 border-yellow-200'
                }`}
              >
                <div className={`p-2 rounded-lg ${
                  alert.severity === 'critical' ? 'bg-red-100' : 'bg-yellow-100'
                }`}>
                  <AlertTriangle className={`w-5 h-5 ${
                    alert.severity === 'critical' ? 'text-red-600' : 'text-yellow-600'
                  }`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-gray-900 mb-1">{alert.message}</p>
                      <p className="text-sm text-gray-600">Vehicle {alert.vehicle} - {alert.driver}</p>
                    </div>
                    <span className="text-sm text-gray-500 whitespace-nowrap">{alert.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
