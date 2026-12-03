import type { Platform } from '../data/profile';

const meta: Record<Platform, { label: string; sub: string; path: string; fill: boolean }> = {
  web: {
    label: 'Web',
    sub: 'Live on',
    fill: false,
    path: 'M12 21a9 9 0 100-18 9 9 0 000 18zm0 0c2.5-2.5 3.75-5.5 3.75-9S14.5 5.5 12 3m0 18c-2.5-2.5-3.75-5.5-3.75-9S9.5 5.5 12 3M3.5 9h17M3.5 15h17',
  },
  ios: {
    label: 'App Store',
    sub: 'Shipped on',
    fill: true,
    path: 'M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701',
  },
  android: {
    label: 'Google Play',
    sub: 'Shipped on',
    fill: true,
    path: 'M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 010 2.594zM1.337.924a1.486 1.486 0 00-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 00-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z',
  },
  Backend: {
    label: 'Backend',
    sub: 'Powered by',
    fill: false,
    path: 'M5 4h14a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1zm0 10h14a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4a1 1 0 011-1zM8 7h.01M8 17h.01',
  },
  telegram: {
    label: 'Telegram',
    sub: 'Live on',
    fill: false,
    path: 'M21 4L3 11l6 2m12-9l-3 16-9-7m12-9L9 13m0 0v6l3-4',
  },
};

export function PlatformIcon({ p, className = 'w-4 h-4' }: { p: Platform; className?: string }) {
  const m = meta[p];
  return m.fill ? (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d={m.path} /></svg>
  ) : (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={m.path} /></svg>
  );
}

/** Large "store-style" badge used in the hero. */
export function StoreBadge({ p }: { p: Platform }) {
  const m = meta[p];
  return (
    <span className="store-badge">
      <PlatformIcon p={p} className="w-5 h-5 flex-shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-70">{m.sub}</span>
        <span className="font-display text-base font-bold mt-1">{m.label}</span>
      </span>
    </span>
  );
}

/** Compact pill used on project cards. */
export function PlatformPill({ p }: { p: Platform }) {
  return (
    <span className="platform-pill" title={`${meta[p].sub} ${meta[p].label}`}>
      <PlatformIcon p={p} className="w-3.5 h-3.5" />
      {meta[p].label}
    </span>
  );
}
