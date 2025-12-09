from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware

from typing import Optional
from app.db.connection import get_connection
from app.db import queries
from app.services.university_service import fetch_for_ingest
from app.utils.logger import log
import urllib.parse

app = FastAPI(title="University Importer API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # or ["http://localhost:3000"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def startup():
    # Ensure table exists
    conn = get_connection()
    cur = conn.cursor()
    cur.execute(queries.CREATE_TABLE_SQL)
    conn.commit()
    cur.close()
    conn.close()
    log("DB initialized (table ensured).")

def _transform_to_row(u, source_country):
    return (
        u.get("name"),
        u.get("country"),
        u.get("alpha_two_code"),
        u.get("state-province"),
        (u.get("domains") or [None])[0],
        (u.get("web_pages") or [None])[0],
        source_country
    )

@app.post("/api/ingest")
def ingest(country: str = Query(..., min_length=1)):
    country = country.strip()
    if not country:
        raise HTTPException(status_code=400, detail="country required")

    data = fetch_for_ingest(country)
    if not isinstance(data, list):
        raise HTTPException(status_code=500, detail="invalid data from upstream")

    rows = [_transform_to_row(u, country) for u in data]

    inserted = 0
    try:
        conn = get_connection()
        cur = conn.cursor()
        if rows:
            # batch upsert
            cur.executemany(queries.UPSERT_SQL, rows)
            inserted = cur.rowcount
            conn.commit()
        cur.close()
        conn.close()
    except Exception as e:
        log(f"DB error during upsert: {e}")
        raise HTTPException(status_code=500, detail="db error")

    return {"status": "ok", "fetched": len(data), "upserted_rows": inserted}

@app.get("/api/universities")
def get_universities(country: str = Query(..., min_length=1), state_province: Optional[str] = None):
    conn = get_connection()
    cur = conn.cursor(dictionary=True)
    if state_province is None or state_province.strip() == "":
        cur.execute("SELECT name, country, state_province, domain, web_page FROM universities WHERE country=%s ORDER BY name", (country,))
    else:
        cur.execute("SELECT name, country, state_province, domain, web_page FROM universities WHERE country=%s AND state_province=%s ORDER BY name", (country, state_province))
    rows = cur.fetchall()
    cur.close()
    conn.close()
    return {"count": len(rows), "results": rows}

@app.get("/api/provinces")
def get_provinces(country: str = Query(..., min_length=1)):
    conn = get_connection()
    cur = conn.cursor()
    cur.execute("SELECT DISTINCT state_province FROM universities WHERE country=%s ORDER BY state_province", (country,))
    rows = [r[0] for r in cur.fetchall() if r[0] is not None and r[0] != ""]
    cur.close()
    conn.close()
    return {"count": len(rows), "provinces": rows}
