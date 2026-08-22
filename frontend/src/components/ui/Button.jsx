export default function Button({
  variant = 'secondary',
  size = 'md',
  type = 'button',
  loading = false,
  icon = null,
  className = '',
  children,
  disabled,
  ...rest
}) {
  const classes = [
    'btn',
    variant === 'primary' && 'btn-primary',
    variant === 'secondary' && 'btn-secondary',
    variant === 'ghost' && 'btn-ghost',
    variant === 'danger' && 'btn-danger',
    variant === 'outline' && 'btn-outline',
    variant === 'accent' && 'btn-accent',
    size === 'xs' && 'btn-xs',
    size === 'sm' && 'btn-sm',
    size === 'lg' && 'btn-lg',
    loading && 'btn-loading',
    className,
  ].filter(Boolean).join(' ')

  return (
    <button type={type} className={classes} disabled={disabled || loading} {...rest}>
      {loading ? (
        <span className="btn-spinner" aria-hidden="true" />
      ) : icon ? (
        <span className="btn-icon" aria-hidden="true">{icon}</span>
      ) : null}
      <span>{children}</span>
    </button>
  )
}
