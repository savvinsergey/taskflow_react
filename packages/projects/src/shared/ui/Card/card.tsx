import type { ReactNode } from 'react';
import './card.css';

interface CardProps {
  children: ReactNode;
}

export function Card({ children }: CardProps) {
  return <div className="card">{children}</div>;
}
