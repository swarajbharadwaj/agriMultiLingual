import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Sprout } from 'lucide-react';

interface LoginScreenProps {
  onLogin: () => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  const handleSendOTP = () => {
    setOtpSent(true);
  };

  const handleLogin = () => {
    onLogin();
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Login Form */}
      <div className="flex-1 flex items-center justify-center bg-white p-8">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-600 to-green-700 flex items-center justify-center">
                <Sprout className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-green-800">AgriBank</h1>
                <p className="text-xs text-gray-500">Digital Loan Portal</p>
              </div>
            </div>
          </div>

          <Card className="border-0 shadow-2xl rounded-3xl">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-green-800">Welcome Back</CardTitle>
              <CardDescription>
                Login to apply for your digital agri loan
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="mobile">Mobile Number</Label>
                <Input
                  id="mobile"
                  type="tel"
                  placeholder="Enter 10-digit mobile number"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  className="rounded-xl h-12"
                />
              </div>

              {otpSent && (
                <div className="space-y-2">
                  <Label htmlFor="otp">Enter OTP</Label>
                  <Input
                    id="otp"
                    type="text"
                    placeholder="Enter 6-digit OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="rounded-xl h-12"
                  />
                  <p className="text-xs text-gray-500">
                    OTP sent to {mobileNumber}
                  </p>
                </div>
              )}

              {!otpSent ? (
                <Button
                  onClick={handleSendOTP}
                  className="w-full h-12 rounded-xl bg-green-600 hover:bg-green-700"
                  disabled={mobileNumber.length !== 10}
                >
                  Send OTP
                </Button>
              ) : (
                <Button
                  onClick={handleLogin}
                  className="w-full h-12 rounded-xl bg-green-600 hover:bg-green-700"
                  disabled={otp.length !== 6}
                >
                  Continue to Apply for Agri Loan
                </Button>
              )}

              <div className="text-center text-xs text-gray-500 pt-4">
                <p>By continuing, you agree to our Terms & Conditions</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Right Panel - Illustration */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-green-50 to-green-100 items-center justify-center p-12">
        <div className="max-w-lg">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1609130850191-3c05d6bfdd60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXJtbGFuZCUyMGFncmljdWx0dXJlfGVufDF8fHx8MTc2MjE1NzA3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Farmland illustration"
            className="w-full rounded-3xl shadow-2xl"
          />
          <div className="mt-8 text-center">
            <h2 className="text-green-800 mb-2">Fast & Secure Agri Loans</h2>
            <p className="text-gray-600">
              Get instant loan approval with AI-powered land verification
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
