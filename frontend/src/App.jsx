
import { useState } from "react";
import jsPDF from "jspdf";

import {
  LayoutDashboard,
  MessageSquare,
  Brain,
  Settings,
  Search,
  Smile,
  PlayCircle,
  Frown,
  Meh,
  Download,
  Sparkles,
  Menu,
  X,
  Filter,
  Youtube,
  ExternalLink,
  LoaderCircle,
} from "lucide-react";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";

import { motion } from "framer-motion";
import "./index.css";

const COLORS = {
  Positive: "#8b5cf6",
  Negative: "#f43f5e",
  Neutral: "#64748b",
};

function App() {
  const [videoUrl, setVideoUrl] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const total = analysis?.total_comments || 0;
  const positive = analysis?.positive || 0;
  const negative = analysis?.negative || 0;
  const neutral = analysis?.neutral || 0;

  const comments = analysis?.comments || [];

  const sentimentData = [
    {
      name: "Positive",
      value: total ? Math.round((positive / total) * 100) : 0,
      count: positive,
      color: COLORS.Positive,
    },
    {
      name: "Negative",
      value: total ? Math.round((negative / total) * 100) : 0,
      count: negative,
      color: COLORS.Negative,
    },
    {
      name: "Neutral",
      value: total ? Math.round((neutral / total) * 100) : 0,
      count: neutral,
      color: COLORS.Neutral,
    },
  ];

  const videoId = analysis?.video_id || "";

  const filteredComments = comments.filter((comment) => {
    const matchesSearch = String(comment.text || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || comment.sentiment === filter;

    return matchesSearch && matchesFilter;
  });

  const analyzeVideo = async () => {
    if (!videoUrl.trim()) {
      setError("Please enter a YouTube video URL.");
      return;
    }

    setLoading(true);
    setError("");
    setAnalysis(null);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/analyze",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            video_url: videoUrl.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Unable to analyze this video."
        );
      }

      setAnalysis(data);
      setSearch("");
      setFilter("All");
    } catch (err) {
      setError(
        err.message ||
          "Unable to connect to the backend. Check if FastAPI is running."
      );
    } finally {
      setLoading(false);
    }
  };

  // Export comments as CSV
  const exportCSV = () => {
    if (!comments.length) {
      setError("Analyze a video before exporting comments.");
      return;
    }

    const rows = [
      ["Comment", "Sentiment"],
      ...comments.map((comment) => [
        comment.text,
        comment.sentiment,
      ]),
    ];

    const csvContent = rows
      .map((row) =>
        row
          .map((cell) =>
            `"${String(cell ?? "").replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(
      ["\uFEFF" + csvContent],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "youtube_sentiment_analysis.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  // Export sentiment analysis as PDF
  const exportPDF = () => {
    if (!analysis) {
      setError("Analyze a video before downloading the PDF report.");
      return;
    }

    const doc = new jsPDF();
    let y = 20;

    doc.setFontSize(20);
    doc.text("YouTube Sentiment Analysis Report", 20, y);

    y += 15;

    doc.setFontSize(12);

    const titleLines = doc.splitTextToSize(
      `Video Title: ${analysis.video_title || "Unknown"}`,
      170
    );

    doc.text(titleLines, 20, y);
    y += titleLines.length * 7;

    doc.text(
      `Channel: ${analysis.channel_name || "Unknown"}`,
      20,
      y
    );

    y += 10;

    doc.text(`Video ID: ${analysis.video_id || "Unknown"}`, 20, y);

    y += 15;

    doc.setFontSize(16);
    doc.text("Sentiment Overview", 20, y);

    y += 10;
    doc.setFontSize(12);

    doc.text(`Total Comments: ${analysis.total_comments}`, 20, y);
    y += 8;

    doc.text(`Positive: ${analysis.positive}`, 20, y);
    y += 8;

    doc.text(`Negative: ${analysis.negative}`, 20, y);
    y += 8;

    doc.text(`Neutral: ${analysis.neutral}`, 20, y);
    y += 8;

    doc.text(
      `Sentiment Score: ${analysis.sentiment_score}/100`,
      20,
      y
    );

    y += 15;

    doc.setFontSize(16);
    doc.text("Positive Keywords", 20, y);

    y += 10;
    doc.setFontSize(11);

    (analysis.positive_keywords || []).forEach((item) => {
      if (y > 275) {
        doc.addPage();
        y = 20;
      }

      doc.text(`${item.word} (${item.count})`, 25, y);
      y += 7;
    });

    y += 10;

    if (y > 270) {
      doc.addPage();
      y = 20;
    }

    doc.setFontSize(16);
    doc.text("Negative Keywords", 20, y);

    y += 10;
    doc.setFontSize(11);

    (analysis.negative_keywords || []).forEach((item) => {
      if (y > 275) {
        doc.addPage();
        y = 20;
      }

      doc.text(`${item.word} (${item.count})`, 25, y);
      y += 7;
    });

    doc.save("YouTube_Sentiment_Report.pdf");
  };

  return (
    <div className="app">
      {/* Sidebar */}
      <aside
        className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}
      >
        <div className="brand">
          <div className="brand-icon">
            <Sparkles size={22} />
          </div>

          <div>
            <h2>
              Sentiment<span>AI</span>
            </h2>
            <p>INTELLIGENCE PLATFORM</p>
          </div>

          <button
            className="menu-toggle"
            onClick={() => setSidebarOpen(false)}
            style={{ marginLeft: "auto" }}
          >
            <X size={20} />
          </button>
        </div>

        <p className="menu-label">WORKSPACE</p>

        <nav>
          <a className="nav-item active" href="#dashboard">
            <LayoutDashboard size={19} />
            Dashboard
          </a>

          <a className="nav-item" href="#comments">
            <MessageSquare size={19} />
            Comments
          </a>

          <a className="nav-item" href="#insights">
            <Brain size={19} />
            Model Insights
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <Sparkles size={19} />
            <h3>AI-Powered Insights</h3>
            <p>
              Discover what your audience really thinks.
            </p>
          </div>

          <a className="nav-item" href="#settings">
            <Settings size={19} />
            Settings
          </a>

          <div className="profile">
            <div className="avatar">GD</div>
            <div>
              <h4>Data Analyst</h4>
              <p>Personal Workspace</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Dashboard */}
      <main className="main">
        <header className="topbar">
          <button
            className="menu-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu size={22} />
          </button>

          <div className="breadcrumb">
            Workspace <span>/</span> Dashboard
          </div>

          <div className="top-actions">
            <span className="live-status">
              <span className="live-dot"></span>
              API Connected
            </span>
          </div>
        </header>

        <section className="content" id="dashboard">
          {/* Welcome Section */}
          <motion.div
            className="welcome"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div>
              <p className="eyebrow">
                SENTIMENT INTELLIGENCE
              </p>

              <h1>
                Understand your <span>audience.</span>
              </h1>

              <p className="subtitle">
                Turn YouTube comments into meaningful insights
                with AI-powered sentiment analysis.
              </p>
            </div>

            <div
              style={{
                display: "flex",
                gap: "12px",
                flexWrap: "wrap",
              }}
            >
              <button
                className="export-button"
                onClick={exportCSV}
              >
                <Download size={17} />
                Export CSV
              </button>

              <button
                className="export-button"
                onClick={exportPDF}
              >
                <Download size={17} />
                Download PDF
              </button>
            </div>
          </motion.div>

          {/* YouTube Analyzer */}
          <div className="analyzer">
            <div className="analyzer-heading">
              <div className="PlayCircle-icon">
                <Youtube size={23} />
              </div>

              <div>
                <h3>Analyze a YouTube Video</h3>
                <p>
                  Discover the sentiment behind your audience's
                  comments.
                </p>
              </div>

              <span className="ai-badge">
                <Sparkles size={13} />
                NLP ANALYSIS
              </span>
            </div>

            <div className="search-box">
              <Youtube
                size={20}
                className="search-PlayCircle"
              />

              <input
                type="text"
                placeholder="Paste your YouTube video URL here..."
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") analyzeVideo();
                }}
              />

              <button
                onClick={analyzeVideo}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <LoaderCircle
                      size={17}
                      className="spin"
                    />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <PlayCircle size={17} />
                    Analyze Video
                  </>
                )}
              </button>
            </div>

            <p className="input-hint">
              <Sparkles size={13} />
              {loading
                ? "Fetching comments and analyzing sentiment..."
                : analysis
                ? `Analysis complete! ${total.toLocaleString()} comments processed.`
                : "Paste a YouTube video link to begin analysis."}
            </p>

            {error && (
              <p
                style={{
                  color: "#f43f5e",
                  marginTop: "12px",
                }}
              >
                {error}
              </p>
            )}
          </div>

          {/* Video Preview */}
          {analysis && videoId && (
            <div className="panel video-panel">
              <div className="video-preview">
                <img
                  src={analysis.thumbnail_url}
                  alt={analysis.video_title}
                />

                <div>
                  <span className="eyebrow">
                    ANALYZED VIDEO
                  </span>

                  <h3>{analysis.video_title}</h3>

                  <p>
                    Channel: {analysis.channel_name}
                  </p>

                  <p>
                    Video ID: {videoId}
                  </p>

                  <a
                    href={`https://www.youtube.com/watch?v=${videoId}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Watch on YouTube
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Overview */}
          <div className="section-heading">
            <div>
              <h2>Overview</h2>
              <p>
                {analysis
                  ? "Real sentiment results from analyzed comments."
                  : "Analyze a video to view its sentiment statistics."}
              </p>
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="stats-grid">
            <StatCard
              icon={<MessageSquare />}
              label="Total Comments"
              value={total.toLocaleString()}
              color="purple"
            />

            <StatCard
              icon={<Smile />}
              label="Positive Sentiment"
              value={`${sentimentData[0].value}%`}
              color="green"
            />

            <StatCard
              icon={<Frown />}
              label="Negative Sentiment"
              value={`${sentimentData[1].value}%`}
              color="red"
            />

            <StatCard
              icon={<Meh />}
              label="Neutral Sentiment"
              value={`${sentimentData[2].value}%`}
              color="blue"
            />
          </div>

          {/* Charts */}
          <div className="charts-grid">
            {/* Sentiment Distribution */}
            <div className="panel sentiment-panel">
              <div className="panel-header">
                <div>
                  <h3>Sentiment Distribution</h3>
                  <p>Audience sentiment breakdown</p>
                </div>
              </div>

              <div className="pie-container">
                <ResponsiveContainer
                  width="100%"
                  height={240}
                >
                  <PieChart>
                    <Pie
                      data={sentimentData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={75}
                      outerRadius={100}
                      paddingAngle={5}
                      stroke="none"
                    >
                      {sentimentData.map((entry, index) => (
                        <Cell
                          key={index}
                          fill={entry.color}
                        />
                      ))}
                    </Pie>

                    <Tooltip
                      contentStyle={{
                        background: "#151729",
                        border: "1px solid #292b43",
                        borderRadius: "12px",
                        color: "#fff",
                      }}
                      formatter={(value) => [`${value}%`, "Share"]}
                    />
                  </PieChart>
                </ResponsiveContainer>

                <div className="pie-center">
                  <span>Total Comments</span>
                  <strong>{total.toLocaleString()}</strong>
                </div>
              </div>

              <div className="legend">
                {sentimentData.map((item) => (
                  <div
                    className="legend-item"
                    key={item.name}
                  >
                    <span
                      className="legend-dot"
                      style={{ background: item.color }}
                    />

                    <span>{item.name}</span>

                    <strong>{item.value}%</strong>
                  </div>
                ))}
              </div>
            </div>

            {/* Sentiment Insights */}
            <div className="panel" id="insights">
              <div className="panel-header">
                <div>
                  <h3>Sentiment Insights</h3>
                  <p>Summary of audience reactions</p>
                </div>

                <span className="chart-tag">
                  Live Results
                </span>
              </div>

              <div style={{ padding: "20px 0" }}>
                {sentimentData.map((item) => (
                  <div
                    key={item.name}
                    style={{ marginBottom: "25px" }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "10px",
                      }}
                    >
                      <span>{item.name}</span>

                      <strong>
                        {item.count.toLocaleString()} comments
                      </strong>
                    </div>

                    <div
                      style={{
                        height: "10px",
                        background: "#292b43",
                        borderRadius: "10px",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${item.value}%`,
                          height: "100%",
                          background: item.color,
                          borderRadius: "10px",
                          transition: "width 0.5s ease",
                        }}
                      />
                    </div>
                  </div>
                ))}

                <div
                  style={{
                    background: "#1e1d35",
                    borderRadius: "12px",
                    padding: "18px",
                    marginTop: "25px",
                  }}
                >
                  <Sparkles
                    size={20}
                    color="#a78bfa"
                  />

                  <h3 style={{ margin: "10px 0" }}>
                    Audience Sentiment
                  </h3>

                  <p style={{ color: "#a1a1b5" }}>
                    {total === 0
                      ? "Run an analysis to discover audience sentiment."
                      : positive > negative
                      ? "Positive comments are more frequent than negative comments in this analysis."
                      : negative > positive
                      ? "Negative comments are more frequent than positive comments in this analysis."
                      : "Positive and negative comments are equally frequent in this analysis."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Audience Sentiment Score */}
          <motion.div
            className="chart-panel audience-summary"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="panel-header">
              <div>
                <h3>Audience Sentiment Score</h3>
                <p>
                  Overall audience reaction based on comment analysis
                </p>
              </div>

              <Brain size={24} color="#a78bfa" />
            </div>

            <div className="score-content">
              <div className="score-circle">
                <span>{analysis?.sentiment_score ?? 0}</span>
                <small>/ 100</small>
              </div>

              <div className="score-description">
                <h4>
                  {!analysis
                    ? "Awaiting Analysis"
                    : analysis.sentiment_score >= 70
                    ? "Positive Audience Response"
                    : analysis.sentiment_score >= 40
                    ? "Mixed Audience Response"
                    : "Negative Audience Response"}
                </h4>

                <p>
                  {!analysis
                    ? "Analyze a YouTube video to view its audience sentiment score."
                    : analysis.sentiment_score >= 70
                    ? "Most analyzed comments appear to have a favorable reaction to this video."
                    : analysis.sentiment_score >= 40
                    ? "Audience reactions are mixed, with a combination of positive, neutral, and negative feedback."
                    : "The analyzed comments show a relatively low positive sentiment score."}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Keyword Analysis */}
          <div className="charts-grid">
            {/* Positive Keywords */}
            <motion.div
              className="chart-panel"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="panel-header">
                <div>
                  <h3>Positive Keywords</h3>
                  <p>Most frequently used positive words</p>
                </div>

                <Smile size={22} color="#22c55e" />
              </div>

              <div className="keyword-cloud positive-cloud">
                {analysis?.positive_keywords?.length > 0 ? (
                  analysis.positive_keywords.map((item, index) => (
                    <span
                      key={index}
                      className="keyword positive-keyword"
                      style={{
                        fontSize: `${Math.min(14 + item.count * 2, 30)}px`,
                      }}
                    >
                      {item.word}
                      <small>{item.count}</small>
                    </span>
                  ))
                ) : (
                  <p>
                    Analyze a video to view positive keywords.
                  </p>
                )}
              </div>
            </motion.div>

            {/* Negative Keywords */}
            <motion.div
              className="chart-panel"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="panel-header">
                <div>
                  <h3>Negative Keywords</h3>
                  <p>Most frequently used negative words</p>
                </div>

                <Frown size={22} color="#ef4444" />
              </div>

              <div className="keyword-cloud negative-cloud">
                {analysis?.negative_keywords?.length > 0 ? (
                  analysis.negative_keywords.map((item, index) => (
                    <span
                      key={index}
                      className="keyword negative-keyword"
                      style={{
                        fontSize: `${Math.min(14 + item.count * 2, 30)}px`,
                      }}
                    >
                      {item.word}
                      <small>{item.count}</small>
                    </span>
                  ))
                ) : (
                  <p>
                    Analyze a video to view negative keywords.
                  </p>
                )}
              </div>
            </motion.div>
          </div>

          {/* Comments Panel */}
          <div className="panel comments-panel" id="comments">
            <div className="panel-header">
              <div>
                <h3>Analyzed Comments</h3>
                <p>
                  {filteredComments.length} comments shown
                  out of {comments.length}
                </p>
              </div>

              <button
                className="export-button"
                onClick={exportCSV}
              >
                <Download size={16} />
                Download CSV
              </button>
            </div>

            {/* Search and Filter */}
            <div
              style={{
                display: "flex",
                gap: "12px",
                flexWrap: "wrap",
                margin: "20px 0",
              }}
            >
              <div
                className="search-box"
                style={{
                  flex: "1",
                  minWidth: "200px",
                  padding: "0 15px",
                }}
              >
                <Search size={18} />

                <input
                  placeholder="Search comments..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div
                className="search-box"
                style={{
                  width: "190px",
                  padding: "0 12px",
                }}
              >
                <Filter size={17} />

                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  style={{
                    width: "100%",
                    background: "transparent",
                    border: "none",
                    outline: "none",
                    color: "#fff",
                    padding: "12px 0",
                  }}
                >
                  <option value="All">All Sentiments</option>
                  <option value="Positive">Positive</option>
                  <option value="Negative">Negative</option>
                  <option value="Neutral">Neutral</option>
                </select>
              </div>
            </div>

            {/* Comments List */}
            <div className="comments-list">
              {filteredComments.length === 0 ? (
                <p style={{ padding: "25px", color: "#a1a1b5" }}>
                  {analysis
                    ? "No matching comments found."
                    : "Analyze a video to see comments here."}
                </p>
              ) : (
                filteredComments.map((comment, index) => (
                  <div
                    className="comment-row"
                    key={index}
                  >
                    <div className="comment-avatar">
                      <MessageSquare size={17} />
                    </div>

                    <p>{comment.text}</p>

                    <span
                      className={`sentiment-tag ${
                        String(comment.sentiment || "Neutral").toLowerCase()
                      }`}
                    >
                      {comment.sentiment}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Footer */}
          <footer>
            <span>
              SentimentAI <span className="footer-dot">●</span>
              YouTube Analytics
            </span>

            <span>
              Powered by Python, FastAPI, TextBlob & React
            </span>
          </footer>
        </section>
      </main>
    </div>
  );
}

function StatCard({ icon, label, value, color }) {
  return (
    <motion.div
      className="stat-card"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <div className={`stat-icon ${color}`}>
        {icon}
      </div>

      <p>{label}</p>

      <div className="stat-bottom">
        <h2>{value}</h2>
      </div>

      <small>Based on analyzed comments</small>
    </motion.div>
  );
}

export default App;
