import { useState } from 'react'
import Button from '@/components/common/Button'
import toast from 'react-hot-toast'

const PaystackButton = ({ amount, email, name, onSuccess, onClose, label = 'Pay with Paystack' }) => {
  const [loading, setLoading] = useState(false)

  const handlePay = async () => {
    setLoading(true)
    // In production, initialize Paystack inline JS here:
    // const handler = window.PaystackPop.setup({
    //   key: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY,
    //   email,
    //   amount: amount * 100, // kobo
    //   currency: 'GHS',
    //   ref: `CRED-${Date.now()}`,
    //   metadata: { name },
    //   callback: (response) => onSuccess?.(response.reference),
    //   onClose: () => onClose?.(),
    // })
    // handler.openIframe()

    // Mock implementation:
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    const ref = `PS-${Date.now()}`
    toast.success(`Paystack payment successful! Ref: ${ref}`)
    onSuccess?.(ref)
  }

  return (
    <Button
      onClick={handlePay}
      loading={loading}
      block
      style={{ background: 'linear-gradient(135deg,#0ba4db,#0b7ab5)', boxShadow: '0 6px 20px rgba(11,164,219,0.3)' }}
    >
      <span style={{ fontSize: 16 }}>💳</span> {label} — GHS {amount}
    </Button>
  )
}

export default PaystackButton
