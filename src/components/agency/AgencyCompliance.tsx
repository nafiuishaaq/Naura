import { LayoutDashboard, FileText, Shield, AlertTriangle, Download, TrendingUp } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import DashboardLayout from '../DashboardLayout';
import type { User } from '../../App';

interface AgencyComplianceProps {
  user: User;
  onLogout: () => void;
}

const navigation = [
  { name: 'Dashboard', path: '/agency', icon: <LayoutDashboard className="w-5 h-5" /> },
  { name: 'Incident Log', path: '/agency/incidents', icon: <AlertTriangle className="w-5 h-5" /> },
  { name: 'Compliance', path: '/agency/compliance', icon: <FileText className="w-5 h-5" /> },
  { name: 'Enforcement', path: '/agency/enforcement', icon: <Shield className="w-5 h-5" /> },
];

const monthlyCompliance = [
  { month: 'Jun', compliance: 83.2, incidents: 142 },
  { month: 'Jul', compliance: 85.1, incidents: 128 },
  { month: 'Aug', compliance: 86.8, incidents: 115 },
  { month: 'Sep', compliance: 87.5, incidents: 108 },
  { month: 'Oct', compliance: 88.9, incidents: 95 },
  { month: 'Nov', compliance: 90.2, incidents: 82 },
];

const companyCompliance = [
  { company: 'SafeHaul Transport', compliance: 96.8, violations: 8 },
  { company: 'Kaduna Express', compliance: 94.2, violations: 15 },
  { company: 'Reliable Transit', compliance: 92.5, violations: 22 },
  { company: 'TransKaduna Ltd', compliance: 88.7, violations: 35 },
  { company: 'FastMove Ltd', compliance: 85.3, violations: 48 },
  { company: 'Northern Logistics', compliance: 82.1, violations: 62 },
];

export default function AgencyCompliance({ user, onLogout }: AgencyComplianceProps) {
  return (
    <DashboardLayout user={user} onLogout={onLogout} navigation={navigation}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="mb-2">Compliance Overview</h1>
            <p className="text-gray-600">State-wide transport compliance monitoring</p>
          </div>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
            <Download className="w-5 h-5" />
            Export Report
          </button>
        </div>

        {/* Summary Stats */}
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-100 p-3 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-green-600 text-sm">+4.8%</span>
            </div>
            <div className="text-3xl font-bold mb-1">90.2%</div>
            <p className="text-gray-600">Overall Compliance</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-red-100 p-3 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
              <span className="text-green-600 text-sm">-13.7%</span>
            </div>
            <div className="text-3xl font-bold mb-1">82</div>
            <p className="text-gray-600">Violations This Month</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">23</div>
            <p className="text-gray-600">Registered Companies</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-purple-100 p-3 rounded-lg">
                <Shield className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">240</div>
            <p className="text-gray-600">Monitored Vehicles</p>
          </div>
        </div>

        {/* Compliance Trend */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="mb-6">Compliance Trend (6 Months)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyCompliance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis domain={[70, 100]} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="compliance" stroke="#10b981" strokeWidth={2} name="Compliance %" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly Incidents */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="mb-6">Monthly Violation Incidents</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyCompliance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="incidents" fill="#ef4444" name="Violations" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Company Compliance Ranking */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="mb-6">Transport Company Compliance Ranking</h3>
          <div className="space-y-4">
            {companyCompliance.map((company, index) => (
              <div key={company.company} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  index < 3 ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-700'
                }`}>
                  {index + 1}
                </div>
                <div className="flex-1">
                  <h4 className="text-gray-900 mb-1">{company.company}</h4>
                  <p className="text-sm text-gray-600">{company.violations} violations</p>
                </div>
                <div className="text-right">
                  <p className={`text-2xl font-bold ${
                    company.compliance >= 95 ? 'text-green-600' :
                    company.compliance >= 90 ? 'text-blue-600' :
                    company.compliance >= 85 ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {company.compliance}%
                  </p>
                  <p className="text-xs text-gray-500">Compliance Rate</p>
                </div>
                <div className="w-40">
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${
                        company.compliance >= 95 ? 'bg-green-500' :
                        company.compliance >= 90 ? 'bg-blue-500' :
                        company.compliance >= 85 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${company.compliance}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
