import { Link } from 'react-router-dom';
import { LayoutDashboard, Truck, Bell, BarChart3, Users, Settings, Search, Filter, MapPin, Battery, Activity } from 'lucide-react';
import DashboardLayout from '../DashboardLayout';
import type { User } from '../../App';

interface FleetVehicleListProps {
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

const vehicles = [
  { id: 'V001', driver: 'John Adamu', weight: 15200, maxWeight: 18000, status: 'safe', location: 'Kaduna Central', battery: 85, lastUpdate: '2 mins ago' },
  { id: 'V002', driver: 'Mary Usman', weight: 17800, maxWeight: 18000, status: 'warning', location: 'Zaria Road', battery: 92, lastUpdate: '5 mins ago' },
  { id: 'V003', driver: 'Ibrahim Sani', weight: 19200, maxWeight: 18000, status: 'overload', location: 'Kawo', battery: 78, lastUpdate: '1 min ago' },
  { id: 'V004', driver: 'Grace Musa', weight: 14500, maxWeight: 18000, status: 'safe', location: 'Barnawa', battery: 88, lastUpdate: '3 mins ago' },
  { id: 'V005', driver: 'Daniel Yusuf', weight: 16900, maxWeight: 18000, status: 'warning', location: 'Ungwan Rimi', battery: 95, lastUpdate: '4 mins ago' },
  { id: 'V006', driver: 'Fatima Hassan', weight: 13800, maxWeight: 18000, status: 'safe', location: 'Sabon Gari', battery: 82, lastUpdate: '6 mins ago' },
  { id: 'V007', driver: 'Ahmed Bello', weight: 15900, maxWeight: 18000, status: 'safe', location: 'Malali', battery: 90, lastUpdate: '7 mins ago' },
  { id: 'V008', driver: 'Ruth Ibrahim', weight: 18100, maxWeight: 18000, status: 'overload', location: 'Tudun Wada', battery: 76, lastUpdate: '2 mins ago' },
];

export default function FleetVehicleList({ user, onLogout }: FleetVehicleListProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'safe':
        return <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm inline-flex items-center gap-1">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          Safe
        </span>;
      case 'warning':
        return <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm inline-flex items-center gap-1">
          <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
          Warning
        </span>;
      case 'overload':
        return <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm inline-flex items-center gap-1">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
          Overload
        </span>;
      default:
        return null;
    }
  };

  const getBatteryColor = (battery: number) => {
    if (battery >= 80) return 'text-green-600';
    if (battery >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <DashboardLayout user={user} onLogout={onLogout} navigation={navigation}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="mb-2">Fleet Vehicles</h1>
            <p className="text-gray-600">{vehicles.length} vehicles being monitored</p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by vehicle ID, driver name, or location..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Vehicle Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles.map((vehicle) => (
            <Link
              key={vehicle.id}
              to={`/fleet/vehicle/${vehicle.id}`}
              className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all p-6 border-2 border-transparent hover:border-emerald-500"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="bg-emerald-100 p-3 rounded-lg">
                    <Truck className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-gray-900">{vehicle.id}</h3>
                    <p className="text-sm text-gray-600">{vehicle.driver}</p>
                  </div>
                </div>
                {getStatusBadge(vehicle.status)}
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Current Load</span>
                    <span className="font-bold">
                      {vehicle.weight.toLocaleString()} / {vehicle.maxWeight.toLocaleString()} kg
                    </span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${
                        vehicle.status === 'overload' ? 'bg-red-500' :
                        vehicle.status === 'warning' ? 'bg-yellow-500' :
                        'bg-green-500'
                      }`}
                      style={{ width: `${Math.min((vehicle.weight / vehicle.maxWeight) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="w-4 h-4" />
                  {vehicle.location}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                  <div className="flex items-center gap-2">
                    <Battery className={`w-4 h-4 ${getBatteryColor(vehicle.battery)}`} />
                    <span className="text-sm text-gray-600">{vehicle.battery}%</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Activity className="w-4 h-4" />
                    {vehicle.lastUpdate}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
