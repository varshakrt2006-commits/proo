import { initializeApp } from "firebase/app";
import { getDatabase, ref, set } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyA4Iipb-DyYjY7g7yQFv37PKWgf3ciJWGk",
  authDomain: "portfolioo-aa7e7.firebaseapp.com",
  projectId: "portfolio-475d1",
  storageBucket: "portfolioo-aa7e7.firebasestorage.app",
  messagingSenderId: "596116161628",
  appId: "1:596116161628:web:c708812e3d6d149bae1299",
  databaseURL: "https://portfolio-475d1-default-rtdb.firebaseio.com"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

async function seedDatabase() {
  try {
    console.log("🌱 Starting database population...\n");

    // 1. Admin Credentials
    console.log("📝 Adding admin credentials...");
    await set(ref(db, 'admin'), {
      username: 'admin',
      password: 'admin123'
    });

    // 2. Profile Data
    console.log("👤 Adding profile data...");
    await set(ref(db, 'profile'), {
      name: 'John Doe',
      role: 'Full Stack Developer',
      about: 'Passionate developer with 5+ years of experience building web applications. Specialized in React, Node.js, and Firebase. Love creating responsive and user-friendly interfaces.'
    });

    // 3. Contact Information
    console.log("📧 Adding contact information...");
    await set(ref(db, 'contact'), {
      email: 'john.doe@example.com',
      phone: '+1 (555) 123-4567',
      linkedin: 'https://linkedin.com/in/johndoe'
    });

    // 4. Skills
    console.log("🛠️  Adding skills...");
    await set(ref(db, 'skills'), {
      skill1: { id: 'skill1', name: 'React', level: 'Expert' },
      skill2: { id: 'skill2', name: 'JavaScript', level: 'Expert' },
      skill3: { id: 'skill3', name: 'TypeScript', level: 'Advanced' },
      skill4: { id: 'skill4', name: 'HTML & CSS', level: 'Expert' },
      skill5: { id: 'skill5', name: 'Node.js', level: 'Advanced' },
      skill6: { id: 'skill6', name: 'Firebase', level: 'Advanced' },
      skill7: { id: 'skill7', name: 'MongoDB', level: 'Intermediate' },
      skill8: { id: 'skill8', name: 'SQL Database', level: 'Advanced' },
      skill9: { id: 'skill9', name: 'Git & GitHub', level: 'Expert' },
      skill10: { id: 'skill10', name: 'Tailwind CSS', level: 'Expert' }
    });

    // 5. Projects
    console.log("🚀 Adding projects...");
    await set(ref(db, 'projects'), {
      project1: {
        id: 'project1',
        title: 'E-Commerce Platform',
        description: 'Full-stack e-commerce application with React frontend, Node.js backend, and MongoDB database. Features include product catalog, shopping cart, payment integration, and user authentication.',
        link: 'https://github.com/johndoe/ecommerce-platform',
        image: 'https://images.unsplash.com/photo-1460925895917-adf4e566c72a?w=600&h=400&fit=crop'
      },
      project2: {
        id: 'project2',
        title: 'Task Management App',
        description: 'Real-time collaborative task management application built with React and Firebase. Features include task creation, assignment, progress tracking, and team collaboration.',
        link: 'https://github.com/johndoe/task-management-app',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop'
      },
      project3: {
        id: 'project3',
        title: 'Weather Dashboard',
        description: 'Interactive weather dashboard using React and OpenWeather API. Displays current weather, hourly forecast, and 7-day forecast with beautiful UI and animations.',
        link: 'https://github.com/johndoe/weather-dashboard',
        image: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=600&h=400&fit=crop'
      },
      project4: {
        id: 'project4',
        title: 'Blog Platform',
        description: 'Medium-like blogging platform with user authentication, markdown editor, and real-time comments. Built with React, Node.js, and Firebase.',
        link: 'https://github.com/johndoe/blog-platform',
        image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&h=400&fit=crop'
      },
      project5: {
        id: 'project5',
        title: 'Chat Application',
        description: 'Real-time messaging application with user authentication, chat rooms, and file sharing. Built with React, Socket.io, and Node.js.',
        link: 'https://github.com/johndoe/chat-application',
        image: 'https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=600&h=400&fit=crop'
      }
    });

    // 6. Achievements
    console.log("🏆 Adding achievements...");
    await set(ref(db, 'achievements'), {
      achievement1: {
        id: 'achievement1',
        title: 'Full Stack Developer Certification',
        description: 'Completed comprehensive full-stack development course covering React, Node.js, and MongoDB.',
        date: '2023-06-15'
      },
      achievement2: {
        id: 'achievement2',
        title: 'Firebase Expert Badge',
        description: 'Earned expert-level certification in Firebase development and real-time database management.',
        date: '2023-09-20'
      },
      achievement3: {
        id: 'achievement3',
        title: 'Open Source Contributor',
        description: 'Contributed 50+ pull requests to various open-source projects on GitHub.',
        date: '2023-11-10'
      },
      achievement4: {
        id: 'achievement4',
        title: 'Tech Speaker',
        description: 'Delivered keynote speech on "Building Scalable Web Applications" at Dev Conference 2023.',
        date: '2023-10-05'
      }
    });

    // 7. Certificates
    console.log("📜 Adding certificates...");
    await set(ref(db, 'certificates'), {
      cert1: {
        id: 'cert1',
        title: 'React Advanced Patterns',
        issuer: 'Udemy',
        date: '2023-08-20',
        link: 'https://udemy.com/certificate/react-advanced'
      },
      cert2: {
        id: 'cert2',
        title: 'Node.js Complete Guide',
        issuer: 'Udemy',
        date: '2023-07-15',
        link: 'https://udemy.com/certificate/nodejs-complete'
      },
      cert3: {
        id: 'cert3',
        title: 'Firebase Masterclass',
        issuer: 'Coursera',
        date: '2023-09-10',
        link: 'https://coursera.org/certificate/firebase'
      },
      cert4: {
        id: 'cert4',
        title: 'Web Development Bootcamp',
        issuer: 'Bootcamp Academy',
        date: '2023-05-30',
        link: 'https://bootcamp.com/certificate/web-dev'
      }
    });

    console.log("\n✅ Database population completed successfully!\n");
    console.log("📊 Summary:");
    console.log("   ✓ Admin credentials added");
    console.log("   ✓ Profile data added");
    console.log("   ✓ Contact information added");
    console.log("   ✓ 10 Skills added");
    console.log("   ✓ 5 Projects added");
    console.log("   ✓ 4 Achievements added");
    console.log("   ✓ 4 Certificates added");
    console.log("\n🔗 Database URL: https://portfolio-475d1-default-rtdb.firebaseio.com\n");
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error populating database:", error);
    process.exit(1);
  }
}

seedDatabase();
