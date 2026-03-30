import { useState } from 'react';
import { Linkedin, Instagram, Github } from 'lucide-react';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { useToast } from './hooks/useToast';
import Navbar from './components/Navbar';
import Toast from './components/Toast';
import AIChatPanel from './components/AIChatPanel';
import HeroPage from './pages/HeroPage';
import TripPlannerPage from './pages/TripPlannerPage';
import TripResultPage from './pages/TripResultPage';
import SavedTripsPage from './pages/SavedTripsPage';
import AdminDashboard from './pages/AdminDashboard';
import AdminBookings from './pages/AdminBookings';
import AuthPage from './pages/AuthPage';
import BlogPage from './pages/BlogPage';
import CreateBlogPage from './pages/CreateBlogPage';

function AppContent() {
  const { user, loading } = useAuth();
  const { toast, showToast } = useToast();
  const [page, setPage] = useState('home');
  const [currentTrip, setCurrentTrip] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);

  function handleNavigate(target) {
    if ((target === 'planner' || target === 'trips') && !user) {
      showToast('Please sign in first', 'error');
      return;
    }
    setPage(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleTripGenerated(trip) {
    setCurrentTrip(trip);
    setPage('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleViewTrip(trip) {
    setCurrentTrip(trip);
    setPage('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: '16px',
      }}>
        <div className="bg-mesh" />
        <div className="spinner" />
        <p className="font-display" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Loading TripGenius...
        </p>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      {/* Animated background */}
      <div className="bg-mesh" />

      {/* Navigation */}
      <Navbar currentPage={page} onNavigate={handleNavigate} />

      {/* Page Content */}
      <main>
        {page === 'home' && (
          <HeroPage onNavigate={handleNavigate} />
        )}
        {page === 'auth' && (
          <AuthPage onNavigate={handleNavigate} />
        )}
        {page === 'planner' && (
          <TripPlannerPage
            onTripGenerated={handleTripGenerated}
            showToast={showToast}
          />
        )}
        {page === 'result' && (
          <TripResultPage
            trip={currentTrip}
            onBack={() => handleNavigate('planner')}
            onOpenChat={() => setChatOpen(true)}
            showToast={showToast}
          />
        )}
        {page === 'trips' && (
          <SavedTripsPage
            onViewTrip={handleViewTrip}
            showToast={showToast}
          />
        )}
        {page === 'admin-dashboard' && <AdminDashboard />}
        {page === 'admin-bookings' && <AdminBookings />}
        {page === 'blogs' && <BlogPage onNavigate={handleNavigate} />}
        {page === 'create-blog' && <CreateBlogPage onNavigate={handleNavigate} showToast={showToast} />}
      </main>

      {/* AI Chat Panel */}
      <AIChatPanel
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
        tripContext={currentTrip}
      />

      {/* Floating Chat Button (when on result page) */}
      {page === 'result' && !chatOpen && (
        <button
          onClick={() => setChatOpen(true)}
          className="animate-pulse-glow"
          style={{
            position: 'fixed',
            bottom: '28px',
            right: '28px',
            zIndex: 100,
            width: '56px',
            height: '56px',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, var(--primary-600), #8b5cf6)',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            boxShadow: '0 8px 24px rgba(99, 102, 241, 0.4)',
            transition: 'all 0.3s',
          }}
          id="floating-chat-btn"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </button>
      )}

      {/* Toast */}
      <Toast toast={toast} />

      {/* Footer */}
      <footer style={{
        position: 'relative',
        zIndex: 1,
        padding: '80px 24px 40px',
        borderTop: '1px solid var(--glass-border)',
        background: 'rgba(15, 15, 35, 0.9)',
        backdropFilter: 'blur(20px)',
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '48px',
          marginBottom: '64px'
        }}>
          {/* Column 1: Brand */}
          <div style={{ gridColumn: 'span 1' }}>
            <h3 className="font-display gradient-text" style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '16px' }}>
              TripGenius AI
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '24px' }}>
              Empowering global explorers with cutting-edge AI travel planning and community-driven chronicles.
            </p>
            <div style={{ display: 'flex', gap: '16px' }}>
              <SocialLink href="https://www.linkedin.com/in/shubham-gupta-2b04693a1" icon={<Linkedin size={18} />} label="LinkedIn" />
              <SocialLink href="https://github.com/Shubhamnexus-prog" icon={<Github size={18} />} label="GitHub" />
              <SocialLink href="https://www.instagram.com/_shub._gupta?igsh=MWo4dHByNmN1eGEweA==" icon={<Instagram size={18} />} label="Instagram" />
            </div>
          </div>

          {/* Column 2: Trip Planner */}
          <div>
            <h4 className="font-display" style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '20px' }}>TripGenius</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li><FooterLink onClick={() => handleNavigate('planner')}>Plan a Trip</FooterLink></li>
              <li><FooterLink onClick={() => handleNavigate('blogs')}>Travel Blogs</FooterLink></li>
              <li><FooterLink onClick={() => handleNavigate('trips')}>My Itineraries</FooterLink></li>
              <li><FooterLink href="#">Privacy Policy</FooterLink></li>
            </ul>
          </div>

          {/* Column 3: Contribute */}
          <div>
            <h4 className="font-display" style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '20px' }}>Contribute</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li><FooterLink href="https://github.com/Shubhamnexus-prog">GitHub Repos</FooterLink></li>
              <li><FooterLink href="#">Open Collective</FooterLink></li>
              <li><FooterLink href="#">Patreon Support</FooterLink></li>
              <li><FooterLink href="#">Developer Portal</FooterLink></li>
            </ul>
          </div>

          {/* Column 4: Support */}
          <div>
            <h4 className="font-display" style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '20px' }}>Support</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li><FooterLink href="#">Knowledge Base</FooterLink></li>
              <li><FooterLink href="#">Discord Community</FooterLink></li>
              <li><FooterLink href="#">Forums</FooterLink></li>
              <li><FooterLink href="#">Help Portal</FooterLink></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          paddingTop: '32px',
          borderTop: '1px solid rgba(255, 255, 255, 0.05)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '16px',
        }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            padding: '2px',
            background: 'linear-gradient(135deg, var(--primary-400), var(--accent-400))',
          }}>
            <img 
              src="/developer.jpg" 
              alt="Shubham" 
              style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%', border: '2px solid var(--surface-900)' }}
              onError={(e) => { e.target.src = 'https://ui-avatars.com/api/?name=Shubham&background=4f46e5&color=fff'; }}
            />
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center', lineHeight: 1.8, maxWidth: '700px' }}>
            © 2026 — <strong>TripGenius AI</strong> is created and maintained by <strong>Shubham</strong>. 
            <br />
            Redefining the art of discovery through intelligent itinerary crafting and local expertise. 
            Our mission is to empower every traveler with a personalized concierge in their pocket.
          </p>
          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '8px' }}>
            <FooterLink href="#">Terms of Service</FooterLink>
            <FooterLink href="#">Privacy Policy</FooterLink>
            <FooterLink href="#">Cookie Policy</FooterLink>
            <FooterLink href="#">Compliance</FooterLink>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SocialLink({ href, icon, label }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      aria-label={label}
      style={{
        color: 'var(--text-muted)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '40px',
        height: '40px',
        borderRadius: '12px',
        background: 'var(--surface-800)',
        border: '1px solid var(--glass-border)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = 'var(--primary-400)';
        e.currentTarget.style.transform = 'translateY(-3px)';
        e.currentTarget.style.boxShadow = '0 6px 16px rgba(99, 102, 241, 0.2)';
        e.currentTarget.style.borderColor = 'var(--primary-400)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = 'var(--text-muted)';
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.borderColor = 'var(--glass-border)';
      }}
    >
      {icon}
    </a>
  );
}

function FooterLink({ href, onClick, children }) {
  return (
    <a 
      href={href || '#'} 
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      style={{
        color: 'var(--text-muted)',
        textDecoration: 'none',
        fontSize: '0.85rem',
        transition: 'color 0.2s',
        cursor: 'pointer'
      }}
      onMouseEnter={(e) => e.target.style.color = 'var(--primary-400)'}
      onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
    >
      {children}
    </a>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
