import { apiRequest } from './api'

export async function createUser(user) {
  return apiRequest('/api/Users', {
    method: 'POST',
    body: JSON.stringify(user),
  })
}
