import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MobileFrame } from './components/MobileFrame';
import { SplashScreen } from './components/screens/SplashScreen';
import { HomeScreen } from './components/screens/HomeScreen';
import { UserFormScreen } from './components/screens/UserFormScreen';
import { DocumentUploadScreen } from './components/screens/DocumentUploadScreen';
import { PaymentScreen } from './components/screens/PaymentScreen';
import { TrackingScreen } from './components/screens/TrackingScreen';
import { DownloadScreen } from './components/screens/DownloadScreen';

type Screen = 
  | 'splash'
  | 'home'
  | 'user-form'
  | 'document-upload'
  | 'payment'
  | 'tracking'
  | 'download';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [previousScreen, setPreviousScreen] = useState<Screen>('splash');

  const handleNavigate = (screen: Screen) => {
    setPreviousScreen(currentScreen);
    setCurrentScreen(screen);
  };

  const handleBack = () => {
    const backMap: Record<Screen, Screen> = {
      splash: 'splash',
      home: 'home',
      'user-form': 'home',
      'document-upload': 'user-form',
      payment: 'document-upload',
      tracking: 'home',
      download: 'home',
    };
    handleNavigate(backMap[currentScreen]);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen onComplete={() => handleNavigate('home')} />;
      case 'home':
        return <HomeScreen onNavigate={handleNavigate} />;
      case 'user-form':
        return <UserFormScreen onNavigate={handleNavigate} onBack={handleBack} />;
      case 'document-upload':
        return <DocumentUploadScreen onNavigate={handleNavigate} onBack={handleBack} />;
      case 'payment':
        return <PaymentScreen onNavigate={handleNavigate} onBack={handleBack} />;
      case 'tracking':
        return (
          <TrackingScreen
            onNavigate={handleNavigate}
            onBack={handleBack}
            fromPayment={previousScreen === 'payment'}
          />
        );
      case 'download':
        return <DownloadScreen onNavigate={handleNavigate} onBack={handleBack} />;
      default:
        return <HomeScreen onNavigate={handleNavigate} />;
    }
  };

  return (
    <MobileFrame>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="h-full"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
    </MobileFrame>
  );
}
