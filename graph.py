import pandas as pd
import matplotlib.pyplot as plt

# Read CSV
df = pd.read_csv("youtube_comments_sentiment.csv")

# Count sentiments
counts = df["Sentiment"].value_counts()

# Plot bar chart
plt.figure(figsize=(6,4))
plt.bar(counts.index, counts.values)

plt.title("YouTube Comments Sentiment Analysis")
plt.xlabel("Sentiment")
plt.ylabel("Number of Comments")

plt.show()