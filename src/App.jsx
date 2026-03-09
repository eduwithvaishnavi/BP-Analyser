import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DashboardOverlay from './components/DashboardOverlay';
import Stats from './components/Stats';
import ServicesSection from './components/ServicesSection';
import ValueProposition from './components/ValueProposition';
import Mission from './components/Mission';
import Integration from './components/Integration';
import Footer from './components/Footer';
import Loader from './components/Loader';
import NeumorphicDashboard from './components/Neumorphic/NeumorphicDashboard';
import SkyblueLogin from './components/SkyblueLogin';
import './loader.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showNeumorphic, setShowNeumorphic] = useState(false);
  const [dashboardTab, setDashboardTab] = useState('Overview');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);

  const exploreDashboard = () => {
    setDashboardTab('Overview');
    setShowNeumorphic(true);
    setShowLogin(false);
  };

  const handleLoginView = (action = null) => {
    if (action && typeof action === 'function') {
      setPendingAction(() => action);
    } else {
      setPendingAction(null);
    }
    setShowLogin(true);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setShowLogin(false);
    if (pendingAction) {
      pendingAction();
      setPendingAction(null);
    } else {
      setShowNeumorphic(true);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setShowNeumorphic(false);
  };

  const goHome = () => {
    setShowNeumorphic(false);
    setShowLogin(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      direction: 'vertical',
      gestureDirection: 'vertical',
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0, 0);

    return () => {
      gsap.ticker.remove(lenis.raf);
      lenis.destroy();
    };
  }, [showNeumorphic]);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-[var(--color-haven-bg)] text-[var(--color-haven-text)] font-[var(--font-sans)] animate-fade-in relative">
      {showLogin && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <SkyblueLogin onLogin={handleLogin} onCancel={() => setShowLogin(false)} isPopup={true} />
        </div>
      )}

      {showNeumorphic ? (
        <div className="reveal-up-visible reveal-up-transition">
          <NeumorphicDashboard initialTab={dashboardTab} onHomeClick={goHome} />
        </div>
      ) : (
        <>
          <Navbar
            isLoggedIn={isLoggedIn}
            onExploreDashboard={exploreDashboard}
            onLogin={handleLoginView}
            onLogout={handleLogout}
            onHomeClick={goHome}
          />
          
          <Hero />
          <DashboardOverlay />
          <Stats />
          <ServicesSection />
          <ValueProposition />
          <Mission />
          <Integration />

          <Footer />
        </>
      )}
    </div>
  );
}
