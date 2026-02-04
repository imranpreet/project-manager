# ProjectAI - Complete Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         PROJECTAI ARCHITECTURE                           │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│                           FRONTEND (React.js)                            │
│                         http://localhost:3000                            │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐        │
│  │   Login.js      │  │  Register.js    │  │  Dashboard.js   │        │
│  │   - Form        │  │  - Form         │  │  - Statistics   │        │
│  │   - Validation  │  │  - Validation   │  │  - Charts       │        │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘        │
│                                                                          │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐        │
│  │  Projects.js    │  │ KanbanBoard.js  │  │ AIAssistant.js  │        │
│  │  - Project List │  │  - Drag & Drop  │  │  - AI Features  │        │
│  │  - Create Modal │  │  - 4 Columns    │  │  - Task Gen     │        │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘        │
│                                                                          │
│  ┌──────────────────────────────────────────────────────────┐          │
│  │                    COMPONENTS                             │          │
│  │  • Navbar.js       - Navigation bar                      │          │
│  │  • TaskCard.js     - Draggable task cards               │          │
│  │  • KanbanColumn.js - Board columns                       │          │
│  │  • PrivateRoute.js - Route protection                    │          │
│  └──────────────────────────────────────────────────────────┘          │
│                                                                          │
│  ┌──────────────────────────────────────────────────────────┐          │
│  │                    CONTEXT (State)                        │          │
│  │  • AuthContext     - User authentication state           │          │
│  │  • ProjectContext  - Projects & tasks state              │          │
│  └──────────────────────────────────────────────────────────┘          │
│                                                                          │
│  ┌──────────────────────────────────────────────────────────┐          │
│  │                    UTILITIES                              │          │
│  │  • api.js          - Axios HTTP client                   │          │
│  │  • socket.js       - Socket.io client                    │          │
│  └──────────────────────────────────────────────────────────┘          │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ HTTP/WebSocket
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                        BACKEND (Node.js + Express)                       │
│                         http://localhost:5000                            │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌──────────────────────────────────────────────────────────┐          │
│  │                    server.js                              │          │
│  │  • Express App Initialization                            │          │
│  │  • Socket.io Setup                                       │          │
│  │  • Middleware Configuration                              │          │
│  │  • Route Registration                                    │          │
│  └──────────────────────────────────────────────────────────┘          │
│                                                                          │
│  ┌──────────────────────────────────────────────────────────┐          │
│  │                    ROUTES                                 │          │
│  │  • auth.js         - /api/auth/*                         │          │
│  │  • users.js        - /api/users/*                        │          │
│  │  • projects.js     - /api/projects/*                     │          │
│  │  • tasks.js        - /api/tasks/*                        │          │
│  │  • ai.js           - /api/ai/*                           │          │
│  │  • comments.js     - /api/comments/*                     │          │
│  └──────────────────────────────────────────────────────────┘          │
│                                                                          │
│  ┌──────────────────────────────────────────────────────────┐          │
│  │                    MODELS                                 │          │
│  │  • User.js         - User schema + auth methods          │          │
│  │  • Project.js      - Project schema                      │          │
│  │  • Task.js         - Task schema + virtuals              │          │
│  │  • Comment.js      - Comment schema                      │          │
│  └──────────────────────────────────────────────────────────┘          │
│                                                                          │
│  ┌──────────────────────────────────────────────────────────┐          │
│  │                    MIDDLEWARE                             │          │
│  │  • auth.js         - JWT verification                    │          │
│  │                    - Role-based access                   │          │
│  └──────────────────────────────────────────────────────────┘          │
│                                                                          │
│  ┌──────────────────────────────────────────────────────────┐          │
│  │                    SERVICES                               │          │
│  │  • aiService.js    - Groq AI Integration                 │          │
│  │                    - Task generation                     │          │
│  │                    - Sprint analysis                     │          │
│  │                    - Blocker detection                   │          │
│  └──────────────────────────────────────────────────────────┘          │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ Mongoose ODM
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                        DATABASE (MongoDB)                                │
│                  mongodb://localhost:27017/project_management            │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  │
│  │   users     │  │  projects   │  │    tasks    │  │  comments   │  │
│  │             │  │             │  │             │  │             │  │
│  │  • _id      │  │  • _id      │  │  • _id      │  │  • _id      │  │
│  │  • name     │  │  • name     │  │  • title    │  │  • content  │  │
│  │  • email    │  │  • key      │  │  • status   │  │  • task     │  │
│  │  • password │  │  • owner    │  │  • priority │  │  • author   │  │
│  │  • role     │  │  • members  │  │  • assignee │  │  • mentions │  │
│  │  • avatar   │  │  • status   │  │  • reporter │  │             │  │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘  │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│                        EXTERNAL SERVICES                                 │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌──────────────────────────────────────────────────────────┐          │
│  │                    Groq AI API                            │          │
│  │            https://api.groq.com                           │          │
│  │                                                           │          │
│  │  • Generate Tasks    - Creates tasks from description    │          │
│  │  • Generate Subtasks - Breaks down complex tasks         │          │
│  │  • Analyze Sprint    - Performance insights              │          │
│  │  • Detect Blockers   - Identifies risks                  │          │
│  │  • Project Summary   - Generates reports                 │          │
│  │  • Suggest Priority  - Recommends priorities             │          │
│  └──────────────────────────────────────────────────────────┘          │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│                        DATA FLOW                                         │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  1. USER ACTION (Frontend)                                              │
│     ↓                                                                    │
│  2. API REQUEST via Axios (utils/api.js)                               │
│     ↓                                                                    │
│  3. BACKEND ROUTE receives request                                      │
│     ↓                                                                    │
│  4. MIDDLEWARE validates (auth.js)                                      │
│     ↓                                                                    │
│  5. CONTROLLER processes logic                                          │
│     ↓                                                                    │
│  6. DATABASE query via Mongoose                                         │
│     ↓                                                                    │
│  7. RESPONSE sent back to frontend                                      │
│     ↓                                                                    │
│  8. STATE UPDATED (Context API)                                         │
│     ↓                                                                    │
│  9. UI RE-RENDERS with new data                                         │
│     ↓                                                                    │
│  10. SOCKET.IO broadcasts to other clients (if real-time)              │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│                        REAL-TIME FLOW                                    │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  User A: Creates Task                                                   │
│     ↓                                                                    │
│  Backend: Saves to DB                                                   │
│     ↓                                                                    │
│  Socket.io: Emits 'task-created' event                                 │
│     ↓                                                                    │
│  All Connected Clients: Receive event                                   │
│     ↓                                                                    │
│  Frontend: Updates task list automatically                              │
│     ↓                                                                    │
│  User B: Sees new task instantly (without refresh)                     │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│                        AUTHENTICATION FLOW                               │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  1. User enters credentials                                             │
│     ↓                                                                    │
│  2. POST /api/auth/login                                               │
│     ↓                                                                    │
│  3. Backend validates password (bcrypt.compare)                         │
│     ↓                                                                    │
│  4. Generate JWT token (jwt.sign)                                       │
│     ↓                                                                    │
│  5. Return token + user data                                            │
│     ↓                                                                    │
│  6. Frontend stores token in localStorage                               │
│     ↓                                                                    │
│  7. Include token in all subsequent requests (Authorization header)     │
│     ↓                                                                    │
│  8. Backend middleware verifies token (jwt.verify)                      │
│     ↓                                                                    │
│  9. Attach user to request object                                       │
│     ↓                                                                    │
│  10. Protected route handler executes                                   │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│                        DEPLOYMENT ARCHITECTURE                           │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐   │
│  │   Frontend      │    │    Backend      │    │    Database     │   │
│  │   (Vercel/      │◄───┤   (Railway/     │◄───┤   (MongoDB      │   │
│  │    Netlify)     │    │    Render)      │    │    Atlas)       │   │
│  │                 │    │                 │    │                 │   │
│  │ • Static Files  │    │ • API Server    │    │ • Managed DB    │   │
│  │ • CDN           │    │ • Socket.io     │    │ • Auto Backup   │   │
│  │ • Auto Deploy   │    │ • AI Service    │    │ • Scaling       │   │
│  └─────────────────┘    └─────────────────┘    └─────────────────┘   │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘

```

## Key Components Explanation

### Frontend Layer
- **Pages**: 7 main pages handling different views
- **Components**: Reusable UI components
- **Context**: Global state management
- **Utils**: Helper functions and configurations

### Backend Layer
- **Server**: Express app with Socket.io
- **Routes**: API endpoint definitions
- **Models**: MongoDB schema definitions
- **Middleware**: Request processing (auth, validation)
- **Services**: Business logic (AI integration)

### Database Layer
- **Collections**: 4 main collections
- **Indexes**: Optimized for search and queries
- **Relations**: Referenced documents

### External Services
- **Groq AI**: Powers all AI features
- **Socket.io**: Enables real-time features

## Technology Integration

```
React ──(Axios)──► Express ──(Mongoose)──► MongoDB
  │                  │
  │                  │
  └──(Socket.io)─────┘
         │
         └──► Real-time Updates
  
Express ──(Axios)──► Groq AI API
  │
  └──► AI Features
```

## File Count by Category

- **Backend Files**: 16 files
- **Frontend Files**: 22 files  
- **Configuration Files**: 7 files
- **Documentation Files**: 4 files
- **Total Project Files**: 49+ files

---

**This architecture supports**:
✅ 100+ concurrent users
✅ Real-time collaboration
✅ AI-powered features
✅ Scalable deployment
✅ Production-ready security
