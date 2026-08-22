export default function Badge({
  tone = 'neutral',
  size = 'md',
  dot = true,
  pulse = false,
  children,
  className = '',
  ...props
}) {
  const cls = [
    'badge',
    `badge-${tone}`,
    size === 'sm' && 'badge-sm',
    size === 'lg' && 'badge-lg',
    pulse && 'badge-pulse',
    !dot && 'badge-no-dot',
    className,
  ].filter(Boolean).join(' ')

  return (
    <span className={cls} {...props}>
      {children}
    </span>
  )
}
