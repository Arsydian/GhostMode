
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Shield, LayoutDashboard, UserCircle, Settings, LogOut } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';

function Sidebar() {
  const location = useLocation();
  
  const links = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/profile', label: 'My Data', icon: UserCircle },
    { path: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="sidebar">
      <div className="flex-between mb-8">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ 
            background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)))',
            padding: '8px', 
            borderRadius: '12px',
            boxShadow: '0 4px 14px hsl(var(--primary-glow))'
          }}>
            <Shield size={24} color="white" />
          </div>
          <h2 className="text-gradient" style={{ fontSize: '1.25rem', margin: 0 }}>GhostMode</h2>
        </div>
      </div>

      <nav style={{ flex: 1 }}>
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.path;
          return (
            <Link 
              key={link.path} 
              to={link.path} 
              className={`nav-link ${isActive ? 'active' : ''}`}
            >
              <Icon size={20} />
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div style={{ marginTop: 'auto' }}>
        <button className="nav-link" style={{ width: '100%', border: 'none', background: 'transparent', cursor: 'pointer', textAlign: 'left' }}>
          <LogOut size={20} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={
              <div className="animate-fade-in glass-card">
                <h2>Settings</h2>
                <p className="mt-4" style={{ color: 'hsl(var(--text-muted))' }}>Coming soon...</p>
              </div>
            } />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
