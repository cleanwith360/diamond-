import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MobileWidget from './components/MobileWidget';
import AuthModal from './components/AuthModal';
import { useTheme } from './hooks/useTheme';
import { useAuth } from './hooks/useAuth';

function App() {
  const { darkMode, toggleDarkMode } = useTheme();
  const { user, login, logout, register } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleAuth = (email: string, password: string, name?: string) => {
    if (authMode === 'login') {
      login(email, password);
    } else {
      register(email, password, name || '');
    }
    setShowAuthModal(false);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark' : ''}`}>
      <div className="bg-gradient-to-br from-blue-50 via-purple-50 to-teal-50 dark:from-gray-900 dark:via-blue-900 dark:to-purple-900 min-h-screen">
        <Header 
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
          user={user}
          onLogin={() => {
            setAuthMode('login');
            setShowAuthModal(true);
          }}
          onRegister={() => {
            setAuthMode('register');
            setShowAuthModal(true);
          }}
          onLogout={logout}
        />
        
        <Hero onGetStarted={() => {
          if (!user) {
            setAuthMode('register');
            setShowAuthModal(true);
          }
        }} />
        
        <Features />
        <Pricing user={user} onGetStarted={() => setShowAuthModal(true)} />
        <FAQ />
        <Contact />
        <Footer />

        {isMobile && user && <MobileWidget user={user} />}

        {showAuthModal && (
          <AuthModal
            mode={authMode}
            onClose={() => setShowAuthModal(false)}
            onSubmit={handleAuth}
            onToggleMode={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
          />
        )}
      </div>
    </div>
  );
}

export default App;