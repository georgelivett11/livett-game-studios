import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router';
import styles from './Button.module.css';

type Variant = 'primary' | 'secondary' | 'light' | 'text';
type Tone = 'dark' | 'light';

interface CommonProps {
  variant?: Variant;
  /** Surface the button sits on — tunes outline and text colours. */
  tone?: Tone;
  size?: 'md' | 'lg';
  arrow?: boolean;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = CommonProps & { to: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>;
type NativeButtonProps = CommonProps & { to?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>;

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" focusable="false">
      <path d="M3 9h11M9.5 4.5 14 9l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Button(props: LinkButtonProps | NativeButtonProps) {
  const { variant = 'primary', tone = 'dark', size = 'md', arrow = true, className, children, ...rest } = props;
  const classes = [styles.button, styles[variant], styles[`tone-${tone}`], styles[size], className].filter(Boolean).join(' ');
  const content = (
    <>
      <span className={styles.label}>{children}</span>
      {arrow && (
        <span className={styles.arrow}>
          <ArrowIcon />
        </span>
      )}
    </>
  );

  if ('to' in rest && rest.to !== undefined) {
    const { to, ...anchorProps } = rest as LinkButtonProps;
    // In-page anchors are plain links, so the browser scrolls to the target.
    if (to.startsWith('#')) {
      return (
        <a href={to} className={classes} {...anchorProps}>
          {content}
        </a>
      );
    }
    return (
      <Link to={to} className={classes} {...anchorProps}>
        {content}
      </Link>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type="button" className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
