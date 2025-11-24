import { useState } from 'react';
import { LayoutDashboard, Users, Cpu, FileText, Search, Plus, RefreshCw, Battery, Signal, Power } from 'lucide-react';
import DashboardLayout from '../DashboardLayout';
import type { User } from '../../App';

interface AdminDeviceManagementProps {
  user: User;
  onLogout: () => void;
}

const navigation = [
  { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard className="w-5 h-5" /> },
  { name: 'User Management', path: '/admin/users', icon: <Users className="w-5 h-5" /> },
  { name: 'Device Management', path: '/admin/devices', icon: <Cpu className="w-5 h-5" /> },
  { name: 'System Logs', path: '/admin/logs', icon: <FileText className="w-5 h-5" /> },
];

const devices = [
  { id: 'SEN-001', vehicle: 'V001', firmware: 'v2.1.5', battery: 85, signal: 95, status: 'online', lastUpdate: '2 mins ago' },
  { id: 'SEN-002', vehicle: 'V002', firmware: 'v2.1.5', battery: 92, signal: 88, status: 'online', lastUpdate: '1 min ago' },
  { id: 'SEN-003', vehicle: 'V003', firmware: 'v2.1.4', battery: 78, signal: 92, status: 'online', lastUpdate: '3 mins ago' },
  { id: 'SEN-004', vehicle: 'V004', firmware: 'v2.1.5', battery: 88, signal: 85, status: 'online', lastUpdate: '1 min ago' },
  { id: 'SEN-005', vehicle: 'V005', firmware: 'v2.1.5', battery: 20, signal: 90, status: 'warning', lastUpdate: '5 mins ago' },
  { id: 'SEN-006', vehicle: 'V006', firmware: 'v2.1.5', battery: 82, signal: 93, status: 'online', lastUpdate: '2 mins ago' },
  { id: 'SEN-007', vehicle: 'V007', firmware: 'v2.1.3', battery: 90, signal: 75, status: 'maintenance', lastUpdate: '1 hour ago' },
  { id: 'SEN-008', vehicle: 'V008', firmware: 'v2.1.5', battery: 76, signal: 15, status: 'warning', lastUpdate: '10 mins ago' },
];

export default function AdminDeviceManagement({ user, onLogout }: AdminDeviceManagementProps) {
  const [showAddModal, setShowAddModal] = useState(false);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'online':
        return <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm flex items-center gap-1">
          <Power className="w-3 h-3" />
          Online
        </span>;
      case 'warning':
        return <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">Warning</span>;
      case 'maintenance':
        return <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">Maintenance</span>;
      default:
        return <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Offline</span>;
    }
  };

  const getBatteryColor = (battery: number) => {
    if (battery >= 80) return 'text-green-600';
    if (battery >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getSignalColor = (signal: number) => {
    if (signal >= 80) return 'text-green-600';
    if (signal >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <DashboardLayout user={user} onLogout={onLogout} navigation={navigation}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="mb-2">Device Management</h1>
            <p className="text-gray-600">{devices.length} sensor units registered</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Register Device
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-green-100 p-2 rounded-lg">
                <Power className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-gray-600">Online</span>
            </div>
            <div className="text-3xl font-bold text-green-600">
              {devices.filter(d => d.status === 'online').length}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-yellow-100 p-2 rounded-lg">
                <Battery className="w-5 h-5 text-yellow-600" />
              </div>
              <span className="text-gray-600">Low Battery</span>
            </div>
            <div className="text-3xl font-bold text-yellow-600">
              {devices.filter(d => d.battery < 30).length}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-blue-100 p-2 rounded-lg">
                <RefreshCw className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-gray-600">Update Available</span>
            </div>
            <div className="text-3xl font-bold text-blue-600">
              {devices.filter(d => d.firmware !== 'v2.1.5').length}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-red-100 p-2 rounded-lg">
                <Signal className="w-5 h-5 text-red-600" />
              </div>
              <span className="text-gray-600">Poor Signal</span>
            </div>
            <div className="text-3xl font-bold text-red-600">
              {devices.filter(d => d.signal < 50).length}
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by sensor ID or vehicle..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Devices Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-gray-600">Sensor ID</th>
                  <th className="px-6 py-3 text-left text-gray-600">Vehicle</th>
                  <th className="px-6 py-3 text-left text-gray-600">Firmware</th>
                  <th className="px-6 py-3 text-left text-gray-600">Battery</th>
                  <th className="px-6 py-3 text-left text-gray-600">Signal</th>
                  <th className="px-6 py-3 text-left text-gray-600">Status</th>
                  <th className="px-6 py-3 text-left text-gray-600">Last Update</th>
                  <th className="px-6 py-3 text-left text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {devices.map((device) => (
                  <tr key={device.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="bg-purple-100 p-2 rounded-lg">
                          <Cpu className="w-5 h-5 text-purple-600" />
                        </div>
                        <span className="font-bold">{device.id}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-bold">{device.vehicle}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-sm ${
                        device.firmware === 'v2.1.5' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {device.firmware}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Battery className={`w-5 h-5 ${getBatteryColor(device.battery)}`} />
                        <span className={getBatteryColor(device.battery)}>{device.battery}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Signal className={`w-5 h-5 ${getSignalColor(device.signal)}`} />
                        <span className={getSignalColor(device.signal)}>{device.signal}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">{getStatusBadge(device.status)}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{device.lastUpdate}</td>
                    <td className="px-6 py-4">
                      <button className="px-3 py-1 text-blue-600 hover:bg-blue-50 rounded text-sm">
                        Update
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add Device Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <h2 className="mb-6">Register New Sensor</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Sensor ID</label>
                <input type="text" placeholder="SEN-009" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Assign to Vehicle</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option>Select vehicle...</option>
                  <option>V009</option>
                  <option>V010</option>
                  <option>V011</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Firmware Version</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option>v2.1.5 (Latest)</option>
                  <option>v2.1.4</option>
                  <option>v2.1.3</option>
                </select>
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Register
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
