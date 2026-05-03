'use client';

import { useEffect, useRef } from 'react';
import { ADSENSE_CLIENT } from '@/lib/config';

/**
 * AdUnit — placeholder-safe AdSense block.
 *
 * Slots to create in AdSense dashboard:
 *  - header     : leaderboard/billboard responsive
 *  - in-article : in-article responsive
 *  - sidebar    : display responsive
 *  - footer     : display responsive
 */
export function AdUnit({ slot, format = 'auto', layout, fullWidth = true, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ADSENSE_CLIENT) return;
    try {
      // @ts-ignore
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {
      // ignore
    }
  }, []);

  // Show a tasteful placeholder if no AdSense client is configured.
  if (!ADSENSE_CLIENT) {
    return (
      <div
        className={`flex items-center justify-center rounded-xl border border-dashed border-ink-300 bg-ink-50 py-10 text-xs text-ink-400 dark:border-ink-700 dark:bg-ink-900 ${className}`}
        aria-hidden
      >
        Ad placement · slot: {slot}
      </div>
    );
  }

  return (
    <div className={`adunit ${className}`} aria-label="Advertisement">
      <ins
        ref={ref}
        className="adsbygoogle block"
        style={{ display: 'block', textAlign: 'center' }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format={format}
        {...(layout && { 'data-ad-layout': layout })}
        data-full-width-responsive={fullWidth ? 'true' : 'false'}
      />
    </div>
  );
}
