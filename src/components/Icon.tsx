type IconName = 'arrowRight' | 'external' | 'github' | 'linkedin' | 'mail'

type IconProps = {
  name: IconName
  className?: string
}

export function Icon({ name, className = '' }: IconProps) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {name === 'arrowRight' && (
        <>
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </>
      )}
      {name === 'external' && (
        <>
          <path d="M14 4h6v6" />
          <path d="m10 14 10-10" />
          <path d="M20 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h4" />
        </>
      )}
      {name === 'github' && (
        <path d="M15 22v-3.4a3.1 3.1 0 0 0-.9-2.4c3-.3 6.1-1.5 6.1-6.6A5.1 5.1 0 0 0 18.8 6a4.8 4.8 0 0 0-.1-3.5s-1.1-.3-3.6 1.3a12.4 12.4 0 0 0-6.2 0C6.4 2.2 5.3 2.5 5.3 2.5A4.8 4.8 0 0 0 5.2 6a5.1 5.1 0 0 0-1.4 3.6c0 5.1 3.1 6.3 6.1 6.6a2.8 2.8 0 0 0-.8 1.8c-.7.3-2.6.9-3.7-1.1 0 0-.7-1.3-2-1.4 0 0-1.3 0-.1.8 0 0 .9.4 1.5 2 0 0 .8 2.5 4.3 1.6V22" />
      )}
      {name === 'linkedin' && (
        <>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" />
          <path d="M2 9h4v12H2z" />
          <circle cx="4" cy="4" r="2" />
        </>
      )}
      {name === 'mail' && (
        <>
          <path d="M4 4h16v16H4z" />
          <path d="m22 6-10 7L2 6" />
        </>
      )}
    </svg>
  )
}
