# Yapper — Realtime Chat Application

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express_5-339933?logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Socket.IO-4.8-010101?logo=socket.io&logoColor=white)

A full-stack real-time messaging web application supporting 1-on-1 chats, group conversations, friend requests, and media sharing — built with a clean, minimalist UI.

## ✨ Key Features

- **Realtime Messaging:** Instant 1-on-1 and group chat powered by Socket.IO.
- **Minimalist Dual-Theme UI:** Light mode with vibrant **Orange** accents and Dark mode with a **Dark Blue** palette, switchable directly from the sidebar.
- **Authentication & Security:** Register/login with JWT, `bcrypt` password hashing, and HTTP-only cookies.
- **Friend System:** Send, accept, and manage friend requests.
- **Media & Emoji Support:** Upload avatars/images via Multer & Cloudinary; send emojis with Emoji Mart.
- **Smooth Chat UX:** Infinite scroll pagination for message history, responsive sidebar, and form validation with React Hook Form + Zod.
- **API Documentation:** Interactive REST API docs available at `/api-docs` via Swagger UI.

## 🛠️ Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Radix UI, Zustand, React Router v7, Axios, Socket.IO Client.
- **Backend:** Node.js, Express 5, MongoDB (Mongoose), Socket.IO, JWT, `bcrypt`, Multer, Cloudinary, Swagger UI.

## 📂 Project Structure

```text
├── backend/
│   └── src/
│       ├── controllers/    # Request handlers (auth, user, friend, message, conversation)
│       ├── middlewares/    # JWT auth, friend, upload, and socket middlewares
│       ├── models/         # Mongoose schemas (User, Session, Friend, FriendRequest, Conversation, Message)
│       ├── routes/         # Express API routes
│       ├── socket/         # Socket.IO server setup & events
│       ├── swagger.json    # OpenAPI / Swagger documentation
│       └── server.js       # App entry point
├── frontend/
│   ├── public/             # Static assets & Yapper SVG logo
│   └── src/
│       ├── components/     # UI components (chat, friendRequest, profile, sidebar, ui...)
│       ├── pages/          # SignInPage, SignUpPage, ChatAppPage
│       ├── services/       # Axios API calls
│       ├── stores/         # Zustand stores (auth, chat, friend, socket, theme, user)
│       └── types/          # TypeScript interfaces
└── AGENTS.md               # Workspace guide for AI coding assistants
```

## 🚀 Getting Started

### 1. Run Backend
```bash
cd backend
npm install
```

Create `backend/.env`:
```env
PORT=5001
CLIENT_URL=http://localhost:5173
MONGODB_CONNECTIONSTRING=your_mongodb_connection_string
ACCESS_TOKEN_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Start the backend server:
```bash
npm run dev
```

### 2. Run Frontend
```bash
cd frontend
npm install --legacy-peer-deps
```

Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:5001/api
VITE_SOCKET_URL=http://localhost:5001
```

Start the frontend dev server:
```bash
npm run dev
```

Open `http://localhost:5173` in your browser, or `http://localhost:5001/api-docs` for Swagger API docs.
