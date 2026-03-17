import React, { useState } from 'react';
import { Send, CheckCircle2, Clock, ShieldAlert } from 'lucide-react';

function Dashboard() {
  const [brokers, setBrokers] = useState<any[]>([]);

  React.useEffect(() => {
    fetch('http://localhost:3001/api/brokers')
      .then(res => res.json())
      .then(data => {
        setBrokers(data.map((b: any) => ({ ...b, status: 'pending' })));
      })
      .catch(err => {
        console.error('Failed to fetch brokers:', err);
      });
  }, []);

  const handleStartRequests = async () => {
    // Basic implementation: send fake profile data for now or fetch from localStorage
    const savedProfile = localStorage.getItem('userProfile');
    let profileData = null;
    if (savedProfile) {
      profileData = JSON.parse(savedProfile);
    } else {
      alert("Please set up your Data Profile first.");
      return;
    }

    try {
      const response = await fetch('http://localhost:3001/api/request-removal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profileData,
          brokerIds: brokers.map(b => b.id)
        })
      });
      const data = await response.json();
      if (data.success) {
        // Update local status
        const newBrokers = brokers.map(b => {
          const result = data.results.find((r: any) => r.brokerId === b.id);
          if (result) {
            return { ...b, status: result.status, lastUpdated: 'Just now' };
          }
          return b;
        });
        setBrokers(newBrokers);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const stats = {
    total: brokers.length,
    completed: brokers.filter(b => b.status === 'completed').length,
    pending: brokers.filter(b => b.status === 'pending').length,
    sent: brokers.filter(b => b.status === 'sent').length,
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed': return <span className="badge badge-success"><CheckCircle2 size={12} className="mr-1" /> Removed</span>;
      case 'sent': return <span className="badge badge-warning"><Send size={12} className="mr-1" /> Sent</span>;
      case 'action_required': return <span className="badge badge-error"><ShieldAlert size={12} className="mr-1" /> Action Needed</span>;
      default: return <span className="badge badge-neutral"><Clock size={12} className="mr-1" /> Pending</span>;
    }
  };

  return (
    <div className="animate-fade-in">
      <header className="flex-between mb-8">
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Privacy Dashboard</h1>
          <p style={{ color: 'hsl(var(--text-muted))' }}>Track the status of your data removal requests.</p>
        </div>
        <button className="btn btn-primary" onClick={handleStartRequests}>
          <Send size={18} />
          Start New Requests
        </button>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', marginBottom: '40px' }}>
        <div className="glass-card stagger-1" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ color: 'hsl(var(--text-muted))', fontSize: '0.9rem', fontWeight: 500 }}>Total Brokers Found</span>
          <span className="text-gradient" style={{ fontSize: '2.5rem', fontWeight: 700 }}>{stats.total}</span>
        </div>
        <div className="glass-card stagger-2" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ color: 'hsl(var(--success))', fontSize: '0.9rem', fontWeight: 500 }}>Successfully Removed</span>
          <span style={{ fontSize: '2.5rem', fontWeight: 700, color: 'white' }}>{stats.completed}</span>
        </div>
        <div className="glass-card stagger-3" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ color: 'hsl(var(--warning))', fontSize: '0.9rem', fontWeight: 500 }}>Requests Pending</span>
          <span style={{ fontSize: '2.5rem', fontWeight: 700, color: 'white' }}>{stats.sent + stats.pending}</span>
        </div>
      </div>

      <div className="glass-card animate-fade-in stagger-3">
        <h3 className="mb-4" style={{ fontSize: '1.25rem' }}>Active Broker Requests</h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {brokers.map(broker => (
            <div key={broker.id} style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              padding: '16px',
              background: 'rgba(0,0,0,0.15)',
              borderRadius: '12px',
              border: '1px solid var(--glass-border)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '10px', 
                  background: 'hsla(var(--primary), 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'hsl(var(--primary))',
                  fontWeight: 600,
                  fontSize: '1.2rem'
                }}>
                  {broker.name.charAt(0)}
                </div>
                <div>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>{broker.name}</h4>
                  <div style={{ display: 'flex', gap: '12px', color: 'hsl(var(--text-muted))', fontSize: '0.85rem' }}>
                    <span>Method: {broker.requiredMethod}</span>
                    {broker.lastUpdated && <span>• Updated {broker.lastUpdated}</span>}
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                {getStatusBadge(broker.status)}
                <button className="btn btn-secondary" style={{ padding: '8px 12px', fontSize: '0.85rem' }}>
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
