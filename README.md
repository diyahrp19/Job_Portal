# 🚀 **MERN Stack Job Portal**

> A comprehensive full-stack job portal application connecting job seekers with employers through a modern, secure, and user-friendly interface.

[![React](https://img.shields.io/badge/React-18.2.0-blue.svg)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-green.svg)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Database-darkgreen.svg)](https://mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.4-blue.svg)](https://tailwindcss.com/)
[![Redux Toolkit](https://img.shields.io/badge/Redux-Toolkit-purple.svg)](https://redux-toolkit.js.org/)

---

## 📋 **Table of Contents**

- [🎯 Problem Solved](#-problem-solved)
- [✨ Key Features](#-key-features)
- [🛠️ Tech Stack](#️-tech-stack)
- [📁 Project Structure](#-project-structure)
- [🚀 Quick Start](#-quick-start)
- [🔧 Configuration](#-configuration)
- [📊 API Documentation](#-api-documentation)
- [🎨 UI Components](#-ui-components)
- [🗄️ Database Schema](#️-database-schema)
- [🔐 Authentication](#-authentication)
- [📱 Screenshots](#-screenshots)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

---

## 🎯 **Problem Solved**

This job portal application bridges the gap between **job seekers** and **employers** by providing:

### For Job Seekers 👨‍💼
- 🔍 **Smart Job Discovery**: Browse jobs with advanced filtering and search
- 📝 **Easy Applications**: One-click apply with resume upload
- 📊 **Application Tracking**: Real-time status updates (Pending, Accepted, Rejected)
- 👤 **Profile Management**: Comprehensive profile with skills showcase

### For Employers 🏢
- 📋 **Job Posting**: Create detailed job listings with requirements
- 🏷️ **Company Branding**: Manage company profiles with logo and description
- 👥 **Applicant Management**: Review and shortlist candidates efficiently
- 📈 **Application Analytics**: Track application metrics and status

---

## ✨ **Key Features**

### 🎨 **Modern UI/UX**
- ✅ **Responsive Design** with Tailwind CSS
- ✅ **Smooth Animations** powered by Framer Motion
- ✅ **Interactive Components** with hover effects and transitions
- ✅ **Professional Layout** with gradient themes and modern typography
- ✅ **Loading States** and error handling for better UX

### 🔐 **Security & Authentication**
- ✅ **JWT Authentication** with secure token management
- ✅ **Password Hashing** using bcryptjs
- ✅ **Role-based Access Control** (Student/Recruiter)
- ✅ **Protected Routes** for admin functionality
- ✅ **File Upload Security** with Cloudinary integration

### 📊 **State Management**
- ✅ **Redux Toolkit** for predictable state updates
- ✅ **Redux Persist** for session maintenance
- ✅ **Custom Hooks** for data fetching and caching
- ✅ **Real-time Updates** across components

### 🌐 **API & Backend**
- ✅ **RESTful API** with Express.js
- ✅ **MongoDB Integration** with Mongoose ODM
- ✅ **File Upload** handling with Multer + Cloudinary
- ✅ **Error Handling** and validation middleware

---

## 🛠️ **Tech Stack**

### **Frontend**
| Technology | Version | Purpose |
|------------|---------|---------|
| **React.js** | 18.2.0 | UI Framework with modern hooks |
| **Redux Toolkit** | 2.2.6 | State management |
| **Tailwind CSS** | 3.4.4 | Utility-first styling |
| **Framer Motion** | 11.3.7 | Animations and transitions |
| **Radix UI** | Latest | Accessible component primitives |
| **React Router DOM** | 6.14.1 | Client-side routing |
| **Axios** | 1.4.0 | HTTP client for API calls |
| **Lucide React** | Latest | Beautiful icon library |

### **Backend**
| Technology | Version | Purpose |
|------------|---------|---------|
| **Node.js** | Latest | JavaScript runtime |
| **Express.js** | 4.19.2 | Web framework |
| **MongoDB** | Latest | NoSQL database |
| **Mongoose** | 8.4.1 | MongoDB object modeling |
| **JWT** | 9.0.2 | Authentication tokens |
| **bcryptjs** | 2.4.3 | Password hashing |
| **Cloudinary** | 2.3.0 | Cloud file storage |
| **Multer** | 1.4.5-lts.1 | File upload handling |

### **Development Tools**
- **Vite** - Fast build tool and dev server
- **ESLint** - Code linting and formatting
- **PostCSS** - CSS processing
- **Nodemon** - Development server auto-restart

---

## 📁 **Project Structure**

```
jobportal-yt-main/
│
├── 📂 backend/                 # Node.js Express Server
│   ├── 📄 index.js            # Server entry point
│   ├── 📦 package.json        # Backend dependencies
│   │
│   ├── 🎮 controllers/        # Business logic
│   │   ├── application.controller.js
│   │   ├── company.controller.js
│   │   ├── job.controller.js
│   │   └── user.controller.js
│   │
│   ├── 🛡️ middlewares/        # Request interceptors
│   │   ├── isAuthenticated.js # JWT verification
│   │   └── mutler.js         # File upload handling
│   │
│   ├── 🗃️ models/             # MongoDB schemas
│   │   ├── application.model.js
│   │   ├── company.model.js
│   │   ├── job.model.js
│   │   └── user.model.js
│   │
│   ├── 🛣️ routes/             # API endpoints
│   │   ├── application.route.js
│   │   ├── company.route.js
│   │   ├── job.route.js
│   │   └── user.route.js
│   │
│   └── 🔧 utils/              # Helper functions
│       ├── datauri.js        # File processing
│       └── db.js             # Database connection
│
├── 📂 frontend/               # React Application
│   ├── 📄 index.html         # HTML template
│   ├── 📦 package.json       # Frontend dependencies
│   ├── ⚙️ vite.config.js     # Vite configuration
│   ├── 🎨 tailwind.config.js # Tailwind setup
│   │
│   └── 📱 src/
│       ├── 🚀 App.jsx        # Main app component
│       ├── 🎯 main.jsx       # React DOM entry
│       ├── 💎 index.css      # Global styles
│       │
│       ├── 🧩 components/    # React components
│       │   ├── 🏠 Home.jsx
│       │   ├── 💼 Jobs.jsx
│       │   ├── 📋 JobDescription.jsx
│       │   ├── 👤 Profile.jsx
│       │   │
│       │   ├── 🔐 auth/      # Authentication
│       │   │   ├── Login.jsx
│       │   │   └── Signup.jsx
│       │   │
│       │   ├── 👑 admin/     # Admin components
│       │   │   ├── Companies.jsx
│       │   │   ├── AdminJobs.jsx
│       │   │   ├── PostJob.jsx
│       │   │   └── Applicants.jsx
│       │   │
│       │   ├── 🤝 shared/    # Shared components
│       │   │   ├── Navbar.jsx
│       │   │   ├── Footer.jsx
│       │   │   └── LoadingSpinner.jsx
│       │   │
│       │   └── 🎁 ui/        # UI primitives
│       │       ├── button.jsx
│       │       ├── input.jsx
│       │       ├── dialog.jsx
│       │       └── table.jsx
│       │
│       ├── 🎣 hooks/         # Custom hooks
│       │   ├── useGetAllJobs.jsx
│       │   ├── useGetAllCompanies.jsx
│       │   └── useGetAppliedJobs.jsx
│       │
│       ├── 🗄️ redux/         # State management
│       │   ├── store.js
│       │   ├── authSlice.js
│       │   ├── jobSlice.js
│       │   ├── companySlice.js
│       │   └── applicationSlice.js
│       │
│       ├── 🛠️ lib/           # Utilities
│       │   └── utils.js
│       │
│       └── 📊 utils/         # Constants
│           └── constant.js
│
└── 📄 README.md              # Project documentation
```

---

## 🚀 **Quick Start**

### **Prerequisites**
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- Git

### **1. Clone Repository**
```bash
git clone https://github.com/Jayprajapati19/jobportal-yt-main.git
cd jobportal-yt-main
```

### **2. Backend Setup**
```bash
cd backend
npm install

# Create .env file
cp .env.example .env
```

**Environment Variables (.env):**
```env
MONGO_URI=mongodb://localhost:27017/jobportal
SECRET_KEY=your_jwt_secret_key
CLOUD_NAME=your_cloudinary_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
PORT=8000
```

**Start Backend Server:**
```bash
npm run dev
```

### **3. Frontend Setup**
```bash
cd frontend
npm install
npm run dev
```

### **4. Access Application**
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/api/v1

---

## 🔧 **Configuration**

### **Database Setup**
1. **Local MongoDB:**
   ```bash
   # Install MongoDB
   # Start MongoDB service
   mongod --dbpath /path/to/db
   ```

2. **MongoDB Atlas (Cloud):**
   - Create cluster at [MongoDB Atlas](https://www.mongodb.com/atlas)
   - Get connection string
   - Update `MONGO_URI` in .env

### **Cloudinary Setup**
1. Create account at [Cloudinary](https://cloudinary.com/)
2. Get API credentials from dashboard
3. Update cloudinary config in .env

### **Tailwind Configuration**
```javascript
// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#6366f1",
        secondary: "#8b5cf6"
      }
    }
  }
}
```

---

## 📊 **API Documentation**

### **Authentication Endpoints**
```http
POST   /api/v1/user/register     # User registration
POST   /api/v1/user/login        # User login
GET    /api/v1/user/logout       # User logout
POST   /api/v1/user/profile/update # Update profile
```

### **Job Management**
```http
POST   /api/v1/job/post          # Create job posting
GET    /api/v1/job/get           # Get all jobs
GET    /api/v1/job/get/:id       # Get job by ID
GET    /api/v1/job/getadminjobs  # Get admin's jobs
```

### **Company Operations**
```http
POST   /api/v1/company/register  # Register company
GET    /api/v1/company/get       # Get companies
GET    /api/v1/company/get/:id   # Get company by ID
PUT    /api/v1/company/update/:id # Update company
```

### **Application Management**
```http
GET    /api/v1/application/apply/:id # Apply to job
GET    /api/v1/application/get   # Get applied jobs
GET    /api/v1/application/:id/applicants # Get applicants
POST   /api/v1/application/status/:id/update # Update status
```

---

## 🎨 **UI Components**

### **Enhanced Components**
- **ApplicantsTable**: Gradient status buttons with animations
- **JobDescription**: Premium layout with application tracking
- **JobSearchBar**: Advanced filtering with location and salary
- **StatsSection**: Animated counters and metrics
- **UpdateProfileDialog**: Sectioned form with file uploads

### **Design System**
- **Colors**: Custom gradient themes (Blue→Indigo, Purple→Pink)
- **Typography**: Modern font hierarchy with proper spacing
- **Animations**: Framer Motion for smooth transitions
- **Icons**: Lucide React for consistent iconography

---

## 🗄️ **Database Schema**

### **User Model**
```javascript
{
  fullname: String,
  email: String (unique),
  phoneNumber: Number,
  password: String (hashed),
  role: ['student', 'recruiter'],
  profile: {
    bio: String,
    skills: [String],
    resume: String,
    resumeOriginalName: String,
    company: ObjectId,
    profilePhoto: String
  }
}
```

### **Job Model**
```javascript
{
  title: String,
  description: String,
  requirements: [String],
  salary: Number,
  experienceLevel: Number,
  location: String,
  jobType: String,
  position: Number,
  company: ObjectId,
  created_by: ObjectId,
  applications: [ObjectId]
}
```

### **Company Model**
```javascript
{
  name: String,
  description: String,
  website: String,
  location: String,
  logo: String,
  userId: ObjectId
}
```

### **Application Model**
```javascript
{
  job: ObjectId,
  applicant: ObjectId,
  status: ['pending', 'accepted', 'rejected']
}
```

---

## 🔐 **Authentication**

### **JWT Implementation**
- **Token Generation**: On successful login
- **Token Storage**: HTTP-only cookies
- **Token Verification**: Middleware for protected routes
- **Role-based Access**: Student vs Recruiter permissions

### **Security Features**
- Password hashing with bcryptjs
- Protected API endpoints
- File upload validation
- CORS configuration
- Input sanitization

---

## 📱 **Screenshots**

### **Home Page**
- Hero section with job search
- Featured companies carousel
- Latest job listings
- Statistics section with animations

### **Job Listings**
- Advanced filtering options
- Responsive job cards
- Pagination and search
- Company branding integration

### **Admin Dashboard**
- Job posting interface
- Application management
- Company profile setup
- Analytics and metrics

---

## 🤝 **Contributing**

1. **Fork the repository**
2. **Create feature branch** (`git checkout -b feature/AmazingFeature`)
3. **Commit changes** (`git commit -m 'Add some AmazingFeature'`)
4. **Push to branch** (`git push origin feature/AmazingFeature`)
5. **Open Pull Request**

### **Development Guidelines**
- Follow ESLint configuration
- Use TypeScript for type safety
- Write unit tests for components
- Follow conventional commit messages
- Update documentation for new features

---

## 📄 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 📞 **Support**

- **Email**: support@jobportal.com
- **GitHub Issues**: [Create Issue](https://github.com/Jayprajapati19/jobportal-yt-main/issues)
- **Documentation**: [Wiki](https://github.com/Jayprajapati19/jobportal-yt-main/wiki)

---

## 🎉 **Acknowledgments**

- React.js community for excellent documentation
- Tailwind CSS for the utility-first approach
- Framer Motion for smooth animations
- MongoDB for flexible database solutions
- Cloudinary for seamless file management

---

<div align="center">

**⭐ Don't forget to star this repository if it helped you! ⭐**

Made with ❤️ by [Jay Prajapati](https://github.com/Jayprajapati19)

</div>