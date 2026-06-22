import { RATINGS } from '@/utils/constants'

const BadgeDownload = ({ badge }) => {
  const rating = RATINGS[badge?.rating?.toUpperCase()]

  const handleDownload = () => {
    const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="280" viewBox="0 0 400 280">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0f3460"/>
      <stop offset="100%" style="stop-color:#0d7a52"/>
    </linearGradient>
  </defs>
  <rect width="400" height="280" rx="20" fill="url(#bg)"/>
  <rect x="20" y="20" width="360" height="240" rx="14" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.15)" stroke-width="1"/>
  <text x="200" y="70" text-anchor="middle" font-family="sans-serif" font-size="40">🏅</text>
  <text x="200" y="110" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="18" fill="white">${badge?.title || 'Skill Badge'}</text>
  <text x="200" y="135" text-anchor="middle" font-family="sans-serif" font-size="13" fill="rgba(255,255,255,0.7)">${badge?.skill || ''} · ${badge?.company || ''}</text>
  <rect x="150" y="150" width="100" height="24" rx="12" fill="${rating?.bg || '#dcfce7'}"/>
  <text x="200" y="166" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="11" fill="${rating?.color || '#166534'}">${rating?.emoji || ''} ${rating?.label || ''}</text>
  <text x="200" y="210" text-anchor="middle" font-family="sans-serif" font-size="11" fill="rgba(255,255,255,0.5)">Issued by Credify · ${badge?.date || new Date().toLocaleDateString()}</text>
  <text x="200" y="255" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="14" fill="rgba(255,255,255,0.2)">CREDIFY</text>
</svg>`
    const blob = new Blob([svg], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `credify-badge-${badge?.id || 'badge'}.svg`
    a.click()
    URL.revokeObjectURL(url)
  }

  return { handleDownload }
}

export default BadgeDownload
