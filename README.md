# RIMANENZA

**Give leftovers a second purpose.**

RIMANENZA is a material reuse platform designed to connect people and businesses with unused leftover materials to people who can put those materials to use.

## Problem

Usable leftover materials, such as wood offcuts, are often discarded because their availability, dimensions, and potential uses are not easily visible to others. This contributes to avoidable material waste.

## Proposed Solution

RIMANENZA aims to make leftover materials easier to discover and reuse through structured listings and dimension-based matching.

The initial focus is on leftover wood and offcuts.

## Planned Features

- List leftover materials with photos and details.
- Record material type, dimensions, quantity, and condition.
- Browse, search, and filter available materials.
- Match available offcuts against user requirements.
- Help users identify materials suitable for their projects.
- Estimate the amount of material reused and waste avoided.
- Explore cutting-layout optimization as an advanced feature.

*These are planned features; implementation is in progress.*

## Technology Stack

**Frontend**
- React
- Vite
- JavaScript
- CSS

**Backend**
- Python
- FastAPI
- SQLAlchemy

**Database**
- SQLite (planned)

## Project Structure

```text
RIMANENZA/
├── backend/
│   ├── app/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── __init__.py
│   │   └── main.py
│   └── requirements.txt
├── data/
├── docs/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Python 3.11 or later
- Node.js and npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Momina2004/RIMANENZA.git
cd RIMANENZA
```

### 2. Set up the backend

Create a virtual environment:

```bash
python -m venv backend/venv
```

Activate it in Windows Git Bash:

```bash
source backend/venv/Scripts/activate
```

Install dependencies:

```bash
pip install -r backend/requirements.txt
```

Start the API from the project root:

```bash
uvicorn app.main:app --reload --app-dir backend
```

API URLs:

- API: http://127.0.0.1:8000
- Interactive documentation: http://127.0.0.1:8000/docs
- Health check: http://127.0.0.1:8000/health

### 3. Set up the frontend

Open a second terminal at the project root:

```bash
cd frontend
npm install
npm run dev
```

Frontend development server:

http://localhost:5173/

## Waste Impact

Potential indicators for measuring impact include:

- Number of leftover-material listings.
- Quantity of material successfully reused.
- Estimated material waste avoided.

Impact figures will be reported only when supported by actual project data.

## Current Status

- [x] GitHub repository created.
- [x] React frontend scaffold created.
- [x] FastAPI backend scaffold created.
- [x] Backend API and health-check endpoints tested.
- [x] Initial project structure prepared.
- [ ] Material listing functionality.
- [ ] Search and filtering.
- [ ] Dimension-based matching.
- [ ] Reuse impact calculations.
- [ ] Working demonstration.

## Future Scope

- Cutting-layout optimization.
- More material categories.
- Improved matching and recommendations.
- Additional tools for estimating material reuse.

---

**RIMANENZA — Turning leftover materials into new possibilities.**