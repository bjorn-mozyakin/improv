import './Icon.scss'

const PATHS = {
  person: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4.4 3.6-8 8-8s8 3.6 8 8" />
    </>
  ),
  letters: (
    <text x="12" y="17" textAnchor="middle" fontSize="11" fontWeight="700" stroke="none" fill="currentColor">
      Аб
    </text>
  ),
  shuffle: (
    <>
      <polyline points="23 4 23 10 17 10" />
      <polyline points="1 20 1 14 7 14" />
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6L6 18" />,
  startEnd: (
    <text x="12" y="17" textAnchor="middle" fontSize="11" fontWeight="700" stroke="none" fill="currentColor">
      А–Я
    </text>
  ),
  emotion: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <line x1="9" y1="9" x2="9.01" y2="9" />
      <line x1="15" y1="9" x2="15.01" y2="9" />
    </>
  ),
  place: (
    <>
      <path d="M12 21s-7-7.5-7-12a7 7 0 0 1 14 0c0 4.5-7 12-7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </>
  ),
  profession: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <line x1="3" y1="12" x2="21" y2="12" />
    </>
  ),
  personalityObject: (
    <>
      <circle cx="8" cy="7" r="3" />
      <path d="M3 19c0-3 2.2-5 5-5s5 2 5 5" />
      <rect x="14" y="13" width="7" height="7" rx="1" />
    </>
  ),
}

function Icon({ name, className, size = 'sm' }) {
  const classes = ['icon', `icon--${size}`, className].filter(Boolean).join(' ')

  return (
    <svg
      className={classes}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  )
}

export default Icon
