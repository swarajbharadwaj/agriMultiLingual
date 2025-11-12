import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tractor, FileText, Upload, MapPin, User, ChevronRight } from 'lucide-react';

interface CustomerDashboardProps {
  onNavigate: (screen: string) => void;
}

export function CustomerDashboard({ onNavigate }: CustomerDashboardProps) {
  const modules = [
    {
      id: 'apply',
      title: 'Apply for Agri Loan',
      description: 'Start your new loan application',
      icon: Tractor,
      color: 'from-green-500 to-green-600',
      screen: 'loan-application',
    },
    {
      id: 'applications',
      title: 'View My Applications',
      description: 'Track your loan applications',
      icon: FileText,
      color: 'from-blue-500 to-blue-600',
      screen: 'customer-dashboard',
    },
    {
      id: 'documents',
      title: 'Upload Documents',
      description: 'Manage your documents',
      icon: Upload,
      color: 'from-purple-500 to-purple-600',
      screen: 'customer-dashboard',
    },
    {
      id: 'verification',
      title: 'Land Verification Status',
      description: 'Check land verification progress',
      icon: MapPin,
      color: 'from-orange-500 to-orange-600',
      screen: 'land-verification',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-600 to-green-700 flex items-center justify-center">
                <User className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-gray-900">Swaraj Kumar</h1>
                <p className="text-sm text-gray-500">Customer ID: AGRI23452</p>
              </div>
            </div>
            <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100 px-4 py-2 rounded-xl">
              Last Status: Under Geo Verification
            </Badge>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="mb-8">
          <h2 className="text-gray-900 mb-2">Dashboard</h2>
          <p className="text-gray-600">
            Welcome back! Manage your agri loan applications here.
          </p>
        </div>

        {/* Module Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {modules.map((module) => {
            const Icon = module.icon;
            return (
              <Card
                key={module.id}
                className="border-0 shadow-lg hover:shadow-2xl transition-all cursor-pointer rounded-3xl overflow-hidden group"
                onClick={() => onNavigate(module.screen)}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${module.color} flex items-center justify-center mb-4`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-green-600 transition-colors" />
                  </div>
                  <CardTitle className="text-gray-900">{module.title}</CardTitle>
                  <CardDescription>{module.description}</CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>

        {/* Recent Activity */}
        <div className="mt-12">
          <h3 className="text-gray-900 mb-6">Recent Activity</h3>
          <Card className="border-0 shadow-lg rounded-3xl">
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-gray-900">Land Verification In Progress</p>
                      <p className="text-sm text-gray-500">Application #AG-23452</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500">2 hours ago</p>
                </div>
                <div className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                      <Upload className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-gray-900">Documents Uploaded Successfully</p>
                      <p className="text-sm text-gray-500">3 documents verified</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500">5 hours ago</p>
                </div>
                <div className="flex items-center justify-between py-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-gray-900">Application Submitted</p>
                      <p className="text-sm text-gray-500">Loan amount: ₹1,50,000</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500">1 day ago</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
