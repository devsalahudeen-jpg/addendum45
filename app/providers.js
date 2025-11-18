'use client';

import { useEffect, useState } from 'react';
import { AuthProvider } from './lib/authContext';
import { getFirebaseApp } from './lib/firebase';

export default function Providers({ children }) {
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    getFirebaseApp(); // only runs in browser
    setInitialized(true);
  }, []);

  if (!initialized) return null; // or a loading spinner

  return <AuthProvider>{children}</AuthProvider>;
}
