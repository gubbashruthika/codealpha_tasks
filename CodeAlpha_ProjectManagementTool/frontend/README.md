# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Run & Test (local development)

Backend (Express + Socket.io):

1. Copy environment variables (create a `.env` in `backend/`):

```
MONGO_URI=mongodb://localhost:27017/projectmgmt
PORT=5002
JWT_SECRET=your_jwt_secret
FRONTEND_URL=http://localhost:5173
```

2. Install and start backend:

```bash
cd backend
npm install
npm run start
# or for development with nodemon: npm run dev
```

Frontend (Vite + React):

1. Install and start frontend:

```bash
cd frontend
npm install
npm run dev
```

2. Open the app at the URL shown by Vite (typically `http://localhost:5173`).

Manual test for real-time notifications:

- Open two browser windows and log in as two different users (or use two browser profiles).
- In one window, open the project board for a project and note its URL (e.g. `/project/<projectId>`).
- In the other window, assign a task to the first user, add them to a project, or comment on a task they are assigned to.
- The first window should receive a real-time notification (badge update) and the notification panel will show the new item.
- Click the notification to navigate to the related project board.

If notifications don't appear:

- Verify backend is running and `FRONTEND_URL` matches the frontend origin.
- Check backend logs for Socket.io connection messages.
- Ensure the frontend and backend ports are reachable and CORS is configured.
