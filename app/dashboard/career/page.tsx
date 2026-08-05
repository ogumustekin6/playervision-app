"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import "../dashboard.css";

type CareerEntry = {
  id: number;
  club: string;
  team: string;
  position: string;
  competition: string;
  startYear: string;
  endYear: string;
  current: boolean;
  description: string;
};

export default function CareerPage() {
  const [entries, setEntries] = useState<CareerEntry[]>([
    {
      id: 1,
      club: "FC Dordrecht",
      team: "U21",
      position: "Left winger",
      competition: "U21 Competition",
      startYear: "2025",
      endYear: "",
      current: true,
      description: "Current club.",
    },
    {
      id: 2,
      club: "Sparta Rotterdam",
      team: "U19",
      position: "Left winger",
      competition: "U19 Competition",
      startYear: "2023",
      endYear: "2025",
      current: false,
      description: "Youth development period.",
    },
  ]);

  const [club, setClub] = useState("");
  const [team, setTeam] = useState("");
  const [position, setPosition] = useState("");
  const [competition, setCompetition] = useState("");
  const [startYear, setStartYear] = useState("");
  const [endYear, setEndYear] = useState("");
  const [current, setCurrent] = useState(false);
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newEntry: CareerEntry = {
      id: Date.now(),
      club,
      team,
      position,
      competition,
      startYear,
      endYear: current ? "" : endYear,
      current,
      description,
    };

    setEntries((currentEntries) => [newEntry, ...currentEntries]);

    setClub("");
    setTeam("");
    setPosition("");
    setCompetition("");
    setStartYear("");
    setEndYear("");
    setCurrent(false);
    setDescription("");
    setMessage("Career entry added.");
  }

  function removeEntry(id: number) {
    setEntries((currentEntries) =>
      currentEntries.filter((entry) => entry.id !== id)
    );
  }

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
              Show scouts the clubs, academies and teams you have played for.
            </p>
          </div>

          <Link className="button secondary" href="/dashboard">
            Back to dashboard
          </Link>
        </header>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(320px, 0.85fr) minmax(480px, 1.4fr)",
            gap: "24px",
          }}
        >
          <article className="panel">
            <p className="eyebrow">ADD CAREER ENTRY</p>
            <h2>Add club or academy</h2>

            <form
              onSubmit={handleSubmit}
              style={{
                display: "grid",
                gap: "16px",
                marginTop: "24px",
              }}
            >
              <label>
                Club or academy
                <input
                  type="text"
                  placeholder="For example: VV Papendrecht"
                  value={club}
                  onChange={(event) => setClub(event.target.value)}
                  required
                />
              </label>

              <div className="twoColumns">
                <label>
                  Team
                  <input
                    type="text"
                    placeholder="U17, U21 or First team"
                    value={team}
                    onChange={(event) => setTeam(event.target.value)}
                  />
                </label>

                <label>
                  Position
                  <input
                    type="text"
                    placeholder="LW"
                    value={position}
                    onChange={(event) => setPosition(event.target.value)}
                  />
                </label>

                <label>
                  Competition
                  <input
                    type="text"
                    placeholder="Competition name"
                    value={competition}
                    onChange={(event) => setCompetition(event.target.value)}
                  />
                </label>

                <label>
                  Start year
                  <input
                    type="number"
                    min="1990"
                    max="2100"
                    placeholder="2023"
                    value={startYear}
                    onChange={(event) => setStartYear(event.target.value)}
                    required
                  />
                </label>

                <label>
                  End year
                  <input
                    type="number"
                    min="1990"
                    max="2100"
                    placeholder="2025"
                    value={endYear}
                    onChange={(event) => setEndYear(event.target.value)}
                    disabled={current}
                  />
                </label>

                <label className="check">
                  <input
                    type="checkbox"
                    checked={current}
                    onChange={(event) => setCurrent(event.target.checked)}
                  />
                  This is my current club
                </label>
              </div>

              <label>
                Short description
                <textarea
                  rows={5}
                  maxLength={500}
                  placeholder="Optional: academy experience, championship, captaincy or development."
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                />
              </label>

              {message && (
                <p className="formMessage successMessage">{message}</p>
              )}

              <button className="button full" type="submit">
                Add to career
              </button>
            </form>
          </article>

          <article className="panel">
            <div className="panelHeader">
              <div>
                <p className="eyebrow">CAREER TIMELINE</p>
                <h2>Club history</h2>
              </div>

              <span className="taskCount">{entries.length} entries</span>
            </div>

            <div style={{ display: "grid", gap: "18px" }}>
              {entries.map((entry) => (
                <article
                  key={entry.id}
                  style={{
                    position: "relative",
                    padding: "22px",
                    border: "1px solid var(--border)",
                    borderRadius: "18px",
                    background: "rgba(255,255,255,.035)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "20px",
                    }}
                  >
                    <div>
                      <span
                        style={{
                          display: "inline-block",
                          marginBottom: "10px",
                          color: entry.current ? "#7ce7c5" : "#75c7ff",
                          fontSize: "12px",
                          fontWeight: 800,
                          letterSpacing: "1px",
                        }}
                      >
                        {entry.current ? "CURRENT CLUB" : "PREVIOUS CLUB"}
                      </span>

                      <h3 style={{ margin: "0 0 8px", fontSize: "22px" }}>
                        {entry.club}
                      </h3>

                      <p className="muted" style={{ margin: 0 }}>
                        {[entry.team, entry.position, entry.competition]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    </div>

                    <strong>
                      {entry.startYear} –{" "}
                      {entry.current ? "Present" : entry.endYear || "Unknown"}
                    </strong>
                  </div>

                  {entry.description && (
                    <p
                      className="muted"
                      style={{ margin: "18px 0 0", lineHeight: 1.6 }}
                    >
                      {entry.description}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => removeEntry(entry.id)}
                    style={{
                      marginTop: "18px",
                      border: 0,
                      background: "transparent",
                      color: "#ff8fa1",
                      cursor: "pointer",
                    }}
                  >
                    Remove
                  </button>
                </article>
              ))}
            </div>
          </article>
        </section>
      </section>
    </main>
  );
}
