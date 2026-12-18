YouTube Comments Sentiment Analysis

An interactive web application that analyzes YouTube video comments and identifies audience sentiment as Positive, Negative, or Neutral.

The project uses Natural Language Processing (NLP) techniques to understand audience reactions and visualize feedback through an interactive dashboard.

Features

YouTube Comment Extraction: Fetch comments using the YouTube Data API v3.

Sentiment Classification: Classify comments into Positive, Negative, and Neutral categories using TextBlob.

Interactive Dashboard: Visualize sentiment distribution using charts.

Sentiment Score: Calculate an overall audience sentiment score.

Keyword Analysis: Identify frequently occurring positive and negative keywords.

Comment Filtering: Search and filter comments by sentiment.

CSV Export: Download analyzed comments.

PDF Export: Generate downloadable analysis reports.

Video Information: Display video title, channel name, and thumbnail.

Tech Stack

Frontend

React.js

Vite

JavaScript

CSS

Recharts

Framer Motion

Lucide React

jsPDF

Backend

Python

FastAPI

TextBlob

Pandas

Requests

YouTube Data API v3

Project Structure

YouTube-Comments-Sentiment-Analysis/
│
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── .gitignore
└── README.md

Installation and Setup

1. Clone the Repository

git clone https://github.com/gayatri-deore/YouTube-Comments-Sentiment-Analysis.git

cd YouTube-Comments-Sentiment-Analysis

2. Backend Setup

Navigate to the backend folder:

cd backend

Install dependencies:

py -m pip install -r requirements.txt

Create a .env file inside the backend folder:

YOUTUBE_API_KEY=your_youtube_api_key

Replace the placeholder with your YouTube Data API v3 key.

Start the FastAPI server:

py -m uvicorn main:app --reload --port 8000

Backend API documentation:

https://youtube-comments-sentiment-analysis-hrri.onrender.com

3. Frontend Setup

Open another terminal:

cd frontend

Install dependencies:

npm install

Start the React development server:

npm run dev

Open the local URL displayed in your terminal, usually:

http://localhost:5173

How to Use

Start the backend and frontend servers.

Open the application in your browser.

Enter a YouTube video URL.

Click the Analyze button.

View the sentiment distribution and analysis results.

Explore positive and negative keywords.

Search and filter individual comments.

Export the results as CSV or PDF.

Sentiment Analysis

The application uses TextBlob polarity scores to classify comments.

Polarity Score

Sentiment

Greater than 0

Positive

Less than 0

Negative

Equal to 0

Neutral

Future Enhancements

Advanced NLP models for improved sentiment classification.

Multilingual YouTube comment analysis.

AI-powered audience feedback summaries.

Emotion detection.

Real-time sentiment monitoring.

Author

Gayatri Deore

AI & Data Science Student

GitHub: gayatri-deore

If you find this project useful, consider giving the repository a ⭐ on GitHub.

Note: Keep your API keys private. Never upload your .env file to GitHub.