import Link from "next/link";

const career = [
  {
    club: "FC Dordrecht",
    team: "U21",
    position: "Left winger",
    league: "U21 Competition",
    years: "2025 – Present",
    current: true,
    captain: false,
  },
  {
    club: "Sparta Rotterdam",
    team: "U19",
    position: "Left winger",
    league: "U19 Competition",
    years: "2023 – 2025",
    current: false,
    captain: true,
  },
];

const achievements = [
  {
    title: "Regional Championship",
    result: "Winner",
    year: "2024",
  },
];

export default function CareerPage() {
  return (
    <main className="dashboard">
      <aside className="sidebar">
        <Link href="/" className="brand">
          <span className="brandMark">PV</span>
          <span>PLAYERVISION</span>
        </Link>

        <nav>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/dashboard/profile">My profile</Link>
          <Link href="/dashboard/videos">Videos</Link>
          <Link href="/dashboard/statistics">Statistics</Link>
          <Link href="/dashboard/matches">Matches</Link>
          <Link className="active" href="/dashboard/career">
            Career
          </Link>
          <Link href="/dashboard/international">
            International career
          </Link>
          <Link href="/dashboard/messages">Messages</Link>
          <Link href="/dashboard/settings">Settings</Link>
          <Link href="/login">Log out</Link>
        </nav>
      </aside>

      <section className="dashboardContent">
        <header className="dashboardTop">
          <div>
            <p className="eyebrow">FOOTBALL CAREER</p>
            <h1>Your football journey</h1>
            <p className="muted">
              Show scouts the clubs and academies you have represented.
            </p>
          </div>

          <Link className="button" href="/dashboard">
            Back to dashboard
          </Link>
        </header>

        <section className="careerGrid">

          <article className="panel">
            <p className="eyebrow">ADD CAREER ENTRY</p>
            <h2>Add club or academy</h2>

            <input placeholder="Club or academy" />
            <input placeholder="Team (U17 / U19 / First team)" />
            <input placeholder="Position" />
            <input placeholder="League / Competition" />
            <input placeholder="Start year" />
            <input placeholder="End year" />

            <div className="careerChecks">
              <label className="check">
                <input type="checkbox" />
                Current club
              </label>

              <label className="check">
                <input type="checkbox" />
                Team captain
              </label>
            </div>

            <button className="button full">
              Add career
            </button>
          </article>

          <div>

            <article className="panel">
              <p className="eyebrow">CAREER TIMELINE</p>
              <h2>Club history</h2>

              {career.map((club) => (
                <div className="timelineCard" key={club.club}>
                  <small>
                    {club.current ? "CURRENT CLUB" : "PREVIOUS CLUB"}
                  </small>

                  <h3>{club.club}</h3>

                  <p>
                    {club.team} • {club.position} • {club.league}
                  </p>

                  <strong>{club.years}</strong>

                  {club.captain && (
                    <span className="captainBadge">
                      ⭐ Team captain
                    </span>
                  )}
                </div>
              ))}
            </article>

            <article className="panel">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 20,
                }}
              >
                <div>
                  <p className="eyebrow">CAREER ACHIEVEMENTS</p>
                  <h2>Achievements</h2>
                </div>

                <button className="button secondary">
                  + Add achievement
                </button>
              </div>

              {achievements.map((item) => (
                <div className="honourItem" key={item.title}>
                  <span className="honourIcon">🏆</span>

                  <div>
                    <h3>{item.title}</h3>
                    <p>
                      {item.result} • {item.year}
                    </p>
                  </div>
                </div>
              ))}
            </article>

          </div>

        </section>
      </section>
    </main>
  );
}
