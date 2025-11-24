import { LayoutDashboard, Truck, Bell, BarChart3, Users, Settings, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import DashboardLayout from '../DashboardLayout';
import type { User } from '../../App';

interface FleetAnalyticsProps {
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

const monthlyData = [
  { month: 'Jan', overloads: 12, trips: 450, compliance: 97.3 },
  { month: 'Feb', overloads: 8, trips: 480, compliance: 98.3 },
  { month: 'Mar', overloads: 15, trips: 520, compliance: 97.1 },
  { month: 'Apr', overloads: 6, trips: 490, compliance: 98.8 },
  { month: 'May', overloads: 10, trips: 510, compliance: 98.0 },
  { month: 'Jun', overloads: 9, trips: 500, compliance: 98.2 },
];

const vehicleRanking = [
  { vehicle: 'V001', compliance: 99.2, overloads: 2 },
  { vehicle: 'V006', compliance: 98.8, overloads: 3 },
  { vehicle: 'V004', compliance: 98.5, overloads: 4 },
  { vehicle: 'V007', compliance: 97.9, overloads: 5 },
  { vehicle: 'V002', compliance: 96.5, overloads: 8 },
  { vehicle: 'V005', compliance: 95.8, overloads: 10 },
  { vehicle: 'V003', compliance: 94.2, overloads: 15 },
  { vehicle: 'V008', compliance: 93.5, overloads: 18 },
];

const statusDistribution = [
  { name: 'Safe', value: 65, color: '#10b981' },
  { name: 'Warning', value: 25, color: '#f59e0b' },
  { name: 'Overload', value: 10, color: '#ef4444' },
];

export default function FleetAnalytics({ user, onLogout }: FleetAnalyticsProps) {
  return (
    <DashboardLayout user={user} onLogout={onLogout} navigation={navigation}>
      <div className="space-y-6">
        {/* Key Metrics */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-100 p-3 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-green-600 flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                +2.5%
              </span>
            </div>
            <div className="text-3xl font-bold mb-1">98.2%</div>
            <p className="text-gray-600">Overall Compliance</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-red-100 p-3 rounded-lg">
                <TrendingDown className="w-6 h-6 text-red-600" />
              </div>
              <span className="text-green-600 flex items-center gap-1">
                <TrendingDown className="w-4 h-4" />
                -15%
              </span>
            </div>
            <div className="text-3xl font-bold mb-1">60</div>
            <p className="text-gray-600">Overloads This Month</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-purple-100 p-3 rounded-lg">
                <DollarSign className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-red-600 flex items-center gap-1">
                <TrendingDown className="w-4 h-4" />
                ₦2.4M
              </span>
            </div>
            <div className="text-3xl font-bold mb-1">₦8.6M</div>
            <p className="text-gray-600">Potential Fines Avoided</p>
          </div>
        </div>

        {/* Monthly Trends */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="mb-6">Monthly Overload Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="overloads" fill="#ef4444" name="Overload Incidents" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Compliance Trend */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="mb-6">Compliance Rate Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis domain={[90, 100]} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="compliance" stroke="#10b981" strokeWidth={2} name="Compliance %" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Status Distribution */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="mb-6">Current Fleet Status Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Vehicle Ranking */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="mb-6">Vehicle Compliance Ranking</h3>
            <div className="space-y-3 max-h-[300px] overflow-y-auto">
              {vehicleRanking.map((vehicle, index) => (
                <div key={vehicle.vehicle} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    index < 3 ? 'bg-emerald-600 text-white' : 'bg-gray-300 text-gray-700'
                  }`}>
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold">{vehicle.vehicle}</p>
                    <p className="text-sm text-gray-600">{vehicle.overloads} overload incidents</p>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${
                      vehicle.compliance >= 98 ? 'text-green-600' :
                      vehicle.compliance >= 95 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {vehicle.compliance}%
                    </p>
                    <p className="text-xs text-gray-500">Compliance</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cost Impact */}
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 border border-emerald-200">
          <h3 className="mb-4">Cost Impact Dashboard</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg p-4">
              <p className="text-gray-600 mb-2">Fines Avoided</p>
              <p className="text-2xl font-bold text-green-600">₦8.6M</p>
              <p className="text-sm text-gray-500 mt-1">This month</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <p className="text-gray-600 mb-2">Potential Penalties</p>
              <p className="text-2xl font-bold text-red-600">₦1.2M</p>
              <p className="text-sm text-gray-500 mt-1">From current violations</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <p className="text-gray-600 mb-2">System ROI</p>
              <p className="text-2xl font-bold text-purple-600">385%</p>
              <p className="text-sm text-gray-500 mt-1">Year-to-date</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
