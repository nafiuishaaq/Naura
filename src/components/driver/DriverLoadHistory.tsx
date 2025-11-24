import { Gauge, Clock, AlertTriangle, Scale, Calendar } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import DashboardLayout from '../DashboardLayout';
import type { User } from '../../App';

interface DriverLoadHistoryProps {
  user: User;
  onLogout: () => void;
}

const navigation = [
  { name: 'Dashboard', path: '/driver', icon: <Gauge className="w-5 h-5" /> },
  { name: 'Load History', path: '/driver/history', icon: <Clock className="w-5 h-5" /> },
  { name: 'Report Issue', path: '/driver/report-issue', icon: <AlertTriangle className="w-5 h-5" /> },
  { name: 'Settings', path: '/driver/settings', icon: <Scale className="w-5 h-5" /> },
];

const dailyData = [
  { time: '08:00', weight: 12500 },
  { time: '09:00', weight: 14200 },
  { time: '10:00', weight: 15800 },
  { time: '11:00', weight: 17200 },
  { time: '12:00', weight: 16500 },
  { time: '13:00', weight: 15100 },
  { time: '14:00', weight: 16800 },
  { time: '15:00', weight: 18500 },
  { time: '16:00', weight: 17900 },
  { time: '17:00', weight: 14200 },
];

const weeklyData = [
  { day: 'Mon', avgWeight: 15200, overloads: 1 },
  { day: 'Tue', avgWeight: 16800, overloads: 2 },
  { day: 'Wed', avgWeight: 14500, overloads: 0 },
  { day: 'Thu', avgWeight: 17200, overloads: 3 },
  { day: 'Fri', avgWeight: 15900, overloads: 1 },
  { day: 'Sat', avgWeight: 16300, overloads: 1 },
  { day: 'Sun', avgWeight: 13800, overloads: 0 },
];

const loadHistory = [
  { id: 1, date: '2024-11-19', time: '14:30', weight: 17800, status: 'safe', duration: '4h 15m' },
  { id: 2, date: '2024-11-19', time: '09:15', weight: 18900, status: 'overload', duration: '3h 45m' },
  { id: 3, date: '2024-11-18', time: '16:20', weight: 15200, status: 'safe', duration: '5h 10m' },
  { id: 4, date: '2024-11-18', time: '11:00', weight: 16500, status: 'warning', duration: '4h 30m' },
  { id: 5, date: '2024-11-17', time: '13:45', weight: 14800, status: 'safe', duration: '3h 55m' },
  { id: 6, date: '2024-11-17', time: '08:30', weight: 17200, status: 'safe', duration: '4h 20m' },
  { id: 7, date: '2024-11-16', time: '15:10', weight: 19100, status: 'overload', duration: '2h 40m' },
  { id: 8, date: '2024-11-16', time: '10:00', weight: 15900, status: 'safe', duration: '5h 00m' },
];

export default function DriverLoadHistory({ user, onLogout }: DriverLoadHistoryProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'safe':
        return <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">Safe</span>;
      case 'warning':
        return <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">Warning</span>;
      case 'overload':
        return <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm">Overload</span>;
      default:
        return null;
    }
  };

  const totalOverloads = weeklyData.reduce((sum, day) => sum + day.overloads, 0);
  const avgWeight = Math.round(weeklyData.reduce((sum, day) => sum + day.avgWeight, 0) / weeklyData.length);

  return (
    <DashboardLayout user={user} onLogout={onLogout} navigation={navigation}>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Summary Stats */}
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Scale className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-gray-600">Avg Weight</span>
            </div>
            <div className="text-2xl font-bold">{avgWeight.toLocaleString()} kg</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-red-100 p-2 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <span className="text-gray-600">Overloads</span>
            </div>
            <div className="text-2xl font-bold">{totalOverloads}</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-green-100 p-2 rounded-lg">
                <Clock className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-gray-600">Total Trips</span>
            </div>
            <div className="text-2xl font-bold">{loadHistory.length}</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-purple-100 p-2 rounded-lg">
                <Calendar className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-gray-600">This Week</span>
            </div>
            <div className="text-2xl font-bold">24 trips</div>
          </div>
        </div>

        {/* Today's Load Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="mb-6">Today's Load Pattern</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="weight" stroke="#10b981" fill="#d1fae5" />
            </AreaChart>
          </ResponsiveContainer>
          <div className="mt-4 flex items-center justify-center gap-8 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-200 rounded"></div>
              <span className="text-gray-600">Safe Zone (0-16,000 kg)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-yellow-200 rounded"></div>
              <span className="text-gray-600">Warning (16,000-18,000 kg)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-200 rounded"></div>
              <span className="text-gray-600">Overload ({'>'}18,000 kg)</span>
            </div>
          </div>
        </div>

        {/* Weekly Overview */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="mb-6">Weekly Average Weight</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="avgWeight" stroke="#059669" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Load History Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h3>Load History</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-gray-600">Date</th>
                  <th className="px-6 py-3 text-left text-gray-600">Time</th>
                  <th className="px-6 py-3 text-left text-gray-600">Weight</th>
                  <th className="px-6 py-3 text-left text-gray-600">Duration</th>
                  <th className="px-6 py-3 text-left text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {loadHistory.map((record) => (
                  <tr key={record.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">{record.date}</td>
                    <td className="px-6 py-4">{record.time}</td>
                    <td className="px-6 py-4 font-bold">{record.weight.toLocaleString()} kg</td>
                    <td className="px-6 py-4 text-gray-600">{record.duration}</td>
                    <td className="px-6 py-4">{getStatusBadge(record.status)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}