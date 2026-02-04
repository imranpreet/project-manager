#!/bin/bash

# Kill existing processes
echo "Stopping any existing servers..."
pkill -f "node server.js" 2>/dev/null
pkill -f "react-scripts" 2>/dev/null
lsof -ti:5000 | xargs kill -9 2>/dev/null
lsof -ti:3000 | xargs kill -9 2>/dev/null
sleep 2

# Check if MongoDB is running
if ! sudo docker ps | grep -q mongodb-projectai; then
    echo "Starting MongoDB..."
    sudo docker start mongodb-projectai || sudo docker run -d -p 27017:27017 --name mongodb-projectai mongo:7.0
    sleep 3
fi

echo "MongoDB is running"
echo ""
echo "=================================="
echo "Starting Backend on port 5000..."
echo "=================================="
cd backend && npm start &
BACKEND_PID=$!
sleep 3

echo ""
echo "=================================="
echo "Starting Frontend on port 3000..."
echo "=================================="
cd ../frontend && BROWSER=none npm run dev &
FRONTEND_PID=$!

echo ""
echo "=================================="
echo "Servers are starting..."
echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo "=================================="
echo ""
echo "Backend API: http://localhost:5000"
echo "Frontend App: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop all servers"
echo ""

# Wait for user interrupt
wait
