import { LayoutDashboard, FileText, Shield, AlertTriangle, Flag, MapPin, Phone } from 'lucide-react';
import DashboardLayout from '../DashboardLayout';
import type { User } from '../../App';

interface AgencyEnforcementProps {
  user: User;
  onLogout: () => void;
}

const navigation = [
  { name: 'Dashboard', path: '/agency', icon: <LayoutDashboard className="w-5 h-5" /> },
  { name: 'Incident Log', path: '/agency/incidents', icon: <AlertTriangle className="w-5 h-5" /> },
  { name: 'Compliance', path: '/agency/compliance', icon: <FileText className="w-5 h-5" /> },
  { name: 'Enforcement', path: '/agency/enforcement', icon: <Shield className="w-5 h-5" /> },
];

const flaggedVehicles = [
  { id: 1, vehicle: 'V003', driver: 'Ibrahim Sani', company: 'TransKaduna Ltd', violations: 15, lastIncident: '30 mins ago', location: 'Kawo', priority: 'high' },
  { id: 2, vehicle: 'V011', driver: 'Mary Usman', company: 'TransKaduna Ltd', violations: 12, lastIncident: '2 hours ago', location: 'Sabon Gari', priority: 'high' },
  { id: 3, vehicle: 'V025', driver: 'Fatima Hassan', company: 'Northern Logistics', violations: 9, lastIncident: '1 day ago', location: 'Kawo', priority: 'medium' },
  { id: 4, vehicle: 'V032', driver: 'Daniel Yusuf', company: 'FastMove Ltd', violations: 8, lastIncident: '6 hours ago', location: 'Zaria Road', priority: 'medium' },
  { id: 5, vehicle: 'V008', driver: 'Ruth Ibrahim', company: 'Kaduna Express', violations: 7, lastIncident: '1 hour ago', location: 'Tudun Wada', priority: 'medium' },
];

const suggestedRoutes = [
  { route: 'Kawo - Kaduna Central', priority: 'High', vehicles: 8, reason: 'Multiple repeat offenders in area' },
  { route: 'Zaria Road Corridor', priority: 'Medium', vehicles: 5, reason: 'High traffic volume zone' },
  { route: 'Sabon Gari - Barnawa', priority: 'Medium', vehicles: 4, reason: 'Recent compliance drop' },
  { route: 'Tudun Wada Industrial', priority: 'Low', vehicles: 3, reason: 'Routine monitoring' },
];

const partnerAgencies = [
  { agency: 'FRSC Kaduna', contact: '+234 700 FRSC CALL', status: 'active' },
  { agency: 'KADSTRA', contact: '+234 803 123 4567', status: 'active' },
  { agency: 'Ministry of Transport', contact: '+234 802 234 5678', status: 'active' },
  { agency: 'Kaduna State Police', contact: '+234 801 345 6789', status: 'active' },
];

export default function AgencyEnforcement({ user, onLogout }: AgencyEnforcementProps) {
  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
      case 'High':
        return <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm">High Priority</span>;
      case 'medium':
      case 'Medium':
        return <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">Medium Priority</span>;
      case 'low':
      case 'Low':
        return <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">Low Priority</span>;
      default:
        return null;
    }
  };

  return (
    <DashboardLayout user={user} onLogout={onLogout} navigation={navigation}>
      <div className="space-y-6">
        <div>
          <h1 className="mb-2">Enforcement Console</h1>
          <p className="text-gray-600">Field enforcement coordination and partner communication</p>
        </div>

        {/* Flagged Vehicles */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h3>Flagged Vehicles - Repeat Offenders</h3>
            <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full">{flaggedVehicles.length} Vehicles</span>
          </div>
          <div className="space-y-4">
            {flaggedVehicles.map((vehicle) => (
              <div
                key={vehicle.id}
                className="border-2 border-red-200 bg-red-50 rounded-lg p-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold">
                      {vehicle.vehicle}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="text-gray-900">{vehicle.driver}</h4>
                        <span className="text-gray-600">•</span>
                        <span className="text-gray-600">{vehicle.company}</span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Flag className="w-4 h-4 text-red-600" />
                          <strong className="text-red-600">{vehicle.violations}</strong> violations
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {vehicle.location}
                        </span>
                        <span>Last incident: {vehicle.lastIncident}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {getPriorityBadge(vehicle.priority)}
                    <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
                      Take Action
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Suggested Routes for Field Checks */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="mb-6">Suggested Routes for Field Enforcement</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {suggestedRoutes.map((route, index) => (
              <div key={index} className="border-2 border-gray-200 rounded-lg p-4 hover:border-blue-500 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <MapPin className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="text-gray-900">{route.route}</h4>
                      <p className="text-sm text-gray-600">{route.vehicles} flagged vehicles</p>
                    </div>
                  </div>
                  {getPriorityBadge(route.priority)}
                </div>
                <p className="text-sm text-gray-600 mb-3">{route.reason}</p>
                <button className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  Deploy Checkpoint
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Partner Agencies Communication */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="mb-6">Partner Agencies & Communication</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {partnerAgencies.map((partner, index) => (
              <div key={index} className="border-2 border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="bg-emerald-100 p-2 rounded-lg">
                      <Shield className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <h4 className="text-gray-900">{partner.agency}</h4>
                      <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                        <Phone className="w-4 h-4" />
                        {partner.contact}
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                    {partner.status}
                  </span>
                </div>
                <div className="flex gap-2 pt-3 border-t border-gray-200">
                  <button className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                    Contact
                  </button>
                  <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">
                    Share Alert
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-gradient-to-r from-blue-50 to-emerald-50 border-2 border-blue-200 rounded-xl p-6">
          <h3 className="mb-4">Quick Enforcement Actions</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <button className="px-6 py-3 bg-white border-2 border-blue-300 rounded-lg hover:bg-blue-50">
              Request Roadblock
            </button>
            <button className="px-6 py-3 bg-white border-2 border-blue-300 rounded-lg hover:bg-blue-50">
              Alert All Partners
            </button>
            <button className="px-6 py-3 bg-white border-2 border-blue-300 rounded-lg hover:bg-blue-50">
              Emergency Broadcast
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
