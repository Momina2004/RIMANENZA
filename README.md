
# RIMANENZA

**Give leftovers a second purpose.**

RIMANENZA is a material reuse platform that helps people and businesses share leftover materials and connect with others who can reuse them.

## The Problem

Usable leftover materials are often discarded because people who could use them don't know they're available. RIMANENZA makes these resources easier to discover and helps connect suppliers with potential buyers.

## Features

- List leftover materials with category, description, quantity, unit, location, and optional price.
- Add a WhatsApp number so interested users can contact the supplier directly.
- Browse, search, and filter available material listings.
- Find potential matches based on material name, category, quantity, unit, and location.
- View listings and matching results through a web interface.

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
- SQLite

## Project Structure

```text
RIMANENZA/
├── backend/
│   ├── app/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── schemas/
│   │   ├── database.py
│   │   └── main.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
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

Install the backend dependencies:

```bash
pip install -r backend/requirements.txt
```

Start the API from the project root:

```bash
uvicorn app.main:app --reload --app-dir backend
```

The backend will be available at:

- API: http://127.0.0.1:8000
- Interactive API documentation: http://127.0.0.1:8000/docs
- Health check: http://127.0.0.1:8000/health

### 3. Set up the frontend

Open a second terminal at the project root:

```bash
cd frontend
npm install
npm run dev
```

Open the frontend at:

http://localhost:5173/

## Current Status

The current prototype includes material listings, browsing and filtering, rule-based matching, and WhatsApp supplier contact. Matching results are based on listing details and are not AI-generated.

## Future Scope

- Material dimensions and condition details.
- Photo uploads for listings.
- Reuse impact estimates based on actual platform activity.
- Cutting-layout optimization.
- More material categories and improved matching.

---

**RIMANENZA — Turning leftovers into opportunities.**
