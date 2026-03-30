import { Plane, LogOut, History, Sparkles, User } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export default function Navbar({ currentPage, onNavigate }) {
  const { user, guestMode, exitGuestMode, isFirebaseConfigured } = useAuth();

  async function handleSignIn() {
    onNavigate('auth');
  }

  async function handleSignOut() {
    if (guestMode) {
      exitGuestMode();
    } else if (isFirebaseConfigured) {
      const { signOut } = await import('../services/firebase');
      signOut();
    }
    onNavigate('home');
  }

  return (
    <nav className="glass-card-static" style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      borderRadius: 0,
      borderTop: 'none',
      borderLeft: 'none',
      borderRight: 'none',
      padding: '0 24px',
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '64px',
      }}>
        {/* Logo */}
        <button
          onClick={() => onNavigate('home')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--text-primary)',
          }}
          id="nav-logo"
        >
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, var(--primary-500), #8b5cf6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Plane size={20} color="white" />
          </div>
          <span className="font-display" style={{
            fontSize: '1.25rem',
            fontWeight: 700,
            letterSpacing: '-0.02em',
          }}>
            Trip<span style={{ color: 'var(--primary-400)' }}>Genius</span>
            <span style={{ color: 'var(--accent-400)', fontSize: '0.7rem', marginLeft: '4px' }}>AI</span>
          </span>
        </button>

        {/* Nav Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {user && (
            <>
              <NavButton
                icon={<Sparkles size={16} />}
                label="Plan Trip"
                active={currentPage === 'planner'}
                onClick={() => onNavigate('planner')}
                id="nav-plan-trip"
              />
              <NavButton
                icon={<History size={16} />}
                label="My Trips"
                active={currentPage === 'trips'}
                onClick={() => onNavigate('trips')}
                id="nav-my-trips"
              />
              <NavButton
                icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>}
                label="Blogs"
                active={currentPage === 'blogs'}
                onClick={() => onNavigate('blogs')}
                id="nav-blogs"
              />
              <div style={{ width: '1px', height: '24px', background: 'var(--glass-border)', margin: '0 8px' }}></div>
              <NavButton
                icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>}
                label="Metrics"
                active={currentPage === 'admin-dashboard'}
                onClick={() => onNavigate('admin-dashboard')}
              />
              <NavButton
                icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>}
                label="Admin Bookings"
                active={currentPage === 'admin-bookings'}
                onClick={() => onNavigate('admin-bookings')}
              />
            </>
          )}

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginLeft: '12px' }}>
              {user.isGuest ? (
                <div style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--primary-500), #8b5cf6)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '2px solid var(--primary-400)',
                }}>
                  <User size={16} color="white" />
                </div>
              ) : (
                <img
                  src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}&background=4f46e5&color=fff`}
                  alt={user.displayName}
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '50%',
                    border: '2px solid var(--primary-500)',
                  }}
                />
              )}
              <span className="font-display" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {user.displayName}
              </span>
              <button
                onClick={handleSignOut}
                className="btn-secondary"
                style={{ padding: '6px 14px', fontSize: '0.8rem' }}
                id="nav-logout"
              >
                <LogOut size={14} />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <button
              onClick={handleSignIn}
              className="btn-primary"
              style={{ padding: '8px 20px', fontSize: '0.85rem' }}
              id="nav-login"
            >
              <Sparkles size={14} />
              <span>Sign In</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

function NavButton({ icon, label, active, onClick, id }) {
  return (
    <button
      onClick={onClick}
      id={id}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: '8px 16px',
        borderRadius: '10px',
        border: 'none',
        cursor: 'pointer',
        fontSize: '0.85rem',
        fontWeight: 500,
        fontFamily: 'var(--font-display)',
        background: active ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
        color: active ? 'var(--primary-300)' : 'var(--text-secondary)',
        transition: 'all 0.2s',
      }}
      onMouseEnter={(e) => {
        if (!active) {
          e.currentTarget.style.background = 'rgba(99, 102, 241, 0.08)';
          e.currentTarget.style.color = 'var(--text-primary)';
        }
      }}
      onMouseLeave={(e) => {
        if (!active) {
          e.currentTarget.style.background = 'transparent';
          e.currentTarget.style.color = 'var(--text-secondary)';
        }
      }}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}
