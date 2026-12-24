import type { ReactNode } from 'react';
import LoginGate from '@/components/LoginGate';

// The character shop needs an account, because characters belong to a student.
export default function ShopLayout({ children }: { children: ReactNode }) {
  return <LoginGate message="Log in to see the character shop.">{children}</LoginGate>;
}
