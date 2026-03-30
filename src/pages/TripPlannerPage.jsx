import { useState } from 'react';
import {
  MapPin, Calendar, Wallet, Heart, Sparkles, Loader, Compass,
  UtensilsCrossed, Mountain, PartyPopper, ShoppingBag, Camera,
  Landmark, Music, BookOpen
} from 'lucide-react';
import { generateTripItinerary } from '../services/gemini';

const INTEREST_OPTIONS = [
  { id: 'adventure', label: 'Adventure', icon: <Mountain size={16} /> },
  { id: 'food', label: 'Food & Cuisine', icon: <UtensilsCrossed size={16} /> },
  { id: 'nightlife', label: 'Nightlife', icon: <PartyPopper size={16} /> },
  { id: 'shopping', label: 'Shopping', icon: <ShoppingBag size={16} /> },
  { id: 'photography', label: 'Photography', icon: <Camera size={16} /> },
  { id: 'history', label: 'History & Culture', icon: <Landmark size={16} /> },
  { id: 'nature', label: 'Nature & Wildlife', icon: <Compass size={16} /> },
  { id: 'music', label: 'Music & Arts', icon: <Music size={16} /> },
  { id: 'spiritual', label: 'Spiritual', icon: <BookOpen size={16} /> },
];

const TRAVEL_STYLES = [
  { id: 'budget', label: '💰 Budget' },
  { id: 'moderate', label: '✨ Moderate' },
  { id: 'luxury', label: '👑 Luxury' },
  { id: 'backpacker', label: '🎒 Backpacker' },
];

const CURRENCIES = [
  { id: '₹', label: '₹ INR' },
  { id: '$', label: '$ USD' },
  { id: '€', label: '€ EUR' },
  { id: '£', label: '£ GBP' },
];

export default function TripPlannerPage({ onTripGenerated, showToast }) {
  const [destination, setDestination] = useState('');
  const [days, setDays] = useState(3);
  const [budget, setBudget] = useState('');
  const [currency, setCurrency] = useState('₹');
  const [interests, setInterests] = useState([]);
  const [travelStyle, setTravelStyle] = useState('moderate');
  const [loading, setLoading] = useState(false);

  function toggleInterest(id) {
    setInterests((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  }

  async function handleGenerate(e) {
    e.preventDefault();
    if (!destination.trim()) {
      showToast('Please enter a destination', 'error');
      return;
    }
    if (!budget || Number(budget) <= 0) {
      showToast('Please enter a valid budget', 'error');
      return;
    }
    if (interests.length === 0) {
      showToast('Please select at least one interest', 'error');
      return;
    }

    setLoading(true);
    try {
      const trip = await generateTripItinerary({
        destination: destination.trim(),
        days,
        budget: Number(budget),
        currency,
        interests,
        travelStyle,
      });
      onTripGenerated(trip);
      showToast('Trip itinerary generated! 🎉');
    } catch (err) {
      console.error('Generation Error:', err);
      const errorMessage = err.message || '';
      
      if (errorMessage.includes('429') || errorMessage.toLowerCase().includes('quota')) {
        showToast('Gemini API quota exceeded. Please wait a minute and try again, or check your API key status.', 'error');
      } else {
        showToast(errorMessage || 'Failed to generate trip. Please try again.', 'error');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{
      position: 'relative',
      zIndex: 1,
      maxWidth: '720px',
      margin: '0 auto',
      padding: '40px 24px 80px',
    }}>
      {/* Header */}
      <div className="animate-fade-in-up" style={{ textAlign: 'center', marginBottom: '36px' }}>
        <h1 className="font-display" style={{
          fontSize: '2rem',
          fontWeight: 800,
          letterSpacing: '-0.02em',
          marginBottom: '8px',
        }}>
          <span className="gradient-text">Plan Your Trip</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          Tell us your dream destination and we'll create the perfect itinerary
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleGenerate}>
        <div className="glass-card-static animate-fade-in-up delay-100" style={{ padding: '32px', marginBottom: '24px' }}>
          {/* Destination */}
          <div style={{ marginBottom: '24px' }}>
            <label className="label" htmlFor="destination">
              <MapPin size={14} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
              Destination
            </label>
            <input
              id="destination"
              className="input-field"
              type="text"
              placeholder="e.g. Goa, Jaipur, Kerala..."
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />
            
            {/* Quick Select for Famous Indian Places */}
            <div style={{ marginTop: '12px' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginRight: '8px' }}>Popular in India:</span>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '6px' }}>
                {['Goa', 'Jaipur', 'Kerala', 'Manali', 'Varanasi', 'Ladakh'].map(place => (
                  <button
                    key={place}
                    type="button"
                    onClick={() => setDestination(place)}
                    style={{
                      background: 'rgba(99, 102, 241, 0.1)',
                      border: '1px solid rgba(99, 102, 241, 0.2)',
                      color: 'var(--primary-300)',
                      padding: '4px 12px',
                      borderRadius: '999px',
                      fontSize: '0.75rem',
                      cursor: 'pointer',
                      fontFamily: 'var(--font-display)',
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(99, 102, 241, 0.2)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(99, 102, 241, 0.1)';
                    }}
                  >
                    {place}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Days & Budget row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
            <div>
              <label className="label" htmlFor="days">
                <Calendar size={14} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
                Duration (Days)
              </label>
              <select
                id="days"
                className="input-field"
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
              >
                {[1, 2, 3, 4, 5, 6, 7, 10, 14].map((d) => (
                  <option key={d} value={d}>{d} {d === 1 ? 'Day' : 'Days'}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="budget">
                <Wallet size={14} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
                Budget
              </label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <select
                  className="input-field"
                  style={{ width: '90px', flexShrink: 0 }}
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  id="currency"
                >
                  {CURRENCIES.map((c) => (
                    <option key={c.id} value={c.id}>{c.label}</option>
                  ))}
                </select>
                <input
                  id="budget"
                  className="input-field"
                  type="number"
                  placeholder="10000"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  min="0"
                />
              </div>
            </div>
          </div>

          {/* Travel Style */}
          <div style={{ marginBottom: '24px' }}>
            <label className="label">
              <Compass size={14} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
              Travel Style
            </label>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {TRAVEL_STYLES.map((style) => (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => setTravelStyle(style.id)}
                  style={{
                    padding: '8px 18px',
                    borderRadius: '10px',
                    border: travelStyle === style.id
                      ? '1px solid var(--primary-400)'
                      : '1px solid var(--glass-border)',
                    background: travelStyle === style.id
                      ? 'rgba(99, 102, 241, 0.15)'
                      : 'var(--surface-800)',
                    color: travelStyle === style.id
                      ? 'var(--primary-300)'
                      : 'var(--text-secondary)',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    fontWeight: 500,
                    fontFamily: 'var(--font-display)',
                    transition: 'all 0.2s',
                  }}
                >
                  {style.label}
                </button>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div>
            <label className="label">
              <Heart size={14} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
              Interests (select at least 1)
            </label>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {INTEREST_OPTIONS.map((opt) => {
                const selected = interests.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => toggleInterest(opt.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '7px 14px',
                      borderRadius: '10px',
                      border: selected
                        ? '1px solid var(--primary-400)'
                        : '1px solid var(--glass-border)',
                      background: selected
                        ? 'rgba(99, 102, 241, 0.15)'
                        : 'var(--surface-800)',
                      color: selected
                        ? 'var(--primary-300)'
                        : 'var(--text-secondary)',
                      cursor: 'pointer',
                      fontSize: '0.8rem',
                      fontWeight: 500,
                      fontFamily: 'var(--font-display)',
                      transition: 'all 0.2s',
                    }}
                  >
                    {opt.icon}
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="animate-fade-in-up delay-200" style={{ textAlign: 'center' }}>
          <button
            className="btn-primary"
            type="submit"
            disabled={loading}
            id="generate-trip"
            style={{
              padding: '14px 40px',
              fontSize: '1rem',
              opacity: loading ? 0.7 : 1,
              cursor: loading ? 'not-allowed' : 'pointer',
            }}
          >
            {loading ? (
              <>
                <Loader size={18} className="animate-spin" style={{ animation: 'spin-slow 0.8s linear infinite' }} />
                <span>Generating your trip...</span>
              </>
            ) : (
              <>
                <Sparkles size={18} />
                <span>Generate AI Itinerary</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
