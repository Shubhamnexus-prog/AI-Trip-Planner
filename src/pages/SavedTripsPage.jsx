import { useState, useEffect } from 'react';
import { MapPin, Trash2, Eye, Calendar, Loader } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { getUserTrips, deleteTrip } from '../services/firebase';

export default function SavedTripsPage({ onViewTrip, showToast }) {
  const { user } = useAuth();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadTrips();
    }
  }, [user]);

  async function loadTrips() {
    setLoading(true);
    try {
      const data = await getUserTrips(user.uid);
      setTrips(data);
    } catch (err) {
      console.error(err);
      showToast('Failed to load trips', 'error');
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(tripId) {
    if (!confirm('Delete this trip?')) return;
    try {
      await deleteTrip(tripId);
      setTrips((prev) => prev.filter((t) => t.id !== tripId));
      showToast('Trip deleted');
    } catch (err) {
      showToast('Failed to delete trip', 'error');
    }
  }

  return (
    <div style={{ position: 'relative', zIndex: 1, maxWidth: '880px', margin: '0 auto', padding: '40px 24px 80px' }}>
      <div className="animate-fade-in-up" style={{ textAlign: 'center', marginBottom: '36px' }}>
        <h1 className="font-display" style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '8px' }}>
          <span className="gradient-text">My Saved Trips</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          Your AI-generated travel itineraries
        </p>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px 0' }}>
          <div className="spinner" style={{ margin: '0 auto 16px' }} />
          <p style={{ color: 'var(--text-muted)' }}>Loading your trips...</p>
        </div>
      ) : trips.length === 0 ? (
        <div className="glass-card-static animate-fade-in-up" style={{
          textAlign: 'center',
          padding: '60px 32px',
        }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '16px',
            background: 'var(--surface-700)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 18px',
          }}>
            <MapPin size={28} color="var(--text-muted)" />
          </div>
          <h3 className="font-display" style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '8px' }}>
            No trips yet
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Plan your first trip and save it here for later!
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '16px' }}>
          {trips.map((trip, idx) => (
            <div
              key={trip.id}
              className="glass-card"
              style={{
                padding: '24px',
                animation: `fadeInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${idx * 80}ms both`,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '14px' }}>
                <div style={{ flex: 1, minWidth: '200px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                    <MapPin size={16} color="var(--primary-400)" />
                    <h3 className="font-display" style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                      {trip.destination}
                    </h3>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.5, marginBottom: '10px' }}>
                    {trip.summary}
                  </p>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <span className="chip chip-primary">
                      <Calendar size={12} /> {trip.days?.length || 0} Days
                    </span>
                    {trip.budgetBreakdown?.total && (
                      <span className="chip chip-accent">
                        ₹{trip.budgetBreakdown.total.toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    className="btn-primary"
                    onClick={() => onViewTrip(trip)}
                    style={{ padding: '8px 16px', fontSize: '0.8rem' }}
                  >
                    <Eye size={14} />
                    <span>View</span>
                  </button>
                  <button
                    className="btn-danger"
                    onClick={() => handleDelete(trip.id)}
                    style={{ padding: '8px 14px', fontSize: '0.8rem' }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
