import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore'
import { db } from './config/firebase'
import './styles/App.css'
import HomePage from './pages/HomePage'
import AdminPage from './pages/AdminPage'

const PROJECTS_COLLECTION = 'projects'

function App() {
  const [loading, setLoading] = useState(true)
  const [projects, setProjects] = useState([])

  const fetchProjects = async () => {
    try {
      const snapshot = await getDocs(collection(db, PROJECTS_COLLECTION))
      const data = snapshot.docs.map(d => ({ id: d.id, ...d.data() }))
      setProjects(data)
    } catch (err) {
      console.error('Failed to fetch projects:', err)
    }
  }

  useEffect(() => {
    fetchProjects().then(() => {
      setTimeout(() => setLoading(false), 1800)
    })
  }, [])

  const handleSave = async (editingId, formData) => {
    try {
      if (editingId === 'new') {
        await addDoc(collection(db, PROJECTS_COLLECTION), formData)
      } else {
        const docRef = doc(db, PROJECTS_COLLECTION, editingId)
        await updateDoc(docRef, formData)
      }
      await fetchProjects()
    } catch (err) {
      console.error('Failed to save project:', err)
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, PROJECTS_COLLECTION, id))
      await fetchProjects()
    } catch (err) {
      console.error('Failed to delete project:', err)
    }
  }

  if (loading) {
    return (
      <div className="loader-screen">
        <div className="loader-content">
          <div className="loader-ring">
            <div className="loader-ring-inner" />
          </div>
          <p className="loader-label">makuguren</p>
          <p className="loader-sub">Loading access sites…</p>
        </div>
      </div>
    )
  }

  return (
    <Routes>
      <Route path="/" element={<HomePage projects={projects} />} />
      <Route
        path="/admin"
        element={
          <AdminPage
            projects={projects}
            onSave={handleSave}
            onDelete={handleDelete}
          />
        }
      />
    </Routes>
  )
}

export default App
