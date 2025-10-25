import React from 'react';

export default function OgCard(props: {
  title: string;
  subtitle?: string;
  stats?: Array<{ label: string; value: string }>
}) {
  const { title, subtitle, stats = [] } = props;
  return (
    <div style={{
      width: 1200, height: 630, display: 'flex', flexDirection: 'column',
      justifyContent: 'space-between', padding: 48, fontFamily: 'ui-sans-serif, system-ui'
    }}>
      <div>
        <div style={{ fontSize: 56, fontWeight: 800 }}>{title}</div>
        {subtitle && <div style={{ fontSize: 28, opacity: 0.8, marginTop: 8 }}>{subtitle}</div>}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        {stats.map((s, i) => (
          <div key={i} style={{ fontSize: 24 }}>
            <div style={{ opacity: 0.6 }}>{s.label}</div>
            <div style={{ fontWeight: 700 }}>{s.value}</div>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 20, opacity: 0.7 }}>hyperliquid • farcaster social vault</div>
    </div>
  );
}


