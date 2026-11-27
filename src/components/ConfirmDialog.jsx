import Modal from './Modal.jsx';

export default function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      titleId="confirm-dialog-title"
      maxWidthClass="sm:max-w-md"
    >
      <p className="text-sm leading-relaxed text-[#a3a3a3]">{message}</p>
      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/10 bg-[#1c1c1c] px-5 py-2.5 text-sm font-medium text-[#f5f5f5] transition-colors duration-150 hover:bg-white/10 whitespace-nowrap"
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#f5f5f5] px-5 py-2.5 text-sm font-semibold text-[#0a0a0a] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-white whitespace-nowrap"
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
