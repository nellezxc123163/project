// API configuration
// In development: defaults to http://localhost:3001/api
// In production: set VITE_API_URL environment variable during build
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export default API_BASE_URL;
