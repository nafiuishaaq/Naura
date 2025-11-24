import { LayoutDashboard, FileText, Shield, AlertTriangle, MapPin, Calendar, Download, Filter } from 'lucide-react';
import DashboardLayout from '../DashboardLayout';
import type { User } from '../../App';

interface AgencyIncidentLogProps {
  user: User;
  onLogout: () => void;
}

const navigation = [
  { name: 'Dashboard', path: '/agency', icon: <LayoutDashboard className="w-5 h-5" /> },
  { name: 'Incident Log', path: '/agency/incidents', icon: <AlertTriangle className="w-5 h-5" /> },
  { name: 'Compliance', path: '/agency/compliance', icon: <FileText className="w-5 h-5" /> },
  { name: 'Enforcement', path: '/agency/enforcement', icon: <Shield className="w-5 h-5" /> },
];

const incidents = [
  { id: 1, timestamp: '2024-11-19 14:30', vehicle: 'V003', driver: 'Ibrahim Sani', company: 'TransKaduna Ltd', location: 'Kawo', weight: 19200, maxWeight: 18000, severity: 'critical', status: 'pending' },
  { id: 2, timestamp: '2024-11-19 13:15', vehicle: 'V008', driver: 'Ruth Ibrahim', company: 'Kaduna Express', location: 'Tudun Wada', weight: 18100, maxWeight: 18000, severity: 'medium', status: 'pending' },
  { id: 3, timestamp: '2024-11-19 11:45', vehicle: 'V021', driver: 'Ahmed Bello', company: 'Northern Logistics', location: 'Kaduna Central', weight: 19800, maxWeight: 18000, severity: 'critical', status: 'flagged' },
  { id: 4, timestamp: '2024-11-19 10:20', vehicle: 'V015', driver: 'Grace Musa', company: 'SafeHaul Transport', location: 'Barnawa', weight: 18300, maxWeight: 18000, severity: 'low', status: 'resolved' },
  { id: 5, timestamp: '2024-11-19 09:00', vehicle: 'V032', driver: 'Daniel Yusuf', company: 'FastMove Ltd', location: 'Zaria Road', weight: 18500, maxWeight: 18000, severity: 'medium', status: 'flagged' },
  { id: 6, timestamp: '2024-11-18 17:30', vehicle: 'V011', driver: 'Mary Usman', company: 'TransKaduna Ltd', location: 'Sabon Gari', weight: 20100, maxWeight: 18000, severity: 'critical', status: 'flagged' },
  { id: 7, timestamp: '2024-11-18 16:15', vehicle: 'V007', driver: 'John Adamu', company: 'Reliable Transit', location: 'Ungwan Rimi', weight: 18200, maxWeight: 18000, severity: 'low', status: 'resolved' },
  { id: 8, timestamp: '2024-11-18 14:00', vehicle: 'V025', driver: 'Fatima Hassan', company: 'Northern Logistics', location: 'Kawo', weight: 19500, maxWeight: 18000, severity: 'critical', status: 'resolved' },
];

export default function AgencyIncidentLog({ user, onLogout }: AgencyIncidentLogProps) {
  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm">Critical</span>;
      case 'medium':
        return <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">Medium</span>;
      case 'low':
        return <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">Low</span>;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Pending</span>;
      case 'flagged':
        return <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm">Flagged</span>;
      case 'resolved':
        return <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">Resolved</span>;
      default:
        return null;
    }
  };

  return (
    <DashboardLayout user={user} onLogout={onLogout} navigation={navigation}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="mb-2">Overload Incident Log</h1>
            <p className="text-gray-600">{incidents.length} incidents recorded</p>
          </div>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
            <Download className="w-5 h-5" />
            Export Log
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="grid md:grid-cols-4 gap-4">
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="date"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
              <option>All Severities</option>
              <option>Critical</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
            <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
              <option>All Locations</option>
              <option>Kaduna Central</option>
              <option>Kawo</option>
              <option>Zaria Road</option>
            </select>
            <button className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2">
              <Filter className="w-5 h-5" />
              More Filters
            </button>
          </div>
        </div>

        {/* Incidents Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-gray-600">Timestamp</th>
                  <th className="px-6 py-3 text-left text-gray-600">Vehicle</th>
                  <th className="px-6 py-3 text-left text-gray-600">Driver</th>
                  <th className="px-6 py-3 text-left text-gray-600">Company</th>
                  <th className="px-6 py-3 text-left text-gray-600">Location</th>
                  <th className="px-6 py-3 text-left text-gray-600">Overload</th>
                  <th className="px-6 py-3 text-left text-gray-600">Severity</th>
                  <th className="px-6 py-3 text-left text-gray-600">Status</th>
                  <th className="px-6 py-3 text-left text-gray-600">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {incidents.map((incident) => (
                  <tr key={incident.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-600">{incident.timestamp}</td>
                    <td className="px-6 py-4 font-bold">{incident.vehicle}</td>
                    <td className="px-6 py-4">{incident.driver}</td>
                    <td className="px-6 py-4 text-gray-600">{incident.company}</td>
                    <td className="px-6 py-4">
                      <span className="flex items-center gap-1 text-gray-600">
                        <MapPin className="w-4 h-4" />
                        {incident.location}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-red-600 font-bold">
                        +{(incident.weight - incident.maxWeight).toLocaleString()} kg
                      </span>
                    </td>
                    <td className="px-6 py-4">{getSeverityBadge(incident.severity)}</td>
                    <td className="px-6 py-4">{getStatusBadge(incident.status)}</td>
                    <td className="px-6 py-4">
                      <button className="text-blue-600 hover:underline text-sm">View Details</button>
                    </td>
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
