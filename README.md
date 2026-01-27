# 📚 Homework Tracker SPA

A simple Single Page Application to track your homework assignments.

<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/b1f402aa-b12c-4474-a92f-7984e9638d5d" />


## Features

- ✅ Add homework tasks
- ✅ Mark tasks as completed
- ✅ Delete tasks
- ✅ View task statistics
- ✅ Data persists in JSON file
- ✅ No page refresh needed (SPA)

## Tech Stack

- **Frontend**: HTML, CSS, Vanilla JavaScript
- **Backend**: Node.js with Express.js
- **Storage**: JSON file

## Project Structure

```
homework-tracker/
├── backend/
│   ├── server.js          # Express server & API
│   ├── tasks.json         # Storage file
│   └── package.json       # Dependencies
├── frontend/
│   ├── index.html         # Main page
│   ├── style.css          # Styles
│   └── app.js             # Frontend logic
└── README.md
```

## Setup Instructions

### 1. Install Node.js
Make sure you have Node.js installed (version 14 or higher).
Download from: https://nodejs.org/

### 2. Setup Backend

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Start the server
npm start
```

You should see:
```
🚀 Server running on http://localhost:3000
📝 Tasks stored in: /path/to/tasks.json
```

### 3. Setup Frontend

```bash
# Navigate to frontend folder (in a new terminal)
cd frontend

# Open index.html in your browser
# Option 1: Double-click index.html
# Option 2: Use a simple HTTP server

# If you have Python installed:
python -m http.server 8000

# If you have Node.js http-server:
npx http-server -p 8000
```

Open your browser to:
- Frontend: `http://localhost:8000` (or just open index.html)
- Backend API: `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tasks` | Get all tasks |
| POST | `/tasks` | Add a new task |
| PUT | `/tasks/:id` | Toggle task completion |
| DELETE | `/tasks/:id` | Delete a task |

### Example API Usage

**Get all tasks:**
```bash
curl http://localhost:3000/tasks
```

**Add a task:**
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"task":"Complete math homework"}'
```

## Usage

1. Type your homework task in the input box
2. Click "Add Task" or press Enter
3. Check the checkbox to mark as completed
4. Click "Delete" to remove a task
5. View your progress in the stats section

## Troubleshooting

**Frontend can't connect to backend?**
- Make sure backend is running on port 3000
- Check that API_URL in `app.js` is `http://localhost:3000`

**Tasks not saving?**
- Check file permissions for `tasks.json`
- Make sure backend has write access to the directory

**Port already in use?**
- Change PORT in `server.js` to another number (e.g., 3001)
- Update API_URL in `app.js` to match

## Future Enhancements

- 🔒 Add user authentication
- 📅 Add due dates for tasks
- 🏷️ Add task categories/subjects
- 🔍 Add search/filter functionality
- 🌙 Add dark mode
- 💾 Add SQLite database option

## License

MIT License - Feel free to use this for your projects!
