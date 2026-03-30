import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

// Check if Firebase is properly configured
function isFirebaseConfigured() {
  const key = import.meta.env.VITE_FIREBASE_API_KEY;
  return key && key !== '' && key !== 'YOUR_API_KEY';
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [guestMode, setGuestMode] = useState(false);

  useEffect(() => {
    if (isFirebaseConfigured()) {
      // Use Firebase auth
      import('../services/firebase').then(({ onAuthChange }) => {
        const unsubscribe = onAuthChange((firebaseUser) => {
          setUser(firebaseUser);
          setLoading(false);
        });
        return () => unsubscribe();
      }).catch(() => {
        setLoading(false);
      });
    } else {
      // No Firebase — allow guest mode
      setLoading(false);
    }
  }, []);

  function enterGuestMode() {
    setGuestMode(true);
    setUser({
      uid: 'guest',
      displayName: 'Guest Explorer',
      photoURL: null,
      email: 'guest@tripgenius.ai',
      isGuest: true,
    });
  }

  function exitGuestMode() {
    setGuestMode(false);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, guestMode, enterGuestMode, exitGuestMode, isFirebaseConfigured: isFirebaseConfigured() }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
