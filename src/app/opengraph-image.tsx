import { ImageResponse } from 'next/og';

export const alt = 'Mikana — AI Sales Assistant for WhatsApp';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          backgroundColor: '#0F172A',
          backgroundImage:
            'radial-gradient(circle at 85% 15%, rgba(30, 86, 160, 0.45) 0%, transparent 50%), radial-gradient(circle at 15% 85%, rgba(16, 185, 129, 0.2) 0%, transparent 50%)',
          fontFamily: 'sans-serif',
          color: '#FFFFFF',
        }}
      >
        {/* Top Header / Branding */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                backgroundColor: '#1E56A0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '26px',
                fontWeight: 'bold',
                color: '#FFFFFF',
              }}
            >
              M
            </div>
            <div style={{ fontSize: '32px', fontWeight: 800, letterSpacing: '-0.02em', color: '#FFFFFF' }}>
              Mikana
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 18px',
              borderRadius: '9999px',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              fontSize: '14px',
              fontWeight: 600,
              color: '#38BDF8',
            }}
          >
            ● Available on Google Play
          </div>
        </div>

        {/* Central Headline & Value Proposition */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '960px' }}>
          <div
            style={{
              fontSize: '56px',
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: '-0.03em',
              color: '#FFFFFF',
            }}
          >
            Never miss your next customer in WhatsApp trade groups.
          </div>
          <div
            style={{
              fontSize: '24px',
              fontWeight: 500,
              lineHeight: 1.4,
              color: '#94A3B8',
            }}
          >
            Mikana watches trade groups 24/7, identifies high-intent buyer inquiries for what you sell, and delivers instant notifications straight to your phone.
          </div>
        </div>

        {/* Footer Feature Badges & URL */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '32px',
            borderTop: '1px solid rgba(255, 255, 255, 0.12)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '8px 16px',
                borderRadius: '8px',
                backgroundColor: 'rgba(30, 86, 160, 0.25)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                fontSize: '15px',
                fontWeight: 600,
                color: '#BAE6FD',
              }}
            >
              24/7 Group Monitoring
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '8px 16px',
                borderRadius: '8px',
                backgroundColor: 'rgba(16, 185, 129, 0.2)',
                border: '1px solid rgba(52, 211, 153, 0.3)',
                fontSize: '15px',
                fontWeight: 600,
                color: '#A7F3D0',
              }}
            >
              Under 30s Lead Alerts
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '8px 16px',
                borderRadius: '8px',
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                fontSize: '15px',
                fontWeight: 600,
                color: '#E2E8F0',
              }}
            >
              AutoPilot AI Replies
            </div>
          </div>

          <div
            style={{
              fontSize: '18px',
              fontWeight: 700,
              color: '#FFFFFF',
              letterSpacing: '-0.01em',
            }}
          >
            mikana.lui.co.zw
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
