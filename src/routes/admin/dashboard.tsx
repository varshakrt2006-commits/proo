/* eslint-disable @typescript-eslint/no-explicit-any */
import { createFileRoute, useNavigate, Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { ref, onValue, set, remove } from 'firebase/database'
import { db } from '@/firebase'
import { LogOut, Settings, Plus, Trash2, Edit2, X, Check } from 'lucide-react'

export const Route = createFileRoute('/admin/dashboard')({
  component: AdminDashboard,
})

type Section = 'profile' | 'contact' | 'skills' | 'projects' | 'achievements' | 'certificates'

interface Skill {
  id: string
  name: string
  level: string
}

interface Project {
  id: string
  title: string
  description: string
  link: string
  image?: string
}

interface Achievement {
  id: string
  title: string
  description: string
  date: string
}

interface Certificate {
  id: string
  title: string
  issuer: string
  date: string
  link?: string
}

function AdminDashboard() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState({ text: '', type: '' })

  // Profile
  const [profile, setProfile] = useState({ name: '', role: '', about: '' })
  // Contact
  const [contact, setContact] = useState({ email: '', phone: '', linkedin: '' })
  // Skills, Projects, Achievements
  const [skills, setSkills] = useState<Skill[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [achievements, setAchievements] = useState<Achievement[]>([])
  const [certificates, setCertificates] = useState<Certificate[]>([])

  // Form states
  const [newSkill, setNewSkill] = useState({ name: '', level: 'Intermediate' })
  const [newProject, setNewProject] = useState({ title: '', description: '', link: '', image: '' })
  const [newAchievement, setNewAchievement] = useState({ title: '', description: '', date: '' })
  const [newCertificate, setNewCertificate] = useState({ title: '', issuer: '', date: '', link: '' })

  useEffect(() => {
    const dbRef = ref(db)
    const unsubscribe = onValue(dbRef, (snapshot) => {
      if (snapshot.exists()) {
        const val = snapshot.val()
        if (val.profile) setProfile(val.profile)
        if (val.contact) setContact(val.contact)
        if (val.skills) setSkills(Object.values(val.skills) as Skill[])
        if (val.projects) setProjects(Object.values(val.projects) as Project[])
        if (val.achievements) setAchievements(Object.values(val.achievements) as Achievement[])
        if (val.certificates) setCertificates(Object.values(val.certificates) as Certificate[])
      }
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('adminSession')
    navigate({ to: '/admin/login' })
  }

  const showMessage = (text: string, type: 'success' | 'error') => {
    setMessage({ text, type })
    setTimeout(() => setMessage({ text: '', type: '' }), 3000)
  }

  const saveProfile = async () => {
    setSaving(true)
    try {
      await set(ref(db, 'profile'), profile)
      showMessage('Profile saved successfully!', 'success')
    } catch (err) {
      console.error(err)
      showMessage('Failed to save profile', 'error')
    } finally {
      setSaving(false)
    }
  }

  const saveContact = async () => {
    setSaving(true)
    try {
      await set(ref(db, 'contact'), contact)
      showMessage('Contact info saved successfully!', 'success')
    } catch (err) {
      console.error(err)
      showMessage('Failed to save contact info', 'error')
    } finally {
      setSaving(false)
    }
  }

  const addSkill = async () => {
    if (!newSkill.name) {
      showMessage('Skill name is required', 'error')
      return
    }
    const skillId = Date.now().toString()
    const updatedSkills = [...skills, { id: skillId, ...newSkill }]
    setSaving(true)
    try {
      await set(ref(db, 'skills'), updatedSkills)
      setNewSkill({ name: '', level: 'Intermediate' })
      showMessage('Skill added successfully!', 'success')
    } catch (err) {
      console.error(err)
      showMessage('Failed to add skill', 'error')
    } finally {
      setSaving(false)
    }
  }

  const deleteSkill = async (id: string) => {
    const updatedSkills = skills.filter(s => s.id !== id)
    setSaving(true)
    try {
      if (updatedSkills.length === 0) {
        await remove(ref(db, 'skills'))
      } else {
        await set(ref(db, 'skills'), updatedSkills)
      }
      showMessage('Skill deleted successfully!', 'success')
    } catch (err) {
      console.error(err)
      showMessage('Failed to delete skill', 'error')
    } finally {
      setSaving(false)
    }
  }

  const addProject = async () => {
    if (!newProject.title || !newProject.description) {
      showMessage('Title and description are required', 'error')
      return
    }
    const projectId = Date.now().toString()
    const updatedProjects = [...projects, { id: projectId, ...newProject }]
    setSaving(true)
    try {
      await set(ref(db, 'projects'), updatedProjects)
      setNewProject({ title: '', description: '', link: '', image: '' })
      showMessage('Project added successfully!', 'success')
    } catch (err) {
      console.error(err)
      showMessage('Failed to add project', 'error')
    } finally {
      setSaving(false)
    }
  }

  const deleteProject = async (id: string) => {
    const updatedProjects = projects.filter(p => p.id !== id)
    setSaving(true)
    try {
      if (updatedProjects.length === 0) {
        await remove(ref(db, 'projects'))
      } else {
        await set(ref(db, 'projects'), updatedProjects)
      }
      showMessage('Project deleted successfully!', 'success')
    } catch (err) {
      console.error(err)
      showMessage('Failed to delete project', 'error')
    } finally {
      setSaving(false)
    }
  }

  const addAchievement = async () => {
    if (!newAchievement.title || !newAchievement.description) {
      showMessage('Title and description are required', 'error')
      return
    }
    const achievementId = Date.now().toString()
    const updatedAchievements = [...achievements, { id: achievementId, ...newAchievement }]
    setSaving(true)
    try {
      await set(ref(db, 'achievements'), updatedAchievements)
      setNewAchievement({ title: '', description: '', date: '' })
      showMessage('Achievement added successfully!', 'success')
    } catch (err) {
      console.error(err)
      showMessage('Failed to add achievement', 'error')
    } finally {
      setSaving(false)
    }
  }

  const deleteAchievement = async (id: string) => {
    const updatedAchievements = achievements.filter(a => a.id !== id)
    setSaving(true)
    try {
      if (updatedAchievements.length === 0) {
        await remove(ref(db, 'achievements'))
      } else {
        await set(ref(db, 'achievements'), updatedAchievements)
      }
      showMessage('Achievement deleted successfully!', 'success')
    } catch (err) {
      console.error(err)
      showMessage('Failed to delete achievement', 'error')
    } finally {
      setSaving(false)
    }
  }

  const addCertificate = async () => {
    if (!newCertificate.title || !newCertificate.issuer) {
      showMessage('Title and issuer are required', 'error')
      return
    }
    const certificateId = Date.now().toString()
    const updatedCertificates = [...certificates, { id: certificateId, ...newCertificate }]
    setSaving(true)
    try {
      await set(ref(db, 'certificates'), updatedCertificates)
      setNewCertificate({ title: '', issuer: '', date: '', link: '' })
      showMessage('Certificate added successfully!', 'success')
    } catch (err) {
      console.error(err)
      showMessage('Failed to add certificate', 'error')
    } finally {
      setSaving(false)
    }
  }

  const deleteCertificate = async (id: string) => {
    const updatedCertificates = certificates.filter(c => c.id !== id)
    setSaving(true)
    try {
      if (updatedCertificates.length === 0) {
        await remove(ref(db, 'certificates'))
      } else {
        await set(ref(db, 'certificates'), updatedCertificates)
      }
      showMessage('Certificate deleted successfully!', 'success')
    } catch (err) {
      console.error(err)
      showMessage('Failed to delete certificate', 'error')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="p-8 text-center">Loading dashboard...</div>

  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-card border-b border-border px-6 py-4 flex justify-between items-center sticky top-0 z-10">
        <h1 className="text-xl font-bold text-foreground">Admin Dashboard</h1>
        <div className="flex gap-4">
          <Link to="/admin/settings" className="flex items-center gap-2 px-3 py-2 text-sm text-foreground hover:bg-muted rounded-md transition-colors">
            <Settings size={16} /> Settings
          </Link>
          <button onClick={handleLogout} className="flex items-center gap-2 px-3 py-2 text-sm text-destructive hover:bg-destructive/10 rounded-md transition-colors">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto p-6 space-y-8">
        
        {/* Message Alert */}
        {message.text && (
          <div className={`p-4 rounded-lg flex items-center justify-between ${message.type === 'success' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-destructive/10 text-destructive border border-destructive/20'}`}>
            <span>{message.text}</span>
            <button onClick={() => setMessage({ text: '', type: '' })} className="ml-4">
              <X size={16} />
            </button>
          </div>
        )}

        {/* Profile Section */}
        <section className="bg-card p-6 rounded-lg shadow-sm border border-border">
          <h2 className="text-lg font-semibold mb-4 border-b border-border pb-2 text-foreground">Profile</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1 text-foreground">Name</label>
              <input 
                type="text" 
                className="w-full px-3 py-2 border border-input rounded-md bg-card text-foreground focus:ring-2 focus:ring-primary focus:border-transparent" 
                value={profile.name} 
                onChange={e => setProfile({...profile, name: e.target.value})} 
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-foreground">Role</label>
              <input 
                type="text" 
                className="w-full px-3 py-2 border border-input rounded-md bg-card text-foreground focus:ring-2 focus:ring-primary focus:border-transparent" 
                value={profile.role} 
                onChange={e => setProfile({...profile, role: e.target.value})} 
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-foreground">About</label>
              <textarea 
                className="w-full px-3 py-2 border border-input rounded-md bg-card text-foreground focus:ring-2 focus:ring-primary focus:border-transparent" 
                rows={4} 
                value={profile.about} 
                onChange={e => setProfile({...profile, about: e.target.value})} 
              />
            </div>
            <button 
              onClick={saveProfile} 
              disabled={saving} 
              className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 disabled:opacity-50 transition font-medium"
            >
              {saving ? 'Saving...' : 'Save Profile'}
            </button>
          </div>
        </section>

        {/* Contact Section */}
        <section className="bg-card p-6 rounded-lg shadow-sm border border-border">
          <h2 className="text-lg font-semibold mb-4 border-b border-border pb-2 text-foreground">Contact Info</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1 text-foreground">Email</label>
              <input 
                type="email" 
                className="w-full px-3 py-2 border border-input rounded-md bg-card text-foreground focus:ring-2 focus:ring-primary focus:border-transparent" 
                value={contact.email || ''} 
                onChange={e => setContact({...contact, email: e.target.value})} 
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-foreground">Phone</label>
              <input 
                type="text" 
                className="w-full px-3 py-2 border border-input rounded-md bg-card text-foreground focus:ring-2 focus:ring-primary focus:border-transparent" 
                value={contact.phone || ''} 
                onChange={e => setContact({...contact, phone: e.target.value})} 
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-foreground">LinkedIn URL</label>
              <input 
                type="url" 
                className="w-full px-3 py-2 border border-input rounded-md bg-card text-foreground focus:ring-2 focus:ring-primary focus:border-transparent" 
                value={contact.linkedin || ''} 
                onChange={e => setContact({...contact, linkedin: e.target.value})} 
              />
            </div>
            <button 
              onClick={saveContact} 
              disabled={saving} 
              className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 disabled:opacity-50 transition font-medium"
            >
              {saving ? 'Saving...' : 'Save Contact'}
            </button>
          </div>
        </section>

        {/* Skills Section */}
        <section className="bg-card p-6 rounded-lg shadow-sm border border-border">
          <h2 className="text-lg font-semibold mb-4 border-b border-border pb-2 text-foreground">Skills</h2>
          
          <div className="mb-6 p-4 bg-muted rounded-lg">
            <h3 className="font-medium mb-3 text-sm text-foreground">Add New Skill</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input 
                type="text" 
                placeholder="Skill name (e.g., React)" 
                className="px-3 py-2 border border-input rounded-md bg-card text-foreground focus:ring-2 focus:ring-primary focus:border-transparent" 
                value={newSkill.name}
                onChange={e => setNewSkill({...newSkill, name: e.target.value})}
              />
              <select 
                className="px-3 py-2 border border-input rounded-md bg-card text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                value={newSkill.level}
                onChange={e => setNewSkill({...newSkill, level: e.target.value})}
              >
                <option className="bg-card text-foreground">Beginner</option>
                <option className="bg-card text-foreground">Intermediate</option>
                <option className="bg-card text-foreground">Advanced</option>
                <option className="bg-card text-foreground">Expert</option>
              </select>
            </div>
            <button 
              onClick={addSkill} 
              disabled={saving}
              className="mt-3 bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 disabled:opacity-50 transition flex items-center gap-2 font-medium"
            >
              <Plus size={16} /> Add Skill
            </button>
          </div>

          <div className="space-y-2">
            {skills.length === 0 ? (
              <p className="text-muted-foreground text-sm">No skills added yet</p>
            ) : (
              skills.map(skill => (
                <div key={skill.id} className="flex items-center justify-between p-3 bg-muted rounded-md">
                  <div>
                    <p className="font-medium text-sm text-foreground">{skill.name}</p>
                    <p className="text-xs text-muted-foreground">{skill.level}</p>
                  </div>
                  <button 
                    onClick={() => deleteSkill(skill.id)}
                    disabled={saving}
                    className="text-destructive hover:bg-destructive/10 p-2 rounded-md transition disabled:opacity-50"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Projects Section */}
        <section className="bg-card p-6 rounded-lg shadow-sm border border-border">
          <h2 className="text-lg font-semibold mb-4 border-b border-border pb-2 text-foreground">Projects</h2>
          
          <div className="mb-6 p-4 bg-muted rounded-lg">
            <h3 className="font-medium mb-3 text-sm text-foreground">Add New Project</h3>
            <div className="space-y-3">
              <input 
                type="text" 
                placeholder="Project title" 
                className="w-full px-3 py-2 border border-input rounded-md bg-card text-foreground focus:ring-2 focus:ring-primary focus:border-transparent" 
                value={newProject.title}
                onChange={e => setNewProject({...newProject, title: e.target.value})}
              />
              <textarea 
                placeholder="Project description" 
                rows={3}
                className="w-full px-3 py-2 border border-input rounded-md bg-card text-foreground focus:ring-2 focus:ring-primary focus:border-transparent" 
                value={newProject.description}
                onChange={e => setNewProject({...newProject, description: e.target.value})}
              />
              <input 
                type="url" 
                placeholder="Project link" 
                className="w-full px-3 py-2 border border-input rounded-md bg-card text-foreground focus:ring-2 focus:ring-primary focus:border-transparent" 
                value={newProject.link}
                onChange={e => setNewProject({...newProject, link: e.target.value})}
              />
              <input 
                type="text" 
                placeholder="Image URL (optional)" 
                className="w-full px-3 py-2 border border-input rounded-md bg-card text-foreground focus:ring-2 focus:ring-primary focus:border-transparent" 
                value={newProject.image || ''}
                onChange={e => setNewProject({...newProject, image: e.target.value})}
              />
            </div>
            <button 
              onClick={addProject}
              disabled={saving}
              className="mt-3 bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 disabled:opacity-50 transition flex items-center gap-2 font-medium"
            >
              <Plus size={16} /> Add Project
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {projects.length === 0 ? (
              <p className="text-muted-foreground text-sm">No projects added yet</p>
            ) : (
              projects.map(project => (
                <div key={project.id} className="p-4 bg-muted rounded-md">
                  {project.image && <img src={project.image} alt={project.title} className="w-full h-40 object-cover rounded-md mb-2" />}
                  <p className="font-medium text-sm mb-1 text-foreground">{project.title}</p>
                  <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{project.description}</p>
                  {project.link && <p className="text-xs text-cyan-400 mb-3 truncate">{project.link}</p>}
                  <button 
                    onClick={() => deleteProject(project.id)}
                    disabled={saving}
                    className="text-destructive hover:bg-destructive/10 p-2 rounded-md transition disabled:opacity-50 flex items-center gap-1 text-xs"
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Achievements Section */}
        <section className="bg-card p-6 rounded-lg shadow-sm border border-border">
          <h2 className="text-lg font-semibold mb-4 border-b border-border pb-2 text-foreground">Achievements</h2>
          
          <div className="mb-6 p-4 bg-muted rounded-lg">
            <h3 className="font-medium mb-3 text-sm text-foreground">Add New Achievement</h3>
            <div className="space-y-3">
              <input 
                type="text" 
                placeholder="Achievement title" 
                className="w-full px-3 py-2 border border-input rounded-md bg-card text-foreground focus:ring-2 focus:ring-primary focus:border-transparent" 
                value={newAchievement.title}
                onChange={e => setNewAchievement({...newAchievement, title: e.target.value})}
              />
              <textarea 
                placeholder="Achievement description" 
                rows={3}
                className="w-full px-3 py-2 border border-input rounded-md bg-card text-foreground focus:ring-2 focus:ring-primary focus:border-transparent" 
                value={newAchievement.description}
                onChange={e => setNewAchievement({...newAchievement, description: e.target.value})}
              />
              <input 
                type="text" 
                placeholder="Date (e.g., Jan 2024)" 
                className="w-full px-3 py-2 border border-input rounded-md bg-card text-foreground focus:ring-2 focus:ring-primary focus:border-transparent" 
                value={newAchievement.date}
                onChange={e => setNewAchievement({...newAchievement, date: e.target.value})}
              />
            </div>
            <button 
              onClick={addAchievement}
              disabled={saving}
              className="mt-3 bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 disabled:opacity-50 transition flex items-center gap-2 font-medium"
            >
              <Plus size={16} /> Add Achievement
            </button>
          </div>

          <div className="space-y-2">
            {achievements.length === 0 ? (
              <p className="text-muted-foreground text-sm">No achievements added yet</p>
            ) : (
              achievements.map(achievement => (
                <div key={achievement.id} className="p-4 bg-muted rounded-md">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-sm text-foreground">{achievement.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">{achievement.description}</p>
                      {achievement.date && <p className="text-xs text-muted-foreground mt-2">{achievement.date}</p>}
                    </div>
                    <button 
                      onClick={() => deleteAchievement(achievement.id)}
                      disabled={saving}
                      className="text-destructive hover:bg-destructive/10 p-2 rounded-md transition disabled:opacity-50 ml-2"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Certificates Section */}
        <section className="bg-card p-6 rounded-lg shadow-sm border border-border">
          <h2 className="text-lg font-semibold mb-4 border-b border-border pb-2 text-foreground">Certificates</h2>
          
          <div className="mb-6 p-4 bg-muted rounded-lg">
            <h3 className="font-medium mb-3 text-sm text-foreground">Add New Certificate</h3>
            <div className="space-y-3">
              <input 
                type="text" 
                placeholder="Certificate title" 
                className="w-full px-3 py-2 border border-input rounded-md bg-card text-foreground focus:ring-2 focus:ring-primary focus:border-transparent" 
                value={newCertificate.title}
                onChange={e => setNewCertificate({...newCertificate, title: e.target.value})}
              />
              <input 
                type="text" 
                placeholder="Issued by (e.g., Google, Coursera)" 
                className="w-full px-3 py-2 border border-input rounded-md bg-card text-foreground focus:ring-2 focus:ring-primary focus:border-transparent" 
                value={newCertificate.issuer}
                onChange={e => setNewCertificate({...newCertificate, issuer: e.target.value})}
              />
              <input 
                type="text" 
                placeholder="Date (e.g., Jan 2024)" 
                className="w-full px-3 py-2 border border-input rounded-md bg-card text-foreground focus:ring-2 focus:ring-primary focus:border-transparent" 
                value={newCertificate.date}
                onChange={e => setNewCertificate({...newCertificate, date: e.target.value})}
              />
              <input 
                type="url" 
                placeholder="Certificate link (optional)" 
                className="w-full px-3 py-2 border border-input rounded-md bg-card text-foreground focus:ring-2 focus:ring-primary focus:border-transparent" 
                value={newCertificate.link || ''}
                onChange={e => setNewCertificate({...newCertificate, link: e.target.value})}
              />
            </div>
            <button 
              onClick={addCertificate}
              disabled={saving}
              className="mt-3 bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 disabled:opacity-50 transition flex items-center gap-2 font-medium"
            >
              <Plus size={16} /> Add Certificate
            </button>
          </div>

          <div className="space-y-2">
            {certificates.length === 0 ? (
              <p className="text-muted-foreground text-sm">No certificates added yet</p>
            ) : (
              certificates.map(cert => (
                <div key={cert.id} className="p-4 bg-muted rounded-md">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-sm text-foreground">{cert.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">{cert.issuer}</p>
                      {cert.date && <p className="text-xs text-muted-foreground mt-1">{cert.date}</p>}
                      {cert.link && <p className="text-xs text-cyan-400 mt-1 truncate">{cert.link}</p>}
                    </div>
                    <button 
                      onClick={() => deleteCertificate(cert.id)}
                      disabled={saving}
                      className="text-destructive hover:bg-destructive/10 p-2 rounded-md transition disabled:opacity-50 ml-2"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  )
}
