const login = useCallback(async (email, password) => {
  await new Promise(r => setTimeout(r, 800))
  const mockToken = 'ce_mock_token_' + Date.now()

  // Detect role from email for demo purposes
  let role = 'student'
  if (email.includes('company') || email.includes('business')) role = 'company'
  if (email.includes('admin'))   role = 'admin'
  if (email.includes('graduate')) role = 'graduate'

  const user = { ...MOCK_USER, role, email }
  setUser(user)
  setToken(mockToken)
  localStorage.setItem('ce_user',  JSON.stringify(user))
  localStorage.setItem('ce_token', mockToken)
  return { success: true }
}, [])

const register = useCallback(async (data) => {
  await new Promise(r => setTimeout(r, 900))
  const newUser   = { ...MOCK_USER, ...data, id: 'u' + Date.now() }
  const mockToken = 'ce_mock_token_' + Date.now()
  setUser(newUser)
  setToken(mockToken)
  localStorage.setItem('ce_user',  JSON.stringify(newUser))
  localStorage.setItem('ce_token', mockToken)
  return { success: true }
}, [])