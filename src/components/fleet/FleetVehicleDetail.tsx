import { useParams, Link } from 'react-router-dom';
import { LayoutDashboard, Truck, Bell, BarChart3, Users, Settings, ArrowLeft, MapPin, Battery, Activity, AlertTriangle, TrendingUp, Clock } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import DashboardLayout from '../DashboardLayout';
import type { User } from '../../App';

interface FleetVehicleDetailProps {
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

const vehicleData = {
  V001: { driver: 'John Adamu', weight: 15200, maxWeight: 18000, status: 'safe', location: 'Kaduna Central', battery: 85 },
  V002: { driver: 'Mary Usman', weight: 17800, maxWeight: 18000, status: 'warning', location: 'Zaria Road', battery: 92 },
  V003: { driver: 'Ibrahim Sani', weight: 19200, maxWeight: 18000, status: 'overload', location: 'Kawo', battery: 78 },
};

const loadData = [
  { time: '08:00', weight: 12500 },
  { time: '09:00', weight: 14200 },
  { time: '10:00', weight: 15800 },
  { time: '11:00', weight: 17200 },
  { time: '12:00', weight: 16500 },
  { time: '13:00', weight: 15100 },
  { time: '14:00', weight: 16800 },
  { time: '15:00', weight: 17900 },
];

const alertTimeline = [
  { id: 1, time: '14:30', type: 'warning', message: 'Approaching weight limit' },
  { id: 2, time: '11:15', type: 'info', message: 'Sensor calibrated successfully' },
  { id: 3, time: '09:00', type: 'warning', message: 'Battery level at 25%' },
];

export default function FleetVehicleDetail({ user, onLogout }: FleetVehicleDetailProps) {
  const { id } = useParams<{ id: string }>();
  const vehicle = vehicleData[id as keyof typeof vehicleData] || vehicleData.V001;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'safe':
        return <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full">Safe</span>;
      case 'warning':
        return <span className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-full">Warning</span>;
      case 'overload':
        return <span className="px-4 py-2 bg-red-100 text-red-700 rounded-full">Overload</span>;
      default:
        return null;
    }
  };

  return (
    <DashboardLayout user={user} onLogout={onLogout} navigation={navigation}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link 
            to="/fleet/vehicles"
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <div className="flex-1">
            <h1 className="mb-1">Vehicle {id}</h1>
            <p className="text-gray-600">Real-time monitoring and analytics</p>
          </div>
          {getStatusBadge(vehicle.status)}
        </div>

        {/* Vehicle Info Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Truck className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-gray-600">Driver</span>
            </div>
            <p className="text-xl font-bold">{vehicle.driver}</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-purple-100 p-2 rounded-lg">
                <MapPin className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-gray-600">Location</span>
            </div>
            <p className="text-xl font-bold">{vehicle.location}</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-green-100 p-2 rounded-lg">
                <Battery className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-gray-600">Battery</span>
            </div>
            <p className="text-xl font-bold">{vehicle.battery}%</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-amber-100 p-2 rounded-lg">
                <Activity className="w-5 h-5 text-amber-600" />
              </div>
              <span className="text-gray-600">Sensor Health</span>
            </div>
            <p className="text-xl font-bold text-green-600">Online</p>
          </div>
        </div>

        {/* Current Weight Status */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="mb-6">Current Load Status</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-end gap-2 mb-4">
                <div className="text-4xl font-bold">{vehicle.weight.toLocaleString()}</div>
                <div className="text-xl text-gray-600 pb-1">kg</div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Load Progress</span>
                  <span>{((vehicle.weight / vehicle.maxWeight) * 100).toFixed(1)}%</span>
                </div>
                <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all ${
                      vehicle.status === 'overload' ? 'bg-red-500' :
                      vehicle.status === 'warning' ? 'bg-yellow-500' :
                      'bg-green-500'
                    }`}
                    style={{ width: `${Math.min((vehicle.weight / vehicle.maxWeight) * 100, 100)}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>0 kg</span>
                  <span>Max: {vehicle.maxWeight.toLocaleString()} kg</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-600 text-sm mb-1">Maximum Load</p>
                <p className="text-xl font-bold">{vehicle.maxWeight.toLocaleString()} kg</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-600 text-sm mb-1">Remaining</p>
                <p className={`text-xl font-bold ${vehicle.weight > vehicle.maxWeight ? 'text-red-600' : 'text-green-600'}`}>
                  {vehicle.weight > vehicle.maxWeight ? '-' : ''}{Math.abs(vehicle.maxWeight - vehicle.weight).toLocaleString()} kg
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-600 text-sm mb-1">Trips Today</p>
                <p className="text-xl font-bold">4</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-600 text-sm mb-1">Compliance</p>
                <p className="text-xl font-bold text-green-600">98%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Load History Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="mb-6">Today's Load Pattern</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={loadData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="weight" stroke="#059669" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Alerts Timeline */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="mb-6">Alert Timeline</h3>
          <div className="space-y-4">
            {alertTimeline.map((alert) => (
              <div key={alert.id} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                <div className={`p-2 rounded-lg ${
                  alert.type === 'warning' ? 'bg-yellow-100' : 'bg-blue-100'
                }`}>
                  {alert.type === 'warning' ? (
                    <AlertTriangle className="w-5 h-5 text-yellow-600" />
                  ) : (
                    <Clock className="w-5 h-5 text-blue-600" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-gray-900">{alert.message}</p>
                  <p className="text-sm text-gray-500 mt-1">{alert.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
