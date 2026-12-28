import type { ReactNode } from 'react';
import LoginGate from '@/components/LoginGate';

// The picture gallery, its quiz and the maps need an account.
export default function GalleryLayout({ children }: { children: ReactNode }) {
  return <LoginGate message="Log in to see the gallery and maps.">{children}</LoginGate>;
}
