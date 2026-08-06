'use client';

import { useEffect } from 'react';

/**
 * Last-resort boundary — catches errors thrown in the ROOT layout itself.
 *
 * It replaces the entire document, so it must render its own <html> and <body>
 * and cannot use any of our layout components or CSS variables (the stylesheet
 * may be exactly what failed). Deliberately dependency-free and inline-styled.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en-IN">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          padding: '2rem',
          fontFamily: 'system-ui, sans-serif',
          background: '#ffffff',
          color: '#0b0f19',
        }}
      >
        <main style={{ textAlign: 'center', maxWidth: '32rem' }}>
          <h1 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>Something went wrong</h1>
          <p style={{ color: '#333b4d', lineHeight: 1.65, marginBottom: '1.5rem' }}>
            The site failed to load. Please try again in a moment.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              background: '#1a57d6',
              color: '#ffffff',
              border: 'none',
              borderRadius: '10px',
              padding: '0.75rem 1.5rem',
              fontSize: '1rem',
              cursor: 'pointer',
            }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
