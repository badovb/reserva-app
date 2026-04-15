const TOKEN_KEY = 'auth_token'
const USER_KEY = 'auth_user'

export function saveToken(token) {
  localStorage.setItem(TOKEN_KEY, token)
}

export function saveUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function getUser() {
  const raw = localStorage.getItem(USER_KEY)
  return raw ? JSON.parse(raw) : null
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}

export function isAuthenticated() {
  return Boolean(getToken())
}

export function isAdmin() {
  return getUser()?.role === 'ADMIN'
}
