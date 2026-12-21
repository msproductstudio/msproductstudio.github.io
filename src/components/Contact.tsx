"use client";
import { useState } from 'react';
import { studioEmail } from '@/studio-content';

export default function Contact({labels}: {labels: string[]}) {
  const [notice,update] = useState("");
  return <div className="email-line">
    <a href={"mailto:" + studioEmail}>{studioEmail}</a>
    <button type="button" title={labels[0]} aria-label={labels[0]} onClick={async () => {
      try { await navigator.clipboard.writeText(studioEmail); update(labels[1]); }
      catch { update(labels[2]); }
    }}><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 5V4a1 1 0 00-1-1H5a2 2 0 00-2 2v10a1 1 0 001 1h1"/>
    </svg></button>
    <span role="status">{notice}</span>
  </div>
}
