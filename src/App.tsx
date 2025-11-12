import { useState } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { CustomerDashboard } from './components/CustomerDashboard';
import { LoanApplicationForm } from './components/LoanApplicationForm';
import { LandVerification } from './components/LandVerification';
import { AdminDashboard } from './components/AdminDashboard';
import { LoanDecision } from './components/LoanDecision';
import { Button } from './components/ui/button';
import { ArrowLeft, LayoutDashboard, Settings } from 'lucide-react';

type Screen = 'login' | 'customer-dashboard' | 'loan-application' | 'land-verification' | 'admin-dashboard' | 'loan-decision';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentScreen('customer-dashboard');
  };

  const handleNavigate = (screen: string) => {
    setCurrentScreen(screen as Screen);
  };

  const handleBackToDashboard = () => {
    setCurrentScreen('customer-dashboard');
  };

  const handleAdminView = () => {
    setCurrentScreen('admin-dashboard');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Top Navigation Bar (shown when logged in and not on login screen) */}
      {isLoggedIn && currentScreen !== 'login' && (
        <div className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-8 py-3 flex items-center justify-between">
            <div className="flex items-center gap-4">
              {currentScreen !== 'customer-dashboard' && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleBackToDashboard}
                  className="rounded-xl"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleBackToDashboard}
                className="rounded-xl"
              >
                <LayoutDashboard className="w-4 h-4 mr-2" />
                Customer View
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleAdminView}
                className="rounded-xl"
              >
                <Settings className="w-4 h-4 mr-2" />
                Admin View
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Screen Router */}
      {currentScreen === 'login' && <LoginScreen onLogin={handleLogin} />}
      {currentScreen === 'customer-dashboard' && <CustomerDashboard onNavigate={handleNavigate} />}
      {currentScreen === 'loan-application' && <LoanApplicationForm onNavigate={handleNavigate} />}
      {currentScreen === 'land-verification' && <LandVerification onNavigate={handleNavigate} />}
      {currentScreen === 'admin-dashboard' && <AdminDashboard onNavigate={handleNavigate} />}
      {currentScreen === 'loan-decision' && <LoanDecision onNavigate={handleNavigate} />}
    </div>
  );
}
