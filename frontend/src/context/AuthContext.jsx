import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for token in URL params (first-time login)
    const urlParams = new URLSearchParams(window.location.search)
    const urlToken = urlParams.get('token')

    if (urlToken) {
      // Save token and clean URL
      localStorage.setItem('risklens-token', urlToken)
      window.history.replaceState({}, document.title, window.location.pathname)
      setToken(urlToken)
      
      // Parse JWT payload to get user info
      try {
        const payload = JSON.parse(atob(urlToken.split('.')[1]))
        setUser({
          email: payload.email,
          name: payload.name,
          userId: payload.userId
        })
      } catch (error) {
        console.error('Error parsing JWT token:', error)
        localStorage.removeItem('risklens-token')
      }
    } else {
      // Check for existing token in localStorage
      const storedToken = localStorage.getItem('risklens-token')
      if (storedToken) {
        setToken(storedToken)
        try {
          const payload = JSON.parse(atob(storedToken.split('.')[1]))
          setUser({
            email: payload.email,
            name: payload.name,
            userId: payload.userId
          })
        } catch (error) {
          console.error('Error parsing stored JWT token:', error)
          localStorage.removeItem('risklens-token')
          setToken(null)
        }
      }
    }
    
    setLoading(false)
  }, [])

  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('risklens-token')
    window.location.href = '/'
  }

  const value = {
    user,
    token,
    loading,
    isAuthenticated: !!token,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
