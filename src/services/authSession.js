const SESSION_KEY = 'fnbook.auth'

export function readAuthSession() {
  const storedSession = window.sessionStorage.getItem(SESSION_KEY)
  if (!storedSession) return null

  let session
  try {
    session = JSON.parse(storedSession)
  } catch {
    clearAuthSession()
    return null
  }

  const expiresAt = Date.parse(session?.expiresAt)
  if (
    typeof session?.accessToken !== 'string' ||
    !session.accessToken ||
    !session.user ||
    typeof session.user.name !== 'string' ||
    !Number.isFinite(expiresAt) ||
    expiresAt <= Date.now()
  ) {
    clearAuthSession()
    return null
  }

  return session
}

export function saveAuthSession(session) {
  window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

export function clearAuthSession() {
  window.sessionStorage.removeItem(SESSION_KEY)
}

export function getAccessToken() {
  return readAuthSession()?.accessToken ?? null
}
