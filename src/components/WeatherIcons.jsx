import React from 'react';

// Common styling for icons
const defaultStyle = {
  display: 'inline-block',
  verticalAlign: 'middle',
  overflow: 'visible'
};

export const SunIcon = ({ size = 64, className = "" }) => (
  <svg style={defaultStyle} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`icon-sunny ${className}`}>
    <circle cx="12" cy="12" r="4" fill="rgba(253, 224, 71, 0.2)" stroke="#eab308" />
    <path d="M12 2v2" stroke="#eab308" />
    <path d="M12 20v2" stroke="#eab308" />
    <path d="M4.93 4.93l1.41 1.41" stroke="#eab308" />
    <path d="M17.66 17.66l1.41 1.41" stroke="#eab308" />
    <path d="M2 12h2" stroke="#eab308" />
    <path d="M20 12h2" stroke="#eab308" />
    <path d="M6.34 17.66l-1.41 1.41" stroke="#eab308" />
    <path d="M19.07 4.93l-1.41 1.41" stroke="#eab308" />
  </svg>
);

export const CloudIcon = ({ size = 64, className = "" }) => (
  <svg style={defaultStyle} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`icon-cloudy ${className}`}>
    <path d="M17.5 19A3.5 3.5 0 0 0 21 15.5c0-2.79-2.54-4.5-5-4.5-.42 0-.83.07-1.22.2A7 7 0 0 0 3 11.5c0 3.04 2.46 5.5 5.5 5.5h9" fill="rgba(209, 213, 219, 0.2)" stroke="#9ca3af" />
  </svg>
);

export const RainIcon = ({ size = 64, className = "" }) => (
  <svg style={defaultStyle} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`icon-rainy ${className}`}>
    <path d="M17 10a5 5 0 0 0-10 0 5 5 0 0 0-4 5c0 2.5 2 4.5 4.5 4.5h9c2.5 0 4.5-2 4.5-4.5 0-3-2.5-5-4-5z" fill="rgba(96, 165, 250, 0.15)" stroke="#3b82f6" />
    <path d="M8 20v2" stroke="#60a5fa" strokeDasharray="2" />
    <path d="M12 20v2" stroke="#60a5fa" strokeDasharray="2" />
    <path d="M16 20v2" stroke="#60a5fa" strokeDasharray="2" />
  </svg>
);

export const SnowIcon = ({ size = 64, className = "" }) => (
  <svg style={defaultStyle} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`icon-snowy ${className}`}>
    <path d="M20 17.58A5 5 0 0 0 18 8h-1.26A8 8 0 1 0 4 16.25" fill="rgba(255, 255, 255, 0.2)" stroke="#cbd5e1" />
    <path d="M8 16h.01" stroke="#cbd5e1" strokeWidth="3" />
    <path d="M8 20h.01" stroke="#cbd5e1" strokeWidth="3" />
    <path d="M12 18h.01" stroke="#cbd5e1" strokeWidth="3" />
    <path d="M12 22h.01" stroke="#cbd5e1" strokeWidth="3" />
    <path d="M16 16h.01" stroke="#cbd5e1" strokeWidth="3" />
    <path d="M16 20h.01" stroke="#cbd5e1" strokeWidth="3" />
  </svg>
);

export const ThunderstormIcon = ({ size = 64, className = "" }) => (
  <svg style={defaultStyle} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`icon-thunderstorm ${className}`}>
    <path d="M19 16.9A5 5 0 0 0 18 7h-1.26a8 8 0 1 0-11.62 8.58" fill="rgba(168, 85, 247, 0.15)" stroke="#a855f7" />
    <path d="M13 18l-2 4h3l-2 4" stroke="#eab308" strokeWidth="2" strokeLinejoin="miter" />
  </svg>
);

export const FogIcon = ({ size = 64, className = "" }) => (
  <svg style={defaultStyle} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`icon-foggy ${className}`}>
    <path d="M17 10a5 5 0 0 0-10 0 5 5 0 0 0-4 5c0 2.5 2 4.5 4.5 4.5h9c2.5 0 4.5-2 4.5-4.5 0-3-2.5-5-4-5z" fill="rgba(148, 163, 184, 0.2)" stroke="#94a3b8" />
    <path d="M5 21h14" stroke="#94a3b8" />
    <path d="M8 24h8" stroke="#94a3b8" />
  </svg>
);

export const NightIcon = ({ size = 64, className = "" }) => (
  <svg style={defaultStyle} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`icon-night ${className}`}>
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z" fill="rgba(99, 102, 241, 0.25)" stroke="#6366f1" />
  </svg>
);

// Helper function to return correct component based on weather ID or code
export const WeatherIcon = ({ conditionCode, size = 64, className = "" }) => {
  const code = String(conditionCode).toLowerCase();
  
  if (code === 'sunny' || code === 'clear' || code === '01d') {
    return <SunIcon size={size} className={className} />;
  }
  if (code === 'night' || code === '01n') {
    return <NightIcon size={size} className={className} />;
  }
  if (code === 'cloudy' || code === 'clouds' || code.startsWith('02') || code.startsWith('03') || code.startsWith('04')) {
    return <CloudIcon size={size} className={className} />;
  }
  if (code === 'rainy' || code === 'rain' || code === 'drizzle' || code.startsWith('09') || code.startsWith('10')) {
    return <RainIcon size={size} className={className} />;
  }
  if (code === 'snowy' || code === 'snow' || code.startsWith('13')) {
    return <SnowIcon size={size} className={className} />;
  }
  if (code === 'thunderstorm' || code.startsWith('11')) {
    return <ThunderstormIcon size={size} className={className} />;
  }
  if (code === 'foggy' || code === 'mist' || code === 'atmosphere' || code.startsWith('50')) {
    return <FogIcon size={size} className={className} />;
  }
  
  // Default fallback
  return <SunIcon size={size} className={className} />;
};

// Weather detail block icons (inline mini icons)
export const ThermometerIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
  </svg>
);

export const HumidityIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22a7 7 0 0 0 7-7c0-4.3-7-11-7-11S5 10.7 5 15a7 7 0 0 0 7 7z" />
  </svg>
);

export const WindIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />
  </svg>
);

export const BarometerIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l3 3" />
  </svg>
);

export const EyeIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export const SunriseIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 22H6M12 18V8M12 8l-4 4M12 8l4 4" />
    <path d="M4.93 10.93l1.41 1.41M17.66 12.34l1.41-1.41M2 18h2M20 18h2" />
  </svg>
);

export const SunsetIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 22H6M12 8v10M12 18l-4-4M12 18l4-4" />
    <path d="M4.93 10.93l1.41 1.41M17.66 12.34l1.41-1.41M2 18h2M20 18h2" />
  </svg>
);

export const UvIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5" />
    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
  </svg>
);

export const AqiIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

export default function WeatherIcons() {
  const iconCollection = [
    { name: 'SunIcon', component: <SunIcon size={48} />, desc: 'Used for clear day conditions' },
    { name: 'NightIcon', component: <NightIcon size={48} />, desc: 'Used for clear night conditions' },
    { name: 'CloudIcon', component: <CloudIcon size={48} />, desc: 'Used for cloudy conditions' },
    { name: 'RainIcon', component: <RainIcon size={48} />, desc: 'Used for rainy conditions' },
    { name: 'SnowIcon', component: <SnowIcon size={48} />, desc: 'Used for snowy conditions' },
    { name: 'ThunderstormIcon', component: <ThunderstormIcon size={48} />, desc: 'Used for storm conditions' },
    { name: 'FogIcon', component: <FogIcon size={48} />, desc: 'Used for foggy/misty conditions' },
    { name: 'ThermometerIcon', component: <ThermometerIcon size={24} />, desc: 'Temperature details indicator' },
    { name: 'HumidityIcon', component: <HumidityIcon size={24} />, desc: 'Humidity details indicator' },
    { name: 'WindIcon', component: <WindIcon size={24} />, desc: 'Wind speed details indicator' },
    { name: 'BarometerIcon', component: <BarometerIcon size={24} />, desc: 'Pressure details indicator' },
    { name: 'EyeIcon', component: <EyeIcon size={24} />, desc: 'Visibility details indicator' },
    { name: 'SunriseIcon', component: <SunriseIcon size={24} />, desc: 'Sunrise time indicator' },
    { name: 'SunsetIcon', component: <SunsetIcon size={24} />, desc: 'Sunset time indicator' },
    { name: 'UvIcon', component: <UvIcon size={24} />, desc: 'Solar UV index indicator' },
    { name: 'AqiIcon', component: <AqiIcon size={24} />, desc: 'Air Quality Index indicator' },
  ];

  return (
    <div className="weather-app-container sunny" style={{ minHeight: '100vh', padding: '2rem 1.5rem', color: 'var(--text-primary)' }}>
      <div className="dashboard-wrapper" style={{ maxWidth: '900px', margin: '0 auto' }}>
        <div className="glassmorphism" style={{ padding: '2.5rem', borderRadius: '24px', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)' }}>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 800, letterSpacing: '-0.025em', marginBottom: '0.5rem', background: 'linear-gradient(135deg, #fff 0%, #cbd5e1 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            System Icon Gallery
          </h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '1.05rem' }}>
            A comprehensive catalog of custom SVG iconography driving the AURA Weather user interface.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1.5rem' }}>
            {iconCollection.map((item, idx) => (
              <div 
                key={idx} 
                className="detail-tile glassmorphism" 
                style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  padding: '1.5rem', 
                  borderRadius: '16px',
                  textAlign: 'center',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  transition: 'transform 0.2s ease, background 0.2s ease'
                }}
              >
                <div style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '64px' }}>
                  {item.component}
                </div>
                <strong style={{ display: 'block', fontSize: '0.95rem', fontWeight: 600, marginBottom: '0.25rem', color: '#fff' }}>
                  {item.name}
                </strong>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: '1.3' }}>
                  {item.desc}
                </span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
            <a 
              href="#/" 
              className="nav-btn" 
              style={{ 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '0.5rem', 
                padding: '0.75rem 1.5rem', 
                borderRadius: '9999px', 
                textDecoration: 'none',
                color: '#fff',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.1)'
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              Back to Weather Dashboard
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
