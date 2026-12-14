import styles from './Logo.module.css';

interface LogoProps {
  /** `plaque` places the logo on its own white surface for dark/colourful backgrounds. */
  variant?: 'plaque' | 'bare';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Load immediately (above the fold). */
  priority?: boolean;
  className?: string;
  /** Pass an empty string when the logo is decorative next to visible brand text. */
  alt?: string;
}

const SIZES: Record<NonNullable<LogoProps['size']>, string> = {
  sm: '(max-width: 760px) 120px, 150px',
  md: '220px',
  lg: '(max-width: 760px) 70vw, 420px',
  xl: '(max-width: 760px) 80vw, 560px',
};

/**
 * The official LIVETT GAME STUDIOS logo, rendered from the supplied master
 * artwork (never redrawn). Intrinsic ratio 720 × 307 is preserved at all sizes.
 */
export function Logo({ variant = 'plaque', size = 'md', priority = false, className, alt = 'LIVETT GAME STUDIOS' }: LogoProps) {
  const sizes = SIZES[size];
  return (
    <span className={[styles.logo, styles[variant], styles[size], className].filter(Boolean).join(' ')}>
      <picture>
        <source
          type="image/avif"
          srcSet="/brand/livett-logo-360.avif 360w, /brand/livett-logo-720.avif 720w, /brand/livett-logo-1440.avif 1440w"
          sizes={sizes}
        />
        <source
          type="image/webp"
          srcSet="/brand/livett-logo-360.webp 360w, /brand/livett-logo-720.webp 720w, /brand/livett-logo-1440.webp 1440w"
          sizes={sizes}
        />
        <img
          src="/brand/livett-logo-720.webp"
          width={720}
          height={307}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          draggable={false}
        />
      </picture>
    </span>
  );
}
