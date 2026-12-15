# AGENTS.md — Yapper Realtime Chat Workspace Guide

Workspace instructions for AI coding assistants working on **Yapper Realtime Chat App**.

## 1. Architecture & Locations

- **Frontend (`frontend/src/`):** React 19, TypeScript, Vite, Tailwind CSS v4, Radix UI, Zustand, React Hook Form + Zod, Axios, Socket.IO Client.
  - `pages/` — `SignInPage.tsx`, `SignUpPage.tsx`, `ChatAppPage.tsx`
  - `stores/` — `useAuthStore`, `useChatStore`, `useFriendStore`, `useSocketStore`, `useThemeStore`, `useUserStore`
  - `services/` — `authService`, `chatService`, `friendService`, `userService`
  - `components/` — `chat/`, `friendRequest/`, `profile/`, `sidebar/`, `ui/`, `auth/`
  - `index.css` & `public/logo.svg` — Minimalist theme tokens (Light mode: Orange primary; Dark mode: Dark Blue palette) and Yapper brand logo
- **Backend (`backend/src/`):** Node.js (ES Modules), Express 5, MongoDB (Mongoose), Socket.IO, JWT, `bcrypt`, Multer + Cloudinary, Swagger UI.
  - `models/` — `User.js`, `Session.js`, `Friend.js`, `FriendRequest.js`, `Conversation.js`, `Message.js`
  - `routes/` — `authRoute.js`, `userRoute.js`, `friendRoute.js`, `messageRoute.js`, `conversationRoute.js`
  - `socket/index.js` — Socket.IO server & real-time events

## 2. Domain Routing Matrix

| Module | Focus | When to use |
| :--- | :--- | :--- |
| **Auth & Session** | JWT login/register, HTTP-only cookies, `protectedRoute` | Editing `authRoute.js`, `authMiddleware.js`, `useAuthStore.ts` |
| **Realtime Chat** | 1-on-1 & group messaging, Socket.IO events, infinite scroll | Editing `socket/index.js`, `messageRoute.js`, `conversationRoute.js`, `useChatStore.ts`, `useSocketStore.ts` |
| **Friends** | Friend requests & friend list management | Editing `friendRoute.js`, `Friend.js`, `FriendRequest.js`, `useFriendStore.ts` |
| **Media & Profile** | Avatar/image uploads via Multer & Cloudinary (`yapper_chat/avatars`) | Editing `uploadMiddleware.js`, `userRoute.js`, `profile/` |
| **UI & Theming** | Minimalist Light (Orange) / Dark (Dark Blue) theme, sidebar toggle | Editing `index.css`, `tailwind.config.ts`, `useThemeStore.ts`, `app-sidebar.tsx` |

## 3. Common Commands

```bash
# Backend (port 5001)
cd backend && npm run dev

# Frontend (port 5173)
cd frontend && npm run dev
```

## 4. Code & Quality Guidelines

1. **Frontend TypeScript:** Keep types explicit in `frontend/src/types/`; validate forms with **React Hook Form + Zod**.
2. **State Management:** Use existing **Zustand** stores (`stores/`) rather than introducing Redux or prop drilling.
3. **Theming & UI:** Use semantic CSS variables from `frontend/src/index.css` rather than hardcoding palette colors so Light (Orange) and Dark (Dark Blue) modes stay consistent.
4. **API & Docs:** Protect private backend routes with `protectedRoute` and keep `backend/src/swagger.json` updated when adding/changing endpoints.
5. **Security:** Never commit `.env` files or hardcode `ACCESS_TOKEN_SECRET`, `MONGODB_CONNECTIONSTRING`, or Cloudinary keys.
