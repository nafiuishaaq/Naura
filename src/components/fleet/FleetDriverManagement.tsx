import { useState } from 'react';
import { LayoutDashboard, Truck, Bell, BarChart3, Users, Settings, Search, Plus, Edit, Trash2 } from 'lucide-react';
import DashboardLayout from '../DashboardLayout';
import type { User } from '../../App';

interface FleetDriverManagementProps {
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

const drivers = [
  { id: 1, name: 'John Adamu', phone: '+234 801 234 5678', vehicle: 'V001', license: 'KD-2024-001', compliance: 99.2, status: 'active' },
  { id: 2, name: 'Mary Usman', phone: '+234 802 345 6789', vehicle: 'V002', license: 'KD-2024-002', compliance: 96.5, status: 'active' },
  { id: 3, name: 'Ibrahim Sani', phone: '+234 803 456 7890', vehicle: 'V003', license: 'KD-2024-003', compliance: 94.2, status: 'warning' },
  { id: 4, name: 'Grace Musa', phone: '+234 804 567 8901', vehicle: 'V004', license: 'KD-2024-004', compliance: 98.5, status: 'active' },
  { id: 5, name: 'Daniel Yusuf', phone: '+234 805 678 9012', vehicle: 'V005', license: 'KD-2024-005', compliance: 95.8, status: 'active' },
  { id: 6, name: 'Fatima Hassan', phone: '+234 806 789 0123', vehicle: 'V006', license: 'KD-2024-006', compliance: 98.8, status: 'active' },
  { id: 7, name: 'Ahmed Bello', phone: '+234 807 890 1234', vehicle: 'V007', license: 'KD-2024-007', compliance: 97.9, status: 'active' },
  { id: 8, name: 'Ruth Ibrahim', phone: '+234 808 901 2345', vehicle: 'V008', license: 'KD-2024-008', compliance: 93.5, status: 'warning' },
];

export default function FleetDriverManagement({ user, onLogout }: FleetDriverManagementProps) {
  const [showAddModal, setShowAddModal] = useState(false);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">Active</span>;
      case 'warning':
        return <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">Warning</span>;
      default:
        return <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Inactive</span>;
    }
  };

  return (
    <DashboardLayout user={user} onLogout={onLogout} navigation={navigation}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="mb-2">Driver Management</h1>
            <p className="text-gray-600">{drivers.length} drivers in fleet</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add Driver
          </button>
        </div>

        {/* Search */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search drivers by name, phone, or license..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Drivers Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-gray-600">Driver</th>
                  <th className="px-6 py-3 text-left text-gray-600">Phone</th>
                  <th className="px-6 py-3 text-left text-gray-600">Vehicle</th>
                  <th className="px-6 py-3 text-left text-gray-600">License</th>
                  <th className="px-6 py-3 text-left text-gray-600">Compliance</th>
                  <th className="px-6 py-3 text-left text-gray-600">Status</th>
                  <th className="px-6 py-3 text-left text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {drivers.map((driver) => (
                  <tr key={driver.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center">
                          <span className="text-white">{driver.name.charAt(0)}</span>
                        </div>
                        <span className="font-bold">{driver.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{driver.phone}</td>
                    <td className="px-6 py-4 font-bold">{driver.vehicle}</td>
                    <td className="px-6 py-4 text-gray-600">{driver.license}</td>
                    <td className="px-6 py-4">
                      <span className={`font-bold ${
                        driver.compliance >= 98 ? 'text-green-600' :
                        driver.compliance >= 95 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {driver.compliance}%
                      </span>
                    </td>
                    <td className="px-6 py-4">{getStatusBadge(driver.status)}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                          <Edit className="w-4 h-4 text-blue-600" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add Driver Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <h2 className="mb-6">Add New Driver</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Full Name</label>
                <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500" />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Phone Number</label>
                <input type="tel" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500" />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">License Number</label>
                <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500" />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Assign Vehicle</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500">
                  <option>Select vehicle...</option>
                  <option>V009</option>
                  <option>V010</option>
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
                  className="flex-1 px-4 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
                >
                  Add Driver
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
