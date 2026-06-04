import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginApi } from '../service/apiAuth'

export function useLogin() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  async function login({ email, password }, { onSettled } = {}) {
    setIsLoading(true)
    setError(null)
    try {
      await loginApi({ email, password })
      navigate('/tenders')
    } catch (err) {
      setError(err.message)
      console.error('Login failed:', err.message)
    } finally {
      setIsLoading(false)
      onSettled?.()
    }
  }

  return { login, isLoading, error }
}