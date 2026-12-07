import React from 'react';

/**
 * AdSlot Component
 * Dedicated container designed for future Google AdSense integrations.
 * Ad unit code can be placed inside or activated via data-ad-slot attributes.
 */
export default function AdSlot({ 
  slotType = 'leaderboard', // 'leaderboard', 'banner', 'rectangle'
  label = 'Advertisement Space',
  slotId = 'default-ad-slot',
  className = '' 
}) {
  return (
    <aside 
      className={`ad-slot-container no-print ${className}`} 
      aria-label="Advertisement Banner"
    >
      <div className={`ad-slot-box ${slotType}`} data-ad-slot={slotId}>
        <span className="ad-tag">{label}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--slate-400)', fontSize: '0.8rem' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
            <line x1="8" y1="21" x2="16" y2="21"></line>
            <line x1="12" y1="17" x2="12" y2="21"></line>
          </svg>
          <span>Google AdSense Ready ({slotType.toUpperCase()} Format)</span>
        </div>
      </div>
    </aside>
  );
}
