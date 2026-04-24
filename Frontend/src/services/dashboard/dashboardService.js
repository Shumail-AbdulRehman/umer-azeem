import { apiRequest } from '../api/client'
import { mockDashboardData } from './mockDashboardData'

function useMockData() {
  const source = import.meta.env.VITE_DASHBOARD_DATA_SOURCE || 'mock'
  return source !== 'api'
}

export async function getDashboardData() {
  if (useMockData()) {
    return mockDashboardData
  }

  return apiRequest('/dashboard')
}
