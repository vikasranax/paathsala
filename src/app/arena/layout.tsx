import type { ReactNode } from 'react';
import LoginGate from '@/components/LoginGate';

// The Arena needs an account: matches, scores and characters belong to a student.
export default function ArenaLayout({ children }: { children: ReactNode }) {
  return <LoginGate message="Log in to play in the Arena.">{children}</LoginGate>;
}
