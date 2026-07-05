# VinavLuxe Backend

This folder contains the FastAPI backend for the VinavLuxe application.

## Requirements

- Python 3.10+
- PostgreSQL running locally

## Setup

From the project root:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

## Run the server

```bash
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

The API will be available at:

- http://127.0.0.1:8000/docs
- http://127.0.0.1:8000/api/health

## Notes

- The app uses the database URL from `app/config.py`.
- By default it expects a PostgreSQL database named `aiecommerce`.
- If you change the database settings, update the `database_url` value in `app/config.py`.
