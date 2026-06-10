import { ImageResponse } from 'next/og'
import { projects } from '@/data/projects'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

interface ImageProps {
  params: Promise<{ slug: string }>
}

export default async function Image({ params }: ImageProps) {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  const title = project ? project.title : 'Project Detail'
  const subtitle = project ? `${project.tag} · Score ${project.score}` : ''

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
          <h1 style={{ fontSize: '56px', fontWeight: 800, margin: 0, color: '#ffffff', lineHeight: 1.1 }}>
            {title}
          </h1>
          <p style={{ fontSize: '28px', color: '#a78bfa', margin: 0, fontWeight: 500 }}>
            {subtitle}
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
