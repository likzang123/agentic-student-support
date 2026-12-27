# Agentic AI-Powered Multi-Agent System for Student Learning and Enquiry Management

## 1. Project Overview

The Agentic AI-Powered Multi-Agent System for Student Learning
and Enquiry Management is a web-based artificial intelligence
platform designed to provide academic learning assistance,
university-related enquiry support and personalised student
interactions.

The system integrates specialised AI agents coordinated by
an Orchestrator Agent to support intelligent intent
classification, task delegation and multi-agent execution.

Retrieval-Augmented Generation (RAG), semantic knowledge
retrieval, local Large Language Model (LLM) inference and
persistent memory mechanisms form the foundation of the
proposed system.

This project was developed as part of Capstone Project 2 (CP2)
at Sunway University.

## 2. Problem Statement

Conventional educational chatbots and standalone LLM-based
applications may exhibit limitations in:

- Domain-specific knowledge grounding.
- Response accuracy and factual consistency.
- Intelligent task delegation.
- Multi-intent request processing.
- Conversational continuity.
- Persistent user personalisation.

This project investigates the integration of specialised AI
agents, knowledge retrieval and persistent memory within a
unified student assistance platform.

## 3. Research Objectives

1. To develop an agentic AI-powered multi-agent architecture
   comprising an Orchestrator Agent, Tutor Agent, Enquiry Agent
   and Memory Agent to support intelligent intent classification,
   task delegation and coordinated execution of single-intent
   and multi-intent student requests.

2. To implement a contextually grounded and personalised
   student assistance platform by integrating Retrieval-Augmented
   Generation (RAG), semantic knowledge retrieval, local LLM
   inference and persistent memory to support academic learning
   and institution-specific enquiries.

3. To evaluate the effectiveness of the proposed multi-agent
   system through agent routing accuracy, response accuracy,
   retrieval relevance, memory task accuracy, end-to-end
   response time and user satisfaction, including comparative
   evaluation against a conventional single-agent chatbot.

## 4. System Features

### 4.1 Academic Learning Assistance

- Academic question answering.
- Concept explanations.
- Comparative explanations.
- Scenario-based learning assistance.
- Retrieval of relevant academic knowledge.
- Presentation of supporting source references.

### 4.2 University Enquiry Management

- Academic calendar enquiries.
- Semester commencement information.
- Examination schedules.
- Semester break information.
- Retrieval of institution-specific information.
- Insufficient-evidence handling.

### 4.3 Intelligent Agent Coordination

- User intent classification.
- Specialised agent selection.
- Single-intent request processing.
- Multi-intent task decomposition.
- Multi-agent response aggregation.
- Clarification of ambiguous requests.
- Out-of-scope request handling.

### 4.4 Persistent Memory and Personalisation

The memory architecture is designed to support:

- Conversation session management.
- Conversation history.
- User preference storage.
- Preference retrieval, updating and deletion.
- Personalised explanation levels.
- Preferred answer lengths.
- Preferred response formats.
- Preferred response languages.
- Context-aware student interactions.

Full integration of these capabilities depends on the
implementation status described in Section 16.

### 4.5 Interactive User Interface

- Responsive application layout.
- Interactive chat interface.
- Specialised agent identification badges.
- Markdown response rendering.
- Supporting source references.
- Loading and processing indicators.
- Backend connection monitoring.
- Error handling and retry mechanisms.
- Request cancellation controls.

## 5. System Architecture

```mermaid
flowchart TD
    U[Student] <--> F[React Frontend]
    F <--> API[FastAPI Backend]
    API <--> O[Orchestrator Agent]

    O <--> T[Tutor Agent]
    O <--> E[Enquiry Agent]
    O -. Planned integration .-> M[Memory Agent]

    T <--> R[Retrieval Module]
    E <--> R

    R <--> C[(ChromaDB Vector Database)]
    R <--> H[Hugging Face Embeddings]

    O <--> L[Local LLM - Ollama]
    T <--> L
    E <--> L

    M <--> S[(SQLite Database)]

    A[Academic Documents] --> I[Document Ingestion]
    B[Administrative Documents] --> I
    I --> H
    H --> C
```

The architecture separates the presentation, application,
agent coordination, knowledge retrieval and data persistence
responsibilities into modular components.

The dashed connection represents memory integration that
requires completion and end-to-end verification.

## 6. Specialised AI Agents

| Agent | Primary Responsibility |
|---|---|
| Orchestrator Agent | Intent classification, task decomposition and intelligent agent delegation |
| Tutor Agent | Academic learning assistance using relevant academic knowledge |
| Enquiry Agent | Institution-specific administrative enquiry assistance |
| Memory Agent | Conversation history and persistent user preference management |

### 6.1 Orchestrator Agent

The Orchestrator Agent acts as the central coordination
component responsible for analysing user requests and
determining the appropriate specialised agents.

Supported intent classifications include:

- `academic`
- `administrative`
- `memory_management`
- `multi_intent`
- `ambiguous`
- `general`
- `out_of_scope`

### 6.2 Tutor Agent

The Tutor Agent retrieves relevant academic knowledge
from the academic document collection and generates
contextually grounded learning assistance using the local LLM.

### 6.3 Enquiry Agent

The Enquiry Agent retrieves institution-specific information
from the administrative document collection and generates
responses based on available supporting evidence.

When sufficient evidence is unavailable, the agent provides
an appropriate fallback response.

### 6.4 Memory Agent

The Memory Agent provides the underlying functionality for
managing conversation sessions, conversation history and
supported user preferences through persistent SQLite storage.

## 7. Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React | Component-based user interface development |
| TypeScript | Static type checking |
| Vite | Frontend development and build tooling |
| Tailwind CSS | Responsive interface styling |
| React Router | Application navigation |
| Axios | Frontend-backend API communication |
| Lucide React | Interface icons |
| React Markdown | Markdown response rendering |
| Remark GFM | Extended Markdown support |
| ESLint | Static code quality analysis |

### Backend and Artificial Intelligence

| Technology | Purpose |
|---|---|
| Python | Backend and AI development |
| FastAPI | REST API development |
| Uvicorn | ASGI application server |
| Pydantic | Data validation and structured schemas |
| LangChain | LLM and retrieval integration |
| LangGraph | Agent workflow coordination framework |
| Ollama | Local LLM inference |
| Llama 3.2 (3B) | Language understanding and response generation |
| Hugging Face | Semantic embedding generation |
| all-MiniLM-L6-v2 | Sentence embedding model |
| PyMuPDF | PDF document text extraction |
| ChromaDB | Vector storage and semantic retrieval |
| SQLAlchemy | Database interaction |
| SQLite | Persistent data storage |
| unittest | Automated unit testing |

### Development Tools

| Technology | Purpose |
|---|---|
| Visual Studio Code | Source code development |
| Git | Version control |
| npm | Frontend dependency management |
| pip | Python dependency management |

## 8. Project Structure

The following structure highlights the principal project
directories and implementation components.

```text
agentic-student-support/
|
|-- backend/
|   |-- app/
|       |-- agents/
|       |   |-- orchestrator.py
|       |   |-- tutor_agent.py
|       |   |-- enquiry_agent.py
|       |   |-- memory_agent.py
|       |
|       |-- database/
|       |   |-- connection.py
|       |   |-- models.py
|       |   |-- repository.py
|       |
|       |-- rag/
|       |   |-- embeddings.py
|       |   |-- ingestion.py
|       |   |-- retriever.py
|       |
|       |-- routers/
|       |   |-- chat.py
|       |
|       |-- schemas/
|       |   |-- chat.py
|       |   |-- orchestrator.py
|       |
|       |-- security/
|       |   |-- tokens.py
|       |
|       |-- services/
|       |   |-- chat_service.py
|       |
|       |-- config.py
|       |-- main.py
|
|-- frontend/
|   |-- public/
|   |-- src/
|   |   |-- components/
|   |   |-- constants/
|   |   |-- hooks/
|   |   |-- pages/
|   |   |-- services/
|   |   |-- types/
|   |   |-- App.tsx
|   |   |-- index.css
|   |   |-- main.tsx
|   |
|   |-- package.json
|   |-- vite.config.ts
|
|-- scripts/
|-- tests/
|   |-- test_identity_tokens.py
|
|-- requirements.txt
|-- .gitignore
|-- README.md
```

Local databases, generated vector indexes, private documents,
environment files and virtual environments are excluded
from this overview.

## 9. Prerequisites

Before installing the application, ensure that the following
software is available:

- Python 3.13.5, used in the development environment.
- A Node.js version compatible with the installed Vite version.
- npm.
- Git.
- Ollama.
- Sufficient storage and memory for local model inference.

Check the installed software versions:

```powershell
python --version
node --version
npm --version
git --version
ollama --version
```

An internet connection may be required during initial
dependency installation and model downloading.

## 10. Installation and Configuration

The following instructions are intended for Windows PowerShell.

### 10.1 Obtain the Source Code

Clone the project repository using its authorised repository
URL, or extract the submitted source code archive.

Open the project root directory:

```powershell
cd agentic-student-support
```

### 10.2 Create the Python Virtual Environment

From the project root:

```powershell
python -m venv .venv
```

Activate the virtual environment:

```powershell
.\.venv\Scripts\Activate.ps1
```

### 10.3 Install Backend Dependencies

```powershell
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
```

Verify dependency compatibility:

```powershell
python -m pip check
```

### 10.4 Install the Local Language Model

Ensure that Ollama is installed and running.

Download the required model:

```powershell
ollama pull llama3.2:3b
```

Verify the model installation:

```powershell
ollama list
```

The installed model list should include:

```text
llama3.2:3b
```

### 10.5 Configure Backend Environment Variables

Create a `.env` file in the project root.

Example configuration:

```env
LLM_MODEL=llama3.2:3b
EMBEDDING_MODEL=sentence-transformers/all-MiniLM-L6-v2

DATABASE_URL=sqlite:///./student_support.db
CHROMA_PERSIST_DIRECTORY=./chroma_db

ACADEMIC_COLLECTION=academic_materials
ADMIN_COLLECTION=administrative_faqs

RETRIEVAL_TOP_K=3
MAX_AGENT_STEPS=5
MEMORY_HISTORY_LIMIT=10

ORCHESTRATOR_MAX_TASKS=3
ORCHESTRATOR_MAX_INPUT_LENGTH=5000

IDENTITY_TOKEN_BYTES=32
IDENTITY_TOKEN_EXPIRY_DAYS=30
```

The environment variables should correspond to the settings
defined in `backend/app/config.py`.

Do not commit private credentials or sensitive environment
configuration to version control.

### 10.6 Install Frontend Dependencies

Navigate to the frontend directory:

```powershell
cd frontend
```

Install the required packages:

```powershell
npm install
```

If a valid package-lock.json file is provided, `npm ci`
may be used for reproducible dependency installation.

### 10.7 Configure Frontend Environment Variables

Create `frontend/.env.local` containing:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

This variable specifies the backend API address used
by the frontend application.

## 11. Knowledge Base Preparation

The system uses separate knowledge collections for academic
learning assistance and administrative enquiries.

### 11.1 Knowledge Sources

The evaluation knowledge sources include:

- NET3204 distributed systems learning materials.
- Sunway University Academic Calendar 2025.
- Additional authorised academic and administrative documents,
  where available.

The academic calendar is a historical evaluation source.
It should not be treated as a current academic schedule.

### 11.2 Document Ingestion Workflow

The knowledge ingestion workflow consists of:

1. Collecting authorised source documents.
2. Extracting document text.
3. Dividing the extracted text into manageable chunks.
4. Generating semantic vector embeddings.
5. Associating source metadata with document chunks.
6. Storing the embeddings in ChromaDB.
7. Retrieving relevant chunks during user interactions.

### 11.3 Execute Document Ingestion

Place the authorised source documents in the directories
expected by the ingestion script.

From the project root, activate the virtual environment:

```powershell
.\.venv\Scripts\Activate.ps1
```

Execute the ingestion module:

```powershell
python -m scripts.ingest_documents
```

The document ingestion process should be completed before
evaluating knowledge-grounded responses.

Refer to the ingestion script for the exact document paths
and supported file formats.

Only distribute documents for which appropriate permission
has been obtained.

## 12. Running the Application

The application requires the Ollama service, FastAPI backend
and React frontend to be available.

### Terminal 1: Ollama

Ensure that Ollama is running.

If the service is not already running:

```powershell
ollama serve
```

Do not start a second Ollama server if an existing service
is already using the default port.

### Terminal 2: Backend

From the project root:

```powershell
.\.venv\Scripts\Activate.ps1
```

Start the FastAPI backend:

```powershell
python -m uvicorn backend.app.main:app --reload --port 8000
```

### Terminal 3: Frontend

From the project root:

```powershell
cd frontend
npm run dev
```

### Application URLs

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://127.0.0.1:8000 |
| API Documentation | http://127.0.0.1:8000/docs |
| Backend Health Check | http://127.0.0.1:8000/health |

Use the actual frontend URL displayed by Vite if its
default port is unavailable.

Open the frontend URL in a web browser to access the
student assistance platform.

## 13. API Documentation

The backend provides interactive API documentation through
FastAPI Swagger UI.

### Available API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend service information |
| GET | `/health` | Backend liveness status |
| POST | `/api/chat` | Process a student request |

Additional identity, session and preference endpoints should
be documented when their implementation is completed.

### Example Chat Request

```json
{
    "message": "What is a distributed system?"
}
```

### Example API Test Using PowerShell

```powershell
$body = @{
    message = "What is a distributed system?"
} | ConvertTo-Json

Invoke-RestMethod `
    -Uri "http://127.0.0.1:8000/api/chat" `
    -Method Post `
    -ContentType "application/json" `
    -Body $body
```

The structured response contains information such as:

- Request identifier.
- Processing status.
- Detected intent.
- Generated response.
- Agents used.
- Individual agent execution results.
- Available source references.
- Clarification requirements.
- Routing time.
- Total backend processing time.

Refer to the live Swagger documentation for the exact
request and response schemas.

## 14. Example Usage

### Academic Query

```text
Explain the concept of transparency in distributed systems.
```

Expected routing:

```text
Orchestrator Agent -> Tutor Agent
```

### Administrative Query

```text
When did classes commence for the February 2025 semester?
```

Expected routing:

```text
Orchestrator Agent -> Enquiry Agent
```

### Memory-Related Query

```text
Remember that I prefer concise answers.
```

Intended routing:

```text
Orchestrator Agent -> Memory Agent
```

Persistent storage requires completed identity, session
and Memory Agent integration.

### Multi-Intent Query

```text
Explain distributed systems and tell me when the
April 2025 semester examinations began.
```

Expected routing:

```text
Orchestrator Agent
    |-- Tutor Agent
    |-- Enquiry Agent
```

### Ambiguous Query

```text
Can you explain that?
```

Expected behaviour without relevant conversation context:

```text
Request clarification.
```

### Out-of-Scope Query

```text
Book a flight ticket to Japan for me.
```

Expected behaviour:

```text
Explain the system's operational limitations.
```

These examples describe intended routing behaviour rather
than guaranteed experimental outcomes.

## 15. Testing and Evaluation

### 15.1 Backend Compilation Verification

From the project root:

```powershell
python -m compileall backend
```

### 15.2 Automated Unit Testing

Execute the identity token utility tests:

```powershell
python -m unittest discover -s tests -p "test_identity_tokens.py" -v
```

The test suite covers:

- Secure token generation.
- Token format validation.
- Token hashing.
- Credential verification.
- Credential expiration.
- Timestamp handling.

### 15.3 Frontend Code Quality Verification

```powershell
cd frontend
npm run lint
```

### 15.4 Frontend Production Build

```powershell
npm run build
```

The production build is generated in the frontend `dist`
directory.

### 15.5 Agent Routing Verification

The Orchestrator Agent can be tested independently from
the full chat execution pipeline.

From the project root:

```powershell
python -c "from backend.app.agents.orchestrator import orchestrator_agent; import json; print(json.dumps(orchestrator_agent('What is a distributed system?'), indent=4))"
```

This test examines the routing decision without requiring
all specialised agents to execute their delegated tasks.

### 15.6 End-to-End Chat Service Verification

```powershell
python -c "from backend.app.services.chat_service import process_chat; print(process_chat('What is a distributed system?').model_dump_json(indent=2))"
```

### 15.7 Evaluation Dataset

A structured benchmark comprising 150 natural language
queries is designed to evaluate agent routing performance.

| Request Category | Number of Queries |
|---|---:|
| Academic | 40 |
| Administrative | 40 |
| Memory-related | 30 |
| Multi-intent | 20 |
| Ambiguous | 10 |
| Out-of-scope | 10 |
| Total | 150 |

Each query is associated with a predefined expected
intent and routing outcome.

The complete evaluation dataset is documented in
Appendix A of the CP2 final report.

### 15.8 Evaluation Metrics

| Metric | Evaluation Purpose |
|---|---|
| Agent Routing Accuracy | Correctness of intent classification and task delegation |
| Response Accuracy | Correctness and completeness of generated responses |
| Retrieval Relevance | Relevance of retrieved knowledge chunks |
| Memory Task Accuracy | Correctness of persistent memory operations |
| End-to-End Response Time | Time required to process and return a response |
| User Satisfaction | Perceived effectiveness and usability of the system |

Routing accuracy is calculated as:

```text
Routing Accuracy (%) =
(Correct Routing Decisions / Total Evaluated Queries) x 100
```

Retrieval relevance is evaluated using Precision@3.

The evaluation methodology also considers category-specific
accuracy, macro-average accuracy and routing error analysis.

### 15.9 Comparative Evaluation

The proposed evaluation compares the multi-agent system
against a conventional single-agent chatbot.

An additional single-agent RAG configuration may be used
to distinguish retrieval-related improvements from the
contribution of specialised agent coordination.

Comparable model configurations, query sets and experimental
conditions should be maintained where applicable.

### 15.10 Preliminary Verification Results

The following results were recorded during development:

| Verification Activity | Recorded Result |
|---|---|
| Backend compilation | Passed |
| Frontend lint verification | Passed |
| Frontend production build | Passed |
| Backend API connectivity | Verified |
| Identity token utility tests | 25/25 passed |
| Academic agent execution | Demonstrated |
| Multi-intent routing regression checks | Demonstrated for selected cases |

These results represent preliminary implementation
verification rather than comprehensive final-system
validation.

Final quantitative evaluation results must be obtained
through the defined experimental procedures.

## 16. Implementation Status

The following checklist distinguishes implemented components
from capabilities requiring further integration or validation.

- [x] Backend development environment
- [x] Academic knowledge retrieval architecture
- [x] Administrative knowledge retrieval architecture
- [x] Tutor Agent implementation
- [x] Enquiry Agent implementation
- [x] Memory Agent core implementation
- [x] Orchestrator Agent implementation
- [x] FastAPI backend
- [x] React frontend
- [x] Frontend-backend connectivity
- [x] Interactive chat interface
- [x] Multi-agent chat execution
- [x] Error handling and recovery mechanisms
- [x] Secure identity token utilities
- [x] Automated identity utility testing
- [ ] Complete persistent identity management integration
- [ ] Complete conversation session API integration
- [ ] Complete Memory Agent chat integration
- [ ] Complete contextual personalisation
- [ ] Complete conversation history interface integration
- [ ] Complete preference management interface integration
- [ ] Comprehensive system evaluation
- [ ] Final user acceptance testing

Update this checklist to reflect the verified implementation
status before final submission.

## 17. Security and Privacy

The system incorporates security and privacy considerations
through its existing implementation and planned integration.

These include:

- Cryptographically secure identity token generation.
- SHA-256 credential hashing utilities.
- Secure credential comparison.
- Credential expiration handling.
- Database-level user and session associations.
- Repository-level session ownership verification.
- Structured request validation.
- Explicit authorisation for supported memory operations.
- Local language model inference.
- Exclusion of sensitive environment files from version control.

The system is a research prototype and should not be treated
as a production-ready institutional platform.

The anonymous identity mechanism is not equivalent to
verified university student authentication.

Comprehensive access-control integration, security testing
and production deployment safeguards are required before
processing sensitive institutional or personal information.

## 18. Known Limitations

### 18.1 Limited Knowledge Base Coverage and Generalisability

The effectiveness of the Tutor Agent and Enquiry Agent
depends on the completeness, relevance and currency of
the available academic and administrative documents.

The current knowledge base focuses on selected learning
materials and institutional information.

Consequently, responses may be incomplete when queries
extend beyond the available knowledge sources.

### 18.2 Computational Resource Constraints

Local LLM inference, semantic retrieval and sequential
agent execution introduce computational overhead.

Response efficiency depends on available hardware resources,
model configuration and query complexity.

A preliminary academic query recorded approximately
162.28 seconds of backend processing time.

This measurement represents an individual development
observation and should not be interpreted as the mean
response time of the completed system.

### 18.3 Research Prototype Constraints

The system does not provide verified integration with
official institutional authentication systems or live
university administrative services.

Generated responses should be treated as supplementary
assistance rather than authoritative academic or
institutional guidance.

## 19. Future Work

### Knowledge Base Expansion

- Expand academic and administrative knowledge collections.
- Introduce automated document synchronisation.
- Implement incremental document indexing.
- Investigate hybrid retrieval and document reranking.
- Conduct broader cross-domain evaluations.

### Performance Optimisation and Scalability

- Investigate embedding model reuse.
- Introduce appropriate caching mechanisms.
- Optimise model prompts and inference configurations.
- Investigate model quantisation and hardware acceleration.
- Parallelise independent agent tasks.
- Evaluate concurrent multi-user performance.
- Assess latency, throughput and response accuracy trade-offs.

## 20. Troubleshooting

| Problem | Recommended Action |
|---|---|
| Backend connection unavailable | Verify that Uvicorn is running on port 8000 |
| Frontend cannot connect to backend | Verify VITE_API_BASE_URL and backend CORS configuration |
| Ollama model unavailable | Run `ollama list` and install the required model |
| Python module not found | Activate the virtual environment and install requirements |
| Frontend dependency error | Verify Node.js compatibility and install npm dependencies |
| Knowledge retrieval returns no documents | Verify document ingestion and collection configuration |
| Slow response generation | Check Ollama status, hardware resources and processing logs |
| Frontend port already occupied | Use the available URL displayed by Vite |
| API validation error | Verify the request body using Swagger documentation |
| Memory operation unavailable | Verify the completion of identity, session and memory integration |

## 21. Reproducibility

To support reproducibility, the following information should
be retained with the final project submission:

- Python and Node.js versions.
- Backend dependency versions.
- Frontend dependency lock file.
- Local language model identifier.
- Embedding model identifier.
- Retrieval configuration.
- Knowledge source descriptions.
- Experimental hardware configuration.
- Evaluation dataset.
- Ground-truth routing labels.
- Automated testing records.
- Raw experimental results.
- Git commit identifier used for final evaluation.

The complete evaluation methodology and experimental
findings are documented in the accompanying CP2 final report.

## 22. Author

**Lye Lik Zang**

Capstone Project 2 (CP2)

School of Computing and Artificial Intelligence

Sunway University, Malaysia

## 23. Acknowledgements

Acknowledgement is extended to the project supervisor
for academic guidance and to Sunway University for
supporting the development of this capstone project.

The project also acknowledges the open-source software
libraries, frameworks and AI technologies that support
the system's implementation.

## 24. References and Documentation

- FastAPI: https://fastapi.tiangolo.com/
- React: https://react.dev/
- TypeScript: https://www.typescriptlang.org/
- Vite: https://vite.dev/
- Tailwind CSS: https://tailwindcss.com/
- LangChain: https://docs.langchain.com/
- Ollama: https://ollama.com/
- ChromaDB: https://docs.trychroma.com/
- Hugging Face: https://huggingface.co/
- SQLAlchemy: https://www.sqlalchemy.org/
- SQLite: https://www.sqlite.org/

The complete academic references supporting the research
are provided in the CP2 final report.

## 25. Usage and Distribution

This project was developed for academic research and
capstone assessment purposes.

Third-party software components and models remain subject
to their respective licence terms.

Academic materials, institutional documents and personal
information must not be redistributed without appropriate
authorisation.

No additional permission to reuse or redistribute the
project source code is granted by this README.