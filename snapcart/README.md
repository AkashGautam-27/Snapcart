# 🛒 SnapCart Web Client & API

The full-stack web client and API backend of **SnapCart**, built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, **Redux Toolkit**, and **MongoDB / Mongoose**.

> For comprehensive documentation, system architecture diagrams, and full microservice setup instructions, please refer to the main repository [README](../README.md).

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy and configure your `.env` file in this directory:
- `MONGODB_URL`: MongoDB Atlas URI (with `2dsphere` index enabled)
- `AUTH_SECRET`: NextAuth secret key
- `NEXT_BASE_URL`: Base URL (e.g. `http://localhost:3000`)
- `GOOGLE_CLIENT_ID` & `GOOGLE_CLIENT_SECRET`: OAuth credentials
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`: Media asset storage
- `NEXT_PUBLIC_SOCKET_SERVER`: URL of the companion socket server (e.g. `http://localhost:4000`)
- `SMTP_USER` & `SMTP_PASS`: Gmail SMTP app credentials for delivery OTP emails

### 3. Start the Development Server
```bash
npm run dev
```

The application will be accessible at [http://localhost:3000](http://localhost:3000).

---

## 📜 Available Scripts

- `npm run dev` — Starts Next.js in development mode with Turbopack / Fast Refresh.
- `npm run build` — Compiles and optimizes the application for production.
- `npm run start` — Runs the compiled Next.js production build.
- `npm run lint` — Runs ESLint to check for code quality and style compliance.
