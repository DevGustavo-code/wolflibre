import { createContext, useContext } from 'react';
import type { AuthState } from '../types/auth.types';

export interface AuthContextValue extends AuthState {
  signOut: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider.');
  return context;
}
