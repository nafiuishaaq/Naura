import { LayoutDashboard, Truck, Bell, BarChart3, Users, Settings, AlertTriangle, Info, AlertCircle, Filter } from 'lucide-react';
import DashboardLayout from '../DashboardLayout';
import type { User } from '../../App';

interface FleetAlertsCenterProps {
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

const alerts = [
  { id: 1, vehicle: 'V003', driver: 'Ibrahim Sani', type: 'critical', category: 'Overload', message: 'Vehicle overloaded - 19,200 kg', time: '5 mins ago', status: 'active' },
  { id: 2, vehicle: 'V008', driver: 'Ruth Ibrahim', type: 'critical', category: 'Overload', message: 'Vehicle overloaded - 18,100 kg', time: '12 mins ago', status: 'active' },
  { id: 3, vehicle: 'V002', driver: 'Mary Usman', type: 'warning', category: 'Warning', message: 'Approaching weight limit - 17,800 kg', time: '15 mins ago', status: 'active' },
  { id: 4, vehicle: 'V005', driver: 'Daniel Yusuf', type: 'warning', category: 'Sensor', message: 'Sensor battery low (20%)', time: '1 hour ago', status: 'acknowledged' },
  { id: 5, vehicle: 'V003', driver: 'Ibrahim Sani', type: 'warning', category: 'Sensor', message: 'Sensor battery low (22%)', time: '2 hours ago', status: 'resolved' },
  { id: 6, vehicle: 'V001', driver: 'John Adamu', type: 'info', category: 'System', message: 'Sensor calibrated successfully', time: '3 hours ago', status: 'resolved' },
  { id: 7, vehicle: 'V007', driver: 'Ahmed Bello', type: 'info', category: 'System', message: 'Vehicle maintenance reminder', time: '5 hours ago', status: 'acknowledged' },
];

export default function FleetAlertsCenter({ user, onLogout }: FleetAlertsCenterProps) {
  const criticalCount = alerts.filter(a => a.type === 'critical' && a.status === 'active').length;
  const warningCount = alerts.filter(a => a.type === 'warning' && a.status === 'active').length;
  const acknowledgedCount = alerts.filter(a => a.status === 'acknowledged').length;
  const resolvedCount = alerts.filter(a => a.status === 'resolved').length;

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'critical':
        return <AlertTriangle className="w-5 h-5 text-red-600" />;
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-yellow-600" />;
      default:
        return <Info className="w-5 h-5 text-blue-600" />;
    }
  };

  const getAlertStyle = (type: string) => {
    switch (type) {
      case 'critical':
        return 'bg-red-50 border-red-200';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200';
      default:
        return 'bg-blue-50 border-blue-200';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm">Active</span>;
      case 'acknowledged':
        return <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">Acknowledged</span>;
      case 'resolved':
        return <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">Resolved</span>;
      default:
        return null;
    }
  };

  return (
    <DashboardLayout user={user} onLogout={onLogout} navigation={navigation}>
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-red-100 p-2 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <span className="text-gray-600">Critical</span>
            </div>
            <div className="text-3xl font-bold">{criticalCount}</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-yellow-100 p-2 rounded-lg">
                <AlertCircle className="w-5 h-5 text-yellow-600" />
              </div>
              <span className="text-gray-600">Warnings</span>
            </div>
            <div className="text-3xl font-bold">{warningCount}</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Bell className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-gray-600">Acknowledged</span>
            </div>
            <div className="text-3xl font-bold">{acknowledgedCount}</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-green-100 p-2 rounded-lg">
                <Info className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-gray-600">Resolved</span>
            </div>
            <div className="text-3xl font-bold">{resolvedCount}</div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex flex-wrap gap-3">
            <button className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700">
              All Alerts
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              Critical
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              Warnings
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              System
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 ml-auto">
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Alerts List */}
        <div className="space-y-4">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={`bg-white rounded-xl shadow-sm border-2 p-6 ${getAlertStyle(alert.type)}`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${
                  alert.type === 'critical' ? 'bg-red-100' :
                  alert.type === 'warning' ? 'bg-yellow-100' : 'bg-blue-100'
                }`}>
                  {getAlertIcon(alert.type)}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h4 className="text-gray-900">{alert.category}</h4>
                        <span className="px-2 py-1 bg-gray-200 text-gray-700 rounded text-sm">
                          {alert.vehicle}
                        </span>
                      </div>
                      <p className="text-gray-700 mb-2">{alert.message}</p>
                      <p className="text-sm text-gray-600">Driver: {alert.driver}</p>
                    </div>
                    {getStatusBadge(alert.status)}
                  </div>
                  
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
                    <span className="text-sm text-gray-500">{alert.time}</span>
                    {alert.status === 'active' && (
                      <div className="flex gap-2">
                        <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                          Acknowledge
                        </button>
                        <button className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 text-sm">
                          Resolve
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
