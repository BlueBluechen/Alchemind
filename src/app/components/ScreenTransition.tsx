import { ReactNode } from 'react';

interface ScreenTransitionProps {
  children: ReactNode;
}

export function ScreenTransition({ children }: ScreenTransitionProps) {
  return (
    <div className="animate-fadeIn">
      {children}
    </div>
  );
}
