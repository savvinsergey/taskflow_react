import type { ComponentPropsWithoutRef } from 'react';
import styles from './card.module.css';

export type CardProps = ComponentPropsWithoutRef<'div'>;
export type CardHeaderProps = ComponentPropsWithoutRef<'header'>;
export type CardContentProps = ComponentPropsWithoutRef<'div'>;
export type CardFooterProps = ComponentPropsWithoutRef<'footer'>;

export function Card({ className, ...props }: CardProps) {
  return <div
    {...props}
    className={
      [
        styles.card,
        className
      ].filter(Boolean).join(' ')
    } />;
}

export function CardHeader({ className, ...props }: CardHeaderProps) {
  return <header
    {...props}
    className={
      [
        styles.cardHeader,
        className
      ].filter(Boolean).join(' ')
    } />;
}

export function CardContent({ className, ...props }: CardContentProps) {
  return <div
    {...props}
    className={
      [
        styles.cardContent,
        className
      ].filter(Boolean).join(' ')
    } />;
}

export function CardFooter({ className, ...props }: CardFooterProps) {
  return <footer
    {...props}
    className={
      [
        styles.cardFooter,
        className
      ].filter(Boolean).join(' ')
    } />;
}
