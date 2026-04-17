import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--background)',
      color: 'var(--foreground)',
    }}>
      <div style={{ textAlign: 'center', padding: '2rem' }}>
        <div style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: '8rem',
          fontWeight: 800,
          letterSpacing: '-0.06em',
          lineHeight: 1,
          background: 'linear-gradient(135deg, var(--av-purple-400) 0%, var(--av-purple-700) 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginBottom: '1rem',
        }}>404</div>
        <h2 style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: '1.5rem',
          fontWeight: 700,
          letterSpacing: '-0.03em',
          color: 'var(--foreground)',
          marginBottom: '0.75rem',
        }}>Page not found</h2>
        <p style={{
          fontSize: '0.9rem',
          color: 'var(--muted-foreground)',
          marginBottom: '2rem',
          maxWidth: '320px',
          margin: '0 auto 2rem',
        }}>
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link href="/overview" style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.6rem 1.4rem',
          borderRadius: '8px',
          background: 'linear-gradient(135deg, #8b21e8, #5a0db0)',
          color: '#fff',
          textDecoration: 'none',
          fontFamily: "'Syne', sans-serif",
          fontWeight: 700,
          fontSize: '0.9rem',
          letterSpacing: '-0.01em',
        }}>
          ← Back to home
        </Link>
      </div>
    </div>
  );
}
