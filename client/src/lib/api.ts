// src/lib/api.ts
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// We can add an interceptor here to automatically add the auth token
// to every request. We'll do this once we build the AuthContext.

export default api;