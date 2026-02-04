# ProjectAI - AI-Powered Project Management Tool

A modern, full-stack project management application similar to Jira/Trello with integrated AI assistance powered by Groq API. Built with React.js, Node.js, Express.js, and MongoDB.

## 🌟 Features

### Core Features
- **Kanban Board**: Drag-and-drop task management with multiple columns (To Do, In Progress, Review, Done)
- **Project Management**: Create, organize, and track multiple projects
- **Team Collaboration**: Invite team members, assign tasks, and collaborate in real-time
- **Real-time Updates**: Socket.io integration for live collaboration
- **Dashboard Analytics**: Visual charts and statistics for project progress
- **User Authentication**: Secure JWT-based authentication with role-based access control

### AI-Powered Features
- **Automatic Task Generation**: AI generates actionable tasks from project descriptions
- **Subtask Breakdown**: Automatically break down complex tasks into smaller subtasks
- **Sprint Analysis**: Get AI insights on sprint performance, risks, and improvements
- **Blocker Detection**: Identify potential blockers and delays in tasks
- **Project Summaries**: Generate comprehensive project reports and summaries
- **Priority Suggestions**: AI recommends task priorities based on context

## 🛠️ Technology Stack

### Frontend
- React.js 18
- React Router for navigation
- Tailwind CSS for styling
- @dnd-kit for drag-and-drop functionality
- Recharts for data visualization
- Socket.io-client for real-time updates
- Axios for API calls
- React Toastify for notifications

### Backend
- Node.js & Express.js
- MongoDB with Mongoose ODM
- Socket.io for WebSocket connections
- JWT for authentication
- Bcrypt for password hashing
- Groq AI API integration

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn package manager

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
cd ~/Desktop/Atwo
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create a .env file in the backend directory with:
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/project_management
# JWT_SECRET=your_jwt_secret_key_here_change_in_production
# GROQ_API_KEY=your_groq_api_key_here
# GROQ_API_URL=https://api.groq.com/openai/v1/chat/completions
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd ../frontend

# Install dependencies
npm install

# The .env file is already configured with:
# REACT_APP_API_URL=http://localhost:5000/api
# REACT_APP_SOCKET_URL=http://localhost:5000
```

### 4. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# On Linux
sudo systemctl start mongod

# Or if using Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

### 5. Run the Application

**Terminal 1 - Start Backend Server:**
```bash
cd backend
npm run dev
```

The backend server will start on `http://localhost:5000`

**Terminal 2 - Start Frontend Development Server:**
```bash
cd frontend
npm start
```

The frontend will start on `http://localhost:3000`

## 📱 Usage Guide

### Getting Started

1. **Register a New Account**
   - Navigate to `http://localhost:3000`
   - Click "Sign up" and create your account
   - Fill in your name, email, and password

2. **Create Your First Project**
   - After logging in, go to "Projects"
   - Click "New Project"
   - Fill in project details (name, description, key, priority)
   - Click "Create Project"

3. **Open Kanban Board**
   - Click on a project card
   - Click "Open Board" button
   - Start creating tasks by clicking the "+" button in any column

4. **Use AI Assistant**
   - Navigate to "AI Assistant" from the menu
   - **Generate Tasks**: Describe your project and let AI create tasks
   - **Generate Subtasks**: Break down complex tasks automatically
   - **Analyze Sprint**: Get insights on project progress
   - **Project Summary**: Generate comprehensive reports

### Task Management

- **Create Tasks**: Click "+" in any Kanban column
- **Drag & Drop**: Move tasks between columns by dragging
- **Edit Tasks**: Click on a task card to view/edit details
- **Assign Tasks**: Assign team members to tasks
- **Set Priorities**: Mark tasks as Low, Medium, High, or Critical
- **Add Due Dates**: Set deadlines for tasks

### Team Collaboration

- **Add Members**: Invite team members to projects
- **Real-time Updates**: See changes instantly as team members work
- **Comments**: Discuss tasks with your team
- **Mentions**: Tag team members in comments

## 🎯 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Projects
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create new project
- `GET /api/projects/:id` - Get project by ID
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project
- `POST /api/projects/:id/members` - Add team member

### Tasks
- `GET /api/tasks` - Get all tasks (with filters)
- `POST /api/tasks` - Create new task
- `GET /api/tasks/:id` - Get task by ID
- `PUT /api/tasks/:id` - Update task
- `PATCH /api/tasks/:id/status` - Update task status
- `DELETE /api/tasks/:id` - Delete task
- `POST /api/tasks/:id/subtasks` - Add subtask

### AI Assistant
- `POST /api/ai/generate-tasks` - Generate tasks from description
- `POST /api/ai/generate-subtasks` - Generate subtasks
- `POST /api/ai/analyze-sprint` - Analyze sprint performance
- `POST /api/ai/detect-blockers` - Detect task blockers
- `POST /api/ai/project-summary` - Generate project summary
- `POST /api/ai/suggest-priority` - Suggest task priority

## 🔧 Configuration

### Environment Variables

**Backend (.env):**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/project_management
JWT_SECRET=your_jwt_secret_key_here_change_in_production
GROQ_API_KEY=your_groq_api_key_here
GROQ_API_URL=https://api.groq.com/openai/v1/chat/completions
NODE_ENV=development
```

**Frontend (.env):**
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

## 🏗️ Project Structure

```
Atwo/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Project.js
│   │   ├── Task.js
│   │   └── Comment.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── users.js
│   │   ├── projects.js
│   │   ├── tasks.js
│   │   ├── ai.js
│   │   └── comments.js
│   ├── middleware/
│   │   └── auth.js
│   ├── services/
│   │   └── aiService.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── PrivateRoute.js
│   │   │   ├── KanbanColumn.js
│   │   │   └── TaskCard.js
│   │   ├── context/
│   │   │   ├── AuthContext.js
│   │   │   └── ProjectContext.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   ├── Projects.js
│   │   │   ├── ProjectDetail.js
│   │   │   ├── KanbanBoard.js
│   │   │   └── AIAssistant.js
│   │   ├── utils/
│   │   │   ├── api.js
│   │   │   └── socket.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── .env
└── README.md
```

## 🎨 Features in Detail

### Dashboard
- Overview of all projects
- Task statistics and distribution
- Visual charts (Pie charts, Bar charts)
- Recent projects quick access
- Progress indicators

### Kanban Board
- 4 default columns: To Do, In Progress, Review, Done
- Smooth drag-and-drop functionality
- Task cards with priority badges
- Quick task creation
- Real-time synchronization

### AI Assistant
- Natural language task generation
- Intelligent subtask breakdown
- Sprint health analysis
- Risk and blocker detection
- Automated project reporting
- Priority recommendations based on context

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control
- Protected API routes
- CORS configuration
- Input validation
- SQL injection prevention

## 🐛 Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
sudo systemctl status mongod

# Start MongoDB
sudo systemctl start mongod
```

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Module Not Found Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📝 Future Enhancements

- [ ] File attachments for tasks
- [ ] Advanced filtering and search
- [ ] Calendar view
- [ ] Time tracking
- [ ] Email notifications
- [ ] Mobile app (React Native)
- [ ] Sprint planning features
- [ ] Burndown charts
- [ ] Gantt charts
- [ ] Custom workflows
- [ ] Integration with GitHub, Slack
- [ ] Export reports (PDF, Excel)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the ISC License.

## 👨‍💻 Author

Built with ❤️ using React.js, Node.js, Express.js, MongoDB, and Groq AI

## 🙏 Acknowledgments

- Groq AI for powering the AI assistant features
- React community for excellent libraries
- MongoDB team for the database
- All contributors and testers

---

**Note**: Make sure to change the JWT_SECRET in production and keep your API keys secure!
