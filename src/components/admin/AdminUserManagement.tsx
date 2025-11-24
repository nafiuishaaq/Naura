import { useState } from 'react';
import { LayoutDashboard, Users, Cpu, FileText, Search, Plus, Edit, Trash2, RotateCcw } from 'lucide-react';
import DashboardLayout from '../DashboardLayout';
import type { User } from '../../App';

interface AdminUserManagementProps {
  user: User;
  onLogout: () => void;
}

const navigation = [
  { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard className="w-5 h-5" /> },
  { name: 'User Management', path: '/admin/users', icon: <Users className="w-5 h-5" /> },
  { name: 'Device Management', path: '/admin/devices', icon: <Cpu className="w-5 h-5" /> },
  { name: 'System Logs', path: '/admin/logs', icon: <FileText className="w-5 h-5" /> },
];

const users = [
  { id: 1, name: 'John Adamu', email: 'john.adamu@naura.com', role: 'driver', status: 'active', vehicle: 'V001', created: '2024-01-15' },
  { id: 2, name: 'Mary Usman', email: 'mary.usman@naura.com', role: 'driver', status: 'active', vehicle: 'V002', created: '2024-01-20' },
  { id: 3, name: 'Sarah Bello', email: 'sarah.bello@transport.com', role: 'fleet', status: 'active', vehicle: null, created: '2024-02-01' },
  { id: 4, name: 'Ibrahim Sani', email: 'ibrahim.sani@naura.com', role: 'driver', status: 'warning', vehicle: 'V003', created: '2024-02-10' },
  { id: 5, name: 'FRSC Officer Kaduna', email: 'frsc@gov.ng', role: 'agency', status: 'active', vehicle: null, created: '2024-01-10' },
  { id: 6, name: 'KADSTRA Monitor', email: 'kadstra@gov.ng', role: 'agency', status: 'active', vehicle: null, created: '2024-01-10' },
  { id: 7, name: 'Grace Musa', email: 'grace.musa@naura.com', role: 'driver', status: 'active', vehicle: 'V004', created: '2024-02-15' },
  { id: 8, name: 'Transport Manager', email: 'manager@kadexpress.com', role: 'fleet', status: 'active', vehicle: null, created: '2024-02-20' },
];

export default function AdminUserManagement({ user, onLogout }: AdminUserManagementProps) {
  const [showAddModal, setShowAddModal] = useState(false);

  const getRoleBadge = (role: string) => {
    const colors = {
      driver: 'bg-blue-100 text-blue-700',
      fleet: 'bg-purple-100 text-purple-700',
      agency: 'bg-green-100 text-green-700',
      admin: 'bg-red-100 text-red-700',
    };
    return <span className={`px-3 py-1 rounded-full text-sm ${colors[role as keyof typeof colors]}`}>
      {role.charAt(0).toUpperCase() + role.slice(1)}
    </span>;
  };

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
            <h1 className="mb-2">User Management</h1>
            <p className="text-gray-600">{users.length} registered users</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add User
          </button>
        </div>

        {/* Search & Filters */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="grid md:grid-cols-4 gap-4">
            <div className="md:col-span-2 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name or email..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
              <option>All Roles</option>
              <option>Driver</option>
              <option>Fleet Manager</option>
              <option>Agency</option>
              <option>Admin</option>
            </select>
            <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
              <option>All Status</option>
              <option>Active</option>
              <option>Warning</option>
              <option>Inactive</option>
            </select>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-gray-600">User</th>
                  <th className="px-6 py-3 text-left text-gray-600">Email</th>
                  <th className="px-6 py-3 text-left text-gray-600">Role</th>
                  <th className="px-6 py-3 text-left text-gray-600">Vehicle</th>
                  <th className="px-6 py-3 text-left text-gray-600">Status</th>
                  <th className="px-6 py-3 text-left text-gray-600">Created</th>
                  <th className="px-6 py-3 text-left text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                          <span className="text-white">{user.name.charAt(0)}</span>
                        </div>
                        <span className="font-bold">{user.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{user.email}</td>
                    <td className="px-6 py-4">{getRoleBadge(user.role)}</td>
                    <td className="px-6 py-4">
                      {user.vehicle ? (
                        <span className="font-bold">{user.vehicle}</span>
                      ) : (
                        <span className="text-gray-400">N/A</span>
                      )}
                    </td>
                    <td className="px-6 py-4">{getStatusBadge(user.status)}</td>
                    <td className="px-6 py-4 text-gray-600">{user.created}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                          <Edit className="w-4 h-4 text-blue-600" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                          <RotateCcw className="w-4 h-4 text-green-600" />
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

      {/* Add User Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <h2 className="mb-6">Add New User</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Full Name</label>
                <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Email</label>
                <input type="email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Role</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option>Select role...</option>
                  <option value="driver">Driver</option>
                  <option value="fleet">Fleet Manager</option>
                  <option value="agency">Government Agency</option>
                  <option value="admin">System Admin</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Password</label>
                <input type="password" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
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
                  Add User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
