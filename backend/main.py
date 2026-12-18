
import os
import re
import requests
from collections import Counter
import re
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from textblob import TextBlob

load_dotenv()

app = FastAPI(title="YouTube Sentiment Analysis API")


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://you-tube-comments-sentiment-analysi.vercel.app"
    ],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)
API_KEY = os.getenv("YOUTUBE_API_KEY")


class VideoRequest(BaseModel):
    video_url: str


def get_video_id(url):
    patterns = [
        r"(?:youtube\.com/watch\?v=|youtu\.be/|youtube\.com/embed/|youtube\.com/shorts/)([\w-]{11})"
    ]

    for pattern in patterns:
        match = re.search(pattern, url)

        if match:
            return match.group(1)

    if re.fullmatch(r"[\w-]{11}", url):
        return url

    return None


def get_sentiment(comment):
    polarity = TextBlob(str(comment)).sentiment.polarity

    if polarity > 0:
        return "Positive"

    elif polarity < 0:
        return "Negative"

    return "Neutral"


STOP_WORDS = {
    "the", "is", "a", "an", "and", "or", "to", "of", "in",
    "it", "this", "that", "for", "on", "with", "was", "are",
    "you", "your", "i", "we", "they", "he", "she", "my",
    "me", "our", "be", "have", "has", "had", "but", "not",
    "so", "very", "just", "do", "does", "did", "at", "as",
    "from", "by", "if", "what", "when", "who", "how", "can",
    "will", "would", "could", "all", "about", "more", "one",
    "like", "get", "got", "their", "his", "her", "been",
    "it's", "im", "dont", "dont", "youtube", "video"
}


def get_keywords(comments, sentiment):
    words = []

    for comment in comments:
        if comment["sentiment"] == sentiment:
            text = comment["text"].lower()

            extracted_words = re.findall(
                r"\b[a-z]{3,}\b",
                text
            )

            for word in extracted_words:
                if word not in STOP_WORDS:
                    words.append(word)

    word_counts = Counter(words)

    return [
        {"word": word, "count": count}
        for word, count in word_counts.most_common(10)
    ]

def fetch_comments(video_id):
    if not API_KEY:
        raise HTTPException(
            status_code=500,
            detail="YouTube API key is missing in backend .env file"
        )

    comments = []
    next_page_token = None

    while len(comments) < 500:
        params = {
            "part": "snippet",
            "videoId": video_id,
            "key": API_KEY,
            "maxResults": 100,
            "textFormat": "plainText",
        }

        if next_page_token:
            params["pageToken"] = next_page_token

        response = requests.get(
            "https://www.googleapis.com/youtube/v3/commentThreads",
            params=params,
            timeout=30,
        )

        data = response.json()

        if response.status_code != 200:
            error_message = data.get("error", {}).get(
                "message", "Unable to fetch YouTube comments"
            )
            raise HTTPException(
                status_code=400,
                detail=error_message
            )

        for item in data.get("items", []):
            comment = item["snippet"]["topLevelComment"]["snippet"]["textDisplay"]
            comments.append(comment)

        next_page_token = data.get("nextPageToken")

        if not next_page_token:
            break

    return comments


@app.get("/")
def home():
    return {
        "message": "YouTube Sentiment Analysis API is running"
    }


@app.post("/analyze")
def analyze_video(request: VideoRequest):
    video_id = get_video_id(request.video_url)

    # Fetch YouTube video metadata
    video_info_url = "https://www.googleapis.com/youtube/v3/videos"

    video_info_params = {
        "part": "snippet",
        "id": video_id,
        "key": API_KEY
    }

    video_info_response = requests.get(
        video_info_url,
        params=video_info_params
    )

    video_info_response.raise_for_status()

    video_info = video_info_response.json()

    if not video_info.get("items"):
        raise HTTPException(
            status_code=404,
            detail="YouTube video not found."
        )

    snippet = video_info["items"][0]["snippet"]

    video_title = snippet["title"]
    channel_name = snippet["channelTitle"]
    thumbnail_url = snippet["thumbnails"]["high"]["url"]

    comments = fetch_comments(video_id)

    if not comments:
        raise HTTPException(
            status_code=404,
            detail="No comments found for this video"
        )

    results = []

    for comment in comments:
        sentiment = get_sentiment(comment)

        results.append({
            "text": comment,
            "sentiment": sentiment,
        })

    positive = sum(
        1 for item in results if item["sentiment"] == "Positive"
    )

    negative = sum(
        1 for item in results if item["sentiment"] == "Negative"
    )

    neutral = sum(
        1 for item in results if item["sentiment"] == "Neutral"
    )

    total = len(results)
    sentiment_score = round(
    (positive + neutral * 0.5) / total * 100,
    2
)
    positive_keywords = get_keywords(results, "Positive")
    negative_keywords = get_keywords(results, "Negative")

    return {
        "video_id": video_id,
        "total_comments": total,
        "positive": positive,
        "negative": negative,
        "neutral": neutral,
        "positive_percentage": round(positive / total * 100, 2),
        "negative_percentage": round(negative / total * 100, 2),
        "neutral_percentage": round(neutral / total * 100, 2),
        "comments": results,
        "video_title": video_title,
        "channel_name": channel_name,
        "thumbnail_url": thumbnail_url,
        "positive_keywords": positive_keywords,
        "negative_keywords": negative_keywords,
        "sentiment_score": sentiment_score,

    }


