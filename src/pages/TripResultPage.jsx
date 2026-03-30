import { useState } from 'react';
import {
  MapPin, Clock, DollarSign, Lightbulb, Save, FileDown,
  ChevronDown, ChevronUp, Utensils, Car, Mountain as MountainIcon,
  PartyPopper, ShoppingBag, Bed, Eye, Sun, MessageCircle, ArrowLeft
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { saveTrip } from '../services/firebase';
import { exportToPDF } from '../utils/exportPDF';
import MapView from '../components/MapView';

const TYPE_ICONS = {
  sightseeing: <Eye size={15} />,
  food: <Utensils size={15} />,
  adventure: <MountainIcon size={15} />,
  nightlife: <PartyPopper size={15} />,
  shopping: <ShoppingBag size={15} />,
  transport: <Car size={15} />,
  accommodation: <Bed size={15} />,
};

const TYPE_COLORS = {
  sightseeing: '#818cf8',
  food: '#f59e0b',
  adventure: '#22c55e',
  nightlife: '#c084fc',
  shopping: '#f472b6',
  transport: '#38bdf8',
  accommodation: '#6366f1',
};

export default function TripResultPage({ trip, onBack, onOpenChat, showToast }) {
  const { user } = useAuth();
  const [expandedDay, setExpandedDay] = useState(0);
  const [saving, setSaving] = useState(false);

  if (!trip) return null;

  const budget = trip.budgetBreakdown || {};

  async function handleSave() {
    if (!user) {
      showToast('Please sign in to save trips', 'error');
      return;
    }
    setSaving(true);
    try {
      // Save to Firebase first (legacy)
      await saveTrip(user.uid, {
        destination: trip.destination,
        summary: trip.summary,
        days: trip.days,
        budgetBreakdown: trip.budgetBreakdown,
        tips: trip.tips,
        bestTimeToVisit: trip.bestTimeToVisit,
        weatherInfo: trip.weatherInfo,
      });

      // Save to MongoDB via our new backend
      const { saveItinerary } = await import('../services/api');
      await saveItinerary({
        user_id: user.uid,
        destination: trip.destination,
        plan: JSON.stringify(trip),
      });

      showToast('Trip saved successfully! ✈️');
    } catch (err) {
      console.error(err);
      showToast('Failed to save trip', 'error');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div style={{ position: 'relative', zIndex: 1, maxWidth: '880px', margin: '0 auto', padding: '32px 24px 80px' }}>
      {/* Back button */}
      <button
        className="btn-secondary animate-fade-in"
        onClick={onBack}
        style={{ marginBottom: '24px' }}
        id="back-to-planner"
      >
        <ArrowLeft size={16} />
        <span>Plan Another Trip</span>
      </button>

      {/* Trip Header */}
      <div className="glass-card-static animate-fade-in-up" style={{ padding: '32px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <MapPin size={20} color="var(--primary-400)" />
              <h1 className="font-display gradient-text" style={{ fontSize: '1.8rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
                {trip.destination}
              </h1>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, maxWidth: '520px' }}>
              {trip.summary}
            </p>

            {/* Chips */}
            <div style={{ display: 'flex', gap: '8px', marginTop: '14px', flexWrap: 'wrap' }}>
              <span className="chip chip-primary">
                <Clock size={12} /> {trip.days?.length || 0} Days
              </span>
              {trip.bestTimeToVisit && (
                <span className="chip chip-accent">
                  <Sun size={12} /> {trip.bestTimeToVisit}
                </span>
              )}
              {trip.weatherInfo && (
                <span className="chip chip-success">
                  {trip.weatherInfo}
                </span>
              )}
            </div>
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button className="btn-secondary" onClick={handleSave} disabled={saving} id="save-trip">
              <Save size={16} />
              <span>{saving ? 'Saving...' : 'Save Trip'}</span>
            </button>
            <button className="btn-secondary" onClick={() => exportToPDF(trip)} id="export-pdf">
              <FileDown size={16} />
              <span>Export PDF</span>
            </button>
            <button className="btn-primary" onClick={onOpenChat} id="open-chat" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
              <MessageCircle size={16} />
              <span>Ask AI</span>
            </button>
          </div>
        </div>
      </div>

      {/* Budget Breakdown */}
      <div className="glass-card-static animate-fade-in-up delay-100" style={{ padding: '28px', marginBottom: '24px' }}>
        <h2 className="font-display" style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <DollarSign size={18} color="var(--accent-400)" />
          Budget Breakdown
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '14px' }}>
          {/* Map view injected here in a larger grid system */}
          <div style={{ gridColumn: '1 / -1', height: '300px', marginBottom: '14px' }}>
            <MapView places={[{ name: trip.destination }]} center={{ lat: 20.5937, lng: 78.9629 }} />
          </div>
          {Object.entries(budget).filter(([key]) => key !== 'total').map(([key, value]) => {
            const total = budget.total || 1;
            const pct = Math.round((value / total) * 100);
            const colors = {
              accommodation: '#6366f1',
              food: '#f59e0b',
              transport: '#38bdf8',
              activities: '#22c55e',
              shopping: '#f472b6',
              miscellaneous: '#94a3b8',
            };
            const color = colors[key] || '#6366f1';

            return (
              <div key={key} style={{
                padding: '14px',
                borderRadius: '12px',
                background: 'var(--surface-800)',
                border: '1px solid var(--glass-border)',
              }}>
                <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-display)', fontWeight: 500, textTransform: 'capitalize', marginBottom: '4px' }}>
                  {key}
                </p>
                <p style={{ fontSize: '1.15rem', fontWeight: 700, fontFamily: 'var(--font-display)', color }}>
                  {trip.days?.[0]?.activities?.[0]?.estimatedCost ? '₹' : ''}{value?.toLocaleString()}
                </p>
                <div className="budget-bar" style={{ marginTop: '8px' }}>
                  <div className="budget-bar-fill" style={{ width: `${pct}%`, background: color }} />
                </div>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '4px' }}>{pct}%</p>
              </div>
            );
          })}
        </div>
        {budget.total && (
          <div style={{
            marginTop: '18px',
            padding: '14px 18px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.05))',
            border: '1px solid rgba(99, 102, 241, 0.2)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <span className="font-display" style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>Total Estimated Cost</span>
            <span className="font-display gradient-text" style={{ fontSize: '1.4rem', fontWeight: 800 }}>
              ₹{budget.total?.toLocaleString()}
            </span>
          </div>
        )}
      </div>

      {/* Day-by-Day Itinerary */}
      <div className="animate-fade-in-up delay-200">
        <h2 className="font-display" style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Clock size={18} color="var(--primary-400)" />
          Day-by-Day Itinerary
        </h2>

        {trip.days?.map((day, idx) => (
          <DayCard
            key={idx}
            day={day}
            isExpanded={expandedDay === idx}
            onToggle={() => setExpandedDay(expandedDay === idx ? -1 : idx)}
            animDelay={idx * 100}
          />
        ))}
      </div>

      {/* Tips */}
      {trip.tips?.length > 0 && (
        <div className="glass-card-static animate-fade-in-up delay-300" style={{ padding: '28px', marginTop: '24px' }}>
          <h2 className="font-display" style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Lightbulb size={18} color="var(--accent-400)" />
            Travel Tips
          </h2>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {trip.tips.map((tip, i) => (
              <li key={i} style={{
                padding: '10px 14px',
                borderRadius: '10px',
                background: 'var(--surface-800)',
                fontSize: '0.9rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
                display: 'flex',
                gap: '8px',
              }}>
                <span style={{ color: 'var(--accent-400)', flexShrink: 0 }}>•</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function DayCard({ day, isExpanded, onToggle, animDelay }) {
  return (
    <div
      className="glass-card-static"
      style={{
        marginBottom: '14px',
        overflow: 'hidden',
        animation: `fadeInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${animDelay}ms both`,
      }}
    >
      {/* Day Header */}
      <button
        onClick={onToggle}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '18px 24px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: 'var(--text-primary)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, var(--primary-600), #8b5cf6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.85rem',
            fontWeight: 700,
            fontFamily: 'var(--font-display)',
            flexShrink: 0,
          }}>
            D{day.day}
          </div>
          <div style={{ textAlign: 'left' }}>
            <p className="font-display" style={{ fontWeight: 600, fontSize: '0.95rem' }}>
              Day {day.day}
            </p>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{day.title}</p>
          </div>
        </div>
        {isExpanded ? <ChevronUp size={18} color="var(--text-muted)" /> : <ChevronDown size={18} color="var(--text-muted)" />}
      </button>

      {/* Expanded Activities */}
      {isExpanded && (
        <div style={{ padding: '0 24px 24px' }}>
          <div style={{ position: 'relative', paddingLeft: '24px' }}>
            {/* Timeline line */}
            <div className="timeline-line" style={{
              position: 'absolute',
              left: '6px',
              top: '8px',
              bottom: '8px',
            }} />

            {day.activities?.map((activity, i) => (
              <div
                key={i}
                style={{
                  position: 'relative',
                  paddingBottom: '18px',
                  animation: `fadeInUp 0.3s ${i * 80}ms both`,
                }}
              >
                <div className="timeline-dot" style={{
                  position: 'absolute',
                  left: '-24px',
                  top: '4px',
                }} />

                <div style={{
                  padding: '14px 16px',
                  borderRadius: '12px',
                  background: 'var(--surface-800)',
                  border: '1px solid var(--glass-border)',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px', flexWrap: 'wrap', gap: '6px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        color: 'var(--primary-300)',
                        fontFamily: 'var(--font-display)',
                      }}>
                        {activity.time}
                      </span>
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '2px 8px',
                        borderRadius: '6px',
                        fontSize: '0.7rem',
                        fontWeight: 500,
                        background: `${TYPE_COLORS[activity.type] || '#6366f1'}15`,
                        color: TYPE_COLORS[activity.type] || '#6366f1',
                        border: `1px solid ${TYPE_COLORS[activity.type] || '#6366f1'}30`,
                      }}>
                        {TYPE_ICONS[activity.type] || <Eye size={12} />}
                        {activity.type}
                      </span>
                    </div>
                    {activity.estimatedCost != null && (
                      <span style={{
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        color: 'var(--success-400)',
                        fontFamily: 'var(--font-display)',
                      }}>
                        ₹{activity.estimatedCost?.toLocaleString()}
                      </span>
                    )}
                  </div>

                  <p style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '4px', fontFamily: 'var(--font-display)' }}>
                    {activity.activity}
                  </p>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    {activity.description}
                  </p>
                  {activity.location && (
                    <p style={{
                      fontSize: '0.78rem',
                      color: 'var(--text-muted)',
                      marginTop: '6px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}>
                      <MapPin size={12} /> {activity.location}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
