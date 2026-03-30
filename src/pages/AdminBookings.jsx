import { useState } from 'react';
import { Search, ChevronDown, Eye, CheckCircle, Clock, XCircle } from 'lucide-react';

const mockBookings = [
  { id: 'BK-1049', user: 'Rahul Sharma', destination: 'Manali, India', date: '24 Apr 2026', amount: '₹14,500', status: 'Confirmed' },
  { id: 'BK-1048', user: 'Anita Desai', destination: 'Goa, India', date: '12 May 2026', amount: '₹22,000', status: 'Pending' },
  { id: 'BK-1047', user: 'Karan Patel', destination: 'Bali, Indonesia', date: '05 Jun 2026', amount: '₹45,800', status: 'Confirmed' },
  { id: 'BK-1046', user: 'Neha Gupta', destination: 'Kerala, India', date: '18 Apr 2026', amount: '₹18,200', status: 'Cancelled' },
  { id: 'BK-1045', user: 'Vikram Singh', destination: 'Paris, France', date: '22 Jul 2026', amount: '₹1,20,000', status: 'Confirmed' },
];

export default function AdminBookings() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredBookings = mockBookings.filter(b => 
    b.user.toLowerCase().includes(searchTerm.toLowerCase()) || 
    b.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: '32px 24px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      <div className="animate-fade-in-up" style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 className="font-display" style={{ fontSize: '2rem', fontWeight: 800 }}>
            Trip <span className="gradient-text">Bookings</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>Manage all user trip bookings</p>
        </div>

        <div style={{ position: 'relative', width: '300px' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input 
            type="text" 
            placeholder="Search bookings, users..." 
            className="input-field"
            style={{ paddingLeft: '40px' }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="glass-card animate-fade-in-up delay-100" style={{ overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--glass-border)', background: 'var(--surface-800)' }}>
              <th className="font-display" style={{ padding: '16px 20px', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.9rem' }}>Booking ID</th>
              <th className="font-display" style={{ padding: '16px 20px', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.9rem' }}>Customer</th>
              <th className="font-display" style={{ padding: '16px 20px', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.9rem' }}>Destination</th>
              <th className="font-display" style={{ padding: '16px 20px', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.9rem' }}>Date</th>
              <th className="font-display" style={{ padding: '16px 20px', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.9rem' }}>Amount</th>
              <th className="font-display" style={{ padding: '16px 20px', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.9rem' }}>Status</th>
              <th className="font-display" style={{ padding: '16px 20px', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.9rem' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBookings.map((booking, idx) => (
              <tr key={booking.id} style={{ borderBottom: '1px solid var(--glass-border)', transition: 'background 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-800)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                <td style={{ padding: '16px 20px', fontWeight: 500, color: 'var(--primary-300)' }}>{booking.id}</td>
                <td style={{ padding: '16px 20px', fontWeight: 600 }}>{booking.user}</td>
                <td style={{ padding: '16px 20px', color: 'var(--text-secondary)' }}>{booking.destination}</td>
                <td style={{ padding: '16px 20px', color: 'var(--text-secondary)' }}>{booking.date}</td>
                <td style={{ padding: '16px 20px', fontWeight: 600 }}>{booking.amount}</td>
                <td style={{ padding: '16px 20px' }}>
                  <span style={{
                    display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 10px', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 600,
                    background: booking.status === 'Confirmed' ? 'rgba(34, 197, 94, 0.15)' : booking.status === 'Pending' ? 'rgba(245, 158, 11, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                    color: booking.status === 'Confirmed' ? 'var(--success-400)' : booking.status === 'Pending' ? 'var(--accent-400)' : 'var(--danger-400)'
                  }}>
                    {booking.status === 'Confirmed' && <CheckCircle size={14} />}
                    {booking.status === 'Pending' && <Clock size={14} />}
                    {booking.status === 'Cancelled' && <XCircle size={14} />}
                    {booking.status}
                  </span>
                </td>
                <td style={{ padding: '16px 20px' }}>
                  <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
                    <Eye size={14} /> View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredBookings.length === 0 && (
          <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
            No bookings found matching "{searchTerm}"
          </div>
        )}
      </div>
    </div>
  );
}
