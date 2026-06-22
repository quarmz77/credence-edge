/**
 * Safe localStorage/sessionStorage wrappers with JSON parse/stringify.
 * Avoids crashes in environments where storage is unavailable (e.g. SSR, private mode).
 */

const safeGet = (storage, key) => {
  try {
    const raw = storage.getItem(key)
    if (raw === null) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

const safeSet = (storage, key, value) => {
  try {
    storage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

const safeRemove = (storage, key) => {
  try {
    storage.removeItem(key)
    return true
  } catch {
    return false
  }
}

// ── Local Storage ─────────────────────────────────────────────────────────────
export const local = {
  get:    (key)        => safeGet(localStorage, key),
  set:    (key, value) => safeSet(localStorage, key, value),
  remove: (key)        => safeRemove(localStorage, key),
  clear:  ()           => { try { localStorage.clear() } catch {} },
}

// ── Session Storage ───────────────────────────────────────────────────────────
export const session = {
  get:    (key)        => safeGet(sessionStorage, key),
  set:    (key, value) => safeSet(sessionStorage, key, value),
  remove: (key)        => safeRemove(sessionStorage, key),
  clear:  ()           => { try { sessionStorage.clear() } catch {} },
}

// ── Auth-specific shortcuts ───────────────────────────────────────────────────
export const authStorage = {
  getToken: ()        => local.get('credify_token'),
  setToken: (token)   => local.set('credify_token', token),
  getUser:  ()        => local.get('credify_user'),
  setUser:  (user)    => local.set('credify_user', user),
  clear:    ()        => {
    local.remove('credify_token')
    local.remove('credify_user')
  },
}
