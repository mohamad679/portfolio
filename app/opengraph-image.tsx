import { ImageResponse } from 'next/og'

export const alt = 'Mohammad Asgari — AI Engineer & Data Scientist'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#050505',
          padding: '80px',
          color: '#ffffff',
          position: 'relative',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Glow */}
        <div
          style={{
            position: 'absolute',
            top: '115px',
            right: '-100px',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(167, 139, 250, 0.2) 0%, rgba(167, 139, 250, 0) 70%)',
          }}
        />

        {/* Top Header */}
        <div style={{ display: 'flex' }}>
          <span style={{ color: '#a78bfa', fontSize: '24px', fontWeight: 'bold', letterSpacing: '0.05em' }}>
            M.Asgari
          </span>
        </div>

        {/* Center Main Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h1 style={{ fontSize: '64px', fontWeight: 800, margin: 0, color: '#ffffff' }}>
            Mohammad Asgari
          </h1>
          <p style={{ fontSize: '28px', color: '#a78bfa', margin: 0, fontWeight: 500 }}>
            AI Engineer · Data Scientist
          </p>
        </div>

        {/* Bottom Location */}
        <div style={{ display: 'flex', color: '#71717a', fontSize: '20px', fontWeight: 400 }}>
          Turin, Italy · Politecnico di Torino
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
