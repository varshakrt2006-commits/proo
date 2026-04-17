/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from 'react'
import { ref, onValue } from 'firebase/database'
import { db } from '@/firebase'

export function useFirebaseData() {
  const defaultSkills = {
    "Frontend": [
      { name: "HTML & CSS" },
      { name: "JavaScript" },
      { name: "React" }
    ],
    "Backend": [
      { name: "Python" },
      { name: "Java" },
      { name: "SQL Database" }
    ],
    "Tools": [
      { name: "Git & GitHub" },
      { name: "Figma" },
      { name: "VS Code" }
    ]
  }

  const [data, setData] = useState<any>({
    profile: { 
      name: 'Your Name', 
      role: 'Developer', 
      about: 'Welcome to my portfolio.' 
    },
    contact: { email: '', phone: '', linkedin: '' },
    skills: defaultSkills,
    projects: [],
    achievements: [],
    certificates: []
  })

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const dbRef = ref(db)
    const unsubscribe = onValue(dbRef, (snapshot) => {
      if (snapshot.exists()) {
        const val = snapshot.val()
        
        // Process skills - convert array to categorized object for SkillsSection
        let categorizedSkills: any = {
          "Frontend": [],
          "Backend": [],
          "Tools": []
        }
        
        if (val.skills && Array.isArray(val.skills)) {
          val.skills.forEach((skill: any) => {
            // Skip if skill name is missing
            if (!skill || !skill.name) return
            
            // Assign skills to categories based on name or create a simple list
            const skillObj = { name: skill.name, level: skill.level || 'Intermediate' }
            const skillNameLower = skillObj.name.toLowerCase()
            
            // Simple categorization
            if (skillNameLower.includes('react') || 
                skillNameLower.includes('javascript') ||
                skillNameLower.includes('css') ||
                skillNameLower.includes('html') ||
                skillNameLower.includes('typescript') ||
                skillNameLower.includes('vue') ||
                skillNameLower.includes('angular')) {
              categorizedSkills.Frontend.push(skillObj)
            } else if (skillNameLower.includes('python') ||
                      skillNameLower.includes('java') ||
                      skillNameLower.includes('database') ||
                      skillNameLower.includes('sql') ||
                      skillNameLower.includes('mongodb') ||
                      skillNameLower.includes('node') ||
                      skillNameLower.includes('express') ||
                      skillNameLower.includes('firebase')) {
              categorizedSkills.Backend.push(skillObj)
            } else {
              categorizedSkills.Tools.push(skillObj)
            }
          })
        }

        // Process projects - ensure it's formatted correctly
        const projectsList: any[] = []
        if (val.projects && Array.isArray(val.projects)) {
          val.projects.forEach((project: any, idx: number) => {
            projectsList.push({
              ...project,
              id: project.id || `p${idx}`
            })
          })
        }

        // Process achievements
        const achievementsList: any[] = []
        if (val.achievements && Array.isArray(val.achievements)) {
          val.achievements.forEach((achievement: any) => {
            achievementsList.push(achievement)
          })
        }

        // Process certificates
        const certificatesList: any[] = []
        if (val.certificates && Array.isArray(val.certificates)) {
          val.certificates.forEach((certificate: any) => {
            certificatesList.push(certificate)
          })
        }

        // Always use Firebase data if it exists, otherwise use defaults
        const newSkills = Object.keys(categorizedSkills).some(cat => categorizedSkills[cat].length > 0) 
          ? categorizedSkills 
          : defaultSkills

        setData({
          profile: val.profile || {
            name: 'Your Name', 
            role: 'Developer', 
            about: 'Welcome to my portfolio.'
          },
          contact: val.contact || { email: '', phone: '', linkedin: '' },
          skills: newSkills,
          projects: projectsList.length > 0 ? projectsList : [],
          achievements: achievementsList.length > 0 ? achievementsList : [],
          certificates: certificatesList.length > 0 ? certificatesList : []
        })
      }
      setLoading(false)
    })
    
    return () => unsubscribe()
  }, [])

  return { ...data, loading }

}
