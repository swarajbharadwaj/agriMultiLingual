import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  User, 
  IndianRupee, 
  MapPin, 
  Upload, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft,
  FileText,
  Map
} from 'lucide-react';

interface LoanApplicationFormProps {
  onNavigate: (screen: string) => void;
}

export function LoanApplicationForm({ onNavigate }: LoanApplicationFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [landRecordsFetched, setLandRecordsFetched] = useState(false);

  const steps = [
    { number: 1, title: 'Personal Details', icon: User },
    { number: 2, title: 'Loan Details', icon: IndianRupee },
    { number: 3, title: 'Land Details', icon: MapPin },
    { number: 4, title: 'Documents', icon: Upload },
    { number: 5, title: 'Review & Submit', icon: FileText },
  ];

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    } else {
      onNavigate('land-verification');
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const progress = (currentStep / 5) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-8 py-6">
          <h1 className="text-gray-900 mb-2">Agri Loan Application</h1>
          <p className="text-gray-600">Complete all steps to submit your application</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-8 py-12">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = currentStep === step.number;
              const isCompleted = currentStep > step.number;
              
              return (
                <div key={step.number} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-2 transition-all ${
                        isActive
                          ? 'bg-green-600 text-white'
                          : isCompleted
                          ? 'bg-green-100 text-green-600'
                          : 'bg-gray-100 text-gray-400'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-6 h-6" />
                      ) : (
                        <Icon className="w-6 h-6" />
                      )}
                    </div>
                    <p className={`text-xs text-center ${isActive ? 'text-gray-900' : 'text-gray-500'}`}>
                      {step.title}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`h-0.5 flex-1 mx-2 ${isCompleted ? 'bg-green-600' : 'bg-gray-200'}`} />
                  )}
                </div>
              );
            })}
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Form Content */}
        <Card className="border-0 shadow-2xl rounded-3xl">
          <CardHeader>
            <CardTitle className="text-green-800">
              Step {currentStep}: {steps[currentStep - 1].title}
            </CardTitle>
            <CardDescription>
              {currentStep === 1 && 'Verify your personal information'}
              {currentStep === 2 && 'Enter your loan requirements'}
              {currentStep === 3 && 'Provide land ownership details'}
              {currentStep === 4 && 'Upload required documents'}
              {currentStep === 5 && 'Review and submit your application'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Step 1: Personal Details */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input value="Swaraj Kumar" readOnly className="rounded-xl bg-gray-50" />
                    <p className="text-xs text-gray-500">From KYC records</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Aadhaar Number</Label>
                    <Input value="XXXX-XXXX-1234" readOnly className="rounded-xl bg-gray-50" />
                    <p className="text-xs text-gray-500">Masked for security</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Mobile Number</Label>
                    <Input value="9876543210" readOnly className="rounded-xl bg-gray-50" />
                  </div>
                  <div className="space-y-2">
                    <Label>Email Address</Label>
                    <Input placeholder="swaraj.kumar@email.com" className="rounded-xl" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Address</Label>
                  <Input value="Kadma Village, Gopalganj District" readOnly className="rounded-xl bg-gray-50" />
                </div>
              </div>
            )}

            {/* Step 2: Loan Details */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Loan Purpose</Label>
                  <Select defaultValue="crop">
                    <SelectTrigger className="rounded-xl h-12">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="crop">Crop Loan</SelectItem>
                      <SelectItem value="equipment">Equipment Loan</SelectItem>
                      <SelectItem value="irrigation">Irrigation Loan</SelectItem>
                      <SelectItem value="livestock">Livestock Loan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Loan Amount (₹)</Label>
                    <Input placeholder="1,50,000" className="rounded-xl h-12" defaultValue="1,50,000" />
                  </div>
                  <div className="space-y-2">
                    <Label>Tenure (Months)</Label>
                    <Select defaultValue="12">
                      <SelectTrigger className="rounded-xl h-12">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="12">12 Months</SelectItem>
                        <SelectItem value="24">24 Months</SelectItem>
                        <SelectItem value="36">36 Months</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Card className="bg-green-50 border-green-200 rounded-2xl">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="text-green-900">Estimated EMI: ₹13,250/month</p>
                        <p className="text-sm text-green-700 mt-1">Interest Rate: 7.5% per annum</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Step 3: Land Details */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>State</Label>
                    <Select defaultValue="bihar">
                      <SelectTrigger className="rounded-xl h-12">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="bihar">Bihar</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>District</Label>
                    <Select defaultValue="gopalganj">
                      <SelectTrigger className="rounded-xl h-12">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="gopalganj">Gopalganj</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Village</Label>
                  <Input defaultValue="Kadma" className="rounded-xl h-12" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Survey Number (Khasra)</Label>
                    <Input defaultValue="452/3B" className="rounded-xl h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label>Plot Size (Hectares)</Label>
                    <Input defaultValue="2.1" className="rounded-xl h-12" />
                  </div>
                </div>

                <Button
                  onClick={() => setLandRecordsFetched(true)}
                  className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700"
                >
                  <Map className="w-5 h-5 mr-2" />
                  Fetch Land Records
                </Button>

                {landRecordsFetched && (
                  <Card className="bg-green-50 border-green-200 rounded-2xl">
                    <CardHeader>
                      <CardTitle className="text-green-900 flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5" />
                        Land Records Verified
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-green-800">Owner Name:</span>
                        <span className="text-green-900">Ram Prasad (Father of Applicant)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-green-800">Land Type:</span>
                        <Badge className="bg-green-600 hover:bg-green-600">Agricultural (Verified)</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-green-800">Encumbrances:</span>
                        <Badge className="bg-green-600 hover:bg-green-600">No</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-green-800">Geo Coordinates:</span>
                        <span className="text-green-900">(26.2983, 84.4365)</span>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            )}

            {/* Step 4: Documents */}
            {currentStep === 4 && (
              <div className="space-y-4">
                <div className="space-y-4">
                  <Card className="border-2 border-dashed border-gray-300 rounded-2xl hover:border-green-500 transition-colors">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                            <CheckCircle2 className="w-6 h-6 text-green-600" />
                          </div>
                          <div>
                            <p className="text-gray-900">Aadhaar Card</p>
                            <p className="text-sm text-gray-500">aadhaar_swaraj.pdf</p>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Uploaded</Badge>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-dashed border-gray-300 rounded-2xl hover:border-green-500 transition-colors">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                            <CheckCircle2 className="w-6 h-6 text-green-600" />
                          </div>
                          <div>
                            <p className="text-gray-900">Land Ownership Certificate</p>
                            <p className="text-sm text-gray-500">land_certificate.pdf</p>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Uploaded</Badge>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-dashed border-gray-300 rounded-2xl hover:border-green-500 transition-colors">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                            <CheckCircle2 className="w-6 h-6 text-green-600" />
                          </div>
                          <div>
                            <p className="text-gray-900">Selfie with Land</p>
                            <p className="text-sm text-gray-500">selfie_verification.jpg</p>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Uploaded</Badge>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {/* Step 5: Review & Submit */}
            {currentStep === 5 && (
              <div className="space-y-4">
                <Card className="bg-gray-50 border-0 rounded-2xl">
                  <CardHeader>
                    <CardTitle className="text-gray-900">Personal Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Name:</span>
                      <span className="text-gray-900">Swaraj Kumar</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Aadhaar:</span>
                      <span className="text-gray-900">XXXX-XXXX-1234</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Mobile:</span>
                      <span className="text-gray-900">9876543210</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-50 border-0 rounded-2xl">
                  <CardHeader>
                    <CardTitle className="text-gray-900">Loan Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Purpose:</span>
                      <span className="text-gray-900">Crop Loan</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Amount:</span>
                      <span className="text-gray-900">₹1,50,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tenure:</span>
                      <span className="text-gray-900">12 Months</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-50 border-0 rounded-2xl">
                  <CardHeader>
                    <CardTitle className="text-gray-900">Land Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Location:</span>
                      <span className="text-gray-900">Kadma, Gopalganj, Bihar</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Survey No:</span>
                      <span className="text-gray-900">452/3B</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Plot Size:</span>
                      <span className="text-gray-900">2.1 Hectares</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-4 pt-6">
              {currentStep > 1 && (
                <Button
                  onClick={handleBack}
                  variant="outline"
                  className="flex-1 h-12 rounded-xl"
                >
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  Back
                </Button>
              )}
              <Button
                onClick={handleNext}
                className="flex-1 h-12 rounded-xl bg-green-600 hover:bg-green-700"
              >
                {currentStep === 5 ? 'Submit for STP Verification' : 'Next'}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
