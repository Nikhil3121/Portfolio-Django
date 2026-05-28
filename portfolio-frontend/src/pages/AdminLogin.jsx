import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../utils/api'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function AdminLogin() {
  const [form, setForm] = useState({ username: '', password: '' })
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  useDocumentTitle('Admin')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await api.post('/auth/token/', form)
      localStorage.setItem('access_token', data.access)
      localStorage.setItem('refresh_token', data.refresh)
      toast.success('Welcome back')
      navigate('/')
    } catch {
      toast.error('Invalid credentials')
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-sm px-4"
      >
        <div className="glass-card rounded-xl p-7">
          <div className="text-center mb-7">
            <div className="font-display text-xl font-bold text-cyber-cyan mb-1">ADMIN</div>
            <p className="text-[10px] font-mono text-white/35 tracking-[0.25em]">PORTFOLIO MANAGEMENT</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {['username', 'password'].map((field) => (
              <div key={field}>
                <label className="block text-[10px] font-mono text-white/35 tracking-[0.2em] mb-1.5 uppercase">
                  {field}
                </label>
                <input
                  type={field === 'password' ? 'password' : 'text'}
                  required
                  value={form[field]}
                  onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                  className="w-full bg-white/[0.03] border border-white/10 rounded-md px-4 py-2.5 text-white/85 text-sm font-mono focus:outline-none focus:border-cyber-cyan/45 transition-colors"
                />
              </div>
            ))}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-md font-mono text-xs tracking-[0.2em] uppercase font-medium bg-cyber-cyan text-cyber-dark hover:bg-cyber-cyan/90 disabled:opacity-50 transition-colors mt-2"
            >
              {loading ? 'Authenticating…' : 'Sign In'}
            </button>
          </form>
        </div>
      </motion.div>
    </motion.div>
  )
}
