export default function EmptyState({
  icon,
  title,
  description,
  primaryAction,
  secondaryAction,
  compact = false,
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center text-center ${
        compact ? 'px-4 py-8' : 'px-6 py-12'
      }`}
    >
      {icon && (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-[#1c1c1c] text-[#8f8f8f]">
          {icon}
        </div>
      )}
      <h3 className="text-base font-semibold text-[#f5f5f5]">{title}</h3>
      {description && (
        <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-[#8f8f8f]">
          {description}
        </p>
      )}
      {(primaryAction || secondaryAction) && (
        <div className="mt-6 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          {primaryAction && (
            <button
              type="button"
              onClick={primaryAction.onClick}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#f5f5f5] px-5 py-2.5 text-sm font-semibold text-[#0a0a0a] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-white sm:w-auto whitespace-nowrap"
            >
              {primaryAction.label}
            </button>
          )}
          {secondaryAction && (
            <button
              type="button"
              onClick={secondaryAction.onClick}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-[#1c1c1c] px-5 py-2.5 text-sm font-medium text-[#f5f5f5] transition-colors duration-150 hover:bg-white/10 sm:w-auto whitespace-nowrap"
            >
              {secondaryAction.label}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
