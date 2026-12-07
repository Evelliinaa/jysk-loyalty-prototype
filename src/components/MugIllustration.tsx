// Placeholder artwork for the Atelier mugs (swap for real product photos later).
export function MugIllustration({ glaze, rim = '#f6f4ef', className = 'h-full w-full' }: { glaze: string; rim?: string; className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <ellipse cx="58" cy="100" rx="34" ry="5" fill="#000" opacity="0.08" />
      <path d="M86 46c14 0 18 8 18 16s-6 17-19 17" fill="none" stroke={glaze} strokeWidth="7" strokeLinecap="round" />
      <path d="M26 30h64l-4 62a8 8 0 0 1-8 7H38a8 8 0 0 1-8-7z" fill={glaze} />
      <path d="M28 52c10 4 22-3 31 1s21 4 29-1l-1 9c-9 5-20 3-29 0s-21 3-30-1z" fill={rim} opacity="0.35" />
      <ellipse cx="58" cy="30" rx="32" ry="6" fill={rim} />
      <ellipse cx="58" cy="30" rx="27" ry="4" fill={glaze} opacity="0.55" />
    </svg>
  )
}
