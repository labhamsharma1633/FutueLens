# 🔮 FutureLens

<p align="center">
  <img src="https://img.shields.io/badge/AI-Decision%20Intelligence-6366f1?style=for-the-badge" />
  <img src="https://img.shields.io/badge/LangGraph-Orchestration-8b5cf6?style=for-the-badge" />
  <img src="https://img.shields.io/badge/React-Frontend-61dafb?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge" />
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge" />
</p>

<h3 align="center">
  Don't predict the future. Stress-test it.
</h3>

<p align="center">
  FutureLens is an AI-powered Decision Intelligence platform that generates
  plausible future scenarios, evaluates trade-offs, and actively challenges
  its own recommendations before you make a high-stakes decision.
</p>

<p align="center">
  <a href="https://future-lens.vercel.app">🚀 Live Demo</a>
  ·
  <a href="https://github.com/labhamsharma1633/FutureLens">💻 Source Code</a>
  ·
  <a href="https://futurelens-api.onrender.com">⚡ API</a>
</p>

---

# 📑 Table of Contents

- [Overview](#-overview)
- [Problem](#-problem)
- [Our Solution](#-our-solution)
- [Core Idea](#-core-idea)
- [How FutureLens Works](#-how-futurelens-works)
- [Complete Project Workflow](#-complete-project-workflow)
- [System Architecture](#-system-architecture)
- [LangGraph Architecture](#-langgraph-architecture)
- [Decision State](#-decision-state)
- [Pipeline Nodes](#-pipeline-nodes)
- [1. Memory Retriever](#1-memory-retriever)
- [2. Domain Analyzer](#2-domain-analyzer)
- [3. Expertise Analyzer](#3-expertise-analyzer)
- [4. Scenario Generator](#4-scenario-generator)
- [5. Scenario Evaluator](#5-scenario-evaluator)
- [6. Final Synthesizer](#6-final-synthesizer)
- [7. Decision Challenger](#7-decision-challenger)
- [Frontend Workflow](#-frontend-workflow)
- [Backend Workflow](#-backend-workflow)
- [Database](#-database)
- [API](#-api)
- [Decision Creation Flow](#-decision-creation-flow)
- [Example](#-complete-example)
- [Break My Decision](#-break-my-decision)
- [Why Multi-Stage AI](#-why-multi-stage-ai)
- [Why LangGraph](#-why-langgraph)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Environment Variables](#-environment-variables)
- [Local Development](#-local-development)
- [Production Deployment](#-production-deployment)
- [Error Handling](#-error-handling)
- [Security](#-security)
- [Testing](#-testing)
- [Limitations](#-limitations)
- [Future Scope](#-future-scope)
- [Hackathon Demo](#-hackathon-demo)
- [Contributing](#-contributing)
- [License](#-license)

---

# 🧠 Overview

FutureLens is a **Decision Intelligence system** designed for decisions where there is no single obvious answer.

Instead of using an LLM as a simple question-answering system, FutureLens turns a decision into a structured AI reasoning workflow.

A user provides:

```text
Decision
Context
Goals
Constraints
```

FutureLens then processes the decision through a LangGraph workflow.

The system:

1. Retrieves relevant decision memory.
2. Identifies the domain of the decision.
3. Determines the expertise required.
4. Generates multiple plausible scenarios.
5. Evaluates those scenarios.
6. Synthesizes a recommendation.
7. Attempts to break that recommendation.
8. Produces a final decision insight.

The objective is **not to predict the future with certainty**.

The objective is to answer:

> **"What could happen if I make this decision, what could go wrong, and under what conditions should I reconsider it?"**

---

# 🎯 Problem

Most AI decision assistants follow a very simple architecture:

```text
USER
 │
 ▼
LLM
 │
 ▼
ANSWER
```

This can work for everyday questions.

However, strategic decisions are much more complicated.

A real decision can involve:

- Multiple objectives
- Different stakeholders
- Conflicting priorities
- Financial constraints
- Operational constraints
- Uncertainty
- Hidden assumptions
- Risk
- Second-order effects
- Multiple possible outcomes

For example:

> **Should we increase our SaaS price from ₹499 to ₹799?**

A traditional AI assistant might answer:

> "Increasing the price can improve revenue but could increase customer churn."

FutureLens goes further.

It asks:

```text
What domains are involved?
        ↓
What expertise is required?
        ↓
What could happen?
        ↓
What are the different scenarios?
        ↓
How do those scenarios compare?
        ↓
What is the strongest recommendation?
        ↓
Can the recommendation survive an adversarial challenge?
        ↓
When should the decision be reconsidered?
```

---

# 💡 Our Solution

FutureLens converts a single decision into a **structured decision simulation pipeline**.

```mermaid
flowchart TD

    A["👤 User Decision"] --> B["🧠 Memory Retriever"]

    B --> C["🔍 Domain Analyzer"]

    C --> D["🎓 Expertise Analyzer"]

    D --> E["🔮 Scenario Generator"]

    E --> F["📊 Scenario Evaluator"]

    F --> G["🧩 Final Synthesizer"]

    G --> H["🔥 Decision Challenger"]

    H --> I["💡 Final Insight"]

    I --> J["💾 Persist Decision"]
```

Every stage has a specific responsibility.

This makes the system easier to reason about, debug, evaluate, and extend.

---

# 🔮 Core Idea

FutureLens is inspired by the idea of an **AI Time Traveler**.

The user gives the system a decision:

> "What happens if I do this?"

Instead of returning one answer, the system explores possible consequences.

For example:

```text
Decision:

Increase product price
₹499 → ₹799
```

The system may reason about:

```text
                PRICE INCREASE
                      │
          ┌───────────┼───────────┐
          ▼           ▼           ▼
       UPSIDE       EXPECTED    DOWNSIDE
          │           │           │
          ▼           ▼           ▼
       Revenue      Moderate      Churn
       Growth        Churn        Increase
          │           │           │
          └───────────┼───────────┘
                      ▼
                EVALUATION
                      │
                      ▼
              RECOMMENDATION
                      │
                      ▼
               BREAK MY DECISION
```

The system does not claim that one of these futures is guaranteed.

They are **plausible scenarios** generated from the information available to the system.

---

# 🔄 Complete Project Workflow

The complete FutureLens workflow can be divided into four major phases.

## Phase 1 — Decision Formulation

The user opens the AI Workspace.

They provide:

### 1. Core Decision

The actual decision.

Example:

```text
Should we introduce a dedicated Enterprise tier?
```

### 2. Situational Context

Relevant background.

```text
Current ARR is $2.4M and large customers
are requesting custom SLAs and SOC2 compliance.
```

### 3. Success Goals

What does success look like?

Examples:

```text
Increase enterprise revenue
Maintain customer retention
Reduce sales friction
```

### 4. Constraints

What must not be violated?

Examples:

```text
Limited engineering bandwidth
No major disruption to existing customers
Maintain security requirements
```

The frontend sends this structured decision to the backend.

---

# Phase 2 — AI Decision Pipeline

The backend creates an initial LangGraph state.

```text
User Input
    │
    ▼
Initial Decision State
    │
    ▼
LangGraph
```

The state then moves through multiple reasoning nodes.

```mermaid
flowchart LR

    A["Decision"] -->
    B["Memory"] -->
    C["Domain"] -->
    D["Expertise"] -->
    E["Scenarios"] -->
    F["Evaluation"] -->
    G["Synthesis"] -->
    H["Challenge"]
```

---

# Phase 3 — Adversarial Stress Test

After generating a recommendation, FutureLens does not immediately stop.

The recommendation is passed to the **Decision Challenger**.

The challenger asks:

```text
What assumptions could be wrong?

What evidence is missing?

What could cause this recommendation to fail?

What risks were underestimated?

What would cause us to change the recommendation?
```

This creates the **Break My Decision** stage.

---

# Phase 4 — Persistence

Once the analysis is complete, the final result is stored in MongoDB.

The stored decision contains information such as:

```text
Input
Context
Goals
Constraints
Inferred Domains
Required Expertise
Scenarios
Evaluation
Final Insight
Challenge
Status
Created At
```

This allows the Decision Archive to display previously analyzed decisions.

---

# 🏗️ System Architecture

```mermaid
flowchart TD

    U["👤 User"]

    U --> F["⚛️ React + Vite Frontend"]

    F -->|"REST / Axios"| B["🟢 Node.js + Express"]

    B --> R["Decision Routes"]

    R --> C["Decision Controller"]

    C --> S["Decision Service"]

    S --> G["🧠 LangGraph Workflow"]

    G --> M["Memory Retriever"]
    G --> D["Domain Analyzer"]
    G --> E["Expertise Analyzer"]
    G --> SG["Scenario Generator"]
    G --> SE["Scenario Evaluator"]
    G --> FS["Final Synthesizer"]
    G --> DC["Decision Challenger"]

    G --> L["🤖 LLM"]

    S --> DB["🍃 MongoDB"]

    DB --> A["Decision Archive"]
```

---

# 🧠 LangGraph Architecture

The central intelligence of FutureLens is implemented as a LangGraph state graph.

```mermaid
flowchart TD

    START(["START"])

    START --> MEMORY["Memory Retriever"]

    MEMORY --> DOMAIN["Domain Analyzer"]

    DOMAIN --> EXPERTISE["Expertise Analyzer"]

    EXPERTISE --> SCENARIOS["Scenario Generator"]

    SCENARIOS --> EVALUATION["Scenario Evaluator"]

    EVALUATION --> SYNTHESIS["Final Synthesizer"]

    SYNTHESIS --> CHALLENGE["Decision Challenger"]

    CHALLENGE --> END(["FINAL INSIGHT"])
```

The important concept is that each node operates on the shared decision state.

---

# 🧬 Decision State

At the beginning of a decision, FutureLens creates an initial state containing the user's decision.

Conceptually:

```javascript
{
  decision: {
    input,
    context,
    goals,
    constraints
  },

  analysis: {
    domains: [],
    requiredExpertise: []
  },

  memory: [],

  scenarios: [],

  evaluation: null,

  finalInsight: null,

  challenge: null
}
```

As the graph executes, individual nodes enrich this state.

---

# 🔗 State Evolution

The state evolves approximately like this:

```text
INITIAL STATE

decision
 ├── input
 ├── context
 ├── goals
 └── constraints


        ↓ Memory Retriever


memory
 └── relevant previous decisions


        ↓ Domain Analyzer


analysis
 └── domains


        ↓ Expertise Analyzer


analysis
 ├── domains
 └── requiredExpertise


        ↓ Scenario Generator


scenarios
 ├── scenario 1
 ├── scenario 2
 └── scenario 3


        ↓ Scenario Evaluator


evaluation
 └── scenario comparison


        ↓ Final Synthesizer


finalInsight
 └── recommendation


        ↓ Decision Challenger


challenge
 ├── counterarguments
 ├── weak assumptions
 ├── overlooked risks
 └── change triggers
```

---

# 🧩 Pipeline Nodes

FutureLens contains several specialized reasoning stages.

---

# 1️⃣ Memory Retriever

## Responsibility

The Memory Retriever looks for relevant historical decision context.

The goal is to avoid treating every decision as completely isolated.

It can use previous decision information such as:

- Previous decisions
- Previous scenarios
- Previous recommendations
- Related domains
- Previous decision outcomes/context

Conceptually:

```text
Current Decision
       │
       ▼
Memory Retriever
       │
       ▼
Relevant Historical Context
```

The retrieved information becomes part of the graph state.

---

# 2️⃣ Domain Analyzer

## Responsibility

The Domain Analyzer determines which domains are relevant to the decision.

For example:

```text
Decision:

Increase SaaS pricing
```

Possible domains:

```text
Pricing
Finance
Customer Retention
Marketing
Competition
Risk
```

Another decision:

```text
Migrate MongoDB → PostgreSQL
```

could involve:

```text
Database
Backend
Infrastructure
Performance
Security
Cost
```

The purpose is to understand **what areas of expertise are involved before generating scenarios**.

---

# 3️⃣ Expertise Analyzer

## Responsibility

After identifying the domains, FutureLens determines the expertise required to reason about them.

Example:

```text
Domains
   │
   ├── Finance
   ├── Pricing
   ├── Customer Success
   └── Competition
             │
             ▼
Required Expertise
   │
   ├── Financial Analysis
   ├── Pricing Strategy
   ├── Customer Retention
   └── Competitive Analysis
```

This provides the reasoning pipeline with a structured understanding of the perspectives required.

---

# 4️⃣ Scenario Generator

## Responsibility

The Scenario Generator creates multiple plausible futures.

Instead of:

```text
Decision → One Prediction
```

FutureLens uses:

```text
Decision
   │
   ▼
Scenario Generator
   │
   ├── Upside
   ├── Expected
   └── Downside
```

Each scenario represents a different possible path.

The scenarios are not treated as guaranteed predictions.

They are possible outcomes that can then be compared.

---

# 5️⃣ Scenario Evaluator

## Responsibility

The evaluator compares generated scenarios against the decision criteria.

Evaluation can consider:

```text
Goal Alignment
Risk
Feasibility
Reasoning
```

Conceptually:

```text
Scenario
   │
   ├── Goals
   ├── Constraints
   ├── Risk
   └── Feasibility
          │
          ▼
      Evaluation
```

This prevents the system from selecting a scenario simply because it sounds convincing.

---

# 6️⃣ Final Synthesizer

## Responsibility

The Final Synthesizer takes:

```text
Original Decision
        +
Context
        +
Goals
        +
Constraints
        +
Memory
        +
Scenarios
        +
Evaluation
```

and produces a structured decision insight.

Conceptually:

```text
                    ┌──────────────┐
                    │   Scenarios  │
                    └──────┬───────┘
                           │
                    ┌──────▼───────┐
                    │  Evaluation  │
                    └──────┬───────┘
                           │
      Decision ────────────┤
      Goals ───────────────┤
      Constraints ─────────┤
                           ▼
                  FINAL SYNTHESIZER
                           │
                           ▼
                     RECOMMENDATION
```

---

# 7️⃣ Decision Challenger

## Responsibility

This is the adversarial stage.

The Decision Challenger receives the recommendation and deliberately attempts to find reasons why it could fail.

```text
RECOMMENDATION
      │
      ▼
🔥 BREAK MY DECISION
      │
      ├── Counterarguments
      │
      ├── Weak assumptions
      │
      ├── Overlooked risks
      │
      └── Change triggers
```

The objective is not to contradict the recommendation for the sake of contradiction.

The objective is to identify **conditions under which the recommendation should no longer be trusted**.

---

# 🔥 Break My Decision

This is one of the core concepts of FutureLens.

Suppose the system recommends:

> Increase the price from ₹499 to ₹799.

The Decision Challenger might investigate:

```text
ASSUMPTION

Customers will tolerate the increase.
```

Then challenge it:

```text
What if customers are highly price sensitive?
```

Another assumption:

```text
Competitors will not react.
```

Challenge:

```text
What if a competitor introduces a ₹599 alternative?
```

Another assumption:

```text
Higher revenue will offset churn.
```

Challenge:

```text
What if churn exceeds the expected threshold?
```

The result can therefore contain:

```text
Recommendation
+
Counterarguments
+
Weak Assumptions
+
Overlooked Risks
+
Change Triggers
```

---

# 🖥️ Frontend Workflow

The frontend is designed as an AI Decision Workspace.

The main user flow is:

```mermaid
flowchart TD

    A["Overview"] --> B["Stress-Test Decision"]

    B --> C["Decision Form"]

    C --> D["Core Decision"]

    D --> E["Context"]

    E --> F["Goals"]

    F --> G["Constraints"]

    G --> H["Submit"]

    H --> I["AI Analysis"]

    I --> J["Decision Result"]

    A --> K["Decision Archive"]

    K --> L["Previous Decision"]

    L --> M["Detailed Analysis"]
```

---

# 🖥️ Main Frontend Pages

## Overview

The overview provides:

- FutureLens introduction
- Decision Intelligence explanation
- AI pipeline
- Statistics
- Scenario simulation
- Adversarial stress testing
- Multi-criteria evaluation
- Decision triggers
- Instant decision templates
- Recent decision activity

---

# 🧠 AI Workspace

The AI Workspace is where the user creates a new decision.

The form contains:

```text
1. Core Decision
2. Situational Context
3. Success Goals
4. Guardrails & Constraints
```

The user can add multiple goals and constraints.

Example:

```text
Decision:
Should we launch an enterprise pricing tier?

Context:
Large customers are requesting custom contracts.

Goals:
+ Increase enterprise revenue
+ Improve customer retention

Constraints:
+ Limited engineering bandwidth
+ Maintain existing customer experience
```

---

# 📚 Decision Archive

The Decision Archive displays previously completed analyses.

Each decision can show:

```text
Status
Recommendation
Risk
Scenario Count
Date
```

Users can open an individual decision to inspect the detailed analysis.

---

# 🔌 Backend Workflow

The backend is implemented using Node.js and Express.

The request flow is:

```text
HTTP Request
     │
     ▼
Express
     │
     ▼
CORS
     │
     ▼
JSON Parser
     │
     ▼
Route
     │
     ▼
Controller
     │
     ▼
Validation
     │
     ▼
Service
     │
     ▼
LangGraph
     │
     ▼
MongoDB
     │
     ▼
HTTP Response
```

---

# 🛣️ Backend Routes

The API is organized around the `/api/v1` prefix.

```text
/api/v1
```

Health routes:

```text
/api/v1/health
```

Decision routes:

```text
/api/v1/decisions
```

---

# 🔌 API

## Health Check

```http
GET /api/v1/health
```

Used to verify that the backend is running.

---

# Create Decision

```http
POST /api/v1/decisions
```

Example request:

```json
{
  "input": "Should we increase our SaaS price from ₹499 to ₹799?",
  "context": "We currently have 1200 active customers.",
  "goals": [
    "Increase recurring revenue",
    "Maintain customer retention"
  ],
  "constraints": [
    "Avoid significant churn",
    "Maintain product quality"
  ]
}
```

The backend:

```text
Request
  ↓
Zod Validation
  ↓
Decision Service
  ↓
Initial LangGraph State
  ↓
Graph Execution
  ↓
MongoDB
  ↓
Response
```

---

# Get All Decisions

```http
GET /api/v1/decisions
```

Returns previously analyzed decisions.

The frontend uses this for the:

```text
Decision Activity Stream
```

and:

```text
Decision Archive
```

---

# Get Decision By ID

```http
GET /api/v1/decisions/:id
```

Returns the complete stored analysis for a specific decision.

---

# 📦 API Response Format

Successful responses follow the structure:

```json
{
  "success": true,
  "data": {}
}
```

Failed responses follow:

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable message"
  }
}
```

This gives the frontend a consistent API contract.

---

# 🛡️ Validation

FutureLens uses Zod for request validation.

Invalid decision input is returned as:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request data"
  }
}
```

This prevents malformed input from entering the AI workflow.

---

# 🍃 Database

FutureLens uses MongoDB for decision persistence.

A completed decision stores information such as:

```text
input
context
goals
constraints
inferredDomains
requiredExpertise
scenarios
evaluation
finalInsight
challenge
status
createdAt
```

The database enables:

```text
Create Decision
      ↓
Persist Analysis
      ↓
Decision Archive
      ↓
Retrieve Previous Decisions
      ↓
Decision Memory
```

---

# 🧠 Decision Memory Architecture

Decision memory is important because strategic decisions are rarely isolated.

Conceptually:

```text
                  CURRENT DECISION
                         │
                         ▼
                  MEMORY RETRIEVER
                         │
             ┌───────────┼───────────┐
             ▼           ▼           ▼
        Past Decision  Related     Similar
          Context      Domain      Scenario
             │           │           │
             └───────────┼───────────┘
                         ▼
                  Current Analysis
```

The retrieved memory provides context for reasoning.

It does not automatically mean that a previous decision was correct.

---

# 🔁 Complete End-to-End Flow

Here is the complete flow from clicking the button to receiving the final insight:

```mermaid
sequenceDiagram

    participant U as User
    participant F as Frontend
    participant A as API
    participant S as Decision Service
    participant G as LangGraph
    participant L as LLM
    participant DB as MongoDB

    U->>F: Enter decision
    U->>F: Add context, goals, constraints

    F->>A: POST /api/v1/decisions

    A->>A: Validate request

    A->>S: createDecision()

    S->>G: Initialize decision state

    G->>L: Memory reasoning
    G->>L: Domain analysis
    G->>L: Expertise analysis
    G->>L: Scenario generation
    G->>L: Scenario evaluation
    G->>L: Final synthesis
    G->>L: Decision challenge

    G-->>S: Final graph state

    S->>DB: Save completed decision

    DB-->>S: Saved decision

    S-->>A: Decision result

    A-->>F: JSON response

    F-->>U: Display analysis
```

---

# 🧪 Complete Example

Suppose a startup enters:

```text
CORE DECISION

Should we introduce a dedicated Enterprise pricing tier?
```

Context:

```text
Current ARR is $2.4M.

Large customers are requesting:
- Custom SLAs
- SOC2 compliance
- Dedicated support
```

Goals:

```text
Increase enterprise revenue
Improve customer retention
```

Constraints:

```text
Limited engineering bandwidth
No major disruption to existing customers
```

---

## Step 1 — Memory

FutureLens retrieves relevant previous decision context.

```text
Related decisions found
        ↓
Historical context added
```

---

## Step 2 — Domain Analysis

The system identifies:

```text
Pricing
Finance
Enterprise Sales
Customer Success
Security
Risk
```

---

## Step 3 — Expertise

Required expertise:

```text
Pricing Strategy
Financial Analysis
Enterprise Sales
Customer Retention
Security / Compliance
Risk Management
```

---

## Step 4 — Scenarios

The system generates multiple plausible outcomes.

### Scenario A — Enterprise tier succeeds

```text
Enterprise customers convert
        ↓
ACV increases
        ↓
Revenue grows
        ↓
Enterprise sales becomes scalable
```

### Scenario B — Moderate success

```text
Some enterprise customers convert
        ↓
Engineering burden increases
        ↓
Revenue grows moderately
```

### Scenario C — Downside

```text
Enterprise demands increase
        ↓
Engineering resources are consumed
        ↓
Core product development slows
        ↓
Operational cost increases
```

---

# 📊 Scenario Evaluation

The system compares scenarios across decision criteria.

Example:

```text
                    Goal      Risk      Feasibility

Scenario A           9/10      4/10         8/10

Scenario B           7/10      5/10         9/10

Scenario C           4/10      9/10         5/10
```

The evaluation gives the synthesizer structured evidence for the final recommendation.

---

# 🧩 Final Synthesis

The system combines:

```text
Decision
Context
Goals
Constraints
Memory
Domains
Expertise
Scenarios
Evaluation
```

and produces a recommendation.

Example:

> Introduce an Enterprise tier, but launch it as a controlled offering with limited customization before fully committing engineering resources.

---

# 🔥 Decision Challenge

Now FutureLens attempts to break that recommendation.

Possible challenge:

```text
What if enterprise customization
becomes too expensive?

What if only a small percentage
of customers upgrade?

What if competitors offer similar
enterprise features?

What if SOC2 compliance delays
the launch?
```

The system identifies:

```text
Weak Assumptions
      +
Risks
      +
Counterarguments
      +
Change Triggers
```

---

# 💡 Final Insight

The final output is therefore not simply:

```text
YES
```

or:

```text
NO
```

Instead:

```text
RECOMMENDATION
       +
WHY
       +
SCENARIOS
       +
RISKS
       +
ASSUMPTIONS
       +
CHANGE TRIGGERS
```

This makes the output much more useful for strategic decision-making.

---

# 🆚 Traditional AI vs FutureLens

## Traditional AI

```text
             USER
              │
              ▼
             LLM
              │
              ▼
            ANSWER
```

---

## FutureLens

```mermaid
flowchart TD

    A["👤 Decision"] --> B["🧠 Memory"]

    B --> C["🔍 Domain"]

    C --> D["🎓 Expertise"]

    D --> E["🔮 Scenarios"]

    E --> F["📊 Evaluation"]

    F --> G["🧩 Recommendation"]

    G --> H["🔥 Break My Decision"]

    H --> I["⚠️ Risks + Assumptions"]

    I --> J["💡 Final Insight"]
```

The key difference is **structured reasoning orchestration**.

---

# 🤖 Why Multi-Stage AI?

FutureLens intentionally avoids putting everything into one giant prompt.

Instead:

```text
Memory Node
     ↓
Domain Node
     ↓
Expertise Node
     ↓
Scenario Node
     ↓
Evaluation Node
     ↓
Synthesis Node
     ↓
Challenge Node
```

Each stage has a focused responsibility.

This provides:

### Better separation of concerns

Each node does one job.

### Better observability

Individual stages can be inspected and debugged.

### Better extensibility

New reasoning nodes can be added without redesigning the entire application.

### Better control

The workflow is deterministic at the orchestration level even though individual AI outputs are probabilistic.

---

# 🧠 Why LangGraph?

LangGraph is useful for FutureLens because the application is fundamentally a **stateful reasoning workflow**.

The system needs to:

- Maintain shared state
- Execute multiple reasoning stages
- Pass information between stages
- Build structured outputs
- Support complex AI workflows
- Keep the reasoning process modular

LangGraph provides the graph abstraction required for this.

---

# 🛠️ Technology Stack

## Frontend

| Technology | Purpose |
|---|---|
| React | UI |
| Vite | Frontend tooling |
| Axios | API communication |
| CSS | Interface styling |

---

## Backend

| Technology | Purpose |
|---|---|
| Node.js | Runtime |
| Express | REST API |
| Mongoose | MongoDB ODM |
| Zod | Validation |
| CORS | Frontend/backend communication |

---

## AI

| Technology | Purpose |
|---|---|
| LangGraph | AI workflow orchestration |
| LLM | Reasoning and generation |
| Structured state | Information flow between nodes |

---

## Database

| Technology | Purpose |
|---|---|
| MongoDB | Decision persistence |
| Mongoose | Database modeling |

---

## Deployment

| Service | Purpose |
|---|---|
| Vercel | Frontend |
| Render | Backend |
| MongoDB | Production database |

---

# 📁 Project Structure

```text
FutureLens/
│
├── backend/
│   │
│   ├── src/
│   │   │
│   │   ├── config/
│   │   │   ├── database.js
│   │   │   └── env.js
│   │   │
│   │   ├── controllers/
│   │   │   └── decision.controller.js
│   │   │
│   │   ├── graph/
│   │   │   ├── nodes/
│   │   │   │   ├── memory-retriever.node.js
│   │   │   │   ├── domain-analyzer.node.js
│   │   │   │   ├── expertise-analyzer.node.js
│   │   │   │   ├── scenario-generator.node.js
│   │   │   │   ├── scenario-evaluator.node.js
│   │   │   │   ├── final-synthesizer.node.js
│   │   │   │   └── decision-challenger.node.js
│   │   │   │
│   │   │   ├── decision.graph.js
│   │   │   └── state.js
│   │   │
│   │   ├── memory/
│   │   │
│   │   ├── middleware/
│   │   │   └── error.middleware.js
│   │   │
│   │   ├── models/
│   │   │   └── decision.model.js
│   │   │
│   │   ├── routes/
│   │   │   ├── health.routes.js
│   │   │   └── decision.routes.js
│   │   │
│   │   ├── services/
│   │   │   └── decision.service.js
│   │   │
│   │   └── utils/
│   │       └── validation.js
│   │
│   ├── tests/
│   │
│   └── server.js
│
├── frontend/
│   │
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

---

# 🔐 Environment Variables

## Backend

Create:

```text
backend/.env
```

```env
PORT=8000
MONGODB_URI=your_mongodb_connection_string
GROQ_API_KEY=your_groq_api_key
```

---

## Frontend

Create:

```text
frontend/.env
```

```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

For production:

```env
VITE_API_BASE_URL=https://futurelens-api.onrender.com/api/v1
```

---

# 🚀 Local Development

## 1. Clone

```bash
git clone https://github.com/labhamsharma1633/FutureLens.git
```

```bash
cd FutureLens
```

---

# 2. Install Dependencies

Root:

```bash
npm install
```

Backend:

```bash
cd backend
npm install
```

Frontend:

```bash
cd ../frontend
npm install
```

---

# 3. Configure Environment

Create the backend `.env`:

```env
PORT=8000
MONGODB_URI=your_mongodb_uri
GROQ_API_KEY=your_groq_key
```

Create the frontend `.env`:

```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

---

# 4. Start Backend

```bash
cd backend
npm run dev
```

Backend:

```text
http://localhost:8000
```

---

# 5. Start Frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

Frontend:

```text
http://localhost:5173
```

---

# ☁️ Production Deployment

FutureLens is deployed using:

```text
                 INTERNET
                    │
          ┌─────────┴─────────┐
          ▼                   ▼
       VERCEL              RENDER
          │                   │
          ▼                   ▼
      FRONTEND             BACKEND
                              │
                              ▼
                           MongoDB
```

---

# 🌐 Frontend Deployment

The React/Vite application is deployed on Vercel.

Live application:

https://future-lens.vercel.app

Production environment variable:

```env
VITE_API_BASE_URL=https://futurelens-api.onrender.com/api/v1
```

---

# ⚡ Backend Deployment

The Express API is deployed on Render.

Backend:

https://futurelens-api.onrender.com

API:

```text
https://futurelens-api.onrender.com/api/v1
```

---

# 🔄 Production Request Flow

```text
User
 │
 ▼
https://future-lens.vercel.app
 │
 │ HTTPS
 ▼
https://futurelens-api.onrender.com
 │
 ▼
Express
 │
 ▼
Decision Service
 │
 ▼
LangGraph
 │
 ▼
LLM
 │
 ▼
MongoDB
 │
 ▼
Decision Result
 │
 ▼
Vercel Frontend
```

---

# 🛡️ Error Handling

FutureLens uses centralized backend error handling.

The backend handles:

### 404 Routes

```json
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "Route not found"
  }
}
```

### Validation Errors

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request data"
  }
}
```

### Internal Errors

```json
{
  "success": false,
  "error": {
    "code": "INTERNAL_SERVER_ERROR",
    "message": "Something went wrong"
  }
}
```

The frontend also normalizes backend responses and provides user-friendly network and timeout errors.

---

# 🔒 Security

Secrets are never intended to be stored inside source code.

Environment variables are used for:

```text
MongoDB credentials
LLM API keys
Production configuration
```

`.env` files should not be committed to GitHub.

Recommended `.gitignore` entries:

```text
.env
.env.local
node_modules
dist
```

---

# 🧪 Testing

The backend contains tests for the decision workflow.

Example:

```bash
node backend/tests/decision-graph.test.js
```

Testing focuses on ensuring that the graph can process a decision and produce the expected structured state.

---

# ⚠️ Limitations

FutureLens is a **decision-support system**, not a prediction engine.

Important limitations:

### AI uncertainty

LLM-generated scenarios may contain incorrect assumptions.

### Limited evidence

The quality of an analysis depends on the information provided to the system.

### Scenario uncertainty

Generated scenarios represent plausible possibilities rather than guaranteed outcomes.

### No guaranteed causality

The system cannot prove that a specific decision will cause a specific future.

Therefore, FutureLens should support human decision-making rather than replace human judgment.

---

# 🚀 Future Scope

FutureLens can evolve into a much deeper decision simulation platform.

## 1. Dynamic Stakeholder Agents

Introduce explicit stakeholder agents such as:

```text
Customer Agent
Finance Agent
Competitor Agent
Operations Agent
Security Agent
Marketing Agent
Risk Agent
```

These agents could actively disagree and negotiate.

---

## 2. External Evidence

Future versions can connect the reasoning workflow to:

```text
Web search
Company documents
Reports
Historical data
Market data
Internal knowledge bases
```

This would allow scenarios to be grounded in external evidence.

---

## 3. RAG

Decision-specific documents could be indexed and retrieved during analysis.

```text
Documents
    ↓
Embeddings
    ↓
Vector Search
    ↓
Relevant Evidence
    ↓
Decision Graph
```

---

## 4. What-If Branching

Users could modify a decision after seeing the result.

Example:

```text
₹499 → ₹799
```

Then:

```text
₹499 → ₹699
```

Then:

```text
₹499 → ₹599
```

FutureLens could compare:

```text
             ₹599       ₹699       ₹799

Revenue       🟡         🟢         🟢
Risk          🟢         🟡         🔴
Retention     🟢         🟢         🟡
Margin        🟡         🟢         🟢
```

---

## 5. Outcome Tracking

FutureLens could eventually compare:

```text
Predicted Scenario
        ↓
Actual Outcome
        ↓
Prediction Accuracy
```

This would allow the system to learn which assumptions historically proved reliable.

---

## 6. Real-Time Agent Activity

A future interface could show:

```text
🟢 Memory Agent
   Retrieving related decisions...

🔵 Domain Agent
   Identified Finance + Pricing...

🟡 Scenario Agent
   Generating alternative futures...

🟣 Critic Agent
   Challenging recommendation...

🟢 Final Agent
   Preparing decision insight...
```

---

# 🏆 Hackathon Demo Flow

The recommended live demo is:

## Step 1

Open:

```text
https://future-lens.vercel.app
```

---

## Step 2

Click:

```text
+ Stress-Test Decision
```

---

## Step 3

Enter:

```text
Should we increase our SaaS price
from ₹499 to ₹799?
```

---

## Step 4

Add context:

```text
We currently have 1200 active customers.
Our highest-value customers have low price sensitivity,
but smaller customers are more price conscious.
```

---

## Step 5

Add goals:

```text
Increase recurring revenue
Maintain customer retention
Improve margins
```

---

## Step 6

Add constraints:

```text
Avoid significant churn
Maintain customer satisfaction
Do not disrupt existing contracts
```

---

## Step 7

Click:

```text
Stress-Test This Decision
```

---

## Step 8

Explain the pipeline to the judges:

```text
User Decision
      ↓
Memory
      ↓
Domain Analysis
      ↓
Expertise
      ↓
Scenario Simulation
      ↓
Evaluation
      ↓
Recommendation
      ↓
🔥 Break My Decision
      ↓
Final Insight
```

---

# 🎤 How to Explain FutureLens in 30 Seconds

> **FutureLens is an AI Decision Intelligence platform. Instead of simply asking an LLM whether a decision is good or bad, we turn the decision into a structured LangGraph workflow. The system retrieves relevant decision memory, identifies domains and expertise, generates multiple plausible scenarios, evaluates their trade-offs, synthesizes a recommendation, and then uses an adversarial Decision Challenger to actively try to break that recommendation. The goal isn't to predict the future — it's to expose risks and assumptions before the decision becomes expensive.**

---

# 💥 What Makes It Hackathon-Worthy?

FutureLens is not simply:

```text
Prompt → LLM → Response
```

The project demonstrates:

```text
                    USER
                     │
                     ▼
                STRUCTURED
                 DECISION
                     │
                     ▼
              STATEFUL GRAPH
                     │
        ┌────────────┼────────────┐
        ▼            ▼            ▼
      MEMORY       DOMAIN      EXPERTISE
        │            │            │
        └────────────┼────────────┘
                     ▼
                SCENARIOS
                     │
                     ▼
                EVALUATION
                     │
                     ▼
               SYNTHESIS
                     │
                     ▼
             🔥 ADVERSARIAL
                CHALLENGE
                     │
                     ▼
              FINAL INSIGHT
```

The interesting part is the **orchestration and reasoning process**, not simply the use of an LLM.

---

# 🧭 Design Philosophy

FutureLens follows three principles.

## 1. Don't Predict

Generate plausible futures instead of pretending to know the future.

## 2. Don't Blindly Recommend

Every recommendation should be challengeable.

## 3. Expose Uncertainty

Surface:

```text
Risks
Assumptions
Trade-offs
Failure modes
Change triggers
```

rather than hiding uncertainty behind a confident answer.

---

# 📌 Key Takeaway

FutureLens transforms decision-making from:

```text
"What should I do?"
```

into:

```text
"What could happen?"

"What are the alternatives?"

"What assumptions are we making?"

"What could go wrong?"

"What would make us change our mind?"
```

That is the core idea behind FutureLens.

---

# 👨‍💻 Project

**FutureLens — AI Decision Intelligence**

Built with:

```text
React
Node.js
Express
LangGraph
LLM
MongoDB
Vercel
Render
```

---

# 🔗 Links

### 🚀 Live Application

https://future-lens.vercel.app

### 💻 GitHub Repository

https://github.com/labhamsharma1633/FutureLens

### ⚡ Backend API

https://futurelens-api.onrender.com

---

# ⭐ Support

If you find FutureLens interesting, consider giving the repository a ⭐.

<p align="center">

### 🔮 FutureLens

**Don't predict the future. Stress-test it.**

</p>
