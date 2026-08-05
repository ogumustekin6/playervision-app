import Link from "next/link";

const videos = [
  {
    title: "2026 Highlights",
    opponent: "vs Ajax U19",
    duration: "04:36",
    featured: true,
  },
  {
    title: "Goals & Assists",
    opponent: "vs PSV U19",
    duration: "03:14",
    featured: false,
  },
  {
    title: "Skills Compilation",
    opponent: "Season 2025/2026",
    duration: "05:58",
    featured: false,
  },
];

export default function VideosPage() {
  return (
    <main className="dashboard">
      <aside className="sidebar">
        <Link className="brand" href="/">
          <span className="brandMark">PV</span>
          <span>PLAYERVISION</span>
        </Link>

        <nav>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/dashboard/profile">My profile</Link>
          <Link className="active" href="/dashboard/videos">
            Videos
          </Link>
          <Link href="/dashboard/statistics">Statistics</Link>
          <Link href="/dashboard/matches">Matches</Link>
          <Link href="/dashboard/career">Career</Link>
          <Link href="/dashboard/messages">Messages</Link>
          <Link href="/dashboard/settings">Settings</Link>
        </nav>
      </aside>

      <section className="dashboardContent">
        <header className="dashboardTop">
          <div>
            <p className="eyebrow">PLAYER VIDEOS</p>
            <h1>Video Showcase</h1>
            <p className="muted">
              Upload your YouTube highlights and impress clubs worldwide.
            </p>
          </div>

          <button className="button">
            + Add YouTube Video
          </button>
        </header>

        <section className="panel">
          <h2>Featured Highlight</h2>

          <div
            style={{
              marginTop: 20,
              height: 420,
              borderRadius: 20,
              background:
                "linear-gradient(135deg,#1d4ed8,#7c3aed)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "70px",
              color: "white",
            }}
          >
            ▶
          </div>

          <h3 style={{ marginTop: 20 }}>
            Best Highlights 2026
          </h3>

          <p className="muted">
            Paste your YouTube link here and this player will automatically appear.
          </p>
        </section>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))",
            gap: "25px",
            marginTop: "35px",
          }}
        >
          {videos.map((video) => (
            <article className="panel" key={video.title}>
              <div
                style={{
                  height: 180,
                  borderRadius: 15,
                  background:
                    "linear-gradient(135deg,#2563eb,#8b5cf6)",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  color: "#fff",
                  fontSize: 50,
                }}
              >
                ▶
              </div>

              <h3 style={{ marginTop: 18 }}>
                {video.title}
              </h3>

              <p className="muted">
                {video.opponent}
              </p>

              <small>{video.duration}</small>
            </article>
          ))}
        </section>
      </section>
    </main>
  );
}
