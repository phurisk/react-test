import React from 'react'

export default function Card({ pokemon }) {
  if (!pokemon) return null
  const { name, image, types, height, weight } = pokemon
  return (
    <div
      style={{
        cursor: 'pointer',
        border: '1px solid #e5e7eb',
        borderRadius: 12,
        padding: 12,
        width: 220,
        boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
        background: '#fff',
        
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        {image ? (
          <img src={image} alt={name} width={96} height={96} />
        ) : (
          <div style={{ width: 96, height: 96, background: '#f3f4f6' }} />
        )}
      </div>
      <h3 style={{ textTransform: 'capitalize', marginTop: 8, marginBottom: 6 }}>{name}</h3>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}> 
        {types?.map((t) => (
          <span
            key={t}
            style={{
              fontSize: 12,
              padding: '2px 8px',
              borderRadius: 999,
              background: '#eff6ff',
              color: '#1d4ed8',
              textTransform: 'capitalize',
            }}
          >
            {t}
          </span>
        ))}
      </div>
      <div style={{ fontSize: 12, color: '#374151' }}>Height: {height} | Weight: {weight}</div>
    </div>
  )
}

