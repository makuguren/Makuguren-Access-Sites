import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../styles/App.css'

const ADMIN_PIN = '0727'
const emptyProject = { title: '', description: '', url: '', tag: '' }

function PinScreen({ onUnlock }) {
  const [digits, setDigits] = useState(['', '', '', ''])
  const [error, setError] = useState(false)
  const [shake, setShake] = useState(false)
  const inputRefs = [useRef(), useRef(), useRef(), useRef()]
  const navigate = useNavigate()

  useEffect(() => {
    inputRefs[0].current?.focus()
  }, [])

  const handleChange = (index, value) => {
    if (!/^\d?$/.test(value)) return
    const newDigits = [...digits]
    newDigits[index] = value
    setDigits(newDigits)
    setError(false)

    if (value && index < 3) {
      inputRefs[index + 1].current?.focus()
    }

    // Auto-submit when all 4 digits entered
    if (value && index === 3) {
      const pin = newDigits.join('')
      if (pin === ADMIN_PIN) {
        onUnlock()
      } else {
        setError(true)
        setShake(true)
        setTimeout(() => {
          setShake(false)
          setDigits(['', '', '', ''])
          inputRefs[0].current?.focus()
        }, 500)
      }
    }
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs[index - 1].current?.focus()
    }
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 4)
    if (pasted.length === 4) {
      const newDigits = pasted.split('')
      setDigits(newDigits)
      if (pasted === ADMIN_PIN) {
        onUnlock()
      } else {
        setError(true)
        setShake(true)
        setTimeout(() => {
          setShake(false)
          setDigits(['', '', '', ''])
          inputRefs[0].current?.focus()
        }, 500)
      }
    }
  }

  return (
    <div className="app app-enter">
      <div className="bg-animated">
        <div className="bg-orb bg-orb-1" />
        <div className="bg-orb bg-orb-2" />
        <div className="bg-orb bg-orb-3" />
        <div className="bg-orb bg-orb-4" />
        <div className="bg-grid" />
      </div>

      <div className="pin-screen">
        <div className={`pin-card ${shake ? 'pin-card--shake' : ''}`}>
          <div className="pin-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <h1 className="pin-title">Admin Access</h1>
          <p className="pin-subtitle">Enter 4-digit PIN to continue</p>

          <div className="pin-inputs" onPaste={handlePaste}>
            {digits.map((digit, i) => (
              <input
                key={i}
                ref={inputRefs[i]}
                type="password"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                className={`pin-digit ${error ? 'pin-digit--error' : ''} ${digit ? 'pin-digit--filled' : ''}`}
                autoComplete="off"
              />
            ))}
          </div>

          {error && <p className="pin-error">Incorrect PIN. Try again.</p>}

          <button className="btn btn-ghost pin-back" onClick={() => navigate('/')}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5" /><path d="M12 19l-7-7 7-7" />
            </svg>
            Back to Projects
          </button>
        </div>
      </div>
    </div>
  )
}

function AdminPage({ projects, onSave, onDelete }) {
  const [unlocked, setUnlocked] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyProject)
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)

  const handleEdit = (project) => {
    setEditingId(project.id)
    setForm({ title: project.title, description: project.description, url: project.url, tag: project.tag })
    setConfirmDeleteId(null)
  }

  const handleNew = () => {
    setEditingId('new')
    setForm(emptyProject)
    setConfirmDeleteId(null)
  }

  const handleCancel = () => {
    setEditingId(null)
    setForm(emptyProject)
  }

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim() || !form.url.trim()) return
    onSave(editingId, form)
    setEditingId(null)
    setForm(emptyProject)
  }

  const handleDelete = (id) => {
    if (confirmDeleteId === id) {
      onDelete(id)
      setConfirmDeleteId(null)
      if (editingId === id) {
        setEditingId(null)
        setForm(emptyProject)
      }
    } else {
      setConfirmDeleteId(id)
    }
  }

  if (!unlocked) {
    return <PinScreen onUnlock={() => setUnlocked(true)} />
  }

  return (
    <div className="app app-enter">
      {/* Animated background */}
      <div className="bg-animated">
        <div className="bg-orb bg-orb-1" />
        <div className="bg-orb bg-orb-2" />
        <div className="bg-orb bg-orb-3" />
        <div className="bg-orb bg-orb-4" />
        <div className="bg-grid" />
      </div>

      <div className="admin-page reveal reveal-1">
        <div className="admin-page-inner">
          <div className="admin-page-header">
            <div>
              <h1 className="admin-page-title">Admin Panel</h1>
              <p className="admin-page-subtitle">Manage your project links</p>
            </div>
            <div className="admin-page-actions">
              <Link to="/" className="btn btn-ghost">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 12H5" /><path d="M12 19l-7-7 7-7" />
                </svg>
                Back to Projects
              </Link>
              <button className="btn btn-primary" onClick={handleNew}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14" /><path d="M5 12h14" />
                </svg>
                New Project
              </button>
            </div>
          </div>

          <div className="admin-page-body">
            {/* Form Section */}
            {editingId !== null && (
              <div className="admin-form-card">
                <form className="admin-form" onSubmit={handleSubmit}>
                  <h3 className="admin-form-title">
                    {editingId === 'new' ? 'Add New Project' : 'Edit Project'}
                  </h3>

                  <div className="form-group">
                    <label className="form-label">Title</label>
                    <input
                      className="form-input"
                      type="text"
                      value={form.title}
                      onChange={(e) => handleChange('title', e.target.value)}
                      placeholder="Project name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">URL</label>
                    <input
                      className="form-input"
                      type="url"
                      value={form.url}
                      onChange={(e) => handleChange('url', e.target.value)}
                      placeholder="https://..."
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Tag</label>
                    <input
                      className="form-input"
                      type="text"
                      value={form.tag}
                      onChange={(e) => handleChange('tag', e.target.value)}
                      placeholder="e.g. Dashboard"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-input form-textarea"
                      value={form.description}
                      onChange={(e) => handleChange('description', e.target.value)}
                      placeholder="Short description..."
                      rows={3}
                    />
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="btn btn-primary">
                      {editingId === 'new' ? 'Add Project' : 'Save Changes'}
                    </button>
                    <button type="button" className="btn btn-ghost" onClick={handleCancel}>
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Project Table */}
            <div className="admin-table-card">
              <div className="admin-table-header">
                <h3 className="admin-list-title">All Projects ({projects.length})</h3>
              </div>

              <div className="admin-table">
                {projects.map((project) => (
                  <div key={project.id} className={`admin-item ${editingId === project.id ? 'admin-item--active' : ''}`}>
                    <div className="admin-item-info">
                      <span className="admin-item-title">{project.title}</span>
                      <span className="admin-item-tag">{project.tag}</span>
                    </div>
                    <div className="admin-item-actions">
                      <button
                        className="btn-icon"
                        onClick={() => handleEdit(project)}
                        aria-label="Edit"
                        title="Edit"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                        </svg>
                      </button>
                      <button
                        className={`btn-icon btn-icon--danger ${confirmDeleteId === project.id ? 'btn-icon--confirm' : ''}`}
                        onClick={() => handleDelete(project.id)}
                        aria-label="Delete"
                        title={confirmDeleteId === project.id ? 'Click again to confirm' : 'Delete'}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminPage
