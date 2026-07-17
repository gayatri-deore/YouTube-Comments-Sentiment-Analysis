from googleapiclient.discovery import build
import pandas as pd

# Enter your API Key
API_KEY = "AIzaSyCVq91CTqH_J0cD446ic_lZovGST-qBwXs"

# Video ID
VIDEO_ID = "RcGyVTAoXEU"

# Create YouTube API object
youtube = build("youtube", "v3", developerKey=API_KEY)

comments = []

request = youtube.commentThreads().list(
    part="snippet",
    videoId=VIDEO_ID,
    maxResults=100,
    textFormat="plainText"
)

while request:
    response = request.execute()

    for item in response["items"]:
        comment = item["snippet"]["topLevelComment"]["snippet"]

        comments.append({
            "Author": comment["authorDisplayName"],
            "Comment": comment["textDisplay"],
            "Likes": comment["likeCount"],
            "Published": comment["publishedAt"]
        })

    request = youtube.commentThreads().list_next(request, response)

# Save as CSV
df = pd.DataFrame(comments)
df.to_csv("youtube_comments.csv", index=False)

print("Downloaded", len(df), "comments.")
print(df.head())