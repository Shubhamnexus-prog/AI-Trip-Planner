import { useState } from 'react';
import { Plane, Sparkles, Mail, Lock, User as UserIcon, ArrowRight } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export default function AuthPage({ onNavigate }) {
  const [isLogin, setIsLogin] = useState(true);
  const { enterGuestMode, isFirebaseConfigured } = useAuth();

  async function handleGoogleSignIn() {
    if (isFirebaseConfigured) {
      const { signInWithGoogle } = await import('../services/firebase');
      try {
        await signInWithGoogle();
        onNavigate('planner'); // Main Page
      } catch (error) {
        console.error("Login failed", error);
      }
    } else {
      enterGuestMode();
      onNavigate('planner');
    }
  }

  function handleGuestSignIn(e) {
    e.preventDefault();
    enterGuestMode();
    onNavigate('planner'); // Main Page
  }

  return (
    <div style={{
      minHeight: 'calc(100vh - 64px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 24px',
      position: 'relative',
      overflow: 'hidden',
      backgroundImage: 'url("/developer.jpg")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat'
    }}>
      {/* Light overlay to slightly dim the image without obscuring it */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.35)',
        zIndex: 0
      }} />

      <div className="glass-card animate-fade-in-up" style={{
        position: 'relative',
        zIndex: 1,
        width: '100%',
        maxWidth: '440px',
        padding: '48px 40px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        background: 'rgba(15, 20, 30, 0.4)',
        boxShadow: '0 24px 64px rgba(0,0,0,0.6)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid rgba(255,255,255,0.15)',
        borderRadius: '24px'
      }}>
        
        <div style={{ marginBottom: '40px', textAlign: 'center' }}>
          <div style={{
            width: '48px', height: '48px', borderRadius: '14px',
            background: 'linear-gradient(135deg, var(--primary-500), #8b5cf6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px auto',
            boxShadow: '0 8px 16px rgba(99, 102, 241, 0.4)'
          }}>
            <Plane size={24} color="white" />
          </div>
          <h2 className="font-display" style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px', color: 'white' }}>
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.7)' }}>
            {isLogin ? 'Sign in to access your saved AI trips' : 'Join TripGenius AI to plan your perfect vacations'}
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {!isLogin && (
            <div>
              <label className="label" style={{ color: 'rgba(255,255,255,0.9)' }}>Full Name</label>
              <div style={{ position: 'relative' }}>
                <UserIcon size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.5)' }} />
                <input type="text" className="input-field" placeholder="John Doe" style={{ paddingLeft: '44px', background: 'rgba(0,0,0,0.4)', borderColor: 'rgba(255,255,255,0.2)' }} />
              </div>
            </div>
          )}
          
          <div>
            <label className="label" style={{ color: 'rgba(255,255,255,0.9)' }}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.5)' }} />
              <input type="email" className="input-field" placeholder="john@example.com" style={{ paddingLeft: '44px', background: 'rgba(0,0,0,0.4)', borderColor: 'rgba(255,255,255,0.2)' }} />
            </div>
          </div>

          <div>
            <label className="label" style={{ color: 'rgba(255,255,255,0.9)' }}>Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.5)' }} />
              <input type="password" className="input-field" placeholder="••••••••" style={{ paddingLeft: '44px', background: 'rgba(0,0,0,0.4)', borderColor: 'rgba(255,255,255,0.2)' }} />
            </div>
          </div>

          <button onClick={handleGuestSignIn} type="button" className="btn-primary" style={{ marginTop: '10px', width: '100%', justifyContent: 'center' }}>
            <Sparkles size={18} />
            <span>{isLogin ? 'Sign In' : 'Sign Up'} Using Guest Mode</span>
          </button>
        </div>

        <div style={{ margin: '24px 0', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' }} />
          <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>OR</span>
          <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' }} />
        </div>

        <button onClick={handleGoogleSignIn} className="btn-google" style={{ width: '100%', justifyContent: 'center', background: 'rgba(255,255,255,0.9)' }}>
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          <span style={{ color: '#000' }}>Continue with Google</span>
        </button>

        <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)' }}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button 
            onClick={() => setIsLogin(!isLogin)} 
            style={{ background: 'none', border: 'none', color: 'var(--primary-300)', fontWeight: 600, cursor: 'pointer', fontFamily: 'var(--font-display)' }}
          >
            {isLogin ? "Sign Up" : "Log In"}
          </button>
        </p>
      </div>
    </div>
  );
}
