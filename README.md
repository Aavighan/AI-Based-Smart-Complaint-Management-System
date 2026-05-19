# AI-Based Smart Complaint Management System

A Full Stack MERN application built for smart city and institutional complaint tracking, featuring AI-powered auto-prioritization, department assignment, and summarization using Google's Gemini AI.

## 🚀 Features

- **User Authentication**: Secure Login & Signup with JWT.
- **Smart Complaint Registration**: Submit issues with title, description, category, and location.
- **AI Integration (Gemini AI)**: Automatically categorizes priority, recommends the department, and generates a concise summary.
- **Role-Based Views**: Dashboard and specific views for standard users and admins.
- **Interactive Dashboard**: See real-time metrics on pending, active, and resolved complaints.
- **Responsive UI**: Built with React and Tailwind CSS for mobile and desktop screens.

## 🛠️ Technology Stack

- **Frontend**: React.js (Vite), React Router DOM, Axios, Tailwind CSS v4
- **Backend**: Node.js, Express.js, Mongoose
- **Database**: MongoDB Atlas
- **AI Engine**: `@google/generative-ai` (Gemini API)
- **Security**: bcryptjs, jsonwebtoken

## ⚙️ Installation & Setup

1. **Clone the repository** (or download the source):
   \`\`\`bash
   git clone <repository_url>
   cd AI-Based-Smart-Complaint-Management-System
   \`\`\`

2. **Backend Setup**:
   \`\`\`bash
   cd backend
   npm install
   \`\`\`
   - Create a \`.env\` file in the \`backend\` directory:
     \`\`\`env
     PORT=5000
     MONGO_URI=your_mongodb_atlas_connection_string
     JWT_SECRET=your_jwt_secret
     GEMINI_API_KEY=your_gemini_api_key
     \`\`\`
   - Start the backend server:
     \`\`\`bash
     npm run dev
     \`\`\`

3. **Frontend Setup**:
   \`\`\`bash
   cd frontend
   npm install
   \`\`\`
   - Start the frontend application:
     \`\`\`bash
     npm run dev
     \`\`\`

## 🌐 API Endpoints

### Authentication
- \`POST /api/auth/signup\` - Create a new user
- \`POST /api/auth/login\` - Authenticate and receive JWT

### Complaints
- \`POST /api/complaints\` - Create a new complaint (Auth Required)
- \`GET /api/complaints\` - Get all complaints (Auth Required)
- \`GET /api/complaints/:id\` - Get complaint details (Auth Required)
- \`PUT /api/complaints/:id\` - Update status/details (Auth Required)
- \`DELETE /api/complaints/:id\` - Delete complaint (Auth Required)
- \`GET /api/complaints/search?location=XYZ\` - Search by location

### AI Engine
- \`POST /api/ai/analyze\` - Analyze complaint text (Auth Required)

## ☁️ Deployment Instructions

### Deploying the Backend on Render
1. Create a new Web Service on Render.
2. Connect your GitHub repository.
3. Set the Root Directory to \`backend\`.
4. Build Command: \`npm install\`
5. Start Command: \`node server.js\`
6. Add Environment Variables (\`MONGO_URI\`, \`JWT_SECRET\`, \`GEMINI_API_KEY\`).

### Deploying the Frontend on Render (or Vercel)
1. Create a new Static Site on Render (or Project on Vercel).
2. Connect your GitHub repository.
3. Set the Root Directory to \`frontend\`.
4. Build Command: \`npm run build\`
5. Publish Directory: \`dist\`

## 📸 Screenshots
*(Add screenshots of your Dashboard, Login Page, and Complaint Detail view here)*

## 👨‍💻 Author
B.Tech AI Driven Full Stack Development Project.
