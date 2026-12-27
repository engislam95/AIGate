# AIGate Backend

The AIGate backend provides authentication, provider configuration, credential management, model discovery, and unified AI chat completion endpoints.

## Technology Stack

- Python
- FastAPI
- PostgreSQL
- SQLAlchemy 2.x
- Alembic
- Pydantic Settings
- HTTPX
- Fernet encryption

## Setup

### 1. Create a virtual environment

```bash
python -m venv .venv
```

Activate it:

```bash
# Windows
.venv\Scripts\activate

# Linux / macOS
source .venv/bin/activate
```

### 2. Install dependencies

```bash
pip install -r requirements.txt
```

### 3. Configure environment variables

Copy `.env.example` to `.env` and provide your own values.

Required variables:

| Variable | Description |
|---|---|
| `SECRET_KEY` | Secret used for authentication |
| `ENCRYPTION_KEY` | Fernet key used to encrypt provider credentials |
| `DATABASE_URL` | PostgreSQL connection string |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | Access token lifetime in minutes (default: 30) |

Never commit your actual `.env` file or share your secret keys.

### 4. Configure the database

Create a PostgreSQL database and configure its connection string in `.env`.

Apply database migrations:

```bash
alembic upgrade head
```

### 5. Start the development server

```bash
uvicorn app.main:app --reload
```

The API will be available at:

- API: `http://localhost:8000`
- Swagger documentation: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## API Capabilities

- User registration and authentication
- Provider catalog management
- Per-user provider configuration
- Encrypted provider API key storage
- Provider model discovery
- Unified chat completion endpoint

## Database Migrations

Create a migration after modifying database models:

```bash
alembic revision --autogenerate -m "describe your change"
```

Apply migrations:

```bash
alembic upgrade head
```

## Supported Integrations

- OpenAI API
- Groq API
- Ollama local API