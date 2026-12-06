
# RIMANENZA

**Give leftovers a second purpose.**

RIMANENZA is a material exchange platform that helps individuals and businesses give leftover materials a second purpose. It makes reusable resources easier to discover, connects suppliers with potential users, and encourages more sustainable material practices.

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
│   ├── public/
│   │   ├── rimanenza-logo.png
│   │   └── rimanenza-favicon (1).png
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   ├── index.html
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

### 1. Clone the Repository

```bash
git clone https://github.com/Momina2004/RIMANENZA.git
cd RIMANENZA
```

### 2. Set Up the Backend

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

### 3. Set Up the Frontend

Open a second terminal at the project root:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your terminal (usually http://localhost:5173/). If that port is occupied, Vite will automatically select another port.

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
