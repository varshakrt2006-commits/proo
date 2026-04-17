# Firebase Admin Panel Guide

## Overview

Your portfolio is now fully dynamic with Firebase Realtime Database. All content (profile, skills, projects, achievements, and contact info) is managed through the admin panel and updates in real-time on the portfolio.

---

## Quick Start

### 1. Access Admin Panel

- **Login URL**: `http://localhost:5173/admin/login`
- **Default Credentials**: 
  - Username: `admin`
  - Password: `admin123`

> ⚠️ **IMPORTANT**: Change these credentials immediately in the Settings page after first login!

### 2. Dashboard

After login, you'll see the **Admin Dashboard** at `/admin/dashboard` with sections for:
- Profile
- Contact Info
- Skills
- Projects  
- Achievements

---

## Firebase Database Structure

Your Firebase Realtime Database is organized as follows:

```json
{
  "admin": {
    "username": "admin",
    "password": "admin123"
  },
  "profile": {
    "name": "Your Name",
    "role": "Your Role/Title",
    "about": "Your bio/about section"
  },
  "contact": {
    "email": "you@example.com",
    "phone": "+1234567890",
    "linkedin": "https://linkedin.com/in/yourprofile"
  },
  "skills": [
    {
      "id": "1234567890",
      "name": "React",
      "level": "Advanced"
    },
    {
      "id": "1234567891",
      "name": "JavaScript",
      "level": "Advanced"
    }
  ],
  "projects": [
    {
      "id": "1234567890",
      "title": "Project Title",
      "description": "Project description...",
      "link": "https://github.com/...",
      "image": "https://image-url.com/image.jpg"
    }
  ],
  "achievements": [
    {
      "id": "1234567890",
      "title": "Achievement Title",
      "description": "Details about the achievement",
      "date": "Jan 2024"
    }
  ]
}
```

---

## Features & How to Use

### 📌 Profile Section

Update your basic information:
- **Name**: Your full name (displayed in hero section)
- **Role**: Your title/position (e.g., "Full Stack Developer")
- **About**: Your biography (supports multi-line text)

**Portfolio Display**: Shows in hero section and about section

---

### 📧 Contact Info

Manage your contact details:
- **Email**: Your email address (clickable mailto link)
- **Phone**: Your phone number (clickable tel link)
- **LinkedIn**: Your LinkedIn profile URL

**Portfolio Display**: Shows in "Get in Touch" section with clickable links

---

### 💻 Skills

**Add a Skill**:
1. Enter skill name (e.g., "React", "Node.js", "Python")
2. Select proficiency level:
   - Beginner
   - Intermediate
   - Advanced
   - Expert
3. Click "Add Skill"

**Delete a Skill**:
- Click the trash icon next to any skill

**Auto-Categorization**: Skills are automatically categorized as:
- **Frontend**: React, JavaScript, CSS, HTML, etc.
- **Backend**: Python, Java, Node.js, SQL, Database, etc.
- **Tools**: Everything else (Git, Figma, Flutter, etc.)

**Portfolio Display**: Shows in Skills section with category grouping

---

### 🎯 Projects

**Add a Project**:
1. **Title**: Project name
2. **Description**: What the project does
3. **Link**: GitHub repo URL or live demo link
4. **Image URL** (optional): Cover image for the project

**Delete a Project**:
- Click "Delete" button on the project card

**Portfolio Display**: Shows as cards in Projects section with:
- Project image (if provided)
- Title and description
- Clickable link icon
- All projects displayed in a grid

---

### 🏆 Achievements

**Add an Achievement**:
1. **Title**: Achievement name (e.g., "First Place - Hackathon")
2. **Description**: Details about the achievement
3. **Date**: When it happened (e.g., "Jan 2024", "March 15, 2024")

**Delete an Achievement**:
- Click the trash icon next to any achievement

**Portfolio Display**: Shows in portfolio (you can add an Achievements section to your portfolio if needed)

---

### 🔐 Settings Page

**Access**: Click "Settings" in admin dashboard header or go to `/admin/settings`

**Change Credentials**:
1. Enter new username
2. Enter new password
3. Click "Update Credentials"
4. You'll be logged out and need to log in with new credentials

⚠️ **Important**: Remember your new credentials! Store them securely.

---

## Real-Time Updates

### How It Works

- **Admin makes a change** → Saved to Firebase
- **Portfolio fetches changes** → Updates instantly (no page refresh needed)
- Uses Firebase `onValue()` listener for real-time synchronization

### Example Flow

1. You add a new project in admin dashboard
2. Click "Add Project"
3. Project appears immediately in portfolio Projects section
4. No refresh needed!

---

## Session Management

Your login session is stored in localStorage with key `adminSession`.

**Logout**:
- Click "Logout" button in admin dashboard
- You'll be redirected to login page

**Auto-Login**:
- Session persists if you close the tab/browser
- Close tab and reopen → still logged in (until you logout)

**Clear Session** (if needed):
- Open browser DevTools → Console
- Run: `localStorage.removeItem('adminSession')`

---

## Data Validation

### What's Required?

**Profile**:
- All fields can be empty, but name should be filled for display

**Contact**:
- All fields optional
- Email should be valid email format
- LinkedIn should be full URL

**Skills**:
- Name is required
- Level defaults to "Intermediate"

**Projects**:
- Title and description are required
- Link is optional
- Image URL should be valid image URL

**Achievements**:
- Title and description are required
- Date is optional

---

## Error Handling

### Common Issues

**"Failed to save"**:
- Check Firebase connection
- Ensure Firebase config is correct in `src/firebase.ts`
- Check browser console for errors

**Data not updating on portfolio**:
- Refresh the portfolio page
- Check browser console for JavaScript errors
- Verify Firebase database has new data

**Forgotten password**:
- Contact developer with Firebase access
- Or reset database and recreate admin user

---

## Firebase Console

### Access Your Database

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `portfolioo-aa7e7`
3. Go to **Realtime Database**
4. View/edit data directly if needed

### Database URL
```
https://portfolioo-aa7e7-default-rtdb.firebaseio.com/
```

---

## Security Notes

⚠️ **Current Setup**:
- Admin credentials stored in database (basic security)
- Session stored in localStorage (client-side)

### To Improve Security:

1. **Add Firebase Authentication**:
   - Use Email/Password authentication
   - Implement custom claims for admin role
   - Use security rules to protect database

2. **Use Firebase Security Rules**:
   - Only authenticated users can write
   - Public can read portfolio data
   - Only admins can modify admin data

Example rules:
```json
{
  "rules": {
    "admin": {
      ".read": false,
      ".write": false
    },
    "profile": {
      ".read": true,
      ".write": false
    },
    "skills": {
      ".read": true,
      ".write": false
    }
  }
}
```

---

## API Reference

### Firebase Functions Used

| Function | Purpose | Usage |
|----------|---------|-------|
| `ref()` | Create database reference | `ref(db, 'path')` |
| `onValue()` | Listen to real-time changes | `onValue(ref, callback)` |
| `set()` | Write/overwrite data | `set(ref, data)` |
| `remove()` | Delete data | `remove(ref)` |

### Example Usage

```typescript
import { ref, onValue, set, remove } from 'firebase/database'
import { db } from '@/firebase'

// Read data
const dbRef = ref(db)
onValue(dbRef, (snapshot) => {
  const data = snapshot.val()
  console.log(data)
})

// Write data
await set(ref(db, 'profile'), {
  name: 'John',
  role: 'Developer'
})

// Delete data
await remove(ref(db, 'skills/skill_id'))
```

---

## Troubleshooting

### Admin button doesn't appear in navbar

The admin button is hidden by default. Access admin panel directly:
- Navigate to: `/admin/login`

### Can't add/edit skills

- Make sure all required fields are filled
- Wait for "Saving..." to complete
- Check browser console for errors

### Portfolio not showing latest data

- Refresh the portfolio page
- Clear browser cache
- Check Firebase database has the data

### Forgot admin credentials

1. Go to Firebase Console
2. Find your database
3. Navigate to `admin` node
4. Edit credentials directly
5. Remember new credentials!

---

## File Structure

```
src/
├── firebase.ts                    # Firebase configuration
├── hooks/
│   └── useFirebaseData.ts        # Hook to fetch all data
├── routes/
│   ├── index.tsx                 # Portfolio homepage
│   └── admin/
│       ├── admin.tsx             # Admin layout & auth
│       ├── login.tsx             # Login page
│       ├── dashboard.tsx         # Main admin dashboard
│       └── settings.tsx          # Change credentials
└── components/
    ├── HeroSection.tsx           # Displays profile.name, role, about
    ├── SkillsSection.tsx         # Displays skills array
    ├── ProjectsSection.tsx       # Displays projects array
    ├── ContactSection.tsx        # Displays contact info
    └── ...                       # Other sections
```

---

## Next Steps

### 1. First Login
- Go to `/admin/login`
- Use default credentials
- Change password in Settings

### 2. Update Profile
- Add your name, role, bio
- Add contact information

### 3. Add Content
- Add skills
- Add projects with descriptions and links
- Add achievements

### 4. Check Portfolio
- Visit home page `/`
- Verify all your content displays correctly
- Test that updates are real-time

### 5. Deploy
- Build: `npm run build`
- Preview: `npm run preview`
- Deploy to hosting (Vercel, Netlify, etc.)

---

## Support

For issues or questions:
1. Check browser console for errors
2. Check Firebase console for data
3. Review this guide for common solutions
4. Check code comments in routes/admin files

---

## Features Summary

✅ Real-time updates (no refresh needed)
✅ Manage profile, skills, projects, achievements
✅ Add/edit/delete functionality
✅ Session-based authentication
✅ Change admin credentials
✅ Auto-create default admin
✅ Firebase Realtime Database (not Firestore)
✅ Clean, minimal UI
✅ Responsive design
✅ Error alerts and success messages

---

**Happy managing! 🚀**
