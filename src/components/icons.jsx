// 이모지 대신 쓰는 아이콘 세트. currentColor를 쓰므로 부모의 text-* 색을 그대로 따라간다.

export function PawIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <ellipse cx="12" cy="16.3" rx="5.1" ry="4.3" />
      <ellipse cx="5.4" cy="9.7" rx="2.1" ry="2.6" transform="rotate(-20 5.4 9.7)" />
      <ellipse cx="9.7" cy="5.7" rx="2.2" ry="2.8" transform="rotate(-7 9.7 5.7)" />
      <ellipse cx="14.5" cy="5.6" rx="2.2" ry="2.8" transform="rotate(7 14.5 5.6)" />
      <ellipse cx="18.6" cy="9.5" rx="2.1" ry="2.6" transform="rotate(20 18.6 9.5)" />
    </svg>
  )
}

export function HeartIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 20.5C12 20.5 3 14 3 8.5 3 4.5 7 3 9.5 4.5 11 5.4 12 7 12 7.5 12 7 13 5.4 14.5 4.5 17 3 21 4.5 21 8.5 21 14 12 20.5 12 20.5Z" />
    </svg>
  )
}

export function UnknownIcon({ className = 'w-10 h-10' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M9.8 9.6a2.3 2.3 0 1 1 3.4 2c-.7.45-1.2 1-1.2 2.1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="16.6" r="1" fill="currentColor" />
    </svg>
  )
}

function OutlineIcon({ className, children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export function SunIcon({ className = 'w-4 h-4' }) {
  return (
    <OutlineIcon className={className}>
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2.3M12 19.2v2.3M4.4 4.4l1.6 1.6M18 18l1.6 1.6M2.5 12h2.3M19.2 12h2.3M4.4 19.6 6 18M18 6l1.6-1.6" />
    </OutlineIcon>
  )
}

export function LightbulbIcon({ className = 'w-4 h-4' }) {
  return (
    <OutlineIcon className={className}>
      <path d="M9 18h6M10 21h4M8.5 14.5A5.5 5.5 0 1 1 15.5 14.5c-.8.9-1.5 1.8-1.5 3H10c0-1.2-.7-2.1-1.5-3Z" />
    </OutlineIcon>
  )
}

export function HomeIcon({ className = 'w-4 h-4' }) {
  return (
    <OutlineIcon className={className}>
      <path d="M4 11.5 12 4l8 7.5" />
      <path d="M6 10v9a1 1 0 0 0 1 1h3v-5h4v5h3a1 1 0 0 0 1-1v-9" />
    </OutlineIcon>
  )
}

export function PinIcon({ className = 'w-4 h-4' }) {
  return (
    <OutlineIcon className={className}>
      <path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.2" />
    </OutlineIcon>
  )
}

export function DocumentIcon({ className = 'w-4 h-4' }) {
  return (
    <OutlineIcon className={className}>
      <path d="M7 3.5h7l4 4V19a1.2 1.2 0 0 1-1.2 1.2H7A1.2 1.2 0 0 1 5.8 19V4.7A1.2 1.2 0 0 1 7 3.5Z" />
      <path d="M14 3.5V8h4" />
      <path d="M8.5 12h7M8.5 15.3h4.5" />
    </OutlineIcon>
  )
}

export function SearchIcon({ className = 'w-4 h-4' }) {
  return (
    <OutlineIcon className={className}>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="m19 19-4-4" />
    </OutlineIcon>
  )
}

export function ChatIcon({ className = 'w-4 h-4' }) {
  return (
    <OutlineIcon className={className}>
      <path d="M4.8 5.5h14.4a1.3 1.3 0 0 1 1.3 1.3v8.4a1.3 1.3 0 0 1-1.3 1.3H9.8L6 19.8v-3.3H4.8a1.3 1.3 0 0 1-1.3-1.3V6.8a1.3 1.3 0 0 1 1.3-1.3Z" />
    </OutlineIcon>
  )
}

export function SparkleIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 3c.4 2.8 1 4.6 2.3 5.9S17.2 10.6 20 11c-2.8.4-4.6 1-5.9 2.3S12.4 16.2 12 19c-.4-2.8-1-4.6-2.3-5.9S6.8 11.4 4 11c2.8-.4 4.6-1 5.9-2.3S11.6 5.8 12 3Z" />
    </svg>
  )
}

export function InboxIcon({ className = 'w-4 h-4' }) {
  return (
    <OutlineIcon className={className}>
      <path d="M4 12.5 6.5 5h11L20 12.5" />
      <path d="M4 12.5V18a1.2 1.2 0 0 0 1.2 1.2h13.6A1.2 1.2 0 0 0 20 18v-5.5" />
      <path d="M4 12.5h5l1 2h4l1-2h5" />
    </OutlineIcon>
  )
}

export function OutboxIcon({ className = 'w-4 h-4' }) {
  return (
    <OutlineIcon className={className}>
      <path d="M4 12.5 6.5 5h11L20 12.5" />
      <path d="M4 12.5V18a1.2 1.2 0 0 0 1.2 1.2h13.6A1.2 1.2 0 0 0 20 18v-5.5" />
      <path d="M12 14.5v-5M9.5 11.8 12 9.3l2.5 2.5" />
    </OutlineIcon>
  )
}

export function CatIcon({ className = 'w-10 h-10' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6.5 10 5 5l4.5 3" />
        <path d="M17.5 10 19 5l-4.5 3" />
        <circle cx="12" cy="13.5" r="7.2" />
      </g>
      <circle cx="9.2" cy="13" r="1" fill="currentColor" />
      <circle cx="14.8" cy="13" r="1" fill="currentColor" />
      <path
        d="M10.5 16c.5.6 2.5.6 3 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  )
}
