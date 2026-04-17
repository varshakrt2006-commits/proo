import { createFileRoute, useNavigate, Link } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { ref, get, set, child } from 'firebase/database'
import { db } from '@/firebase'
import { ArrowLeft } from 'lucide-react'

export const Route = createFileRoute('/admin/settings')({
  component: AdminSettings,
})

function AdminSettings() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState({ text: '', type: '' })

  useEffect(() => {
    const fetchAdmin = async () => {
      try {
        const snap = await get(child(ref(db), 'admin'))
        if (snap.exists()) {
          setUsername(snap.val().username)
          setPassword(snap.val().password)
        }
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchAdmin()
  }, [])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMessage({ text: '', type: '' })

    try {
      await set(ref(db, 'admin'), { username, password })
      setMessage({ text: 'Credentials updated. Please log in again.', type: 'success' })
      setTimeout(() => {
        localStorage.removeItem('adminSession')
        navigate({ to: '/admin/login' })
      }, 2000)
    } catch (err) {
      console.error(err)
      setMessage({ text: 'Failed to update credentials.', type: 'error' })
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="p-8 text-center">Loading settings...</div>

  return (
    <div className="min-h-screen bg-background flex flex-col items-center pt-20 px-4">
      <div className="max-w-md w-full bg-card p-8 rounded-lg shadow-sm border border-border">
        <div className="flex items-center gap-3 mb-6">
          <Link to="/admin/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-xl font-bold text-foreground">Admin Settings</h1>
        </div>

        {message.text && (
          <div className={`p-3 rounded-md mb-6 text-sm border ${message.type === 'success' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-destructive/10 text-destructive border-destructive/20'}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">New Username</label>
            <input 
              type="text" 
              className="w-full px-3 py-2 border border-input rounded-md bg-card text-foreground focus:ring-2 focus:ring-primary focus:border-transparent" 
              value={username} 
              onChange={e => setUsername(e.target.value)} 
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">New Password</label>
            <input 
              type="text" 
              className="w-full px-3 py-2 border border-input rounded-md bg-card text-foreground focus:ring-2 focus:ring-primary focus:border-transparent" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              required 
            />
          </div>
          <button 
            type="submit" 
            disabled={saving} 
            className="w-full bg-primary text-primary-foreground px-4 py-2 mt-4 rounded-md hover:bg-primary/90 transition font-medium disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Update Credentials'}
          </button>
        </form>
      </div>
    </div>
  )
}
