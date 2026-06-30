// ─────────────────────────────────────────────────────────────────────────────
// services/api.js  — Axios instance + all API calls
//
// CONCEPT: centralise all HTTP in one file.
// Components never call axios directly — they call these functions.
// The axios instance adds baseURL + auth headers automatically.
// ─────────────────────────────────────────────────────────────────────────────
import axios from 'axios'

// 1. Create a configured axios instance
const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com', // free mock REST API
  timeout: 8000,
  headers: { 'Content-Type': 'application/json' },
})

// 2. Request interceptor — attach auth token if present
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  },
  (error) => Promise.reject(error)
)

// 3. Response interceptor — normalise errors
api.interceptors.response.use(
  (response) => response.data,   // unwrap .data automatically
  (error) => {
    const message = error.response?.data?.message || error.message
    return Promise.reject(new Error(message))
  }
)

// ── Named API calls ──────────────────────────────────────────────────────────
export const fetchUsers = () => api.get('/users')

export const fetchUser  = (id) => api.get(`/users/${id}`)

export const fetchPosts = () => api.get('/posts?_limit=20')

export const createPost = (data) => api.post('/posts', data)

export const fetchAlbums = () => api.get('/albums?_limit=10')

export default api
