
'use client';

import type { ComponentPropsWithoutRef } from 'react';

type Props = ComponentPropsWithoutRef<'a'> & {
  href: string;
};

export default function ContactLink({
  href,
  children,
  style,
  ...props
}: Props) {
  const isEmail = href.startsWith('mailto:');

  const emailHref = isEmail
    ? href.includes('?')
      ? href
      : `${href}?subject=Research%20Collaboration`
    : href;

  const linkStyle = {
    ...style,
    cursor: 'pointer',
    pointerEvents: 'auto' as const,
    userSelect: 'none' as const,
  };

  return (
    <a
      {...props}
      href={emailHref}
      style={linkStyle}
    >
      {children}
    </a>
  );
}
