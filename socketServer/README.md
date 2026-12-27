# ⚡ SnapCart Socket Server Microservice

Dedicated real-time communication microservice for **SnapCart**, built with **Node.js**, **Express 5**, and **Socket.IO**.

> For comprehensive documentation, system architecture diagrams, and full microservice setup instructions, please refer to the main repository [README](../README.md).

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in this directory:
```env
PORT=4000
NEXT_BASE_URL="http://localhost:3000"
```

### 3. Start the Server
```bash
npm run dev
```

The WebSocket server will listen on `http://localhost:4000`.

---

## 📡 Event Protocol

- `identity` — Maps `userId` with current `socket.id` via Next.js API.
- `update-location` — Receives courier GPS coordinates and broadcasts `update-deliveryBoy-location` to clients.
- `join-room` — Connects a customer and courier to an order-specific room for chatting.
- `send-message` — Persists and relays in-app order messages.
- `POST /notify` — Webhook endpoint called by Next.js API to broadcast order state updates and delivery assignments.
