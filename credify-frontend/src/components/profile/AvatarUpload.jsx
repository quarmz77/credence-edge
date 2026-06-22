import { useState, useRef } from 'react'
import { Camera } from 'lucide-react'
import toast from 'react-hot-toast'

const AvatarUpload = ({ currentAvatar, name, onUpload }) => {
  const [preview, setPreview] = useState(currentAvatar || null)
  const inputRef = useRef()

  const handleFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > 2 * 1024 * 1024) { toast.error('Image must be under 2MB'); return }
    const reader = new FileReader()
    reader.onload = (ev) => {
      setPreview(ev.target.result)
      onUpload?.(file)
      toast.success('Avatar updated!')
    }
    reader.readAsDataURL(file)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <div style={{ position: 'relative', cursor: 'pointer' }} onClick={() => inputRef.current.click()}>
        <div style={{
          width: 96, height: 96, borderRadius: '50%',
          background: 'linear-gradient(135deg,#0f3460,#0d7a52)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 36, fontWeight: 800, color: '#fff',
          fontFamily: "'Clash Display',sans-serif",
          overflow: 'hidden', boxShadow: '0 8px 24px rgba(15,52,96,0.2)',
        }}>
          {preview
            ? <img src={preview} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            : (name?.charAt(0) || 'U')}
        </div>
        <div style={{
          position: 'absolute', bottom: 2, right: 2,
          width: 28, height: 28, borderRadius: '50%',
          background: 'linear-gradient(135deg,#0f3460,#0d7a52)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          border: '2px solid #fff', boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
        }}>
          <Camera size={13} color="#fff" />
        </div>
      </div>
      <p style={{ fontSize: 12, color: '#7a9ec0' }}>Click to upload photo · Max 2MB</p>
      <input ref={inputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFile} />
    </div>
  )
}

export default AvatarUpload
