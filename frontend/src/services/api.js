import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Event/Organization APIs
export const getEventByQR = async (qrCode) => {
  const response = await api.get(`/events/qr/${qrCode}`)
  return response.data
}

export const getEventContent = async (eventId) => {
  const response = await api.get(`/events/${eventId}/content`)
  return response.data
}

// Content Upload APIs
export const uploadContent = async (eventId, formData) => {
  const response = await api.post(`/content/upload/${eventId}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
  return response.data
}

export const deleteContent = async (contentId) => {
  const response = await api.delete(`/content/${contentId}`)
  return response.data
}

export const approveContent = async (contentId) => {
  const response = await api.patch(`/content/${contentId}/approve`)
  return response.data
}

// Like and Comment APIs
export const likeContent = async (contentId, userId) => {
  const response = await api.post(`/content/${contentId}/like`, { userId })
  return response.data
}

export const unlikeContent = async (contentId, userId) => {
  const response = await api.delete(`/content/${contentId}/like`, { data: { userId } })
  return response.data
}

export const addComment = async (contentId, userId, text) => {
  const response = await api.post(`/content/${contentId}/comment`, { userId, text })
  return response.data
}

export const getComments = async (contentId) => {
  const response = await api.get(`/content/${contentId}/comments`)
  return response.data
}

// Host Dashboard APIs
export const getHostEvents = async (hostId) => {
  const response = await api.get(`/host/${hostId}/events`)
  return response.data
}

export const createEvent = async (eventData) => {
  const response = await api.post('/events', eventData)
  return response.data
}

export default api
