import { LayoutDashboard, Users, Cpu, FileText, Download, Filter, AlertTriangle, Info, CheckCircle, XCircle } from 'lucide-react';
import DashboardLayout from '../DashboardLayout';
import type { User } from '../../App';

interface AdminSystemLogsProps {
  user: User;
  onLogout: () => void;
}

const navigation = [
  { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard className="w-5 h-5" /> },
  { name: 'User Management', path: '/admin/users', icon: <Users className="w-5 h-5" /> },
  { name: 'Device Management', path: '/admin/devices', icon: <Cpu className="w-5 h-5" /> },
  { name: 'System Logs', path: '/admin/logs', icon: <FileText className="w-5 h-5" /> },
];

const logs = [
  { id: 1, timestamp: '2024-11-19 14:35:22', type: 'error', category: 'API', message: 'Notification service timeout - retry successful', details: 'Response time: 5.2s' },
  { id: 2, timestamp: '2024-11-19 14:30:15', type: 'success', category: 'System', message: 'Database backup completed successfully', details: 'Size: 4.2 GB, Duration: 8m 15s' },
  { id: 3, timestamp: '2024-11-19 14:25:08', type: 'info', category: 'Device', message: 'Sensor SEN-024 firmware updated to v2.1.5', details: 'Update duration: 45s' },
  { id: 4, timestamp: '2024-11-19 14:20:45', type: 'warning', category: 'API', message: 'High API request rate detected', details: '1,250 requests/min from IP 197.210.x.x' },
  { id: 5, timestamp: '2024-11-19 14:15:30', type: 'info', category: 'User', message: 'New user account created', details: 'Role: Driver, Email: john.adamu@naura.com' },
  { id: 6, timestamp: '2024-11-19 14:10:12', type: 'success', category: 'Device', message: 'Sensor SEN-008 reconnected', details: 'Downtime: 2m 15s' },
  { id: 7, timestamp: '2024-11-19 14:05:55', type: 'error', category: 'System', message: 'Failed to send SMS notification', details: 'Recipient: +234 801 234 5678, Retrying...' },
  { id: 8, timestamp: '2024-11-19 14:00:40', type: 'warning', category: 'Device', message: 'Low battery alert - SEN-005', details: 'Battery level: 20%' },
  { id: 9, timestamp: '2024-11-19 13:55:28', type: 'info', category: 'System', message: 'Scheduled maintenance completed', details: 'Services restarted successfully' },
  { id: 10, timestamp: '2024-11-19 13:50:15', type: 'success', category: 'User', message: 'Password reset successful', details: 'User: mary.usman@naura.com' },
  { id: 11, timestamp: '2024-11-19 13:45:03', type: 'warning', category: 'API', message: 'Location service degraded performance', details: 'Response time: 340ms (Normal: <150ms)' },
  { id: 12, timestamp: '2024-11-19 13:40:50', type: 'info', category: 'Device', message: 'Calibration completed - SEN-001', details: 'Variance: ±0.02%' },
];

export default function AdminSystemLogs({ user, onLogout }: AdminSystemLogsProps) {
  const getLogIcon = (type: string) => {
    switch (type) {
      case 'error':
        return <XCircle className="w-5 h-5 text-red-600" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      default:
        return <Info className="w-5 h-5 text-blue-600" />;
    }
  };

  const getLogStyle = (type: string) => {
    switch (type) {
      case 'error':
        return 'border-red-200 bg-red-50';
      case 'warning':
        return 'border-yellow-200 bg-yellow-50';
      case 'success':
        return 'border-green-200 bg-green-50';
      default:
        return 'border-blue-200 bg-blue-50';
    }
  };

  const getCategoryBadge = (category: string) => {
    const colors = {
      API: 'bg-purple-100 text-purple-700',
      System: 'bg-blue-100 text-blue-700',
      Device: 'bg-green-100 text-green-700',
      User: 'bg-orange-100 text-orange-700',
    };
    return <span className={`px-2 py-1 rounded text-xs ${colors[category as keyof typeof colors]}`}>
      {category}
    </span>;
  };

  const errorCount = logs.filter(l => l.type === 'error').length;
  const warningCount = logs.filter(l => l.type === 'warning').length;
  const infoCount = logs.filter(l => l.type === 'info').length;

  return (
    <DashboardLayout user={user} onLogout={onLogout} navigation={navigation}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="mb-2">System Logs & Events</h1>
            <p className="text-gray-600">Real-time system activity monitoring</p>
          </div>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
            <Download className="w-5 h-5" />
            Export Logs
          </button>
        </div>

        {/* Summary */}
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-red-100 p-2 rounded-lg">
                <XCircle className="w-5 h-5 text-red-600" />
              </div>
              <span className="text-gray-600">Errors</span>
            </div>
            <div className="text-3xl font-bold text-red-600">{errorCount}</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-yellow-100 p-2 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
              </div>
              <span className="text-gray-600">Warnings</span>
            </div>
            <div className="text-3xl font-bold text-yellow-600">{warningCount}</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Info className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-gray-600">Info</span>
            </div>
            <div className="text-3xl font-bold text-blue-600">{infoCount}</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-green-100 p-2 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-gray-600">Total Events</span>
            </div>
            <div className="text-3xl font-bold">{logs.length}</div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="grid md:grid-cols-4 gap-4">
            <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
              <option>All Types</option>
              <option>Error</option>
              <option>Warning</option>
              <option>Info</option>
              <option>Success</option>
            </select>
            <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
              <option>All Categories</option>
              <option>API</option>
              <option>System</option>
              <option>Device</option>
              <option>User</option>
            </select>
            <input 
              type="datetime-local"
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            <button className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2">
              <Filter className="w-5 h-5" />
              Apply Filters
            </button>
          </div>
        </div>

        {/* Logs List */}
        <div className="space-y-3">
          {logs.map((log) => (
            <div
              key={log.id}
              className={`border-2 rounded-lg p-4 ${getLogStyle(log.type)}`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-2 rounded-lg ${
                  log.type === 'error' ? 'bg-red-100' :
                  log.type === 'warning' ? 'bg-yellow-100' :
                  log.type === 'success' ? 'bg-green-100' : 'bg-blue-100'
                }`}>
                  {getLogIcon(log.type)}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        {getCategoryBadge(log.category)}
                        <span className="text-xs text-gray-500">{log.timestamp}</span>
                      </div>
                      <p className="text-gray-900 mb-1">{log.message}</p>
                      <p className="text-sm text-gray-600">{log.details}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="flex justify-center">
          <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">
            Load More Logs
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
