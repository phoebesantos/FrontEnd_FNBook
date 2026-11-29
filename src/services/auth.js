import { apiRequest } from './api'
import { clearAuthSession, readAuthSession, saveAuthSession } from './authSession'

export async function signIn(email, password) {
  const response = await apiRequest('/api/Auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
  const expiresAt = Date.parse(response?.expiresAt)

  if (
    typeof response?.accessToken !== 'string' ||
    !response.accessToken ||
    typeof response.expiresAt !== 'string' ||
    !Number.isFinite(expiresAt) ||
    expiresAt <= Date.now() ||
    !response.user ||
    typeof response.user.name !== 'string'
  ) {
    throw new Error('A API retornou uma resposta de autenticação inválida.')
  }

  const session = {
    accessToken: response.accessToken,
    expiresAt: response.expiresAt,
    user: response.user,
  }

  saveAuthSession(session)
  return session
}

export function getSession() {
  return readAuthSession()
}

export function signOut() {
  clearAuthSession()
}
