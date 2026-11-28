import { Link } from 'react-router-dom';
import { FloatingNav } from '../components/FloatingNav';
import { Footer } from '../components/Footer';

export function NotFoundPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#ffffff' }}>
      <div style={{ position: 'fixed', top: 30, left: '50%', transform: 'translateX(-50%)', zIndex: 20 }}>
        <FloatingNav theme="light" />
      </div>
      <main
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '160px 24px 120px',
          textAlign: 'center',
          gap: '16px',
        }}
      >
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '42px', fontWeight: 600, color: '#000' }}>
          Page not found
        </h1>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '16px', color: 'rgba(0,0,0,0.6)' }}>
          This page doesn’t exist or has moved.
        </p>
        <Link
          to="/"
          style={{
            marginTop: '12px',
            padding: '12px 24px',
            borderRadius: '100px',
            backgroundColor: '#000000',
            color: '#ffffff',
            fontFamily: 'var(--font-display)',
            fontSize: '15px',
            fontWeight: 500,
          }}
        >
          Back to home
        </Link>
      </main>
      <Footer />
    </div>
  );
}
