import { createFileRoute, Outlet, useNavigate } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { getDatabase, ref, get, set, child } from 'firebase/database'
import { db } from '@/firebase'

export const Route = createFileRoute('/admin')({
  component: AdminLayout,
})

function AdminLayout() {
  const navigate = useNavigate()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      // 1. Auto-create default admin if not exists
      try {
        const dbRef = ref(db)
        const adminSnapshot = await get(child(dbRef, 'admin'))
        if (!adminSnapshot.exists()) {
          console.log("No admin found. Creating default admin...")
          await set(ref(db, 'admin'), {
            username: 'admin',
            password: 'admin123'
          })
          
          await set(ref(db, 'profile'), {
            name: 'John Doe',
            role: 'Software Developer',
            about: 'Building great stuff.'
          })
        }
      } catch (err) {
        console.error("Firebase init err", err)
      }

      // 2. Check local session
      const session = localStorage.getItem('adminSession')
      // If we are on /admin/login, we might allow it, but let's let login page handle redirection
      const isLoginPage = window.location.pathname === '/admin/login'
      
      if (session === 'true') {
        setIsAuthenticated(true)
        if (isLoginPage) {
          navigate({ to: '/admin/dashboard' })
        }
      } else {
        if (!isLoginPage) {
          navigate({ to: '/admin/login' })
        }
      }
      setIsLoading(false)
    }

    checkAuth()
  }, [navigate])

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  return <Outlet />
}
