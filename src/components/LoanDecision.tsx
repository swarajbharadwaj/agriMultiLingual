import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { 
  CheckCircle2, 
  XCircle, 
  Shield, 
  TrendingUp,
  User,
  MapPin,
  IndianRupee,
  Clock,
  FileCheck,
  AlertTriangle
} from 'lucide-react';

interface LoanDecisionProps {
  onNavigate: (screen: string) => void;
}

export function LoanDecision({ onNavigate }: LoanDecisionProps) {
  const eligibilityScore = 88;
  const geoScore = 94;
  const kycScore = 92;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-8 py-6">
          <h1 className="text-gray-900 mb-2">Loan Decision Engine</h1>
          <p className="text-gray-600">AI-powered credit assessment and approval</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-8 py-12">
        {/* Application Header */}
        <Card className="border-0 shadow-lg rounded-3xl mb-8">
          <CardContent className="p-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-600 to-green-700 flex items-center justify-center">
                  <User className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-gray-900">Swaraj Kumar</h2>
                  <p className="text-gray-600">Application ID: AG-23452</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-gray-600 text-sm">Requested Amount</p>
                <h3 className="text-green-700">₹1,50,000</h3>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Score Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-0 shadow-lg rounded-3xl">
            <CardHeader>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-2">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-gray-900">Eligibility Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <h3 className="text-gray-900 mb-2">{eligibilityScore}/100</h3>
                <Progress value={eligibilityScore} className="h-3" />
              </div>
              <p className="text-sm text-gray-600">
                Based on income, credit history, and repayment capacity
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg rounded-3xl">
            <CardHeader>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center mb-2">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-gray-900">Geo Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <h3 className="text-gray-900 mb-2">{geoScore}/100</h3>
                <Progress value={geoScore} className="h-3" />
              </div>
              <p className="text-sm text-gray-600">
                Land verification, satellite analysis, and boundary accuracy
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg rounded-3xl">
            <CardHeader>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center mb-2">
                <FileCheck className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-gray-900">KYC Match Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <h3 className="text-gray-900 mb-2">{kycScore}/100</h3>
                <Progress value={kycScore} className="h-3" />
              </div>
              <p className="text-sm text-gray-600">
                Document verification, Aadhaar match, and identity confirmation
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Risk Assessment */}
        <Card className="border-0 shadow-lg rounded-3xl mb-8 bg-gradient-to-br from-green-600 to-green-700 text-white">
          <CardContent className="p-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 rounded-3xl bg-white/20 flex items-center justify-center">
                  <Shield className="w-10 h-10 text-white" />
                </div>
                <div>
                  <p className="text-green-100 mb-2">Overall Risk Level</p>
                  <h2 className="text-white mb-2">Low Risk</h2>
                  <p className="text-green-100">
                    All verification checks passed with high confidence
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="w-24 h-24 rounded-full border-8 border-white/30 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-3xl">91</div>
                    <div className="text-xs text-green-100">TOTAL</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Loan Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="border-0 shadow-lg rounded-3xl">
            <CardHeader>
              <CardTitle className="text-gray-900">Application Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-600">Applicant</span>
                </div>
                <span className="text-gray-900">Swaraj Kumar</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-600">Location</span>
                </div>
                <span className="text-gray-900">Kadma, Gopalganj</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <IndianRupee className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-600">Loan Purpose</span>
                </div>
                <span className="text-gray-900">Crop Loan</span>
              </div>
              <div className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-600">Tenure</span>
                </div>
                <span className="text-gray-900">12 Months</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg rounded-3xl">
            <CardHeader>
              <CardTitle className="text-gray-900">Verification Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-green-900">Land Ownership Verified</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-green-900">No Encumbrances Found</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-green-900">KYC Documents Verified</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-green-900">Satellite Verification Complete</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-green-900">Credit Check Passed</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recommendation */}
        <Card className="border-0 shadow-lg rounded-3xl mb-8 border-green-200 bg-green-50">
          <CardContent className="p-8">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-green-600 flex items-center justify-center flex-shrink-0">
                <CheckCircle2 className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-green-900 mb-2">Recommended for Approval</h3>
                <p className="text-green-800 mb-4">
                  Based on comprehensive AI analysis, this application meets all criteria for automatic approval through STP.
                </p>
                <div className="flex items-center gap-4">
                  <div>
                    <p className="text-sm text-green-700">Recommended Sanction Amount</p>
                    <h4 className="text-green-900">₹1,50,000</h4>
                  </div>
                  <div className="h-8 w-px bg-green-300" />
                  <div>
                    <p className="text-sm text-green-700">Interest Rate</p>
                    <h4 className="text-green-900">7.5% p.a.</h4>
                  </div>
                  <div className="h-8 w-px bg-green-300" />
                  <div>
                    <p className="text-sm text-green-700">Processing Time</p>
                    <h4 className="text-green-900">42 seconds</h4>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <Button
            variant="outline"
            className="flex-1 h-14 rounded-2xl border-2"
            onClick={() => onNavigate('admin-dashboard')}
          >
            <AlertTriangle className="w-5 h-5 mr-2" />
            Send to Manual Review
          </Button>
          <Button
            variant="outline"
            className="flex-1 h-14 rounded-2xl border-2 border-red-200 text-red-700 hover:bg-red-50 hover:text-red-800"
            onClick={() => onNavigate('admin-dashboard')}
          >
            <XCircle className="w-5 h-5 mr-2" />
            Reject Application
          </Button>
          <Button
            className="flex-1 h-14 rounded-2xl bg-green-600 hover:bg-green-700"
            onClick={() => {
              alert('Loan Approved! ✓\n\nAmount: ₹1,50,000\nTenure: 12 Months\nInterest: 7.5% p.a.\n\nDisbursement will be initiated within 24 hours.');
              onNavigate('admin-dashboard');
            }}
          >
            <CheckCircle2 className="w-5 h-5 mr-2" />
            Approve Loan
          </Button>
        </div>
      </div>
    </div>
  );
}
