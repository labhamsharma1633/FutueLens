# 🔮 FutureLens — AI Decision Intelligence Platform

<p align="center">
  <img src="https://img.shields.io/badge/AI-Decision%20Intelligence-6366f1?style=for-the-badge&logo=openai&logoColor=white" />
  <img src="https://img.shields.io/badge/LangGraph-Multi--Agent-8b5cf6?style=for-the-badge&logo=chainlink&logoColor=white" />
  <img src="https://img.shields.io/badge/React%2019-Frontend-61dafb?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Node.js-Express%20API-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/Groq-Llama%203%20Inference-f55036?style=for-the-badge" />
</p>

<h3 align="center">
  Don't predict the future. Stress-test it.
</h3>

<p align="center">
  FutureLens is an AI-powered Decision Intelligence platform that generates
  plausible future scenarios, evaluates strategic trade-offs, and actively challenges
  its own recommendations before you commit capital or resources to high-stakes decisions.
</p>

<p align="center">
  <a href="https://futue-lens.vercel.app">🚀 <strong>Live App (Vercel)</strong></a>
  &nbsp;•&nbsp;
  <a href="https://futurelens-api.onrender.com/api/v1/decisions">⚡ <strong>Live API (Render)</strong></a>
  &nbsp;•&nbsp;
  <a href="https://github.com/labhamsharma1633/FutueLens">💻 <strong>Source Code</strong></a>
</p>

---

## 📑 Table of Contents
- [Executive Overview](#-executive-overview)
- [How FutureLens Works](#-how-futurelens-works)
- [System Architecture](#-system-architecture)
- [LangGraph Multi-Agent Pipeline](#-langgraph-multi-agent-pipeline)
- [Multi-Criteria Decision Evaluation Matrix](#-multi-criteria-decision-evaluation-matrix)
- [Adversarial "Break My Decision" Engine](#-adversarial-break-my-decision-engine)
- [Key Features](#-key-features)
- [Technology Stack](#-technology-stack)
- [Project Directory Structure](#-project-directory-structure)
- [API Reference](#-api-reference)
- [Database Schema (MongoDB)](#-database-schema-mongodb)
- [Local Development Setup](#-local-development-setup)
- [Production Deployment](#-production-deployment)
- [License](#-license)

---

## 🧠 Executive Overview

Standard LLMs act as conversational chat interfaces. When asked strategic business or technical questions, they typically output a single generic answer without:
1. Simulating alternative future paths.
2. Quantifying downside risks versus goal alignments.
3. Challenging fragile assumptions or identifying invalidation triggers.
4. Preserving historical organizational memory.

**FutureLens turns high-stakes decision-making into a structured multi-agent reasoning workflow.**

When a user submits a decision brief (Core Question, Context, Goals, and Constraints), FutureLens deploys a **7-node LangGraph pipeline** powered by Groq and Llama 3 that stress-tests the decision from multiple analytical perspectives.

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    subgraph Client [Frontend — React 19 + Vite]
        UI[User / Decision Maker]
        Dash[Executive Dashboard]
        Intake[Strategic Intake Studio]
        Report[Executive Intelligence Report]
        Archive[Decision Repository]
    end

    subgraph API [Backend — Node.js / Express 5]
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

    UI -->|Formulate Decision Dilemma| Intake
    Intake -->|POST /api/v1/decisions| Router
    Router --> Controller --> Service
    Service -->|Invoke LangGraph| N1
    
    N1 -->|Historical Precedents| N2
    N2 -->|Domain Taxonomy| N3
    N3 -->|Required Expertise| N4
    N4 -->|Plausible Scenarios| N5
    N5 -->|Multi-Criteria Scores| N6
    N6 -->|Synthesized Strategy| N7
    
    N1 & N2 & N3 & N4 & N5 & N6 & N7 <-->|Inference| LLM

    N7 -->|Final Decision State| Service
    Service -->|Persist Decision Record| Mongoose
    Service -->|JSON Payload| Controller --> Router
    Router -->|Render Comprehensive Report| Report
    Dash & Archive <-->|GET /api/v1/decisions| Router
```

---

## ⚡ LangGraph Multi-Agent Pipeline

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
    expertiseAnalyzer --> scenarioGenerator: Required Expertise
    scenarioGenerator --> scenarioEvaluator: Scenario Alternatives
    scenarioEvaluator --> finalSynthesizer: Criteria Matrix (1-10)
    finalSynthesizer --> decisionChallenger: Primary Strategy
    decisionChallenger --> [*]: Verdict & Trigger Matrix (END)
```

### Stage Breakdown

| Stage | Node Name | Role & Methodology |
| :--- | :--- | :--- |
| **01** | `memoryRetriever` | Queries MongoDB decision memory to surface historical organizational choices, avoiding repeated mistakes. |
| **02** | `domainAnalyzer` | Extracts domain taxonomy (e.g., *SaaS Pricing*, *Market Expansion*, *Capital Allocation*). |
| **03** | `expertiseAnalyzer` | Identifies multidisciplinary knowledge required (e.g., *Financial Modeling*, *Enterprise Sales*, *Cloud Security*). |
| **04** | `scenarioGenerator` | Synthesizes distinct, plausible future alternatives (*Lean Pilot*, *Self-Serve Expansion*, *Partner Reseller*). |
| **05** | `scenarioEvaluator` | Scores each scenario across **Goal Alignment (0–10)**, **Downside Risk (0–10)**, and **Feasibility (0–10)**. |
| **06** | `finalSynthesizer` | Formulates the dominant recommendation, explicit trade-offs, and phased milestone steps. |
| **07** | `decisionChallenger` | Adversarial red-teaming agent that probes for fragile assumptions, overlooked risks, invalidation triggers, and issues a final verdict (`recommendation_holds` vs. `recommendation_needs_reconsideration`). |

---

## 📊 Multi-Criteria Decision Evaluation Matrix

Every generated scenario is evaluated on three core quantitative vectors:

$$\text{Robustness Score} = (\text{Goal Alignment} \times 0.40) + (\text{Feasibility} \times 0.35) + ((10 - \text{Risk Level}) \times 0.25)$$

1. **Goal Alignment (1–10)**: How closely the scenario satisfies the user's explicit success criteria.
2. **Risk Exposure (1–10)**: Potential for capital loss, operational overhead, or brand damage.
3. **Execution Feasibility (1–10)**: Practical ease of implementation given stated team and budget constraints.

---

## ⚔️ Adversarial "Break My Decision" Engine

FutureLens deliberately subjects every synthesized recommendation to red-team stress-testing:

```
┌────────────────────────────────────────────────────────────────────────┐
│                   ADVERSARIAL STRESS-TEST ENGINE                       │
├───────────────────────────────────┬────────────────────────────────────┤
│ 1. COUNTERARGUMENTS               │ 2. FRAGILE ASSUMPTIONS             │
│ Strongest thesis against the plan │ Unverified premises that could fail│
├───────────────────────────────────┼────────────────────────────────────┤
│ 3. OVERLOOKED RISKS               │ 4. WHAT WOULD CHANGE THIS?         │
│ Hidden secondary failure modes    │ Explicit trigger points to pivot   │
└───────────────────────────────────┴────────────────────────────────────┘
```

**Verdict Outcomes:**
- `✓ recommendation_holds`: The strategy survives adversarial attack with manageable, mitigated risks.
- `⚠ recommendation_needs_reconsideration`: Critical assumptions or unmanageable downside exposure were revealed.

---

## ✨ Key Features

- **Executive Intelligence Dashboard**: Real-time pulse metrics, FTUX capabilities overview, one-click starter blueprints, and decision activity feed.
- **Guided Intake Studio**: Multi-step structured formulation with quick-add goal and constraint chips.
- **Real-Time LangGraph Telemetry**: Dynamic live stage tracker displaying active multi-node execution steps during simulation.
- **Continuous Monitoring Triggers**: Explicit "If / Then" change triggers that tell you when market shifts necessitate pivoting.
- **Searchable Decision Archive**: Instant search and filter tabs (*All*, *Stress-Tested*, *Needs Reconsideration*, *High Risk*).
- **Cold-Start Resilience**: Built-in exponential backoff, automatic retry countdowns, and 120s timeout buffers for cloud hibernation.

---

## 💻 Technology Stack

### Frontend
- **Framework**: React 19 + Vite
- **Routing**: React Router v7
- **HTTP Client**: Axios with retry interceptors
- **Styling**: Vanilla CSS Design System with `Inter` and `JetBrains Mono`
- **Hosting**: Vercel

### Backend
- **Runtime**: Node.js (ES Modules)
- **Web Framework**: Express 5
- **AI Orchestration**: LangChain + LangGraph v1.4
- **LLM Engine**: Groq (`@langchain/groq` / Llama 3)
- **Database & ODM**: MongoDB Atlas + Mongoose
- **Validation**: Zod
- **Hosting**: Render

---

## 📂 Project Directory Structure

```
futureLens/
├── backend/
│   ├── src/
│   │   ├── app.js                   # Express app configuration & CORS
│   │   ├── server.js                # Server entrypoint & DB initialization
│   │   ├── config/
│   │   │   ├── database.js          # MongoDB connection handler
│   │   │   └── env.js               # Environment variables
│   │   ├── controllers/
│   │   │   └── decision.controller.js # Decision API handlers
│   │   ├── graph/
│   │   │   ├── decision.graph.js    # LangGraph StateGraph assembly
│   │   │   ├── state.js             # Graph state schema definition
│   │   │   └── nodes/               # LangGraph node implementations
│   │   ├── models/
│   │   │   └── decision.model.js    # Mongoose Decision Schema
│   │   ├── routes/
│   │   │   ├── decision.routes.js   # Decision CRUD endpoints
│   │   │   └── health.routes.js     # Health check endpoint
│   │   └── services/
│   │       └── decision.service.js  # Business logic & graph runner
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   ├── client.js            # Axios client with auto-retry
│   │   │   └── decisions.js         # API wrapper functions
│   │   ├── components/
│   │   │   ├── layout/              # AppLayout, Sidebar, Topbar
│   │   │   ├── ui/                  # Button, Badge, LoadingState, ErrorState, EmptyState
│   │   │   └── decisions/           # DecisionCard, RecommendationCard, ScenarioCard,
│   │   │                            # ChallengePanel, ChangeTriggers, RiskList, NextSteps
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx        # Intelligence dashboard & stream
│   │   │   ├── NewDecision.jsx      # Decision intake studio
│   │   │   ├── Decisions.jsx        # Decision archive & search
│   │   │   └── DecisionDetail.jsx   # Executive intelligence report
│   │   ├── utils/
│   │   │   └── scoring.js           # Scoring algorithms & date formatters
│   │   ├── index.css                # Clean CSS design system
│   │   └── main.jsx                 # React root & routing
│   ├── index.html                   # HTML shell with Google Fonts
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
Returns backend API health status.

#### 2. `POST /decisions`
Submits a strategic dilemma for multi-agent simulation.

**Request Body:**
```json
{
  "input": "Should our early-stage SaaS startup launch an AI-powered enterprise tier now?",
  "context": "We are an early-stage SaaS with 1,200 active users and 85 paying customers. Monthly revenue is $18k growing 8% MoM. 10 months runway.",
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
    "input": "Should our early-stage SaaS startup launch an AI-powered enterprise tier now?",
    "context": "We are an early-stage SaaS...",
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

#### 3. `GET /decisions`
Retrieves all historical decision records.

#### 4. `GET /decisions/:id`
Retrieves a specific decision analysis by ID.

---

## 🗄️ Database Schema (MongoDB)

```javascript
const decisionSchema = new mongoose.Schema({
  input: { type: String, required: true, trim: true },
  context: { type: String, default: "", trim: true },
  goals: { type: [String], default: [] },
  constraints: { type: [String], default: [] },
  inferredDomains: { type: [String], default: [] },
  requiredExpertise: { type: [String], default: [] },
  scenarios: [{
    title: String,
    description: String,
  }],
  evaluation: [{
    scenarioTitle: String,
    goalAlignment: Number,
    riskLevel: Number,
    feasibility: Number,
    reasoning: String,
  }],
  finalInsight: {
    recommendation: { type: String, default: "" },
    reasoning: { type: String, default: "" },
    keyTradeoffs: { type: [String], default: [] },
    risks: { type: [String], default: [] },
    nextSteps: { type: [String], default: [] },
  },
  challenge: {
    counterArguments: { type: [String], default: [] },
    weakAssumptions: { type: [String], default: [] },
    overlookedRisks: { type: [String], default: [] },
    whatWouldChangeRecommendation: { type: [String], default: [] },
    verdict: {
      type: String,
      enum: ["recommendation_holds", "recommendation_needs_reconsideration"],
      default: "recommendation_holds",
    },
  },
  status: {
    type: String,
    enum: ["pending", "analyzing", "simulating", "completed", "failed"],
    default: "pending",
  },
}, { timestamps: true });
```

---

## 🛠️ Local Development Setup

### Prerequisites
- **Node.js**: `v18+` or `v20+`
- **MongoDB**: Local MongoDB or free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster
- **Groq API Key**: Free API key from [console.groq.com](https://console.groq.com/)

---

### 1. Clone the Repository
```bash
git clone https://github.com/labhamsharma1633/FutueLens.git
cd FutueLens
```

---

### 2. Backend Configuration & Startup
```bash
cd backend
npm install
```

Create `.env` in `backend/`:
```env
PORT=8000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/futurelens?retryWrites=true&w=majority
GROQ_API_KEY=gsk_your_groq_api_key_here
```

Run the backend development server:
```bash
npm run dev
```
Backend API will be live at `http://localhost:8000/api/v1`.

---

### 3. Frontend Configuration & Startup
In a separate terminal:
```bash
cd frontend
npm install
```

Create `.env` in `frontend/`:
```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

Run the Vite development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🚢 Production Deployment

### Backend (Render)
1. Create a **Web Service** connected to your GitHub repository.
2. Root Directory: `backend`
3. Build Command: `npm install`
4. Start Command: `npm start`
5. Environment Variables:
   - `MONGODB_URI`: Your MongoDB Atlas URI
   - `GROQ_API_KEY`: Your Groq API key

### Frontend (Vercel)
1. Import your GitHub repository to Vercel.
2. Root Directory: `frontend`
3. Framework: **Vite**
4. Environment Variable:
   - `VITE_API_BASE_URL`: `https://your-api.onrender.com/api/v1`

---

## 📜 License

Distributed under the **ISC License**. See `package.json` for details.
