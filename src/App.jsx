import React, { useEffect } from 'react';
import { useApp } from './context/AppContext.jsx';
import { Toast } from './components/UI.jsx';
import Top from './components/Top.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Assets from './pages/Assets.jsx';
import Issues from './pages/Issues.jsx';
import History from './pages/History.jsx';
import Public from './pages/Public.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';

export default function App() {
  const { route, toast, role, user, setRoute } = useApp();

  const isAuthRoute = route === '#/login' || route === '#/signup';
  const isPublicRoute = route.startsWith('#/public/');

  // Route guarding
  useEffect(() => {
    if (!user && !isAuthRoute && !isPublicRoute) {
      window.location.hash = '#/login';
      setRoute('#/login');
      return;
    }

    if (!route || route === '#/' || route === '#') {
      window.location.hash = user ? '#/dashboard' : '#/login';
      setRoute(user ? '#/dashboard' : '#/login');
    }

    // Redirect public users trying to access admin dashboard
    if (user?.role === 'Public User' && !isPublicRoute && !isAuthRoute) {
      window.location.hash = '#/public/';
      setRoute('#/public/');
    }
  }, [route, user, isAuthRoute, isPublicRoute, setRoute]);

  const code = isPublicRoute ? decodeURIComponent(route.slice('#/public/'.length)) : null;

  let content;
  if (route === '#/login') content = <Login />;
  else if (route === '#/signup') content = <Signup />;
  else if (isPublicRoute) content = <Public code={code} />;
  else if (route.startsWith('#/assets')) content = <Assets />;
  else if (route.startsWith('#/issues')) content = <Issues />;
  else if (route.startsWith('#/history')) content = <History />;
  else content = <Dashboard />;

  return (
    <div className="min-h-screen">
      {!isPublicRoute && !isAuthRoute && <Top />}
      {isPublicRoute && role !== 'Public User' && user && (
        <div className="bg-emerald-600 text-white text-xs px-4 py-1.5 text-center">
          👁️ Previewing the Public Asset Page as it appears to anyone who scans this QR code.
          <a href="#/dashboard" className="underline ml-2 font-semibold">Back to Dashboard</a>
        </div>
      )}
      {content}
      <Toast toast={toast} />
    </div>
  );
}
