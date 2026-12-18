# YouTube Comments Sentiment Analysis

An interactive web application that analyzes YouTube video comments and identifies audience sentiment as Positive, Negative, or Neutral.

The project uses Natural Language Processing (NLP) techniques to understand audience reactions and visualize feedback through an interactive dashboard.

## Features

- **YouTube Comment Extraction:** Fetch comments using the YouTube Data API v3.
- **Sentiment Classification:** Classify comments into Positive, Negative, and Neutral categories using TextBlob.
- **Interactive Dashboard:** Visualize sentiment distribution using charts.
- **Sentiment Score:** Calculate an overall audience sentiment score.
- **Keyword Analysis:** Identify frequently occurring positive and negative keywords.
- **Comment Filtering:** Search and filter comments by sentiment.
- **CSV Export:** Download analyzed comments.
- **PDF Export:** Generate downloadable analysis reports.
- **Video Information:** Display video title, channel name, and thumbnail.

## Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Recharts
- Framer Motion
- Lucide React
- jsPDF

### Backend
- Python
- FastAPI
- TextBlob
- Pandas
- Requests
- YouTube Data API v3

## Project Structure

```text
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
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/gayatri-deore/YouTube-Comments-Sentiment-Analysis.git
```

```bash
cd YouTube-Comments-Sentiment-Analysis
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
py -m pip install -r requirements.txt
```

Create a `.env` file inside the backend folder:

```env
YOUTUBE_API_KEY=your_youtube_api_key
```

Replace the placeholder with your YouTube Data API v3 key.

Start the FastAPI server:

```bash
py -m uvicorn main:app --reload --port 8000
```

Backend API documentation:

http://127.0.0.1:8000/docs

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

http://localhost:5173

## How to Use

1. Start the backend and frontend servers.
2. Open the application in your browser.
3. Enter a YouTube video URL.
4. Click the Analyze button.
5. View the sentiment distribution and analysis results.
6. Explore positive and negative keywords.
7. Search and filter individual comments.
8. Export the results as CSV or PDF.

## Sentiment Analysis

The application uses TextBlob polarity scores to classify comments.

| Polarity Score | Sentiment |
|---|---|
| Greater than 0 | Positive |
| Less than 0 | Negative |
| Equal to 0 | Neutral |

## Future Enhancements

- Advanced NLP models for improved sentiment classification.
- Multilingual YouTube comment analysis.
- AI-powered audience feedback summaries.
- Emotion detection.
- Real-time sentiment monitoring.

## Application Screenshots

### Sentiment Analysis Dashboard

<img width="1887" height="907" alt="Dashboard1" src="https://github.com/user-attachments/assets/54cd13f5-597e-4c63-b01f-ed54e9170ffd" />
<img width="1882" height="902" alt="Dashboard2" src="https://github.com/user-attachments/assets/cb903f9a-4b59-4ee1-a68a-05c8610bfb6c" />
<img width="1887" height="902" alt="Dashboard3" src="https://github.com/user-attachments/assets/8accef58-a153-4744-8b8f-3d8d3beab2ba" />


## Author

**Gayatri Deore**

AI & Data Science Student

GitHub: [gayatri-deore](https://github.com/gayatri-deore)

---

If you find this project useful, consider giving the repository a ⭐ on GitHub.

**Note:** Keep your API keys private. Never upload your `.env` file to GitHub.
