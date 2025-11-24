import { LayoutDashboard, Users, Cpu, FileText, Activity, TrendingUp, Server, Database } from 'lucide-react';
import DashboardLayout from '../DashboardLayout';
import type { User } from '../../App';

interface AdminDashboardProps {
  user: User;
  onLogout: () => void;
}

const navigation = [
  { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard className="w-5 h-5" /> },
  { name: 'User Management', path: '/admin/users', icon: <Users className="w-5 h-5" /> },
  { name: 'Device Management', path: '/admin/devices', icon: <Cpu className="w-5 h-5" /> },
  { name: 'System Logs', path: '/admin/logs', icon: <FileText className="w-5 h-5" /> },
];

const systemStats = {
  totalUsers: 156,
  registeredVehicles: 240,
  activeSensors: 232,
  offlineSensors: 8,
  serverUptime: '99.8%',
  dataStorageUsed: '68%',
};

const recentActivity = [
  { id: 1, type: 'user', action: 'New driver registered', detail: 'John Adamu - V001', time: '10 mins ago' },
  { id: 2, type: 'device', action: 'Sensor online', detail: 'SEN-024 connected', time: '25 mins ago' },
  { id: 3, type: 'system', action: 'Database backup completed', detail: 'Size: 4.2 GB', time: '1 hour ago' },
  { id: 4, type: 'user', action: 'Password reset', detail: 'user@example.com', time: '2 hours ago' },
  { id: 5, type: 'device', action: 'Firmware update', detail: 'SEN-001 to v2.1.5', time: '3 hours ago' },
];

const apiHealthChecks = [
  { endpoint: 'Authentication API', status: 'healthy', responseTime: '45ms', uptime: '100%' },
  { endpoint: 'Weight Sensor API', status: 'healthy', responseTime: '89ms', uptime: '99.9%' },
  { endpoint: 'Location Services', status: 'healthy', responseTime: '120ms', uptime: '99.8%' },
  { endpoint: 'Notification Service', status: 'degraded', responseTime: '340ms', uptime: '98.5%' },
  { endpoint: 'Data Analytics API', status: 'healthy', responseTime: '156ms', uptime: '99.9%' },
];

export default function AdminDashboard({ user, onLogout }: AdminDashboardProps) {
  return (
    <DashboardLayout user={user} onLogout={onLogout} navigation={navigation}>
      <div className="space-y-6">
        <div>
          <h1 className="mb-2">System Administration</h1>
          <p className="text-gray-600">NAURA IoT Monitoring System - KAD-ICT Control Panel</p>
        </div>

        {/* System Overview */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-gray-600">Total Users</span>
            </div>
            <div className="text-3xl font-bold">{systemStats.totalUsers}</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-purple-100 p-2 rounded-lg">
                <Activity className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-gray-600">Registered Vehicles</span>
            </div>
            <div className="text-3xl font-bold">{systemStats.registeredVehicles}</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-green-100 p-2 rounded-lg">
                <Cpu className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-gray-600">Active Sensors</span>
            </div>
            <div className="text-3xl font-bold text-green-600">{systemStats.activeSensors}</div>
            <p className="text-sm text-red-600 mt-1">{systemStats.offlineSensors} offline</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-emerald-100 p-2 rounded-lg">
                <Server className="w-5 h-5 text-emerald-600" />
              </div>
              <span className="text-gray-600">Server Uptime</span>
            </div>
            <div className="text-3xl font-bold text-emerald-600">{systemStats.serverUptime}</div>
          </div>
        </div>

        {/* Data Server Health */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="mb-6">Data Server Health</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200">
              <div className="flex items-center justify-between mb-3">
                <span className="text-gray-700">Storage Usage</span>
                <Database className="w-5 h-5 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-green-600 mb-2">{systemStats.dataStorageUsed}</div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-green-500" style={{ width: systemStats.dataStorageUsed }}></div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
              <div className="flex items-center justify-between mb-3">
                <span className="text-gray-700">CPU Usage</span>
                <Activity className="w-5 h-5 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-blue-600 mb-2">42%</div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500" style={{ width: '42%' }}></div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
              <div className="flex items-center justify-between mb-3">
                <span className="text-gray-700">Memory Usage</span>
                <Server className="w-5 h-5 text-purple-600" />
              </div>
              <div className="text-2xl font-bold text-purple-600 mb-2">56%</div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-purple-500" style={{ width: '56%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* API Health Checks */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="mb-6">API Health Status</h3>
            <div className="space-y-3">
              {apiHealthChecks.map((api, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-gray-900">{api.endpoint}</h4>
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      api.status === 'healthy' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {api.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>Response: {api.responseTime}</span>
                    <span>•</span>
                    <span>Uptime: {api.uptime}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="mb-6">Recent System Activity</h3>
            <div className="space-y-3">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className={`p-2 rounded-lg ${
                    activity.type === 'user' ? 'bg-blue-100' :
                    activity.type === 'device' ? 'bg-purple-100' : 'bg-green-100'
                  }`}>
                    {activity.type === 'user' ? <Users className="w-4 h-4 text-blue-600" /> :
                     activity.type === 'device' ? <Cpu className="w-4 h-4 text-purple-600" /> :
                     <Server className="w-4 h-4 text-green-600" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-900">{activity.action}</p>
                    <p className="text-sm text-gray-600">{activity.detail}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
