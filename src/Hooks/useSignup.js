import { useState } from 'react'
import { signupApi } from '../service/apiAuth'

export function useSignup() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  async function signup(
    formData,
    { onSuccess, onError, onSettled } = {}
  ) {
    if (isLoading) return

    setIsLoading(true)
    setError(null)

    try {
      const data = await signupApi(formData)

      onSuccess?.(data)

      return data
    } catch (err) {
      console.error('Signup failed:', err)

      setError(err.message || 'Signup failed')

      onError?.(err)
    } finally {
      setIsLoading(false)
      onSettled?.()
    }
  }

  return {
    signup,
    isLoading,
    error,
  }
}