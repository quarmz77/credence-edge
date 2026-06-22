import Modal from '@/components/common/Modal'
import Button from '@/components/common/Button'
import { AlertTriangle } from 'lucide-react'

/**
 * Reusable confirmation dialog.
 *
 * Usage:
 *   const confirm = useModal()
 *   <ConfirmDialog
 *     isOpen={confirm.isOpen}
 *     onClose={confirm.close}
 *     onConfirm={handleDelete}
 *     title="Delete Project?"
 *     message="This cannot be undone."
 *     confirmLabel="Yes, Delete"
 *     variant="danger"
 *   />
 */
const ConfirmDialog = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Are you sure?',
  message = 'This action cannot be undone.',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger',
  loading = false,
  icon,
}) => (
  <Modal
    isOpen={isOpen}
    onClose={onClose}
    title={title}
    size="sm"
    footer={
      <>
        <Button variant="outline" onClick={onClose} disabled={loading}>
          {cancelLabel}
        </Button>
        <Button
          variant={variant}
          onClick={onConfirm}
          loading={loading}
        >
          {confirmLabel}
        </Button>
      </>
    }
  >
    <div style={{ textAlign: 'center', padding: '12px 0' }}>
      <div style={{
        width: 56, height: 56, borderRadius: '50%',
        background: variant === 'danger' ? '#fee2e2' : '#fef9c3',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        margin: '0 auto 16px',
      }}>
        {icon || <AlertTriangle size={26} color={variant === 'danger' ? '#dc2626' : '#b45309'} />}
      </div>
      <p style={{
        fontSize: 14.5,
        color: '#4a6080',
        lineHeight: 1.65,
        maxWidth: 300,
        margin: '0 auto',
      }}>
        {message}
      </p>
    </div>
  </Modal>
)

export default ConfirmDialog
