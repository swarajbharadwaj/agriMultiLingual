import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { 
  MapPin, 
  CheckCircle2, 
  Shield, 
  Satellite, 
  Map,
  User,
  FileText,
  Layers,
  ArrowRight
} from 'lucide-react';

interface LandVerificationProps {
  onNavigate: (screen: string) => void;
}

export function LandVerification({ onNavigate }: LandVerificationProps) {
  const aiScore = 94;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <h1 className="text-gray-900 mb-2">AI-Powered Land Verification</h1>
          <p className="text-gray-600">Automated GIS mapping and record verification</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-12">
        {/* AI Confidence Score Card */}
        <Card className="border-0 shadow-2xl rounded-3xl mb-8 bg-gradient-to-br from-green-600 to-green-700 text-white">
          <CardContent className="p-8">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-green-100 mb-2">AI Confidence Score</p>
                <h2 className="text-white mb-4">{aiScore}/100</h2>
                <Progress value={aiScore} className="h-3 bg-green-800" />
                <p className="text-green-100 mt-4">
                  High confidence - Ready for credit decision
                </p>
              </div>
              <div className="w-32 h-32 rounded-full border-8 border-white/30 flex items-center justify-center ml-8">
                <div className="text-center">
                  <div className="text-4xl">{aiScore}</div>
                  <div className="text-xs text-green-100">SCORE</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel - Land Record Details */}
          <div className="space-y-6">
            <div>
              <h3 className="text-gray-900 mb-4">Land Record Details</h3>
            </div>

            {/* Survey Information */}
            <Card className="border-0 shadow-lg rounded-3xl">
              <CardHeader>
                <CardTitle className="text-gray-900 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-green-600" />
                  Survey Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Survey No.:</span>
                  <span className="text-gray-900">452/3B</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Area:</span>
                  <span className="text-gray-900">2.1 Hectares</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Land Type:</span>
                  <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Agricultural</Badge>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-600">Location:</span>
                  <span className="text-gray-900">Kadma, Gopalganj</span>
                </div>
              </CardContent>
            </Card>

            {/* Ownership Verification */}
            <Card className="border-0 shadow-lg rounded-3xl">
              <CardHeader>
                <CardTitle className="text-gray-900 flex items-center gap-2">
                  <User className="w-5 h-5 text-green-600" />
                  Ownership Verification
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Record Owner:</span>
                  <span className="text-gray-900">Ram Prasad</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Relationship:</span>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-900">Father</span>
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                      Match 98%
                    </Badge>
                  </div>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Aadhaar Match:</span>
                  <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                    92%
                  </Badge>
                </div>
                <div className="p-4 bg-gray-50 rounded-2xl">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-900">OCR Extracted Name:</p>
                      <p className="text-sm text-gray-600 mt-1">"राम प्रसाद" (Vernacular)</p>
                      <p className="text-sm text-green-700 mt-1">Translated: "Ram Prasad" ✓</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Encumbrance Check */}
            <Card className="border-0 shadow-lg rounded-3xl bg-green-50 border-green-200">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-green-600 flex items-center justify-center">
                    <Shield className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h4 className="text-green-900">No Encumbrances Found</h4>
                    <p className="text-sm text-green-700 mt-1">
                      Land is clear for loan processing
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Panel - Map + AI Verification */}
          <div className="space-y-6">
            <div>
              <h3 className="text-gray-900 mb-4">GIS Mapping & Satellite Analysis</h3>
            </div>

            {/* Map Card */}
            <Card className="border-0 shadow-lg rounded-3xl overflow-hidden">
              <CardContent className="p-0">
                {/* Mock Map */}
                <div className="relative h-96 bg-gradient-to-br from-green-100 to-green-200">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-full h-full p-8">
                      {/* Simulated map background */}
                      <div className="w-full h-full bg-white/40 rounded-2xl border-4 border-green-600 flex items-center justify-center relative overflow-hidden">
                        {/* Grid pattern */}
                        <div className="absolute inset-0 opacity-20">
                          <div className="grid grid-cols-8 grid-rows-8 h-full w-full">
                            {Array.from({ length: 64 }).map((_, i) => (
                              <div key={i} className="border border-gray-400"></div>
                            ))}
                          </div>
                        </div>
                        
                        {/* Land polygon */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                          <div className="w-48 h-32 bg-green-600/40 border-4 border-green-700 rounded-lg transform rotate-12 flex items-center justify-center">
                            <MapPin className="w-8 h-8 text-green-900" />
                          </div>
                        </div>

                        {/* Coordinates */}
                        <div className="absolute top-4 right-4 bg-white px-3 py-2 rounded-lg shadow-lg text-xs">
                          <p className="text-gray-900">26.2983°N, 84.4365°E</p>
                        </div>

                        {/* Map icon */}
                        <Map className="w-16 h-16 text-green-600 opacity-30" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Verification Tags */}
                <div className="p-6 bg-white space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span className="text-green-900">Satellite Verified</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                    <Satellite className="w-5 h-5 text-green-600" />
                    <span className="text-green-900">Crop Cover Detected (NDVI)</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                    <Layers className="w-5 h-5 text-green-600" />
                    <span className="text-green-900">Land Use: Agricultural</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span className="text-green-900">Area Match: 97% Accuracy</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Verification Metrics */}
            <Card className="border-0 shadow-lg rounded-3xl">
              <CardHeader>
                <CardTitle className="text-gray-900">Verification Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Boundary Accuracy</span>
                    <span className="text-gray-900">97%</span>
                  </div>
                  <Progress value={97} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Ownership Match</span>
                    <span className="text-gray-900">98%</span>
                  </div>
                  <Progress value={98} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Document Verification</span>
                    <span className="text-gray-900">92%</span>
                  </div>
                  <Progress value={92} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Satellite Confirmation</span>
                    <span className="text-gray-900">95%</span>
                  </div>
                  <Progress value={95} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-8 flex justify-center">
          <Button
            onClick={() => onNavigate('loan-decision')}
            className="h-14 px-12 rounded-2xl bg-green-600 hover:bg-green-700"
            size="lg"
          >
            Send to Credit Decision Engine
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
