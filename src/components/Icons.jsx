function BaseIcon({ children, className = 'w-5 h-5', ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function DashboardIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <rect x="3" y="3" width="7" height="7" rx="2" />
      <rect x="14" y="3" width="7" height="7" rx="2" />
      <rect x="3" y="14" width="7" height="7" rx="2" />
      <rect x="14" y="14" width="7" height="7" rx="2" />
    </BaseIcon>
  );
}

export function TransactionsIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <path d="M4 7h12" />
      <path d="M13 4l3 3-3 3" />
      <path d="M20 17H8" />
      <path d="M11 14l-3 3 3 3" />
    </BaseIcon>
  );
}

export function PlusIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </BaseIcon>
  );
}

export function ChevronLeftIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <path d="M15 6l-6 6 6 6" />
    </BaseIcon>
  );
}

export function ChevronRightIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <path d="M9 6l6 6-6 6" />
    </BaseIcon>
  );
}

export function ArrowUpIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <path d="M12 19V5" />
      <path d="M6 11l6-6 6 6" />
    </BaseIcon>
  );
}

export function ArrowDownIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <path d="M12 5v14" />
      <path d="M18 13l-6 6-6-6" />
    </BaseIcon>
  );
}

export function EditIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
    </BaseIcon>
  );
}

export function TrashIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <path d="M3 6h18" />
      <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
    </BaseIcon>
  );
}

export function DownloadIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <path d="M12 3v12" />
      <path d="M7 10l5 5 5-5" />
      <path d="M5 20h14" />
    </BaseIcon>
  );
}

export function FilterIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <path d="M4 6h16" />
      <path d="M7 12h10" />
      <path d="M10 18h4" />
    </BaseIcon>
  );
}

export function CloseIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <path d="M18 6L6 18" />
      <path d="M6 6l12 12" />
    </BaseIcon>
  );
}

export function ChartEmptyIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <path d="M3 19h18" />
      <path d="M5 15l4-5 4 3 6-7" />
    </BaseIcon>
  );
}

export function LedgerEmptyIcon({ className }) {
  return (
    <BaseIcon className={className}>
      <rect x="4" y="3" width="16" height="18" rx="3" />
      <path d="M8 8h8" />
      <path d="M8 12h8" />
      <path d="M8 16h5" />
    </BaseIcon>
  );
}
