import { getAccessToken } from './authSession'

const API_BASE_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/+$/, '')

export async function apiRequest(path, options = {}) {
  const { authenticated = false, ...requestOptions } = options
  const headers = new Headers(requestOptions.headers)

  if (requestOptions.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  if (authenticated) {
    const token = getAccessToken()
    if (!token) throw new Error('Faça login para continuar.')
    headers.set('Authorization', `Bearer ${token}`)
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...requestOptions,
    headers,
  })

  if (!response.ok) {
    const responseText = await response.text()
    let message = `A API retornou um erro (HTTP ${response.status}).`

    if (responseText) {
      try {
        const errorBody = JSON.parse(responseText)
        const validationMessages = Object.values(errorBody.errors ?? {}).flat()
        message = errorBody.error || errorBody.title || validationMessages.join(' ') || message
      } catch {
        // Keep a safe status message when the API response is not JSON.
      }
    }

    throw new Error(message)
  }

  if (response.status === 204) return null

  const responseText = await response.text()
  if (!responseText) return null

  try {
    return JSON.parse(responseText)
  } catch {
    throw new Error('A API retornou uma resposta inválida.')
  }
}
