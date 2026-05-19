
# AI-Powered Stock Market Analysis and Recommendation System

An AI-based stock market analysis platform that provides real-time stock data, financial news, live charts, and intelligent Buy/Sell/Hold recommendations using Gemini Flash AI.

---

## Features

- Real-time stock market analysis
- Live stock price tracking
- Interactive stock charts
- Company fundamentals analysis
- Financial news integration
- AI-generated Buy / Sell / Hold recommendations

---

## Technologies Used

### Frontend
- React.js
- HTML
- CSS

### Backend
- Python
- FastAPI / Flask

### APIs and Libraries
- Yahoo Finance API (yfinance)
- News API
- Gemini Flash API
- Pandas
- Plotly / Matplotlib

---

## Project Structure

```text
AI-Stock-Market-Analysis/
│
├── backend/
├── frontend/
├── screenshots/
├── README.md
├── requirements.txt
└── package.json


Run Backend
1) cd backend
2) pip install -r requirements.txt
3) uvicorn main:app --reload

Run Frontend
1) cd frontend
2) npm install
3) npm run dev

Endpoints
- http://localhost:8000/api/stock/{symbol}
- http://localhost:8000/api/predict/{symbol}
- http://localhost:8000/api/news/{symbol}

Example Symbols: RELIANCE.BSE, TCS.BSE, INFY.NSE

