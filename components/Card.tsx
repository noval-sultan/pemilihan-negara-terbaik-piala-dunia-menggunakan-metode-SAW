'use client'
import React, { ReactNode } from 'react'

interface CardProps {
  title?: string
  badge?: string
  children: ReactNode
  className?: string
  style?: React.CSSProperties
  no3D?: boolean
}

export default function Card({
  title,
  badge,
  children,
  className = '',
  style = {},
  no3D = false,
}: CardProps) {
  return (
    <div
      className={`card-shell glass-3d ${!no3D ? 'card-3d' : ''} ${className}`}
      style={{
        padding: '28px 32px',
        borderRadius: 'var(--radius-lg)',
        transition: 'all 0.3s cubic-bezier(0.2, 0.9, 0.4, 1.1)',
        ...style,
      }}
    >
      {title && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingBottom: '18px',
            marginBottom: '20px',
            borderBottom: '0.5px solid var(--color-border-default)',
          }}
        >
          <h3
            style={{
              fontSize: '1.25rem',
              fontWeight: 600,
              background: 'linear-gradient(135deg, #fff, var(--color-accent))',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              letterSpacing: '-0.01em',
              margin: 0,
            }}
          >
            {title}
          </h3>
          {badge && (
            <span
              style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                padding: '4px 12px',
                borderRadius: '40px',
                background: 'var(--color-accent-subtle)',
                color: 'var(--color-accent)',
                border: '0.5px solid var(--color-border-default)',
                backdropFilter: 'blur(4px)',
              }}
            >
              {badge}
            </span>
          )}
        </div>
      )}
      <div className="large-text" style={{ color: 'var(--color-text-secondary)' }}>
        {children}
      </div>
    </div>
  )
}