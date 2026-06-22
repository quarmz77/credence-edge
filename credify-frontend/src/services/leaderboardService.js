import api from './api'

const leaderboardService = {
  getTop10: () => api.get('/leaderboard/top10'),
  getMyRank: () => api.get('/leaderboard/my-rank'),
}

export default leaderboardService
