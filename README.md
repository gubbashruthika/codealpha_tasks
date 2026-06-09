# CodeAlpha Tasks

Collection of example CodeAlpha projects (frontend + backend starters).

Included projects
- CodeAlpha_Communication — real-time communication app (backend + Vite React frontend).
- CodeAlpha_EcommerceStore — simple ecommerce backend + static frontend demo.
- CodeAlpha_ProjectManagementTool — project and task management app (backend + Vite React frontend).
- CodeAlpha_SocialMediaPlatform — social media demo (backend + Vite React frontend).

Prerequisites
- Node.js 16+ and npm (or yarn).

Quick start (per project)
1. Open a terminal and change into the project folder, for example:

```powershell
cd CodeAlpha_Communication/backend
```

2. Install dependencies and run the backend:

```bash
npm install
node server.js
# or if a start script exists: npm start
```

3. For frontend apps (when present):

```bash
cd ../frontend
npm install
npm run dev
# or: npm start / npm run serve depending on the project
```

Notes
- Each subproject contains its own README with more details — check their folders.
- I removed nested `.git` folders so this root repo contains all projects as folders. If you prefer each project to be a separate repository or submodule, I can split them.

License
- MIT
