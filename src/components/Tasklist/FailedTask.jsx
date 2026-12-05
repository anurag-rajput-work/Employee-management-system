function FailedTask({ task }) {

  const getPriorityDot = (priority) => {
    switch (priority) {
      case 'low': return '#348F8F';
      case 'medium': return '#DE9C4B';
      case 'high': return '#F0C95C';
      case 'critical': return '#702226';
      default: return '#71717a';
    }
  };

  const getCategoryIcon = (category) => {
    const icons = { solar: '☀', battery: '⚡', grid: '⛁', consumption: '📊', forecasting: '🔮', optimization: '⚙', maintenance: '🔧', reporting: '📈' };
    return icons[category?.toLowerCase()] || '📋';
  };

  // Skeuomorphic card style - physical card with raised edges, paper texture, hard shadows
  const cardStyle = {
    position: 'relative',
    width: '320px',
    minWidth: '320px',
    height: '320px',
    minHeight: '320px',
    borderRadius: '16px',
    background: `
      linear-gradient(135deg, #1a1a1a 0%, #0d0d0d 50%, #0a0a0a 100%),
      url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='5' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E")
    `,
    backgroundSize: '100% 100%, 128px 128px',
    border: '1px solid #1f1f1f',
    boxShadow: `
      0 2px 4px rgba(0,0,0,0.9),
      0 8px 16px rgba(0,0,0,0.7),
      0 20px 40px -10px rgba(0,0,0,0.6),
      inset 0 1px 0 rgba(255,255,255,0.08),
      inset 0 -1px 0 rgba(0,0,0,0.5),
      inset 1px 0 0 rgba(255,255,255,0.04),
      inset -1px 0 0 rgba(0,0,0,0.3)
    `,
    overflow: 'hidden',
  };

  const getPriorityBadgeStyle = (priority) => {
    const base = {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      padding: '6px 12px',
      borderRadius: '9999px',
      fontSize: '11px',
      fontWeight: '600',
      letterSpacing: '0.02em',
      textTransform: 'uppercase',
      boxShadow: `
        inset 0 1px 0 rgba(255,255,255,0.15),
        inset 0 -1px 0 rgba(0,0,0,0.3),
        0 2px 4px rgba(0,0,0,0.5),
        0 1px 0 rgba(255,255,255,0.05)
      `,
      border: '1px solid',
      textShadow: '0 1px 1px rgba(0,0,0,0.5)',
    };
    switch (priority) {
      case 'low':
        return { ...base, background: 'linear-gradient(145deg, #1e3a3a 0%, #144040 100%)', borderColor: '#2a5a5a', color: '#348F8F' };
      case 'medium':
        return { ...base, background: 'linear-gradient(145deg, #3d2f0a 0%, #2d2208 100%)', borderColor: '#5a420f', color: '#DE9C4B' };
      case 'high':
        return { ...base, background: 'linear-gradient(145deg, #3d2e08 0%, #2d2006 100%)', borderColor: '#5a480a', color: '#F0C95C' };
      case 'critical':
        return { ...base, background: 'linear-gradient(145deg, #2d0a0b 0%, #1f0809 100%)', borderColor: '#4a1213', color: '#F0C95C' };
      default:
        return { ...base, background: 'linear-gradient(145deg, #1f1f1f 0%, #141414 100%)', borderColor: '#333', color: '#71717a' };
    }
  };

  const dateBadgeStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '6px 12px',
    borderRadius: '9999px',
    fontSize: '11px',
    fontWeight: '600',
    letterSpacing: '0.02em',
    background: 'linear-gradient(145deg, #2d2508 0%, #1f1a06 100%)',
    border: '1px solid #4a3a0a',
    color: '#F59E0B',
    boxShadow: `
      inset 0 1px 0 rgba(245,158,11,0.15),
      inset 0 -1px 0 rgba(0,0,0,0.3),
      0 2px 4px rgba(0,0,0,0.5)
    `,
    textShadow: '0 1px 1px rgba(0,0,0,0.5)',
  };

  // Dark red/gold category badge for failed tasks
  const categoryBadgeStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '6px 14px',
    borderRadius: '9999px',
    fontSize: '11px',
    fontWeight: '600',
    letterSpacing: '0.02em',
    background: 'linear-gradient(145deg, #2d0a0b 0%, #1f0809 100%)',
    border: '1px solid #4a1213',
    color: '#F0C95C',
    boxShadow: `
      inset 0 1px 0 rgba(240,201,92,0.15),
      inset 0 -1px 0 rgba(0,0,0,0.4),
      0 2px 4px rgba(0,0,0,0.5)
    `,
    textShadow: '0 1px 1px rgba(0,0,0,0.5)',
  };

  // Failed badge - physical dark red/gold label
  const failedBadgeStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 16px',
    borderRadius: '10px',
    fontSize: '12px',
    fontWeight: '600',
    letterSpacing: '0.01em',
    background: 'linear-gradient(145deg, #2d0a0b 0%, #1f0809 100%)',
    border: '1px solid #4a1213',
    color: '#F0C95C',
    boxShadow: `
      inset 0 1px 0 rgba(240,201,92,0.15),
      inset 0 -1px 0 rgba(0,0,0,0.4),
      0 2px 4px rgba(0,0,0,0.5),
      0 4px 12px rgba(112,34,38,0.3)
    `,
    textShadow: '0 1px 1px rgba(0,0,0,0.5)',
  };

  return (
      <div style={cardStyle} className="relative flex flex-col justify-between p-5">

          {/* Top highlight strip - card top edge catch light (dark red/gold for failed) */}
          <div className="absolute top-0 left-4 right-4 h-0.5 pointer-events-none"
               style={{ background: 'linear-gradient(90deg, transparent, rgba(112,34,38,0.3), transparent)' }} />

          {/* Top Section */}
          <div className="relative z-10">
              {/* Category Badge - Dark Red/Gold */}
              <span style={categoryBadgeStyle}>
                <span style={{ fontSize: '12px', lineHeight: 1 }}>{getCategoryIcon(task.category)}</span>
                {task.category}
              </span>

              {/* Title - embossed text */}
              <h2 className="text-white text-lg font-semibold mt-3 line-clamp-1"
                  style={{
                    textShadow: '0 2px 4px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.5)',
                    letterSpacing: '-0.01em',
                  }}>
                  {task.title}
              </h2>

              {/* Description - printed text on card */}
              <p className="text-zinc-400 text-sm mt-2 leading-relaxed line-clamp-3"
                 style={{ textShadow: '0 1px 2px rgba(0,0,0,0.6)' }}>
                  {task.description}
              </p>

              {/* Meta badges */}
              <div className="flex flex-wrap items-center gap-2 mt-3">
                {task.priority && (
                  <span style={getPriorityBadgeStyle(task.priority)}>
                    <span className="w-2 h-2 rounded-full" style={{
                      backgroundColor: getPriorityDot(task.priority),
                      boxShadow: `0 0 6px ${getPriorityDot(task.priority)}, inset 0 -1px 1px rgba(0,0,0,0.4)`,
                      border: '1px solid rgba(255,255,255,0.1)',
                    }} />
                    {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                  </span>
                )}
                {task.date && (
                  <span style={dateBadgeStyle}>
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    {new Date(task.date).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                  </span>
                )}
              </div>
          </div>

          {/* Failed Badge Section */}
          <div className="mt-4 pt-4 relative z-10" style={{ borderTop: '1px solid #1a1a1a' }}>
              <div style={failedBadgeStyle}>
                <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
                <span>Failed</span>
              </div>
          </div>

      </div>
  )
}

export default FailedTask