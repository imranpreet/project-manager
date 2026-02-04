# ProjectAI - Complete Setup Guide

## 🎯 Quick Start (3 Steps)

### Method 1: Using the Start Script (Easiest)
```bash
cd ~/Desktop/Atwo
./start.sh
```

### Method 2: Manual Start
```bash
# Terminal 1 - Backend
cd ~/Desktop/Atwo/backend
npm install
npm run dev

# Terminal 2 - Frontend  
cd ~/Desktop/Atwo/frontend
npm install
npm start
```

### Method 3: Using Root Package Manager
```bash
cd ~/Desktop/Atwo
npm install
npm run install-all
npm run dev
```

## 📝 First Time Setup

### Step 1: Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

This installs:
- express (Web framework)
- mongoose (MongoDB ODM)
- socket.io (Real-time communication)
- jsonwebtoken (Authentication)
- bcryptjs (Password hashing)
- axios (HTTP client for AI API)
- cors, dotenv, morgan, express-validator

**Frontend:**
```bash
cd frontend
npm install
```

This installs:
- react & react-dom
- react-router-dom (Routing)
- @dnd-kit/* (Drag and drop)
- axios (API calls)
- socket.io-client (Real-time)
- recharts (Charts)
- react-toastify (Notifications)
- tailwindcss (Styling)

### Step 2: Start MongoDB

**Option A: System Service**
```bash
sudo systemctl start mongod
sudo systemctl enable mongod  # Auto-start on boot
```

**Option B: Docker**
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

**Verify MongoDB is Running:**
```bash
sudo systemctl status mongod
# OR
mongosh  # Should connect successfully
```

### Step 3: Start the Application

**Terminal 1 - Backend:**
```bash
cd ~/Desktop/Atwo/backend
npm run dev
```

You should see:
```
Server running on port 5000
Environment: development
MongoDB Connected: localhost
```

**Terminal 2 - Frontend:**
```bash
cd ~/Desktop/Atwo/frontend
npm start
```

Browser will automatically open at `http://localhost:3000`

## 🎮 Using the Application

### 1. Register Your Account
- Open http://localhost:3000
- Click "Sign up"
- Enter: Name, Email, Password
- Click "Create Account"

### 2. Create a Project
- Click "Projects" in navigation
- Click "New Project" button
- Fill in:
  - **Name**: e.g., "Website Redesign"
  - **Key**: Auto-generated (e.g., "WEBRE")
  - **Description**: Project details
  - **Priority**: Low/Medium/High/Critical
  - **Color**: Choose a color
- Click "Create Project"

### 3. Use the Kanban Board
- Click on your project
- Click "Open Board"
- Click "+" in any column to create tasks
- Drag tasks between columns
- Click tasks to edit details

### 4. Try AI Features
- Click "AI Assistant" in navigation
- **Generate Tasks**:
  - Enter project description
  - Click "Generate Tasks"
  - AI creates 5-8 tasks automatically
- **Generate Subtasks**:
  - Enter task title and description
  - AI breaks it into smaller subtasks
- **Analyze Sprint**:
  - Select a project
  - Get AI insights on progress and risks
- **Project Summary**:
  - Select a project
  - Get comprehensive report

## 🔧 Configuration Details

### Backend Environment Variables (.env)
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/project_management

# Authentication
JWT_SECRET=your_jwt_secret_key_here_change_in_production

# AI Configuration
GROQ_API_KEY=your_groq_api_key_here
GROQ_API_URL=https://api.groq.com/openai/v1/chat/completions
```

### Frontend Environment Variables (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

## 🧪 Testing the Setup

### Test Backend API
```bash
# Health check
curl http://localhost:5000/health

# Should return: {"status":"OK","message":"Server is running"}
```

### Test Database Connection
```bash
mongosh
use project_management
show collections
```

### Test Frontend
- Open http://localhost:3000
- Should see login/register page
- No console errors in browser DevTools

## 🐛 Common Issues & Solutions

### Issue 1: Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Issue 2: MongoDB Connection Failed
```bash
# Check MongoDB status
sudo systemctl status mongod

# Start MongoDB
sudo systemctl start mongod

# Check MongoDB logs
sudo tail -f /var/log/mongodb/mongod.log
```

### Issue 3: Module Not Found
```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install

# Frontend
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Issue 4: CORS Errors
- Ensure backend is running on port 5000
- Ensure frontend .env has correct API URL
- Check browser console for specific CORS error
- Restart both servers after .env changes

### Issue 5: Socket.io Not Connecting
- Check backend console for Socket.io initialization
- Ensure REACT_APP_SOCKET_URL is correct
- Clear browser cache and reload

### Issue 6: AI Features Not Working
- Verify GROQ_API_KEY in backend/.env
- Check backend console for AI service errors
- Ensure you have internet connection
- API key might have rate limits

## 📊 Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (admin/manager/member),
  avatar: String,
  projects: [ObjectId],
  createdAt: Date,
  updatedAt: Date
}
```

### Projects Collection
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  key: String (unique),
  owner: ObjectId (User),
  members: [{
    user: ObjectId (User),
    role: String
  }],
  status: String (active/archived/completed),
  priority: String (low/medium/high/critical),
  startDate: Date,
  endDate: Date,
  color: String,
  tags: [String],
  createdAt: Date,
  updatedAt: Date
}
```

### Tasks Collection
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  project: ObjectId (Project),
  status: String (todo/in-progress/review/done),
  priority: String,
  assignee: ObjectId (User),
  reporter: ObjectId (User),
  dueDate: Date,
  estimatedTime: Number,
  actualTime: Number,
  tags: [String],
  subTasks: [{
    title: String,
    completed: Boolean
  }],
  blockers: [{
    description: String,
    resolved: Boolean
  }],
  position: Number,
  createdAt: Date,
  updatedAt: Date
}
```

## 🔐 Default Users for Testing

You can create test users:
```javascript
// Admin User
{
  name: "Admin User",
  email: "admin@test.com",
  password: "admin123",
  role: "admin"
}

// Regular User
{
  name: "John Doe",
  email: "john@test.com",
  password: "john123",
  role: "member"
}
```

## 📈 Performance Tips

1. **MongoDB Indexing**: Already configured in models
2. **API Response Caching**: Can be added with Redis
3. **Image Optimization**: Use CDN for avatars
4. **Code Splitting**: React lazy loading implemented
5. **Socket.io Rooms**: Optimized for project-specific updates

## 🚀 Deployment Guide

### Backend (Heroku/Railway/Render)
```bash
# Build
cd backend
npm install --production

# Set environment variables in platform
# Deploy using Git or CLI
```

### Frontend (Vercel/Netlify)
```bash
# Build
cd frontend
npm run build

# Deploy build folder
# Set REACT_APP_* environment variables
```

### Database (MongoDB Atlas)
1. Create cluster at mongodb.com/atlas
2. Get connection string
3. Update MONGODB_URI in backend .env

## 📚 API Documentation

### Authentication Endpoints
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login
- GET `/api/auth/me` - Get current user

### Project Endpoints
- GET `/api/projects` - List all projects
- POST `/api/projects` - Create project
- GET `/api/projects/:id` - Get project
- PUT `/api/projects/:id` - Update project
- DELETE `/api/projects/:id` - Delete project

### Task Endpoints
- GET `/api/tasks?project=:id` - List tasks
- POST `/api/tasks` - Create task
- PUT `/api/tasks/:id` - Update task
- PATCH `/api/tasks/:id/status` - Update status
- DELETE `/api/tasks/:id` - Delete task

### AI Endpoints
- POST `/api/ai/generate-tasks` - Generate tasks
- POST `/api/ai/generate-subtasks` - Generate subtasks
- POST `/api/ai/analyze-sprint` - Analyze sprint
- POST `/api/ai/project-summary` - Project summary

## 🎓 Learning Resources

- **React**: https://react.dev
- **Node.js**: https://nodejs.org/docs
- **Express**: https://expressjs.com
- **MongoDB**: https://www.mongodb.com/docs
- **Socket.io**: https://socket.io/docs
- **Tailwind CSS**: https://tailwindcss.com/docs

## 💡 Tips & Best Practices

1. **Keep Dependencies Updated**: Run `npm update` regularly
2. **Use Environment Variables**: Never commit .env files
3. **Test Real-time Features**: Open multiple browser tabs
4. **Monitor Performance**: Use React DevTools
5. **Backup Database**: Regular MongoDB exports
6. **Security**: Change JWT_SECRET in production
7. **Error Handling**: Check browser and server console logs

## 🎉 Success Checklist

- [ ] MongoDB running and connected
- [ ] Backend server running on port 5000
- [ ] Frontend running on port 3000
- [ ] Can register and login
- [ ] Can create projects
- [ ] Kanban board drag-and-drop works
- [ ] AI features generate responses
- [ ] Real-time updates work (test with 2 tabs)
- [ ] Dashboard shows charts
- [ ] No console errors

---

## 🆘 Need Help?

If you encounter issues:
1. Check this documentation
2. Review console logs (frontend and backend)
3. Verify all dependencies are installed
4. Ensure MongoDB is running
5. Check environment variables are correct
6. Try restarting servers

**Happy Project Managing! 🚀**
