import { Plane, MapPin, Sparkles, ArrowRight, Globe, Zap, Shield, Image as ImageIcon, MessageCircle, FileText, CloudSun, LayoutDashboard, X } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useState } from 'react';
import MapView from '../components/MapView';

const popularDestinations = [
  { name: 'Goa', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80', desc: 'Beaches & Nightlife' },
  { name: 'Hawa Mahal, Jaipur', image: 'https://www.tourmyindia.com/blog/wp-content/uploads/2018/05/Hawa-Mahal-Jaipur2.jpg', desc: 'The Palace of Winds' },
  { name: 'Agra', image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80', desc: 'The Taj Mahal' },
  { name: 'Kerala', image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80', desc: 'Backwaters & Nature' },
  { name: 'Ladakh', image: 'https://images.unsplash.com/photo-1581793746485-04698e79a4e8?w=800&q=80', desc: 'Mountains & Lakes' },
  { name: 'Varanasi', image: 'https://travelogyindia.b-cdn.net/blog/wp-content/uploads/2018/09/Temple-Varanasi.jpg', desc: 'Spiritual Ghats' }
];

export default function HeroPage({ onNavigate }) {
  const { user, enterGuestMode, isFirebaseConfigured } = useAuth();
  const [showMapModal, setShowMapModal] = useState(false);

  async function handleGoogleSignIn() {
    onNavigate('auth');
  }

  function handleGetStarted() {
    onNavigate('auth');
  }

  return (
    <div style={{ position: 'relative', zIndex: 1 }}>
      {/* Hero Section */}
      <section style={{
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '40px 24px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Big Cinematic Stars & Glows */}
        <div style={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: '150px',
          height: '150px',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(20px)',
          animation: 'pulse 10s infinite alternate'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '15%',
          right: '8%',
          width: '200px',
          height: '200px',
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(30px)',
          animation: 'pulse 12s infinite alternate-reverse'
        }} />

        {/* Big "Vision" Stars */}
        <SparkleStar top="20%" left="15%" size="4px" delay="0s" />
        <SparkleStar top="65%" left="10%" size="3px" delay="2s" />
        <SparkleStar top="15%" right="20%" size="5px" delay="1s" />
        <SparkleStar top="80%" right="15%" size="3px" delay="3s" />
        <SparkleStar top="40%" right="5%" size="4px" delay="1.5s" />

        {/* Flying Airplane - Cinematic Background */}
        <div style={{
          position: 'absolute',
          top: '30%',
          left: '-10%',
          zIndex: 0,
          opacity: 0.15,
          filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.3))',
          animation: 'flyAcross 30s linear infinite'
        }}>
          <Plane size={80} style={{ transform: 'rotate(15deg)' }} />
        </div>

        {/* Visionary Cosmic Decoration */}
        <div className="animate-float" style={{
          position: 'absolute',
          top: '5%',
          right: '5%',
          width: '300px',
          height: '300px',
          background: 'url(\'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?q=80&w=1974&auto=format&fit=crop\')',
          backgroundSize: 'cover',
          borderRadius: '50%',
          opacity: 0.25,
          filter: 'blur(2px) saturate(1.5)',
          mixBlendMode: 'lighten',
          pointerEvents: 'none',
          boxShadow: '0 0 100px rgba(139, 92, 246, 0.3)',
          zIndex: 0
        }} />

        {/* Floating decorations */}
        <div className="animate-float" style={{
          position: 'absolute',
          top: '15%',
          left: '10%',
          width: '60px',
          height: '60px',
          borderRadius: '16px',
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(139, 92, 246, 0.1))',
          border: '1px solid rgba(99, 102, 241, 0.15)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <Globe size={24} color="var(--primary-400)" />
        </div>

        <div className="animate-float" style={{
          position: 'absolute',
          top: '25%',
          right: '12%',
          width: '50px',
          height: '50px',
          borderRadius: '14px',
          background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.2), rgba(245, 158, 11, 0.05))',
          border: '1px solid rgba(245, 158, 11, 0.15)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animationDelay: '1s',
        }}>
          <MapPin size={20} color="var(--accent-400)" />
        </div>

        <div className="animate-float" style={{
          position: 'absolute',
          bottom: '20%',
          left: '18%',
          width: '45px',
          height: '45px',
          borderRadius: '12px',
          background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.15), rgba(34, 197, 94, 0.05))',
          border: '1px solid rgba(34, 197, 94, 0.15)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animationDelay: '2s',
        }}>
          <Plane size={18} color="var(--success-400)" />
        </div>

        {/* Badge */}
        <div className="animate-fade-in-up" style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 16px',
          borderRadius: '999px',
          background: 'rgba(99, 102, 241, 0.1)',
          border: '1px solid rgba(99, 102, 241, 0.2)',
          marginBottom: '28px',
        }}>
          <Sparkles size={14} color="var(--primary-400)" />
          <span className="font-display" style={{
            fontSize: '0.8rem',
            fontWeight: 500,
            color: 'var(--primary-300)',
          }}>
            Smart Travel Assistant
          </span>
        </div>

        {/* Main heading */}
        <h1 className="font-display animate-fade-in-up delay-100" style={{
          fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
          fontWeight: 900,
          lineHeight: 1.1,
          maxWidth: '800px',
          marginBottom: '20px',
          letterSpacing: '-0.03em',
        }}>
          Plan Your Dream Trip{' '}
          <span className="gradient-text">with AI Magic</span>
        </h1>

        {/* Subtitle */}
        <p className="animate-fade-in-up delay-200" style={{
          fontSize: 'clamp(1rem, 2vw, 1.15rem)',
          color: 'var(--text-secondary)',
          maxWidth: '560px',
          lineHeight: 1.7,
          marginBottom: '36px',
        }}>
          Tell us where you want to go, your budget, and interests.
          Our AI creates a personalized day-by-day itinerary in seconds.
        </p>

        {/* CTA Buttons */}
        <div className="animate-fade-in-up delay-300" style={{
          display: 'flex',
          gap: '14px',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}>
          {user ? (
            <button
              className="btn-primary animate-pulse-glow"
              onClick={() => onNavigate('planner')}
              id="hero-plan-trip"
              style={{ padding: '14px 32px', fontSize: '1rem' }}
            >
              <Sparkles size={18} />
              <span>Plan My Trip</span>
              <ArrowRight size={18} />
            </button>
          ) : (
            <>
              {isFirebaseConfigured && (
                <button
                  className="btn-google"
                  onClick={handleGoogleSignIn}
                  id="hero-google-signin"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  <span>Sign in with Google</span>
                </button>
              )}
              <button
                className="btn-primary animate-pulse-glow"
                onClick={handleGetStarted}
                id="hero-get-started"
                style={{ padding: '14px 32px', fontSize: '1rem' }}
              >
                <Sparkles size={18} />
                <span>Get Started Free</span>
                <ArrowRight size={18} />
              </button>
            </>
          )}
          <button
            className="btn-secondary"
            onClick={() => onNavigate('blogs')}
            style={{ padding: '14px 32px', fontSize: '1rem' }}
          >
            <FileText size={18} />
            <span>Read Blogs</span>
          </button>
        </div>

        {/* Example prompt */}
        <div className="glass-card animate-fade-in-up delay-400" style={{
          marginTop: '48px',
          padding: '20px 28px',
          maxWidth: '520px',
          textAlign: 'left',
        }}>
          <p style={{
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            fontFamily: 'var(--font-display)',
            fontWeight: 500,
            marginBottom: '8px',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}>
            ✨ Try something like
          </p>
          <p style={{
            fontSize: '0.95rem',
            color: 'var(--text-secondary)',
            fontStyle: 'italic',
            lineHeight: 1.6,
          }}>
            "3-day trip to Goa under ₹10,000 with adventure + nightlife"
          </p>
        </div>
      </section>

      {/* Popular Destinations in India Section */}
      <section style={{
        padding: '80px 24px',
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <button 
            onClick={() => setShowMapModal(true)}
            className="animate-fade-in-up" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 16px',
            borderRadius: '999px',
            background: 'rgba(245, 158, 11, 0.1)',
            border: '1px solid rgba(245, 158, 11, 0.2)',
            marginBottom: '16px',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(245, 158, 11, 0.2)'}
          onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(245, 158, 11, 0.1)'}
          >
            <MapPin size={14} color="var(--accent-400)" />
            <span className="font-display" style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent-400)' }}>
              Explore India Map
            </span>
          </button>
          <h2 className="font-display" style={{
            fontSize: '2rem',
            fontWeight: 800,
            letterSpacing: '-0.02em',
          }}>
            Famous <span className="gradient-text">Destinations</span>
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '24px',
        }}>
          {popularDestinations.map((dest, idx) => (
            <div key={idx} className="glass-card animate-fade-in-up" style={{ 
              animationDelay: `${idx * 100}ms`, 
              overflow: 'hidden', 
              cursor: 'pointer',
              position: 'relative',
              height: '240px' 
            }}
            onClick={handleGetStarted}
            >
              <img src={dest.image} alt={dest.name} style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.5s',
              }} 
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              />
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(10,10,26,0.9) 0%, rgba(10,10,26,0.3) 50%, rgba(10,10,26,0) 100%)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '24px',
                pointerEvents: 'none'
              }}>
                <h3 className="font-display" style={{ fontSize: '1.4rem', fontWeight: 800, color: 'white', marginBottom: '4px' }}>{dest.name}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <ImageIcon size={14} /> {dest.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Community Blogs Teaser */}
      <section style={{
        padding: '60px 24px',
        maxWidth: '1200px',
        margin: '0 auto',
        textAlign: 'center'
      }}>
        <div className="glass-card" style={{ padding: '48px', background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(99, 102, 241, 0.05))' }}>
          <h2 className="font-display" style={{ fontSize: '2rem', marginBottom: '16px' }}>
            Inspire Others with Your <span className="gradient-text">Journey</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', maxWidth: '600px', margin: '0 auto 32px' }}>
            Join our community of explorers. Share your travel stories, photos, and tips with fellow travelers around the world.
          </p>
          <button 
            onClick={() => onNavigate('blogs')}
            className="btn-primary"
            style={{ padding: '12px 24px' }}
          >
            Explore Community Blogs
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section style={{
        padding: '100px 24px',
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '64px', maxWidth: '700px', margin: '0 auto 64px auto' }}>
          <div className="animate-fade-in-up" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 16px',
            borderRadius: '999px',
            background: 'rgba(34, 197, 94, 0.1)',
            border: '1px solid rgba(34, 197, 94, 0.2)',
            marginBottom: '16px',
          }}>
            <Sparkles size={14} color="var(--success-400)" />
            <span className="font-display" style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--success-400)' }}>
              Core Features
            </span>
          </div>
          <h2 className="font-display" style={{
            fontSize: '2.5rem',
            fontWeight: 800,
            marginBottom: '16px',
            letterSpacing: '-0.02em',
          }}>
            Everything you need for the <span className="gradient-text">Perfect Trip</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.6 }}>
            TripGenius is a fully-featured travel assistant that uses the cutting-edge power of AI to plan, manage, and optimize every detail of your vacation.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '32px',
        }}>
          <FeatureCard
            icon={<Sparkles size={28} color="var(--primary-400)" />}
            title="Instant AI Itineraries"
            description="Skip hours of research. Our advanced Gemini AI strictly analyzes your budget, interests, and timeframe to generate a personalized day-by-day travel plan instantly."
            gradient="linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.05))"
          />
          <FeatureCard
            icon={<Zap size={28} color="var(--accent-400)" />}
            title="Smart Budget Analytics"
            description="No more hidden expenses. You'll receive highly accurate fractional cost breakdowns for local accommodation, food, transport, and exciting activities to keep you under budget."
            gradient="linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(245, 158, 11, 0.03))"
          />
          <FeatureCard
            icon={<MapPin size={28} color="#f472b6" />}
            title="Live Interactive Maps"
            description="Visualize your entire journey on high-resolution Google Maps right from your dashboard. We auto-pin iconic destinations so you know exactly where you're heading."
            gradient="linear-gradient(135deg, rgba(244, 114, 182, 0.1), rgba(244, 114, 182, 0.03))"
          />
          <FeatureCard
            icon={<MessageCircle size={28} color="#38bdf8" />}
            title="Personal Chat Assistant"
            description="Have a question about your trip? Our built-in slide-out personal AI assistant can answer complex questions about your specific itinerary history in real time."
            gradient="linear-gradient(135deg, rgba(56, 189, 248, 0.1), rgba(56, 189, 248, 0.03))"
          />
          <FeatureCard
            icon={<LayoutDashboard size={28} color="#22c55e" />}
            title="SaaS Admin Dashboard"
            description="Built to scale, access a premium backend dashboard giving you absolute authority to view user generated bookings, monitor monthly revenue, and track popular hotspots."
            gradient="linear-gradient(135deg, rgba(34, 197, 94, 0.1), rgba(34, 197, 94, 0.03))"
          />
          <FeatureCard
            icon={<FileText size={28} color="#c084fc" />}
            title="PDF Trip Exporting"
            description="Download pristine, expertly formatted PDF files containing your finalized travel timelines. Perfect for sharing with family, printing out, or offline access on planes."
            gradient="linear-gradient(135deg, rgba(192, 132, 252, 0.1), rgba(192, 132, 252, 0.03))"
          />
        </div>
      </section>
      {/* Simple FAQ / Help Section */}
      <section style={{
        padding: '80px 24px',
        maxWidth: '800px',
        margin: '0 auto',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 className="font-display" style={{ fontSize: '2rem', fontWeight: 800 }}>Common <span className="gradient-text">Questions</span></h2>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <FAQItem 
            question="How does TripGenius AI create my itinerary?" 
            answer="We use Google's advanced Gemini AI to analyze your inputs (location, budget, preference) and generate a strictly formatted JSON response containing day-by-day plans, budget breakdowns, and location coordinates." 
          />
          <FAQItem 
            question="Is it completely free to use?" 
            answer="Yes! TripGenius AI is a community-driven project. You can generate, save, and share itineraries without any hidden subscription fees." 
          />
          <FAQItem 
            question="Can I edit my saved itineraries?" 
            answer="Currently, itineraries are generated and saved. We're working on a real-time 'Edit Mode' feature that will allow you to swap activities and recalculate budgets on the fly." 
          />
        </div>
      </section>

      {/* India Map Modal */}
      {showMapModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          background: 'rgba(0, 0, 0, 0.8)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px'
        }}>
          <div className="glass-card slide-in-bottom" style={{
            width: '100%',
            maxWidth: '1000px',
            height: '80vh',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            background: 'var(--surface-900)'
          }}>
            <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 className="font-display gradient-text" style={{ fontSize: '1.2rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MapPin size={18} /> Interactive Map of India
              </h3>
              <button 
                onClick={() => setShowMapModal(false)}
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px' }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--danger-400)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
              >
                <X size={20} />
              </button>
            </div>
            <div style={{ flex: 1, position: 'relative' }}>
              <MapView />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FeatureCard({ icon, title, description, gradient }) {
  return (
    <div className="glass-card" style={{
      padding: '40px 32px',
      background: gradient,
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
    }}>
      <div style={{
        width: '56px',
        height: '56px',
        borderRadius: '16px',
        background: 'var(--surface-800)',
        border: '1px solid var(--glass-border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '24px',
        boxShadow: '0 8px 16px rgba(0,0,0,0.2)'
      }}>
        {icon}
      </div>
      <h3 className="font-display" style={{
        fontSize: '1.25rem',
        fontWeight: 800,
        marginBottom: '14px',
        letterSpacing: '-0.01em',
        color: 'var(--text-primary)'
      }}>{title}</h3>
      <p style={{
        fontSize: '0.95rem',
        color: 'var(--text-secondary)',
        lineHeight: 1.8,
        flexGrow: 1,
      }}>{description}</p>
    </div>
  );
}

function SparkleStar({ top, left, right, bottom, size, delay }) {
  return (
    <div style={{
      position: 'absolute',
      top, left, right, bottom,
      width: size,
      height: size,
      background: 'white',
      borderRadius: '50%',
      boxShadow: `0 0 ${parseInt(size) * 3}px white, 0 0 ${parseInt(size) * 6}px var(--primary-400)`,
      animation: `pulse-star 4s infinite ease-in-out ${delay}`,
      zIndex: 0
    }} />
  );
}
function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="glass-card" style={{ padding: '0', overflow: 'hidden', marginTop: '8px' }}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '100%',
          padding: '20px 24px',
          background: 'none',
          border: 'none',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          cursor: 'pointer',
          textAlign: 'left'
        }}
      >
        <span className="font-display" style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-primary)' }}>{question}</span>
        <span style={{ 
          color: 'var(--primary-400)', 
          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          transition: 'transform 0.3s'
        }}>
          ▼
        </span>
      </button>
      {isOpen && (
        <div style={{ 
          padding: '0 24px 20px', 
          color: 'var(--text-secondary)', 
          lineHeight: 1.7,
          fontSize: '0.95rem',
          animation: 'fadeIn 0.3s ease'
        }}>
          {answer}
        </div>
      )}
    </div>
  );
}

