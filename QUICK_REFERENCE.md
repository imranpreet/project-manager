# 🚀 ProjectAI - Quick Reference Card

## ⚡ One-Command Start
```bash
cd ~/Desktop/Atwo && ./start.sh
```

## 🌐 Access URLs
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **MongoDB**: mongodb://localhost:27017

## 📱 Default Login (After Registration)
Create your account at: http://localhost:3000/register

## 🎯 Main Features Quick Access

### 1. Dashboard
**URL**: http://localhost:3000/dashboard
- View project statistics
- See task distribution charts
- Access recent projects

### 2. Projects
**URL**: http://localhost:3000/projects
- Create new project: Click "New Project"
- View all projects
- Quick access to Kanban boards

### 3. Kanban Board
**URL**: http://localhost:3000/projects/{id}/board
- Drag tasks between columns
- Create tasks: Click "+" in any column
- Real-time updates

### 4. AI Assistant
**URL**: http://localhost:3000/ai-assistant
- Generate tasks from description
- Create subtasks automatically
- Analyze sprint performance
- Generate project summaries

## 🔑 API Endpoints Cheat Sheet

### Authentication
```bash
POST /api/auth/register    # Register
POST /api/auth/login       # Login
GET  /api/auth/me          # Get current user
```

### Projects
```bash
GET    /api/projects       # List all
POST   /api/projects       # Create
GET    /api/projects/:id   # Get one
PUT    /api/projects/:id   # Update
DELETE /api/projects/:id   # Delete
```

### Tasks
```bash
GET    /api/tasks?project=:id  # List
POST   /api/tasks              # Create
PUT    /api/tasks/:id          # Update
PATCH  /api/tasks/:id/status   # Update status
DELETE /api/tasks/:id          # Delete
```

### AI Features
```bash
POST /api/ai/generate-tasks      # Generate tasks
POST /api/ai/generate-subtasks   # Generate subtasks
POST /api/ai/analyze-sprint      # Analyze sprint
POST /api/ai/project-summary     # Project summary
```

## 🛠️ Quick Troubleshooting

### MongoDB Not Running
```bash
sudo systemctl start mongod
sudo systemctl status mongod
```

### Port Already in Use
```bash
# Backend (5000)
lsof -ti:5000 | xargs kill -9

# Frontend (3000)
lsof -ti:3000 | xargs kill -9
```

### Reinstall Dependencies
```bash
# Backend
cd backend && rm -rf node_modules && npm install

# Frontend
cd frontend && rm -rf node_modules && npm install
```

### Check Server Status
```bash
# Backend health
curl http://localhost:5000/health

# Should return: {"status":"OK","message":"Server is running"}
```

## 📊 Project Statistics

- **Total Files**: 43+
- **Backend Routes**: 6 route files
- **Frontend Pages**: 7 pages
- **Components**: 4+ reusable components
- **API Endpoints**: 25+
- **AI Features**: 6 AI-powered features

## 🎨 Tech Stack Summary

**Backend**: Node.js + Express.js + MongoDB + Socket.io + Groq AI
**Frontend**: React.js + Tailwind CSS + @dnd-kit + Recharts
**Database**: MongoDB with Mongoose
**Real-time**: Socket.io
**AI**: Groq API (Llama 3)

## 💡 Pro Tips

1. **Open Multiple Tabs**: Test real-time features
2. **Use AI First**: Generate tasks before manual creation
3. **Drag Carefully**: Wait for save confirmation
4. **Check Console**: Helpful debug info
5. **MongoDB Compass**: Visualize your data
6. **React DevTools**: Debug component state

## 📁 Important Files

### Configuration
- `backend/.env` - Backend config
- `frontend/.env` - Frontend config
- `backend/server.js` - Main server file
- `frontend/src/App.js` - Main React app

### Key Components
- `src/pages/KanbanBoard.js` - Drag-drop board
- `src/pages/AIAssistant.js` - AI features
- `backend/services/aiService.js` - AI logic
- `backend/routes/ai.js` - AI endpoints

## 🚀 Deployment Quick Guide

### Backend (Railway/Render)
1. Push code to GitHub
2. Connect to Railway/Render
3. Set environment variables
4. Deploy

### Frontend (Vercel/Netlify)
1. Run `npm run build` in frontend
2. Deploy build folder
3. Set `REACT_APP_*` variables
4. Deploy

### Database (MongoDB Atlas)
1. Create cluster
2. Get connection string
3. Update `MONGODB_URI`
4. Allow IP access

## 🎓 Learn More

- **React Docs**: https://react.dev
- **Express Docs**: https://expressjs.com
- **MongoDB Docs**: https://mongodb.com/docs
- **Tailwind Docs**: https://tailwindcss.com
- **Socket.io Docs**: https://socket.io

## ✅ Feature Checklist

- [x] User Authentication
- [x] Project Management
- [x] Task Management
- [x] Kanban Board
- [x] Drag & Drop
- [x] Real-time Updates
- [x] AI Task Generation
- [x] AI Subtask Generation
- [x] Sprint Analysis
- [x] Project Summary
- [x] Dashboard Analytics
- [x] Responsive Design
- [x] Toast Notifications
- [x] Error Handling
- [x] Security (JWT, CORS)

## 🆘 Support

**Documentation Files**:
- `README.md` - Main documentation
- `SETUP_GUIDE.md` - Detailed setup
- `PROJECT_SUMMARY.md` - Complete overview
- `QUICK_REFERENCE.md` - This file

**Check Logs**:
- Backend: Terminal where `npm run dev` is running
- Frontend: Browser console (F12)
- MongoDB: `/var/log/mongodb/mongod.log`

## 🎉 Success Indicators

✅ Backend shows: "Server running on port 5000"
✅ Frontend opens automatically in browser
✅ Can login/register successfully
✅ Can create projects and tasks
✅ Drag-and-drop works smoothly
✅ AI features generate responses
✅ Charts display on dashboard
✅ No errors in browser console

---

**Quick Start Again**: `cd ~/Desktop/Atwo && ./start.sh`

**Happy Coding! 🚀**
