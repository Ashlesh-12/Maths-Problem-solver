@echo off
echo Starting backend server...
start cmd /k "cd backend && npm start"

echo Starting frontend server...
start cmd /k "cd frontend && npm run dev"

echo Both servers are starting! Wait a few seconds for the frontend to open on localhost:5173.
