'use client';

import type { PropsWithChildren, ReactNode } from 'react';
import Link from 'next/link';
import { Badge, Button, Progress } from '@mantine/core';
import styles from './workspace.module.css';

export function PageIntro({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: ReactNode }) {
  return <div className={styles.pageIntro}><div><span className={styles.eyebrow}>{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>{action}</div>;
}

export function Section({ title, description, action, children }: PropsWithChildren<{ title: string; description?: string; action?: ReactNode }>) {
  return <section className={styles.section}><div className={styles.sectionHeading}><div><h2>{title}</h2>{description && <p>{description}</p>}</div>{action}</div>{children}</section>;
}

export function Panel({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  return <div className={`${styles.panel} ${className}`}>{children}</div>;
}

export function Tag({ children }: PropsWithChildren) {
  return <Badge variant="light" color="green" radius="sm" className={styles.tag}>{children}</Badge>;
}

export function MockButton({ children, variant = 'default' }: PropsWithChildren<{ variant?: 'default' | 'light' }>) {
  return <Button disabled variant={variant} size="compact-sm" className={styles.mockButton}>{children}</Button>;
}

export function ActionLink({ href, children }: PropsWithChildren<{ href: string }>) {
  return <Link href={href} className={styles.actionLink}>{children} <span aria-hidden="true">→</span></Link>;
}

export function Meter({ value, label }: { value: number; label: string }) {
  return <div className={styles.meter}><div><span>{label}</span><strong>{value}%</strong></div><Progress value={value} color="green" size="sm" aria-label={`${label}: ${value}%`} /></div>;
}
