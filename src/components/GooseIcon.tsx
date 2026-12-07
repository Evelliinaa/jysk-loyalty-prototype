// PLACEHOLDER bird mark. Replace with the official goose icon exported from the Figma file.
export function GooseIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="currentColor">
      <circle cx="20" cy="8" r="4" />
      <path d="M24 7l5 1.5-5 1.5z" />
      <path d="M18 11c-1 4-2 6-6 8-4 2-7 3-8 7h18c4 0 6-3 6-6 0-3-3-5-6-5-2 0-3-1-3-4z" />
    </svg>
  )
}
