# Mini AI Workflow Builder

A full-stack AI workflow builder featuring a Node.js graph executor and a ReactFlow design canvas.

## Features
- **Deterministic Backend**: Core execution logic is decoupled from the UI.
- **Visual Designer**: Custom ReactFlow nodes for Inputs, Conditions, and Integrations.
- **Conditional Branching**: True/False path routing based on keyword matching.
- **Mock AI Service**: Consistent results for testing without external API dependencies.
- **Fault-Tolerant Webhooks**: External integrations are handled gracefully.

## Tech Stack
- **Frontend**: React, ReactFlow, Vite, Axios
- **Backend**: Node.js, Express, Axios

## Getting Started

### 1. Install Dependencies
In the root directory:
```bash
npm install
cd frontend && npm install
```

### 2. Run the Application
You can start both servers from the root directory:

**Terminal 1 (Backend):**
```bash
npm start
```

**Terminal 2 (Frontend):**
```bash
npm run dev
```

The UI will be available at [http://localhost:5173](http://localhost:5173).

## Testing the Flow
- **Keyword Match**: Enter "I need the price" with keyword "price" to see the full True path (AI + Webhook).
- **False Path**: Enter "Hello" with keyword "price" to see the AI response only.