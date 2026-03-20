import { useState, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { Activity, ShieldAlert, Users, Server, LogOut } from 'lucide-react';

interface SecurityEvent {
  id: string;
  source: string;
  type: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: string;
}

export function Dashboard() {
  const { user, logout } = useAuth();
  const [events, setEvents] = useState<SecurityEvent[]>([]);

  useEffect(() => {
    // Simulate dynamic data stream
    const generateEvent = (): SecurityEvent => {
      const types = ['Unauthorized Access', 'Malware Detected', 'Suspicious Login', 'Port Scan'];
      const severities: ('low' | 'medium' | 'high' | 'critical')[] = ['low', 'medium', 'high', 'critical'];
      const sources = ['192.168.1.45', '10.0.0.12', 'Ext-Firewall', 'Web-App-01'];
      
      return {
        id: Math.random().toString(36).substring(7),
        source: sources[Math.floor(Math.random() * sources.length)],
        type: types[Math.floor(Math.random() * types.length)],
        severity: severities[Math.floor(Math.random() * severities.length)],
        timestamp: new Date().toLocaleTimeString()
      };
    };

    setEvents(Array.from({ length: 5 }, generateEvent));

    const interval = setInterval(() => {
      setEvents(prev => [generateEvent(), ...prev].slice(0, 8));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const getSeverityColor = (severity: string) => {
    switch(severity) {
      case 'critical': return 'var(--danger)';
      case 'high': return '#f59e0b';
      case 'medium': return '#3b82f6';
      case 'low': return 'var(--success)';
      default: return 'var(--text-secondary)';
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
      <Navbar />
      
      <main style={{ padding: '0 24px 24px', flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: 600 }}>Security Overview</h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>Welcome back, {user?.name}</p>
          </div>
          <button onClick={logout} className="btn btn-secondary" data-testid="logout-button">
            <LogOut size={18} />
            Sign Out
          </button>
        </div>

        {/* Stats Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
          {[
            { label: 'Active Threats', value: '12', icon: ShieldAlert, color: 'var(--danger)' },
            { label: 'System Health', value: '98%', icon: Activity, color: 'var(--success)' },
            { label: 'Monitored Nodes', value: '142', icon: Server, color: 'var(--accent-color)' },
            { label: 'Active Users', value: '89', icon: Users, color: '#f59e0b' },
          ].map((stat, i) => (
            <div key={i} className="glass-panel" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ padding: '12px', background: `${stat.color}22`, borderRadius: '12px', color: stat.color }}>
                <stat.icon size={24} />
              </div>
              <div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px', fontWeight: 500 }}>{stat.label}</p>
                <p style={{ fontSize: '24px', fontWeight: 700 }}>{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Data Table */}
        <div className="glass-panel" style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 600 }}>Live Security Events</h3>
          <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: 'var(--bg-tertiary)', borderBottom: '1px solid var(--border-color)' }}>
                  <th style={{ padding: '12px 16px', fontWeight: 600, fontSize: '14px', color: 'var(--text-secondary)' }}>Timestamp</th>
                  <th style={{ padding: '12px 16px', fontWeight: 600, fontSize: '14px', color: 'var(--text-secondary)' }}>Event Type</th>
                  <th style={{ padding: '12px 16px', fontWeight: 600, fontSize: '14px', color: 'var(--text-secondary)' }}>Source</th>
                  <th style={{ padding: '12px 16px', fontWeight: 600, fontSize: '14px', color: 'var(--text-secondary)' }}>Severity</th>
                </tr>
              </thead>
              <tbody data-testid="events-table-body">
                {events.map((event) => (
                  <tr key={event.id} style={{ borderBottom: '1px solid var(--border-color)', animation: 'fadeIn 0.3s ease-out' }}>
                    <td style={{ padding: '12px 16px', fontSize: '14px' }}>{event.timestamp}</td>
                    <td style={{ padding: '12px 16px', fontSize: '14px', fontWeight: 500 }}>{event.type}</td>
                    <td style={{ padding: '12px 16px', fontSize: '14px', fontFamily: 'monospace' }}>{event.source}</td>
                    <td style={{ padding: '12px 16px', fontSize: '14px' }}>
                      <span style={{ 
                        padding: '4px 8px', 
                        borderRadius: '12px', 
                        fontSize: '12px', 
                        fontWeight: 600,
                        backgroundColor: `${getSeverityColor(event.severity)}22`,
                        color: getSeverityColor(event.severity),
                        textTransform: 'capitalize'
                      }}>
                        {event.severity}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
