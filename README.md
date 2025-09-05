# Frontend README

# Todo App Frontend

A modern, responsive React-based Todo application with a beautiful UI and interactive features.

## 🌐 Live Demo

**Frontend:** [https://todos-eight-eta.vercel.app/](https://todos-eight-eta.vercel.app/)

**Backend API:** [https://todos-backend-eta.vercel.app/](https://todos-backend-eta.vercel.app/)

## 🚀 Features

- **Modern UI/UX:** Clean, responsive design with animations
- **Task Management:** Create, read, update, and delete todos
- **Priority System:** 5-level priority system with visual indicators
- **Due Dates:** Set and track due dates for tasks
- **Search & Filter:** Search tasks and filter by status (all/active/completed)
- **Statistics Dashboard:** View task statistics and progress
- **Responsive Design:** Works perfectly on desktop, tablet, and mobile

## 🛠️ Tech Stack

- **React** - Frontend framework
- **Axios** - HTTP client for API calls
- **Lucide React** - Beautiful icons
- **CSS3** - Custom styling with animations
- **Vercel** - Deployment platform

## 📦 Installation

1. Clone the repository:
```
git clone <your-repo-url>
cd frontend
```
2. Install dependencies:
```
npm install
```
3. Create environment file:


```
echo "REACT_APP_API_URL=https://todos-backend-eta.vercel.app" > .env
```

4. Start development server:


```
npm start
```

The app will open at http://localhost:3000

## 🔧 Configuration
Environment Variables
Create a .env file in the root directory:

text
```
REACT_APP_API_URL=https://todos-backend-eta.vercel.app
```
For local development, create .env.local:

text
```
REACT_APP_API_URL=http://localhost:8000
```
📁 Project Structure  
text  
frontend/  
├── public/  
│   └── index.html  
├── src/  
│   ├── App.js          # Main application component  
│   ├── App.css         # Application styles  
│   └── index.js        # Application entry point  
├── package.json        # Dependencies and scripts  
├── vercel.json         # Vercel deployment configuration  
└── README.md           # This file  
🚀 Deployment  
Deploy to Vercel  

## Install Vercel CLI:  

```
npm install -g vercel
```
## Login to Vercel:

```
vercel login
```

## Deploy:

```
vercel --prod
```
## Environment Variables in Vercel
Set these environment variables in your Vercel dashboard:

```
REACT_APP_API_URL: https://todos-backend-eta.vercel.app
```

## 📱 Usage
Add a Task: Type in the input field, select priority and due date, then click "Add"

Complete Task: Click the checkbox next to any task

Edit Task: Click the edit icon to modify task details

Delete Task: Click the delete icon to remove a task

Filter Tasks: Use the filter buttons to view all, active, or completed tasks

Search: Use the search box to find specific tasks

## 🎨 Features Overview
Priority System: Tasks are color-coded based on priority (1-5)

Due Dates: Visual calendar indicators for task deadlines

Statistics: Real-time dashboard showing task metrics

Responsive: Optimized for all screen sizes

Animations: Smooth transitions and hover effects

## 🔗 API Integration
This frontend integrates with the Todo Backend API:

Base URL: https://todos-backend-eta.vercel.app

Endpoints: /todos, /todos/{id}, /stats, /search

## 📄 License
This project is open source and available under the MIT License.