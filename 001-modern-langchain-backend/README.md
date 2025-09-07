# Modern LangChain + PDF Loading App Backend (2025)

A modern FastAPI backend with LangChain integration for PDF loading, processing, and AI-powered Q&A using 2025 technologies.

## Technology Stack (2025)

- **Python**: 3.13.3
- **FastAPI**: 0.115.6
- **LangChain**: 0.3.11 (latest stable)
- **LangChain-OpenAI**: 0.2.14 (modern OpenAI integration)
- **OpenAI**: 1.61.0
- **SQLAlchemy**: 2.0.36
- **Pydantic**: 2.10.4
- **FAISS**: 1.9.0 (vector similarity search)
- **PyPDF**: 5.1.0 (PDF processing)
- **Poetry**: 2.1.4 (dependency management)

## Setup Instructions

### Prerequisites
- Python 3.13.3+
- Poetry 2.1.4+

### Installation

1. Install Poetry if not already installed:
```bash
curl -sSL https://install.python-poetry.org | python3 -
```

2. Install dependencies:
```bash
poetry install
```

3. Set up environment variables:
Create a `.env` file in the root directory:
```bash
OPENAI_API_KEY=your_openai_api_key_here
DATABASE_URL=postgresql://user:password@localhost/pdfapp
```

4. Start the development server:
```bash
poetry run uvicorn main:app --reload
```

The API will be available at `http://localhost:8000`

## Key Features

- **PDF Upload & Storage**: Upload PDF files with metadata management
- **LangChain PDF Processing**: Extract text and create vector embeddings
- **AI-Powered Q&A**: Ask questions about PDF content using OpenAI models
- **FAISS Vector Search**: Fast similarity search for relevant PDF chunks
- **Modern FastAPI**: Latest FastAPI 0.115.6 with enhanced performance
- **SQLAlchemy ORM**: Database operations with modern async patterns
- **Clean API**: RESTful endpoints for PDF management and Q&A

## API Endpoints

### PDF Management
- `POST /pdfs/upload` - Upload PDF file
- `GET /pdfs` - Get all PDFs (with optional filtering)
- `GET /pdfs/{id}` - Get specific PDF
- `PUT /pdfs/{id}` - Update PDF metadata
- `DELETE /pdfs/{id}` - Delete PDF

### LangChain AI Features
- `POST /pdfs/qa-pdf/{id}` - Ask questions about specific PDF
- `POST /pdfs/summarize-text` - Summarize text using LangChain

## Key Differences from Original Version

- **Modern LangChain**: Updated from deprecated imports to stable 0.3.11 APIs
- **Poetry instead of pip**: Clean dependency management replacing 198-line requirements.txt
- **Python 3.13.3**: Latest Python with performance improvements
- **FastAPI 0.115.6**: Updated from 0.104.1 with new features and bug fixes
- **Async support**: Modern async/await patterns for better performance
- **Stable APIs**: All LangChain functionality uses stable, non-deprecated APIs

## Modern LangChain Integration

```python
# Old way (deprecated)
from langchain import OpenAI
from langchain.embeddings.openai import OpenAIEmbeddings

# New way (2025)
from langchain_openai import ChatOpenAI, OpenAIEmbeddings
from langchain_community.document_loaders import PyPDFLoader
from langchain_community.vectorstores import FAISS
```

## Available Scripts

- `poetry run uvicorn main:app --reload` - Start development server
- `poetry run pytest` - Run tests
- `poetry run black .` - Format code
- `poetry run mypy .` - Type checking

## API Documentation

Once running, visit:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`