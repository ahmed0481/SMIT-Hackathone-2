import { useState } from 'react';
import { useNavigate } from 'react-router';
import { QrCode, AlertTriangle, ArrowRight, ShieldCheck, Zap, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function PublicHomePage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [isScanning, setIsScanning] = useState(false);

  const handleScanQR = () => {
    setIsScanning(true);
    // Simulate a scan delay
    setTimeout(() => {
      setIsScanning(false);
      // Redirect to a demo asset page
      navigate('/asset/P-101');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800/60 bg-slate-900/50 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
              <Zap size={16} className="text-white" />
            </div>
            <span className="font-bold text-white tracking-wide">MaintainIQ</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-400 hidden sm:inline-block">Welcome, <strong className="text-white">{user?.name}</strong></span>
            <button 
              onClick={logout}
              className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
              title="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8 flex flex-col items-center">
        
        <div className="text-center max-w-2xl mx-auto mb-12 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-medium mb-6">
            <ShieldCheck size={14} />
            Public Access Portal
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 tracking-tight">
            Help us maintain <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">excellence.</span>
          </h1>
          <p className="text-slate-400 text-lg">
            Scan a QR code on any of our equipment or facilities to view its status, report an issue, or request maintenance.
          </p>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl animate-slide-up" style={{ animationDelay: '100ms' }}>
          
          {/* Scan QR Card */}
          <div className="relative group overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 p-8 shadow-2xl transition-all hover:border-violet-500/30">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="w-14 h-14 rounded-2xl bg-violet-500/10 text-violet-400 flex items-center justify-center mb-6">
              <QrCode size={28} />
            </div>
            
            <h2 className="text-2xl font-bold text-white mb-3">Scan Equipment</h2>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Find the QR code sticker on the equipment and scan it to instantly access its maintenance page.
            </p>
            
            <button
              onClick={handleScanQR}
              disabled={isScanning}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 shadow-lg shadow-violet-500/20 transition-all group-hover:shadow-violet-500/30 disabled:opacity-80"
            >
              {isScanning ? (
                <>
                  <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  Scanning...
                </>
              ) : (
                <>
                  <QrCode size={18} />
                  Simulate QR Scan
                </>
              )}
            </button>
          </div>

          {/* Report Issue Card */}
          <div className="relative group overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 p-8 shadow-2xl transition-all hover:border-amber-500/30">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-6">
              <AlertTriangle size={28} />
            </div>
            
            <h2 className="text-2xl font-bold text-white mb-3">Report General Issue</h2>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Noticed something wrong but can't find a QR code? Report a general issue directly to our maintenance team.
            </p>
            
            <button
              onClick={() => navigate('/asset/general-issue')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-amber-400 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/20 transition-all"
            >
              Report Issue
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>
      </main>
    </div>
  );
}
