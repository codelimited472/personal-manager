import styles from './Skeleton.module.css';

interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  borderRadius?: string | number;
  className?: string;
  style?: React.CSSProperties;
}

export function PageSkeleton() {
  return (
    <div className="page" aria-busy="true" aria-label="Loading page">
      <div style={{ display: 'grid', gap: 12, marginBottom: 24 }}>
        <Skeleton width="42%" height="28px" />
        <Skeleton width="68%" height="16px" />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12, marginBottom: 20 }}>
        <Skeleton height="88px" borderRadius="var(--radius-xl)" />
        <Skeleton height="88px" borderRadius="var(--radius-xl)" />
      </div>
      <div style={{ display: 'grid', gap: 12 }}>
        <Skeleton height="72px" borderRadius="var(--radius-xl)" />
        <Skeleton height="72px" borderRadius="var(--radius-xl)" />
        <Skeleton height="72px" borderRadius="var(--radius-xl)" />
      </div>
    </div>
  );
}

export function Skeleton({
  width = '100%',
  height = '20px',
  borderRadius = 'var(--radius-md, 8px)',
  className = '',
  style,
}: SkeletonProps) {
  return (
    <div
      className={`${styles.skeleton} ${className}`}
      style={{
        width,
        height,
        borderRadius,
        ...style,
      }}
    />
  );
}
