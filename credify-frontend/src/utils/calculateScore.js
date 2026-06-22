export const calculateScore = ({ green = 0, yellow = 0, red = 0 }) => {
  return (green * 3) + (yellow * 2) + (red * 1)
}

export const getRatingInfo = (rating) => {
  const map = {
    green:  { label: 'Excellent',           points: 3, emoji: '🟢', pillClass: 'pill-green'  },
    yellow: { label: 'Satisfactory',        points: 2, emoji: '🟡', pillClass: 'pill-yellow' },
    red:    { label: 'Needs Improvement',   points: 1, emoji: '🔴', pillClass: 'pill-red'    },
  }
  return map[rating] || null
}

export const getRankSuffix = (rank) => {
  if (rank === 1) return '🥇'
  if (rank === 2) return '🥈'
  if (rank === 3) return '🥉'
  return `#${rank}`
}
