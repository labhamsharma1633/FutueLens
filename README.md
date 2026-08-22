# 🔮 FutureLens — AI Time Traveler for High-Stakes Decisions

> **Don't predict the future. Stress-test it.**

FutureLens is an AI-powered **Decision Intelligence platform** that helps users understand the possible consequences of important decisions before making them.

Instead of asking a single AI model:

> "Should I do this?"

FutureLens creates a structured decision analysis using **scenario simulation, stakeholder perspectives, adversarial reasoning, risk evaluation, and persistent decision memory**.

The goal is not to predict one certain future.

The goal is to generate and compare **plausible futures**, identify hidden assumptions, challenge recommendations, and help users make more informed decisions.

---

## 🚀 The Problem

Most AI assistants answer decisions with a single recommendation.

For example:

> "Should I increase my product price from ₹499 to ₹799?"

A normal AI assistant might respond:

> "Increasing the price could improve revenue but may reduce customer demand."

That's useful, but it doesn't really **stress-test the decision**.

Important decisions involve:

- multiple stakeholders
- competing objectives
- uncertainty
- hidden assumptions
- financial constraints
- second-order effects
- different possible outcomes

FutureLens approaches the problem differently.

---

# 🧠 How FutureLens Works

A decision passes through a structured AI reasoning pipeline:

```text
                    USER DECISION
                          │
                          ▼
                 ┌─────────────────┐
                 │ MEMORY RETRIEVER│
                 └────────┬────────┘
                          │
                          ▼
                 ┌─────────────────┐
                 │ DOMAIN ANALYZER │
                 └────────┬────────┘
                          │
                          ▼
              ┌───────────────────────┐
              │ EXPERTISE ANALYZER    │
              └───────────┬───────────┘
                          │
                          ▼
              ┌───────────────────────┐
              │ SCENARIO GENERATOR    │
              └───────────┬───────────┘
                          │
                          ▼
              ┌───────────────────────┐
              │ SCENARIO EVALUATOR    │
              └───────────┬───────────┘
                          │
                          ▼
              ┌───────────────────────┐
              │ FINAL SYNTHESIZER     │
              └───────────┬───────────┘
                          │
                          ▼
              ┌───────────────────────┐
              │ DECISION CHALLENGER   │
              └───────────┬───────────┘
                          │
                          ▼
                   FINAL INSIGHT
🔥 Key Features
1. Decision Analysis

Users provide:

Core decision
Context
Goals
Constraints

FutureLens analyzes the decision and determines relevant domains and expertise.

2. Scenario Simulation

Instead of generating a single answer, FutureLens creates multiple possible scenarios.

For example:

Decision:
Increase SaaS price from ₹499 → ₹799

            │
            ├── Upside Scenario
            │
            ├── Expected Scenario
            │
            └── Downside Scenario

Each scenario is evaluated independently.

3. Multi-Criteria Evaluation

Each scenario is evaluated against:

Goal alignment
Risk level
Feasibility
Reasoning

Example:

Scenario              Goal    Risk    Feasibility
--------------------------------------------------
Premium Adoption       9/10    4/10      8/10
Moderate Churn         7/10    6/10      9/10
High Customer Loss     4/10    9/10      6/10

This allows users to understand why one scenario is stronger than another.

🧨 Break My Decision

One of the core differentiating features of FutureLens is the Decision Challenger.

Instead of blindly supporting the recommendation, the system actively tries to challenge it.

It identifies:

Counterarguments

Arguments against the recommendation.

Weak Assumptions

Assumptions that may not hold in reality.

Overlooked Risks

Risks that may have been missed during the initial analysis.

What Would Change the Recommendation?

Specific conditions that could cause the recommendation to change.

Example:

RECOMMENDATION

Increase price to ₹799

        ↓

BREAK MY DECISION

Counterargument:
Competitors offer similar products at ₹599.

Weak assumption:
Existing customers will accept the price increase.

Overlooked risk:
Higher churn could offset increased margins.

What would change the recommendation:
If churn exceeds 18%, reconsider the pricing strategy.

The recommendation therefore has to survive adversarial testing.

🧠 Decision Memory

FutureLens doesn't treat every decision as completely isolated.

Previous decisions are stored and can be retrieved as historical context.

The system can use:

previous decisions
previous recommendations
previous reasoning
inferred domains
required expertise

to provide relevant historical context for future decisions.

However, previous decisions are treated as context rather than truth.

The system is explicitly instructed not to blindly repeat previous recommendations.

🏗️ Architecture
                         ┌──────────────┐
                         │    React     │
                         │   Frontend   │
                         └──────┬───────┘
                                │
                                │ REST API
                                ▼
                         ┌──────────────┐
                         │   Express    │
                         │   Backend    │
                         └──────┬───────┘
                                │
                                ▼
                    ┌──────────────────────┐
                    │     LangGraph        │
                    │ Decision Workflow    │
                    └──────────┬───────────┘
                               │
          ┌────────────────────┼────────────────────┐
          ▼                    ▼                    ▼
   Memory Retriever     Scenario Engine      Decision Challenger
          │                    │                    │
          └────────────────────┼────────────────────┘
                               ▼
                         ┌──────────────┐
                         │     LLM      │
                         └──────────────┘
                               │
                               ▼
                         ┌──────────────┐
                         │   MongoDB    │
                         └──────────────┘
🧩 LangGraph Workflow

The core decision workflow is implemented using LangGraph.

START
  │
  ▼
Memory Retriever
  │
  ▼
Domain Analyzer
  │
  ▼
Expertise Analyzer
  │
  ▼
Scenario Generator
  │
  ▼
Scenario Evaluator
  │
  ▼
Final Synthesizer
  │
  ▼
Decision Challenger
  │
  ▼
END

Each node has a focused responsibility rather than asking one model to perform the entire task.

🛠️ Tech Stack
Frontend
React
Vite
Axios
CSS
Responsive UI
Backend
Node.js
Express.js
MongoDB
Mongoose
Zod
AI / Orchestration
LangGraph
LLM structured outputs
Multi-stage decision reasoning
Adversarial decision analysis
Deployment
Vercel — Frontend
Render — Backend
MongoDB — Database
📁 Project Structure
FutureLens/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── graph/
│   │   │   ├── nodes/
│   │   │   │   ├── domain-analyzer.node.js
│   │   │   │   ├── expertise-analyzer.node.js
│   │   │   │   ├── scenario-generator.node.js
│   │   │   │   ├── scenario-evaluator.node.js
│   │   │   │   ├── final-synthesizer.node.js
│   │   │   │   ├── memory-retriever.node.js
│   │   │   │   └── decision-challenger.node.js
│   │   │   ├── decision.graph.js
│   │   │   └── state.js
│   │   ├── memory/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   │
│   ├── tests/
│   └── server.js
│
├── frontend/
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
├── package.json
└── README.md
🔌 API
Health Check
GET /api/v1/health
Create Decision
POST /api/v1/decisions

Example request:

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
Get All Decisions
GET /api/v1/decisions
Get Decision
GET /api/v1/decisions/:id
⚙️ Local Development
1. Clone the repository
git clone https://github.com/labhamsharma1633/FutureLens.git
cd FutureLens
2. Install dependencies
npm install

Install backend dependencies:

cd backend
npm install

Install frontend dependencies:

cd ../frontend
npm install
3. Configure Environment Variables
Backend

Create:

backend/.env

Example:

PORT=8000
MONGODB_URI=your_mongodb_connection_string
GROQ_API_KEY=your_groq_api_key
Frontend

Create:

frontend/.env
VITE_API_BASE_URL=http://localhost:8000/api/v1

Never commit API keys or database credentials.

▶️ Run the Project

From the root directory:

npm run dev

Frontend:

http://localhost:5173

Backend:

http://localhost:8000
☁️ Production Deployment
Frontend

The frontend is deployed using Vercel.

Set:

VITE_API_BASE_URL=https://futurelens-api.onrender.com/api/v1
Backend

The backend is deployed using Render.

Required environment variables:

MONGODB_URI=...
GROQ_API_KEY=...

Render automatically provides the production PORT.

🔐 Security

Environment secrets should never be committed to Git.

The following files should remain ignored:

.env
.env.*
node_modules/
dist/
🎯 Example Use Cases

FutureLens can be used for decisions across multiple domains.

🏢 Business

Should we increase our SaaS price from ₹499 to ₹799?

🎓 Education

Should our college remove mandatory attendance?

💻 Technology

Should we migrate from MongoDB to PostgreSQL?

🏥 Healthcare

Should we reduce waiting-room capacity?

🏙️ Policy

What could happen if a city bans petrol vehicles?

The system is designed to analyze the decision structure, not just answer questions from one specific domain.

⚠️ Important Design Principle

FutureLens does not claim to predict the future.

Instead, it generates:

Plausible future scenarios based on the provided decision, context, goals, constraints, assumptions, and available historical information.

Every recommendation should therefore be treated as decision support, not certainty.

🧪 Testing

Backend graph tests are located in:

backend/tests/

Example:

node backend/tests/decision-graph.test.js
🏆 Why FutureLens?

Traditional AI:

Question
   ↓
LLM
   ↓
Answer

FutureLens:

Decision
   ↓
Memory
   ↓
Domain Analysis
   ↓
Expertise Analysis
   ↓
Scenario Generation
   ↓
Scenario Evaluation
   ↓
Recommendation
   ↓
Adversarial Challenge
   ↓
Risks + Trade-offs + Triggers
   ↓
Decision Insight

The goal is simple:

Don't just ask AI what you should do. Ask AI to challenge the decision before you make it.

🚀 Future Roadmap

FutureLens can evolve into a deeper AI simulation environment with:

 Dynamic stakeholder agents
 Real-time agent debates
 External research and web evidence
 Document/RAG-based decision context
 Historical decision comparison
 Decision versioning
 What-if scenario branching
 Live simulation timeline
 Decision confidence tracking
 Outcome tracking against previous predictions
 Human-in-the-loop approval
 Observability and evaluation dashboards
👨‍💻 Built For

FutureLens was built as a hackathon project exploring how multi-stage AI reasoning and agent orchestration can improve decision-making under uncertainty.
