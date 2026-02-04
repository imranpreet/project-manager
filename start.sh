#!/bin/bash

echo "🚀 Starting ProjectAI - AI-Powered Project Management Tool"
echo "=============================================="

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null
then
    echo "⚠️  MongoDB is not running. Attempting to start..."
    sudo systemctl start mongod
    sleep 2
fi

# Check if MongoDB started successfully
if pgrep -x "mongod" > /dev/null
then
    echo "✅ MongoDB is running"
else
    echo "❌ Failed to start MongoDB. Please start it manually."
    exit 1
fi

# Start backend server
echo "📦 Starting backend server..."
cd backend
npm install > /dev/null 2>&1 &
BACKEND_PID=$!

# Wait for npm install to complete
wait $BACKEND_PID

# Start backend in background
npm run dev &
BACKEND_SERVER_PID=$!
cd ..

# Give backend time to start
sleep 3

# Start frontend
echo "🎨 Starting frontend application..."
cd frontend
npm install > /dev/null 2>&1 &
FRONTEND_PID=$!

# Wait for npm install to complete
wait $FRONTEND_PID

# Start frontend
npm start &
FRONTEND_SERVER_PID=$!
cd ..

echo ""
echo "✅ Application started successfully!"
echo "=============================================="
echo "📱 Frontend: http://localhost:3000"
echo "🔧 Backend API: http://localhost:5000"
echo "📊 MongoDB: mongodb://localhost:27017"
echo "=============================================="
echo ""
echo "Press Ctrl+C to stop all servers"

# Wait for user interrupt
trap "echo ''; echo '🛑 Stopping servers...'; kill $BACKEND_SERVER_PID $FRONTEND_SERVER_PID; exit" INT
wait
