# 🚀 How to Run Your Project

## Quick Start Commands

### Option 1: Individual Commands (Recommended)

#### Start Backend:
```bash
cd /home/arshdeep/Desktop/Atwo/backend
npm start
```
**Backend will run on:** http://localhost:5000

#### Start Frontend (in a new terminal):
```bash
cd /home/arshdeep/Desktop/Atwo/frontend
npm run dev
```
**Frontend will run on:** http://localhost:3000

---

### Option 2: Run Both Together
```bash
cd /home/arshdeep/Desktop/Atwo
npm run dev
```
This will start both backend and frontend using `concurrently`.

---

### Option 3: Use the Start Script
```bash
cd /home/arshdeep/Desktop/Atwo
./start-servers.sh
```

---

## Important Notes

### MongoDB
MongoDB is running in Docker:
```bash
# Check if MongoDB is running
sudo docker ps | grep mongodb

# Start MongoDB (if not running)
sudo docker start mongodb-projectai

# View MongoDB logs
sudo docker logs mongodb-projectai
```

### Commands Summary

| Task | Command | Location |
|------|---------|----------|
| Start Backend | `npm start` | `/backend` directory |
| Start Frontend | `npm run dev` | `/frontend` directory |
| Start Both | `npm run dev` | Root directory |
| Install All Dependencies | `npm run install-all` | Root directory |
| Build Frontend for Production | `npm run build` | Root directory |

---

## Access Your Application

- **Frontend (React App):** http://localhost:3000
- **Backend (API):** http://localhost:5000
- **API Health Check:** http://localhost:5000/api/health

---

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5000 (backend)
lsof -ti:5000 | xargs kill -9

# Kill process on port 3000 (frontend)
lsof -ti:3000 | xargs kill -9
```

### MongoDB Not Running
```bash
# Check Docker container
sudo docker ps -a | grep mongodb

# Start existing container
sudo docker start mongodb-projectai

# Create new container (if needed)
sudo docker run -d -p 27017:27017 --name mongodb-projectai mongo:7.0
```

### Clean Restart
```bash
# Stop all processes
pkill -f "node server.js"
pkill -f "react-scripts"

# Kill ports
lsof -ti:5000 | xargs kill -9
lsof -ti:3000 | xargs kill -9

# Start fresh
cd /home/arshdeep/Desktop/Atwo/backend && npm start &
cd /home/arshdeep/Desktop/Atwo/frontend && npm run dev
```

---

## Development Workflow

1. **First Time Setup:**
   ```bash
   cd /home/arshdeep/Desktop/Atwo
   npm run install-all
   ```

2. **Daily Development:**
   - Open 2 terminals
   - Terminal 1: `cd backend && npm start`
   - Terminal 2: `cd frontend && npm run dev`

3. **Using the App:**
   - Open browser to http://localhost:3000
   - Register a new account
   - Create projects and tasks
   - Use AI Assistant features

---

## Package Scripts Reference

### Root Directory (`/home/arshdeep/Desktop/Atwo`)
- `npm run dev` - Start both backend and frontend
- `npm run backend` - Start backend only
- `npm run frontend` - Start frontend only
- `npm run install-all` - Install all dependencies
- `npm run build` - Build frontend for production

### Backend Directory (`/backend`)
- `npm start` - Start Express server (production mode)
- `npm run dev` - Start with nodemon (auto-reload)

### Frontend Directory (`/frontend`)
- `npm run dev` - Start React development server
- `npm start` - Same as dev
- `npm run build` - Create production build
- `npm test` - Run tests

---

## Environment Variables

Make sure your `.env` files are configured:

**Backend (.env):**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/projectai
JWT_SECRET=your-secret-key-change-in-production
GROQ_API_KEY=your_groq_api_key_here
NODE_ENV=development
```

**Frontend (.env):**
```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_SOCKET_URL=http://localhost:5000
```

---

## 🎯 Next Steps

1. Start the servers using your preferred method
2. Open http://localhost:3000 in your browser
3. Register a new account
4. Start creating projects!

**Enjoy your AI-Powered Project Management Tool! 🚀**
