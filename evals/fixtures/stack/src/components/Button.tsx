import React from 'react';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'quiet' };

/** Fieldnotes' button: brand green for the one primary action on a view, quiet for the rest. */
export function Button({ variant = 'primary', className = '', ...rest }: Props) {
  const look = variant === 'primary' ? 'bg-brand text-white hover:bg-brand/90' : 'bg-transparent text-ink hover:bg-brand-soft';
  return <button className={`rounded-card px-5 py-2.5 text-[15px] font-medium transition-colors ${look} ${className}`} {...rest} />;
}
