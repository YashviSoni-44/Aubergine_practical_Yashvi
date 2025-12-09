import requests
import json
import urllib.parse
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry
from app.config import API_URL
from app.utils.logger import log

# Countries considered 'large' for chunking
LARGE_COUNTRIES = {"India", "United States"}

# Basic session with retries
def session_with_retries(total_retries=4, backoff_factor=0.5):
    session = requests.Session()
    retries = Retry(
        total=total_retries,
        backoff_factor=backoff_factor,
        status_forcelist=[429, 500, 502, 503, 504],
        allowed_methods=["GET"],
    )
    adapter = HTTPAdapter(max_retries=retries)
    session.mount("http://", adapter)
    session.mount("https://", adapter)
    return session

def _fetch_url(session, url, timeout=25):
    resp = session.get(url, timeout=timeout)
    resp.raise_for_status()
    # read full text and parse JSON (avoids chunk streaming issues)
    return json.loads(resp.text)

def fetch_country(country):
    session = session_with_retries()
    url = f"{API_URL}?country={urllib.parse.quote(country)}"
    log(f"Fetching: {url}")
    try:
        return _fetch_url(session, url)
    except Exception as e:
        log(f"fetch_country failed for {country}: {e}")
        # return empty list to allow server to continue
        return []

def fetch_large_country_by_letter(country):
    session = session_with_retries()
    all_results = []
    letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    for ch in letters:
        url = f"{API_URL}?country={urllib.parse.quote(country)}&name={ch}"
        log(f"Fetching chunk: {url}")
        try:
            chunk = _fetch_url(session, url)
            if chunk:
                all_results.extend(chunk)
        except Exception as e:
            log(f"chunk failed {country} {ch}: {e}")
            # continue fetching other letters
            continue

    # deduplicate by (name, domain)
    seen = set()
    dedup = []
    for u in all_results:
        key = (u.get("name"), (u.get("domains") or [None])[0])
        if key not in seen:
            seen.add(key)
            dedup.append(u)
    return dedup

def fetch_for_ingest(country):
    country = country.strip()
    if country in LARGE_COUNTRIES:
        return fetch_large_country_by_letter(country)
    return fetch_country(country)
