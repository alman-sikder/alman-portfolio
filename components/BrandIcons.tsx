import React from "react";

export function YouTubeLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="1.5" y="4.5" width="21" height="15" rx="4" fill="#FF0000" />
      <polygon points="10,8.5 16.5,12 10,15.5" fill="#FFFFFF" />
    </svg>
  );
}

export function FacebookLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10.5" fill="#1877F2" />
      <path
        d="M15.1 12.7l.4-2.5h-2.4V8.6c0-.7.3-1.3 1.4-1.3h1.1V5.1s-1-.2-1.9-.2c-2 0-3.3 1.2-3.3 3.4v1.9H8.2v2.5h2.2v6.1h2.7v-6.1h2z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function WhatsAppLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10.5" fill="#25D366" />
      <path
        d="M16.5 14.3c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.8.9-.1.2-.3.2-.5.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.4.1-.5.1-.1.2-.3.3-.4.1-.1.2-.2.2-.4.1-.1 0-.3 0-.4-.1-.1-.5-1.3-.7-1.8-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.4c.1.2 1.6 2.5 3.9 3.5.5.2 1 .4 1.3.5.5.2 1 .1 1.4.1.4-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1-.1-.1-.2-.2-.5-.3z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function VercelLogo({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <polygon points="12,3 22,20 2,20" fill="currentColor" />
    </svg>
  );
}
