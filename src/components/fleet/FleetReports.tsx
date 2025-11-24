import { LayoutDashboard, Truck, Bell, BarChart3, Users, Settings, Download, Calendar, FileText } from 'lucide-react';
import DashboardLayout from '../DashboardLayout';
import type { User } from '../../App';

interface FleetReportsProps {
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

const reportTypes = [
  { id: 1, name: 'Daily Compliance Report', description: 'Daily summary of fleet compliance and overload incidents', format: ['PDF', 'CSV'] },
  { id: 2, name: 'Weekly Performance Report', description: 'Weekly performance metrics for all vehicles and drivers', format: ['PDF', 'CSV', 'Excel'] },
  { id: 3, name: 'Monthly Analytics Report', description: 'Comprehensive monthly analytics and trends', format: ['PDF', 'Excel'] },
  { id: 4, name: 'Driver Performance Report', description: 'Individual driver compliance and performance metrics', format: ['PDF', 'CSV'] },
  { id: 5, name: 'Vehicle Utilization Report', description: 'Vehicle usage statistics and efficiency metrics', format: ['PDF', 'Excel'] },
  { id: 6, name: 'Incident Log Report', description: 'Detailed log of all overload incidents and violations', format: ['PDF', 'CSV', 'Excel'] },
];

const recentReports = [
  { id: 1, name: 'Daily Compliance Report - Nov 19, 2024', date: '2024-11-19', size: '2.4 MB', format: 'PDF' },
  { id: 2, name: 'Weekly Performance Report - Week 46', date: '2024-11-18', size: '5.1 MB', format: 'Excel' },
  { id: 3, name: 'Driver Performance Report - Nov', date: '2024-11-17', size: '1.8 MB', format: 'PDF' },
  { id: 4, name: 'Monthly Analytics Report - October', date: '2024-11-01', size: '8.3 MB', format: 'PDF' },
];

export default function FleetReports({ user, onLogout }: FleetReportsProps) {
  return (
    <DashboardLayout user={user} onLogout={onLogout} navigation={navigation}>
      <div className="space-y-6">
        <div>
          <h1 className="mb-2">Reports & Downloads</h1>
          <p className="text-gray-600">Generate and download fleet performance reports</p>
        </div>

        {/* Generate New Report */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="mb-6">Generate New Report</h3>
          
          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-gray-700 mb-2">Report Type</label>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500">
                <option>Select report type...</option>
                {reportTypes.map(type => (
                  <option key={type.id}>{type.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Format</label>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500">
                <option>PDF</option>
                <option>CSV</option>
                <option>Excel</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Start Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input 
                  type="date" 
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">End Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input 
                  type="date" 
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          </div>

          <button className="w-full px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 flex items-center justify-center gap-2">
            <Download className="w-5 h-5" />
            Generate Report
          </button>
        </div>

        {/* Available Report Types */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="mb-6">Available Report Types</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {reportTypes.map(report => (
              <div key={report.id} className="border-2 border-gray-200 rounded-lg p-4 hover:border-emerald-500 transition-colors">
                <div className="flex items-start gap-3 mb-3">
                  <div className="bg-emerald-100 p-2 rounded-lg">
                    <FileText className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-gray-900 mb-1">{report.name}</h4>
                    <p className="text-sm text-gray-600">{report.description}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {report.format.map(format => (
                    <span key={format} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                      {format}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Reports */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h3>Recent Reports</h3>
          </div>
          <div className="divide-y divide-gray-200">
            {recentReports.map(report => (
              <div key={report.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <FileText className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="text-gray-900 mb-1">{report.name}</h4>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>{report.date}</span>
                        <span>•</span>
                        <span>{report.size}</span>
                        <span>•</span>
                        <span>{report.format}</span>
                      </div>
                    </div>
                  </div>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
