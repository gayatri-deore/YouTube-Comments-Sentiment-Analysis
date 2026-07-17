import pandas as pd
from textblob import TextBlob

# Read CSV file
df = pd.read_csv("youtube_comments.csv")

# Function to classify sentiment
def get_sentiment(text):
    text = str(text)
    polarity = TextBlob(text).sentiment.polarity

    if polarity > 0:
        return "Positive"
    elif polarity < 0:
        return "Negative"
    else:
        return "Neutral"

# Apply sentiment analysis
df["Sentiment"] = df["Comment"].apply(get_sentiment)

# Save result
df.to_csv("youtube_comments_sentiment.csv", index=False)

# Display counts
print(df["Sentiment"].value_counts())

print("\nDone! File saved as youtube_comments_sentiment.csv")