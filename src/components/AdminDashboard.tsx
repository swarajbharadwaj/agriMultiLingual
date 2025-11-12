import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  AlertTriangle,
  FileText,
  MapPin,
  Shield,
  Users
} from 'lucide-react';

interface AdminDashboardProps {
  onNavigate: (screen: string) => void;
}

export function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const stats = [
    {
      title: 'Applications Today',
      value: '185',
      icon: FileText,
      color: 'from-blue-500 to-blue-600',
      change: '+12%',
    },
    {
      title: 'STP Success Rate',
      value: '82%',
      icon: TrendingUp,
      color: 'from-green-500 to-green-600',
      change: '+5%',
    },
    {
      title: 'Pending Manual Review',
      value: '64',
      icon: Clock,
      color: 'from-orange-500 to-orange-600',
      change: '-8%',
    },
    {
      title: 'Avg Verification Time',
      value: '42s',
      icon: CheckCircle2,
      color: 'from-purple-500 to-purple-600',
      change: '-15s',
    },
  ];

  const applications = [
    {
      id: 'AG-22342',
      applicant: 'Ram Lal',
      village: 'Siwan',
      landVerified: true,
      aiScore: 92,
      status: 'Approved',
      statusColor: 'green',
    },
    {
      id: 'AG-22351',
      applicant: 'Rahim',
      village: 'Motihari',
      landVerified: false,
      aiScore: 61,
      status: 'Manual Review',
      statusColor: 'orange',
    },
    {
      id: 'AG-22363',
      applicant: 'Suresh',
      village: 'Patna',
      landVerified: true,
      aiScore: 88,
      status: 'Sanctioned',
      statusColor: 'green',
    },
    {
      id: 'AG-22375',
      applicant: 'Geeta Devi',
      village: 'Gopalganj',
      landVerified: true,
      aiScore: 94,
      status: 'Approved',
      statusColor: 'green',
    },
    {
      id: 'AG-22388',
      applicant: 'Rajesh Kumar',
      village: 'Muzaffarpur',
      landVerified: false,
      aiScore: 58,
      status: 'Manual Review',
      statusColor: 'orange',
    },
    {
      id: 'AG-22391',
      applicant: 'Sita Ram',
      village: 'Darbhanga',
      landVerified: true,
      aiScore: 90,
      status: 'Approved',
      statusColor: 'green',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-gray-900 mb-2">Bank Officer Dashboard</h1>
              <p className="text-gray-600">Monitor and manage loan applications</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-600 to-green-700 flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-gray-900">Admin Panel</p>
                <p className="text-xs text-gray-500">Officer ID: OFF-8234</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-12">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.title} className="border-0 shadow-lg rounded-3xl overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                      {stat.change}
                    </Badge>
                  </div>
                  <h3 className="text-gray-900 mb-1">{stat.value}</h3>
                  <p className="text-sm text-gray-600">{stat.title}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Tabs */}
        <Card className="border-0 shadow-2xl rounded-3xl">
          <CardHeader>
            <CardTitle className="text-gray-900">Application Management</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="verification" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="verification" className="rounded-xl">
                  Land Verification Queue
                </TabsTrigger>
                <TabsTrigger value="mismatch" className="rounded-xl">
                  KYC Mismatch Cases
                </TabsTrigger>
                <TabsTrigger value="alerts" className="rounded-xl">
                  Geo Conflict Alerts
                </TabsTrigger>
              </TabsList>

              <TabsContent value="verification">
                <div className="rounded-2xl border border-gray-200 overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>App ID</TableHead>
                        <TableHead>Applicant</TableHead>
                        <TableHead>Village</TableHead>
                        <TableHead>Land Verified</TableHead>
                        <TableHead>AI Score</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {applications.map((app) => (
                        <TableRow key={app.id} className="cursor-pointer hover:bg-gray-50">
                          <TableCell className="font-mono text-sm">{app.id}</TableCell>
                          <TableCell>{app.applicant}</TableCell>
                          <TableCell>{app.village}</TableCell>
                          <TableCell>
                            {app.landVerified ? (
                              <CheckCircle2 className="w-5 h-5 text-green-600" />
                            ) : (
                              <AlertTriangle className="w-5 h-5 text-orange-500" />
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <div className="w-12 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                  className={`h-full ${
                                    app.aiScore >= 80 ? 'bg-green-600' : 'bg-orange-500'
                                  }`}
                                  style={{ width: `${app.aiScore}%` }}
                                />
                              </div>
                              <span className="text-sm">{app.aiScore}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge
                              className={
                                app.statusColor === 'green'
                                  ? 'bg-green-100 text-green-800 hover:bg-green-100'
                                  : 'bg-orange-100 text-orange-800 hover:bg-orange-100'
                              }
                            >
                              {app.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>

              <TabsContent value="mismatch">
                <div className="rounded-2xl border border-gray-200 overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>App ID</TableHead>
                        <TableHead>Applicant</TableHead>
                        <TableHead>Village</TableHead>
                        <TableHead>Mismatch Type</TableHead>
                        <TableHead>Confidence</TableHead>
                        <TableHead>Action Required</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow className="cursor-pointer hover:bg-gray-50">
                        <TableCell className="font-mono text-sm">AG-22351</TableCell>
                        <TableCell>Rahim</TableCell>
                        <TableCell>Motihari</TableCell>
                        <TableCell>
                          <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">
                            Name Mismatch
                          </Badge>
                        </TableCell>
                        <TableCell>61%</TableCell>
                        <TableCell>
                          <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
                            Manual Verification
                          </Badge>
                        </TableCell>
                      </TableRow>
                      <TableRow className="cursor-pointer hover:bg-gray-50">
                        <TableCell className="font-mono text-sm">AG-22388</TableCell>
                        <TableCell>Rajesh Kumar</TableCell>
                        <TableCell>Muzaffarpur</TableCell>
                        <TableCell>
                          <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">
                            Address Variance
                          </Badge>
                        </TableCell>
                        <TableCell>58%</TableCell>
                        <TableCell>
                          <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
                            Manual Verification
                          </Badge>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>

              <TabsContent value="alerts">
                <div className="space-y-4">
                  <Card className="border-orange-200 bg-orange-50 rounded-2xl">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl bg-orange-600 flex items-center justify-center flex-shrink-0">
                          <AlertTriangle className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="text-orange-900 mb-1">Boundary Overlap Detected</p>
                              <p className="text-sm text-orange-700">
                                Application AG-22401 shows potential overlap with adjacent plot
                              </p>
                              <p className="text-xs text-orange-600 mt-2">Survey No: 452/3C, Village: Kadma</p>
                            </div>
                            <Badge className="bg-orange-600 text-white hover:bg-orange-600">
                              High Priority
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-yellow-200 bg-yellow-50 rounded-2xl">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl bg-yellow-600 flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="text-yellow-900 mb-1">Satellite Image Quality Issue</p>
                              <p className="text-sm text-yellow-700">
                                Cloud coverage affecting verification for AG-22415
                              </p>
                              <p className="text-xs text-yellow-600 mt-2">Survey No: 789/1A, Village: Siwan</p>
                            </div>
                            <Badge className="bg-yellow-600 text-white hover:bg-yellow-600">
                              Medium Priority
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
