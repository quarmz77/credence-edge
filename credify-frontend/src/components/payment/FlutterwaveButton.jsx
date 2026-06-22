import { useState } from 'react'
import Button from '@/components/common/Button'
import toast from 'react-hot-toast'

const FlutterwaveButton = ({ amount, email, name, phone, onSuccess, onClose, label = 'Pay with Flutterwave' }) => {
  const [loading, setLoading] = useState(false)

  const handlePay = async () => {
    setLoading(true)
    // In production, use FlutterwaveCheckout inline:
    // FlutterwaveCheckout({
    //   public_key: import.meta.env.VITE_FLUTTERWAVE_PUBLIC_KEY,
    //   tx_ref: `CRED-FLW-${Date.now()}`,
    //   amount,
    //   currency: 'GHS',
    //   payment_options: 'mobilemoneygb',
    //   customer: { email, phone_number: phone, name },
    //   callback: (response) => {
    //     if (response.status === 'successful') onSuccess?.(response.transaction_id)
    //   },
    //   onclose: () => onClose?.(),
    //   customizations: {
    //     title: 'Credify Certificate',
    //     description: 'Payment for verified certificate',
    //     logo: '/favicon.svg',
    //   },
    // })

    // Mock implementation:
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    const txRef = `FLW-${Date.now()}`
    toast.success(`Flutterwave payment successful! TX: ${txRef}`)
    onSuccess?.(txRef)
  }

  return (
    <Button
      onClick={handlePay}
      loading={loading}
      block
      style={{ background: 'linear-gradient(135deg,#f5a623,#e8931a)', boxShadow: '0 6px 20px rgba(245,166,35,0.3)', color: '#fff' }}
    >
      <span style={{ fontSize: 16 }}>⚡</span> {label} — GHS {amount}
    </Button>
  )
}

export default FlutterwaveButton
