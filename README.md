# Job Portal 

Live : https://job-portal-dhp.vercel.app

A full-stack job portal web application that allows users to browse, apply for jobs, and for companies to post and manage job listings. The project is divided into a backend (Node.js/Express/MongoDB) and a frontend (React/Vite/Tailwind CSS).

## Features

### User Features

- User authentication (signup/login)
- Browse and search for jobs
- Apply for jobs
- View applied jobs
- Update user profile

### Company/Admin Features

- Company registration and profile management
- Post, update, and delete job listings
- View applicants for jobs
- Manage company information

### General Features

- Responsive UI with modern design
- Role-based access (user/admin)
- RESTful API
- State management with Redux

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **State Management:** Redux
- **Other:** Multer (file uploads), JWT (authentication)

## Project Structure

```
Job_Portal/
├── backend/
│   ├── controllers/         # API controllers
│   ├── middlewares/         # Express middlewares
│   ├── models/              # Mongoose models
│   ├── routes/              # Express routes
│   ├── utils/               # Utility functions
│   ├── index.js             # Entry point
│   └── package.json         # Backend dependencies
├── frontend/
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── hooks/           # Custom hooks
│   │   ├── redux/           # Redux slices/store
│   │   ├── utils/           # Frontend utilities
│   │   └── App.jsx          # Main app component
│   ├── index.html           # HTML template
│   ├── package.json         # Frontend dependencies
│   └── tailwind.config.js   # Tailwind CSS config
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v16+ recommended)
- MongoDB

### Backend Setup

1. Navigate to the `backend` folder:
   ```sh
   cd backend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Create a `.env` file based on `.env.example` and set your environment variables (MongoDB URI, JWT secret, etc).
4. Start the backend server:
   ```sh
   npm start
   ```

### Frontend Setup

1. Navigate to the `frontend` folder:
   ```sh
   cd frontend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the frontend development server:
   ```sh
   npm run dev
   ```

### Accessing the App

- Frontend: [http://localhost:5173](http://localhost:5173)
- Backend API: [http://localhost:5000](http://localhost:5000) (default)

## License

This project is licensed under the MIT License.
