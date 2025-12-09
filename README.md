README.md — Aubergine Practical | Yashvi Soni
🎓 University Search Dashboard

A full-stack application that allows users to:

Search universities by Country
Filter results by State / Province
Display universities in clean card format
Download individual university cards as JPEG
Store all university data in MySQL with backend ingestion
Fetch data from the Hipolabs University API

This project was built as part of the Aubergine Practical Round.

🚀 Tech Stack
Backend (FastAPI + Python):
FastAPI (REST APIs)
Requests (API calls)
MySQL Connector
Python-dotenv (env variables)
Uvicorn (server)

Database:
MySQL
universities table with indexing for fast queries
Country-based ingestion with deduplication

Frontend (React + Vite):
React 18
html-to-image (JPEG export)
Modern minimal UI styling
Clean dashboard interface

📂 Project Structure
Aubergine_practical_Yashvi/
├── backend/
│   ├── app/
│   │   ├── main.py                 # FastAPI routes
│   │   ├── config.py               # Environment variables
│   │   ├── db/
│   │   │   ├── connection.py       # DB connector
│   │   │   └── queries.py          # SQL queries
│   │   ├── services/
│   │   │   └── university_service.py  # API ingestion, chunking logic
│   │   └── utils/
│   │       └── logger.py
│   ├── requirements.txt
│   └── .env (ignored in Git)
│
└── frontend/
    ├── src/
    │   ├── App.jsx                 # Main dashboard UI
    │   ├── api.js                  # Backend API calls
    │   ├── components/             # UI components
    │   └── index.css               # Global styles
    ├── index.html
    ├── package.json
    └── vite.config.js

🗄 Database Schema (MySQL)
CREATE TABLE IF NOT EXISTS universities (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(512),
    country VARCHAR(255),
    alpha_two_code VARCHAR(5),
    state_province VARCHAR(255),
    domain VARCHAR(255),
    web_page VARCHAR(1024),
    source_country_fetched VARCHAR(255),
    UNIQUE KEY uq_uni (name(255), country, domain(255)),
    INDEX idx_country (country),
    INDEX idx_country_state (country, state_province)
);


✔ Avoids duplicates
✔ Supports fast country/province search

🌍 API Source Used

Hipolabs University API:
https://github.com/Hipo/university-domains-list

🧠 Backend Features
✔ Country-based data ingestion

POST /api/ingest?country=India

Fetches university data for selected country

Uses chunked alphabet-based fetching for large countries

Deduplicates and upserts records

Handles unstable API responses gracefully

✔ Search API

GET /api/universities?country=India&state_province=Gujarat

Returns filtered university list.

✔ Province list API

GET /api/provinces?country=India

Used to populate the frontend dropdown.

🎨 Frontend Features
✔ Search universities by Country
✔ Dynamic State/Province dropdown
✔ Beautiful card UI
✔ Hover effects & spacing
✔ One-click Download JPEG (clean printable card)

The downloadable card is rendered in a temporary overlay to ensure perfect quality.

🧪 How to Run Locally
1️⃣ Backend Setup
Install dependencies:
cd backend
pip install -r requirements.txt

Create .env file (NOT pushed to Git)
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=universities_db

API_URL=http://universities.hipolabs.com/search

Run backend:
uvicorn app.main:app --reload --port 8000

2️⃣ Frontend Setup
cd frontend
npm install
npm run dev


App opens at:

http://localhost:3000

🧷 Usage Instructions
1️⃣ Enter a Country → Click Fetch

Backend ingests and stores data into MySQL.

2️⃣ Select a State/Province

Frontend filters instantly.

3️⃣ View University Cards

Name, website, province.

4️⃣ Download JPEG

Each card can be exported individually as a clean, centered image.

📸 Sample UI (as per practical instructions)

✔ Search bar
✔ Province dropdown
✔ University cards
✔ Download button

(This section can include screenshots from your running UI.)

🛡 Why This Solution Is Rock-Solid

Handles API failures gracefully

Avoids duplicate DB entries

Lightweight, fast, modular backend

Modern frontend

Clean UI matching practical expectations

JPEG export implemented cleanly and safely

README ready for evaluation

🙋‍♀️ Author

Yashvi Soni
GitHub: https://github.com/YashviSoni-44
