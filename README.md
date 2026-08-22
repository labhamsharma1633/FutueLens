# FutureLens — AI Decision Intelligence Platform

> **Simulate plausible future scenarios, evaluate strategic trade-offs, and stress-test high-stakes decisions before committing capital or resources.**

---

## 🌟 Overview

**FutureLens** is an AI-powered **Decision Intelligence Platform** built to assist founders, executives, and technical leaders in making complex, high-stakes strategic choices. 

Instead of generating a simple conversational response, FutureLens deploys a **multi-agent LangGraph workflow** that:
1. **Retrieves Organizational Memory**: Contextually links historical decisions to prevent recurring failure modes.
2. **Expands Scenario Horizons**: Synthesizes multiple divergent, plausible future pathways.
3. **Executes Multi-Criteria Evaluation**: Quantitatively scores Goal Alignment, Risk Exposure, and Real-World Feasibility (0–10).
4. **Performs Adversarial Stress-Testing ("Break My Decision")**: An adversarial red-team agent actively probes for fragile assumptions, overlooked blindspots, and conditional change triggers.
5. **Compiles Executive Intelligence**: Synthesizes a dominant recommendation, key trade-offs, residual risks, and phased execution roadmaps.

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    subgraph Client [Frontend — React + Vite]
        UI[User / Decision Maker]
        Dash[Dashboard & Activity Stream]
        Intake[Guided Intake Studio]
        Report[Executive Intelligence Report]
    end

    subgraph API [Backend — Node.js / Express]
        Router[Express API Layer /api/v1]
        Controller[Decision Controller]
        Service[Decision Service]
        Mongoose[(MongoDB Database)]
    end

    subgraph Graph [LangGraph v1.4 Multi-Agent Pipeline]
        N1[1. memoryRetriever]
        N2[2. domainAnalyzer]
        N3[3. expertiseAnalyzer]
        N4[4. scenarioGenerator]
        N5[5. scenarioEvaluator]
        N6[6. finalSynthesizer]
        N7[7. decisionChallenger]
        LLM[Groq LLM Engine / Llama 3]
    end

    UI -->|Submit Strategic Dilemma| Intake
    Intake -->|POST /api/v1/decisions| Router
    Router --> Controller --> Service
    Service -->|Invoke Graph| N1
    
    N1 -->|Historical Context| N2
    N2 -->|Domain Taxonomy| N3
    N3 -->|Expertise Vectors| N4
    N4 -->|Plausible Scenarios| N5
    N5 -->|Multi-Criteria Scores| N6
    N6 -->|Synthesized Plan| N7
    
    N1 & N2 & N3 & N4 & N5 & N6 & N7 <-->|Inference| LLM

    N7 -->|Structured Decision State| Service
    Service -->|Persist Decision Record| Mongoose
    Service -->|Return JSON| Controller --> Router
    Router -->|Decision Intelligence JSON| Report
    Dash <-->|GET /api/v1/decisions| Router
```

---

## ⚡ LangGraph Multi-Agent Workflow

```mermaid
stateDiagram-v2
    [*] --> memoryRetriever: START
    
    state "1. Memory Retriever" as memoryRetriever
    state "2. Domain Analyzer" as domainAnalyzer
    state "3. Expertise Analyzer" as expertiseAnalyzer
    state "4. Scenario Generator" as scenarioGenerator
    state "5. Scenario Evaluator" as scenarioEvaluator
    state "6. Final Synthesizer" as finalSynthesizer
    state "7. Decision Challenger" as decisionChallenger
    
    memoryRetriever --> domainAnalyzer: Precedent Retrieval
    domainAnalyzer --> expertiseAnalyzer: Inferred Domains
    expertiseAnalyzer --> scenarioGenerator: Required Disciplines
    scenarioGenerator --> scenarioEvaluator: Scenario Alternatives
    scenarioEvaluator --> finalSynthesizer: Criteria Matrix (1-10)
    finalSynthesizer --> decisionChallenger: Primary Strategy
    decisionChallenger --> [*]: Verdict & Trigger Matrix (END)
```

### Stage Breakdown

| Stage | Node Name | Description |
| :--- | :--- | :--- |
| **01** | `memoryRetriever` | Searches MongoDB decision history to surface historical precedents and learned failure patterns. |
| **02** | `domainAnalyzer` | Identifies strategic domains (e.g., *SaaS Pricing*, *Market Expansion*, *Capital Allocation*). |
| **03** | `expertiseAnalyzer` | Maps cross-disciplinary models required (e.g., *Financial Modeling*, *Enterprise Compliance*). |
| **04** | `scenarioGenerator` | Synthesizes distinct, plausible future alternatives (e.g., *Aggressive Expansion*, *Self-Serve Growth*, *Hybrid Partner*). |
| **05** | `scenarioEvaluator` | Scores each scenario across **Goal Alignment (0–10)**, **Downside Risk (0–10)**, and **Feasibility (0–10)**. |
| **06** | `finalSynthesizer` | Formulates the dominant recommendation, explicit trade-offs, and phased milestone steps. |
| **07** | `decisionChallenger` | Adversarial red-teaming agent that generates counterarguments, fragile assumptions, overlooked risks, invalidation triggers, and issues a final verdict (`recommendation_holds` vs. `recommendation_needs_reconsideration`). |

---

## 🚀 Key Features

- **Executive Intelligence Dashboard**: Instant pulse metrics (Decisions Analyzed, Stress-Test Survival Rate, Average Risk Profile) with recent decision activity stream.
- **Decision Intake Studio**: Structured multi-step formulation capturing the core dilemma, background context, success goals, and non-negotiable constraints.
- **Adversarial "Break My Decision" Engine**: Proactively challenges the recommended strategy before real-world execution.
- **Conditional Change Triggers**: Explicit event indicators that notify decision-makers when market shifts require pivoting the plan.
- **Scenario Horizon Matrix**: Visual comparison meters evaluating alternative scenarios on robustness, alignment, and execution feasibility.
- **Persistent Decision Memory**: Long-term storage of decision logs and strategic reasoning.
- **Cold-Start Resilience & Auto-Retry**: Built-in exponential backoff and countdown recovery for cloud-hosted environments (e.g., Render free-tier sleep cycles).

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Routing**: [React Router v7](https://reactrouter.com/)
- **HTTP Client**: [Axios](https://axios-http.com/) (with custom retry interceptors)
- **Typography & Styling**: Vanilla CSS design system tokens with `Inter` & `JetBrains Mono`
- **Deployment**: [Vercel](https://vercel.com/)

### Backend
- **Runtime**: [Node.js](https://nodejs.org/) (ES Modules)
- **Web Framework**: [Express 5](https://expressjs.com/)
- **AI Orchestration**: [LangChain](https://js.langchain.com/) + [LangGraph](https://langchain-ai.github.io/langgraphjs/)
- **LLM Inference**: [Groq](https://groq.com/) (`@langchain/groq` / Llama 3)
- **Database & ODM**: [MongoDB Atlas](https://www.mongodb.com/atlas) + [Mongoose](https://mongoosejs.com/)
- **Validation**: [Zod](https://zod.dev/)
- **Deployment**: [Render](https://render.com/)

---

## 📂 Project Structure

```
futureLens/
├── backend/
│   ├── src/
│   │   ├── app.js                   # Express app setup & CORS configuration
│   │   ├── server.js                # Server entrypoint & DB connection
│   │   ├── config/
│   │   │   ├── database.js          # Mongoose MongoDB connection
│   │   │   └── env.js               # Environment variable loader
│   │   ├── controllers/
│   │   │   └── decision.controller.js # Request handlers for decisions
│   │   ├── graph/
│   │   │   ├── decision.graph.js    # LangGraph StateGraph assembly
│   │   │   ├── state.js             # Graph state schema definition
│   │   │   └── nodes/               # Individual agent node definitions
│   │   │       ├── memory-retriever.node.js
│   │   │       ├── domain-analyzer.node.js
│   │   │       ├── expertise-analyzer.node.js
│   │   │       ├── scenario-generator.node.js
│   │   │       ├── scenario-evaluator.node.js
│   │   │       ├── final-synthesizer.node.js
│   │   │       └── decision-challenger.node.js
│   │   ├── models/
│   │   │   └── decision.model.js    # Mongoose Decision Schema
│   │   ├── routes/
│   │   │   ├── decision.routes.js   # Decision CRUD endpoints
│   │   │   └── health.routes.js     # Health check endpoint
│   │   └── services/
│   │       └── decision.service.js  # Business logic & graph invocation
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   ├── client.js            # Axios client with auto-retry
│   │   │   └── decisions.js         # Decision API service methods
│   │   ├── components/
│   │   │   ├── layout/              # AppLayout, Sidebar, Topbar
│   │   │   ├── ui/                  # Button, Badge, LoadingState, ErrorState, EmptyState
│   │   │   └── decisions/           # DecisionCard, RecommendationCard, ScenarioCard,
│   │   │                            # ChallengePanel, ChangeTriggers, RiskList, NextSteps
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx        # Intelligence overview & activity stream
│   │   │   ├── NewDecision.jsx      # Decision intake studio
│   │   │   ├── Decisions.jsx        # Decision archive & search repository
│   │   │   └── DecisionDetail.jsx   # Full executive intelligence report
│   │   ├── utils/
│   │   │   └── scoring.js           # Scoring algorithms & date formatters
│   │   ├── index.css                # Clean CSS design system
│   │   └── main.jsx                 # React root & route definitions
│   ├── index.html                   # HTML shell with Google Fonts & SEO tags
│   └── vite.config.js
└── README.md
```

---

## 📡 API Reference

### Base URL
- Local: `http://localhost:8000/api/v1`
- Production: `https://futurelens-api.onrender.com/api/v1`

---

### Endpoints

#### 1. `GET /health`
Verifies backend service health.

**Response:**
```json
{
  "status": "ok",
  "message": "FutureLens API is healthy"
}
```

---

#### 2. `POST /decisions`
Submits a strategic decision for multi-agent simulation and analysis.

**Request Body:**
```json
{
  "input": "Should our early-stage SaaS startup launch an enterprise tier now?",
  "context": "Current ARR is $18,000 growing 8% MoM. 1,200 active users, 10 months runway.",
  "goals": [
    "Reach $50,000 MRR within 12 months",
    "Maintain at least 65% gross margin"
  ],
  "constraints": [
    "Additional monthly operating cost capped at $15,000",
    "Max 2 additional hires"
  ]
}
```

**Response (`201 Created`):**
```json
{
  "success": true,
  "data": {
    "_id": "6a88e7ff9d0d6fe5b4cf05c9",
    "input": "Should our early-stage SaaS startup launch an enterprise tier now?",
    "context": "Current ARR is $18,000 growing 8% MoM...",
    "goals": ["Reach $50,000 MRR within 12 months"],
    "constraints": ["Additional monthly operating cost capped at $15,000"],
    "inferredDomains": ["business", "saas", "pricing"],
    "requiredExpertise": ["financial modeling", "enterprise sales", "cloud security"],
    "scenarios": [
      {
        "title": "Launch a lean AI-powered enterprise pilot program",
        "description": "Create a minimal enterprise offering with incremental security add-ons..."
      }
    ],
    "evaluation": [
      {
        "scenarioTitle": "Launch a lean AI-powered enterprise pilot program",
        "goalAlignment": 8,
        "riskLevel": 5,
        "feasibility": 8,
        "reasoning": "Provides early enterprise validation while staying within cost limits."
      }
    ],
    "finalInsight": {
      "recommendation": "Adopt the hybrid approach — partner with a reseller while keeping hires lean.",
      "reasoning": "Highest score on goal alignment (9/10) with managed downside risk.",
      "keyTradeoffs": ["Partner dependency vs. internal execution speed"],
      "risks": ["Partner may delay enterprise rollout"],
      "nextSteps": ["Draft a pilot agreement with performance SLAs"]
    },
    "challenge": {
      "counterArguments": ["Partner dependency introduces revenue-share friction"],
      "weakAssumptions": ["Enterprise interest is strong enough to justify a 3-month cycle"],
      "overlookedRisks": ["Compliance add-on costs may exceed projected $15k cap"],
      "whatWouldChangeRecommendation": ["Runway falls below 8 months"],
      "verdict": "recommendation_holds"
    },
    "status": "completed",
    "createdAt": "2026-08-22T06:33:57.000Z"
  }
}
```

---

#### 3. `GET /decisions`
Retrieves all historical decisions ordered by creation date descending.

#### 4. `GET /decisions/:id`
Retrieves a specific decision analysis by MongoDB ObjectID.

---

## 💻 Local Development Setup

### Prerequisites
- **Node.js**: `v18+` or `v20+`
- **MongoDB**: Local instance or free [MongoDB Atlas](https://www.mongodb.com/atlas) URI
- **Groq API Key**: Free API key from [console.groq.com](https://console.groq.com/)

---

### 1. Clone Repository
```bash
git clone https://github.com/labhamsharma1633/FutueLens.git
cd FutueLens
```

---

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:
```env
PORT=8000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/futurelens?retryWrites=true&w=majority
GROQ_API_KEY=gsk_your_groq_api_key_here
```

Start the backend development server:
```bash
npm run dev
```
The backend API will run on `http://localhost:8000/api/v1`.

---

### 3. Frontend Setup
In a new terminal window:
```bash
cd frontend
npm install
```

Create a `.env` file in `frontend/`:
```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

Start the Vite development server:
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

---

## 🚢 Deployment

### 1. Backend (Render)
1. Create a **Web Service** on Render connected to your GitHub repository.
2. Set **Root Directory** to `backend`.
3. Set **Build Command** to `npm install`.
4. Set **Start Command** to `npm start`.
5. Add Environment Variables:
   - `MONGODB_URI`: Your MongoDB connection string.
   - `GROQ_API_KEY`: Your Groq API key.
   - `PORT`: `10000` (or leave default).

### 2. Frontend (Vercel)
1. Import the repository into Vercel.
2. Set **Root Directory** to `frontend`.
3. Framework Preset: **Vite**.
4. Add Environment Variable:
   - `VITE_API_BASE_URL`: `https://your-backend-service.onrender.com/api/v1`

---


