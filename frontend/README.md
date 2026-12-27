# AIGate Frontend

The AIGate frontend is a web application for managing AI providers, discovering available models, and interacting with AI models through a unified chat interface.

## Technology Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Redux Toolkit
- Axios
- React Router
- Lucide React

## Features

- User registration and login
- Dashboard overview
- AI provider catalog
- Connect and disconnect provider configurations
- Browse available models
- Select a provider and model
- Chat with AI models through AIGate

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the frontend directory:

```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

### 3. Start the development server

```bash
npm run dev
```

The application will be available at the local URL printed by Vite, usually `http://localhost:5173`.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the production application |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build |

## Project Structure

```text
src/
├── app/
│   ├── api/
│   ├── hooks/
│   ├── router/
│   └── store/
│       └── features/
├── assets/
├── components/
├── layouts/
└── pages/
```

## Backend Integration

The frontend communicates with the AIGate FastAPI backend through its REST API.

Make sure the backend is running before using the application.