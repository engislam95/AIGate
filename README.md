# AIGate

**A Local-First AI Gateway & Usage Management Platform**

AIGate provides a unified gateway for connecting to and managing multiple AI providers through a single API.

Instead of integrating each AI provider separately into your applications, AIGate gives you one centralized interface to configure providers, manage credentials, retrieve available models, and send chat requests.

## Features

- **Multiple AI Providers** — Connect to providers such as OpenAI, Groq, and Ollama.
- **Centralized API** — Interact with different AI providers through a unified API.
- **Credential Management** — Configure provider API keys per user, with encrypted storage.
- **Model Discovery** — Retrieve available models from supported providers.
- **Provider Management** — Connect and disconnect provider configurations.
- **Authentication** — User registration, login, and protected endpoints.
- **Local-First Architecture** — Run AIGate on your own machine and maintain control over your provider configurations.

## Architecture

AIGate consists of two main applications:

| Application | Responsibility |
|---|---|
| Backend | Authentication, provider management, credential handling, and AI integrations |
| Frontend | Dashboard, provider configuration, model selection, and chat interface |

## Tech Stack

**Backend**
- Python
- FastAPI
- PostgreSQL
- SQLAlchemy
- Alembic
- Pydantic
- HTTPX

**Frontend**
- React
- TypeScript
- Vite
- Tailwind CSS
- Redux Toolkit
- Axios

## Project Structure

```text
aigate/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── db/
│   │   ├── models/
│   │   ├── schemas/
│   │   └── services/
│   └── migrations/
└── frontend/
    ├── public/
    └── src/
```

## Getting Started

### Prerequisites

- Python 3.14+
- Node.js and npm
- PostgreSQL
- Ollama (optional, for local AI inference)

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/AIGate.git
cd AIGate
```

### 2. Backend Setup

```bash
cd backend

python -m venv .venv
```

Activate the virtual environment:

```bash
# Windows
.venv\Scripts\activate

# Linux / macOS
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure your environment variables and PostgreSQL connection, then apply database migrations:

```bash
alembic upgrade head
```

Start the backend:

```bash
uvicorn app.main:app --reload
```

API documentation:

`http://localhost:8000/docs`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Configure the frontend API base URL in your environment:

```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

## Supported Providers

| Provider | Integration |
|---|---|
| OpenAI | OpenAI API |
| Groq | OpenAI-compatible API |
| Ollama | Local Ollama API |

Provider support and available capabilities may vary.

## Security & Privacy

AIGate is designed with a local-first approach. Provider credentials are encrypted before being stored in the local database.

When using cloud providers, prompts and requests are still sent to the selected provider for inference. When using Ollama locally, inference can run on your own machine.

## Roadmap

- [x] User authentication
- [x] Provider catalog
- [x] Per-user provider configuration
- [x] Encrypted API key storage
- [x] Model discovery
- [x] Unified chat completion endpoint
- [x] Frontend dashboard and chat interface
- [ ] Usage tracking and analytics
- [ ] Additional provider integrations
- [ ] Docker support

## License

License information will be added in a future release.