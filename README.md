# AIGate




### Local-First AI Gateway & Provider Management Platform

**One gateway. Multiple AI providers. Your credentials under your control.**

AIGate is a self-hosted AI gateway that provides a unified interface for connecting to and interacting with multiple AI providers.

It simplifies AI integration by allowing applications to communicate through a single API instead of implementing separate integrations for every provider.

Configure your providers, manage credentials, discover available models, and interact with AI models from one centralized platform.

---


## Screenshots

### Dashboard
![Dashboard](docs/screenshots/Dashboard.png)

### Providers
![Providers](docs/screenshots/Provider.png)

### Chat
![Chat](docs/screenshots/Chat.png)

### Login
![Login](docs/screenshots/Login.png)


## Key Features

- **Multi-Provider Integration** — Connect to OpenAI, Groq, Ollama, and other supported providers.
- **Unified API** — Access different AI providers through a centralized API interface.
- **Credential Management** — Configure provider credentials independently for each user.
- **Encrypted Credential Storage** — Encrypt provider API keys before storing them in the database.
- **Model Discovery** — Retrieve available models from supported providers.
- **Provider Management** — Configure, manage, and disconnect provider integrations.
- **Authentication & Authorization** — User registration, login, and protected API endpoints.
- **Local-First Deployment** — Run AIGate on your own infrastructure and maintain control over your provider configurations.

## Architecture

AIGate is built around two main components:

| Component | Responsibility |
|---|---|
| **Backend** | REST API, authentication, provider management, credential encryption, model discovery, and AI integrations. |
| **Frontend** | Dashboard, provider configuration, model selection, and AI chat interface. |

### Technology Stack

**Backend**
- Python
- FastAPI
- PostgreSQL
- SQLAlchemy 2.x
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
- React Router

## Project Structure

```text
AIGate/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── db/
│   │   ├── models/
│   │   ├── schemas/
│   │   └── services/
│   ├── migrations/
│   ├── alembic.ini
│   ├── requirements.txt
│   └── README.md
│
├── frontend/
│   ├── public/
│   ├── src/
│   └── README.md
│
└── README.md
```

## Getting Started

### Prerequisites

- Python 3.14+
- Node.js and npm
- PostgreSQL
- Ollama (optional, for local AI inference)

### 1. Clone the Repository

```bash
git clone https://github.com/engislam95/AIGate.git
cd AIGate
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create and activate a virtual environment:

```bash
python -m venv .venv

# Windows CMD
.venv\Scripts\activate

# Windows PowerShell
.venv\Scripts\Activate.ps1

# Git Bash (Windows)
source .venv/Scripts/activate

# Linux / macOS
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure your environment:

```bash
# Windows
copy .env.example .env

# Linux / macOS
cp .env.example .env
```

Update `.env` with your configuration:

```env
SECRET_KEY=your_secret_key
ENCRYPTION_KEY=your_fernet_key
ACCESS_TOKEN_EXPIRE_MINUTES=30
DATABASE_URL=postgresql://postgres:password@localhost:5432/aigate
```

Create the PostgreSQL database and apply migrations:

```bash
alembic upgrade head
```

Start the development server:

```bash
uvicorn app.main:app --reload
```

The backend will be available at:

- **API:** http://localhost:8000
- **Swagger UI:** http://localhost:8000/docs
- **ReDoc:** http://localhost:8000/redoc

### 3. Frontend Setup

Open a separate terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

Start the development server:

```bash
npm run dev
```

The frontend will be available at the local URL provided by Vite, usually:

http://localhost:5173

## Supported Providers

| Provider | Integration |
|---|---|
| OpenAI | OpenAI API |
| Groq | OpenAI-compatible API |
| Ollama | Local Ollama API |

Provider capabilities and model availability depend on the provider's API and configuration.

## Security & Privacy

AIGate follows a local-first approach to credential management.

- Provider API keys are encrypted before being stored in the database.
- Provider configurations are associated with individual users.
- Authentication protects user-specific API operations.
- AIGate can run locally on infrastructure controlled by the user.

**Important:** Local deployment does not mean every AI request stays local. When using cloud providers, prompts and responses are exchanged with the selected provider. With Ollama, inference can run locally on your machine.

## Roadmap

The following items represent the current development direction:

- [x] User authentication and protected endpoints
- [x] Provider catalog management
- [x] Per-user provider configuration
- [x] Encrypted API credential storage
- [x] Provider model discovery
- [x] Unified chat completion endpoint
- [x] Frontend dashboard
- [x] Provider management interface
- [x] AI chat interface
- [ ] Usage tracking and analytics
- [ ] Additional provider integrations
- [ ] Docker support
- [ ] Improved request monitoring and observability

## Documentation

AIGate includes dedicated documentation for each application:

- [Backend Documentation](backend/README.md) — Backend installation, environment configuration, database migrations, and API capabilities.
- [Frontend Documentation](frontend/README.md) — Frontend setup, technology stack, available scripts, and project structure.

## License

No license has been assigned yet. All rights are reserved by the repository owner unless a license is added.