"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import "../dashboard.css";

type InternationalEntry = {
  id: number;
  country: string;
  team: string;
  startYear: string;
  endYear: string;
  caps: number;
  goals: number;
  assists: number;
  captain: boolean;
};

type Tournament = {
  id: number;
  name: string;
  year: string;
  hostCountry: string;
  result: string;
  team: string;
};

export default function InternationalCareerPage() {
  const [entries, setEntries] = useState<InternationalEntry[]>([
    {
      id: 1,
      country: "Netherlands",
      team: "U17",
      startYear: "2025",
      endYear: "2026",
      caps: 8,
      goals: 3,
      assists: 2,
      captain: false,
    },
  ]);

  const [tournaments, setTournaments] = useState<Tournament[]>([
    {
      id: 1,
      name: "UEFA European Championship U17",
      year: "2026",
      hostCountry: "Hungary",
      result: "Quarter-final",
      team: "Netherlands U17",
    },
  ]);

  const [country, setCountry] = useState("");
  const [team, setTeam] = useState("");
  const [startYear, setStartYear] = useState("");
  const [endYear, setEndYear] = useState("");
  const [caps, setCaps] = useState("");
  const [goals, setGoals] = useState("");
  const [assists, setAssists] = useState("");
  const [captain, setCaptain] = useState(false);

  const [tournamentName, setTournamentName] = useState("");
  const [tournamentYear, setTournamentYear] = useState("");
  const [hostCountry, setHostCountry] = useState("");
  const [tournamentResult, setTournamentResult] = useState("");
  const [tournamentTeam, setTournamentTeam] = useState("");

  const [message, setMessage] = useState("");

  function handleInternationalSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const newEntry: InternationalEntry = {
      id: Date.now(),
      country,
      team,
      startYear,
      endYear,
      caps: Number(caps) || 0,
      goals: Number(goals) || 0,
      assists: Number(assists) || 0,
      captain,
    };

    setEntries((currentEntries) => [
      newEntry,
      ...currentEntries,
    ]);

    setCountry("");
    setTeam("");
    setStartYear("");
    setEndYear("");
    setCaps("");
    setGoals("");
    setAssists("");
    setCaptain(false);
    setMessage("International career entry added.");
  }

  function handleTournamentSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const newTournament: Tournament = {
      id: Date.now(),
      name: tournamentName,
      year: tournamentYear,
      hostCountry,
      result: tournamentResult,
      team: tournamentTeam,
    };

    setTournaments((currentTournaments) => [
      newTournament,
      ...currentTournaments,
    ]);

    setTournamentName("");
    setTournamentYear("");
    setHostCountry("");
    setTournamentResult("");
    setTournamentTeam("");
    setMessage("International tournament added.");
  }

  function removeEntry(id: number) {
    setEntries((currentEntries) =>
      currentEntries.filter((entry) => entry.id !== id)
    );
  }

  function removeTournament(id: number) {
    setTournaments((currentTournaments) =>
      currentTournaments.filter(
        (tournament) => tournament.id !== id
      )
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
          <Link href="/dashboard/career">Career</Link>
          <Link
            className="active"
            href="/dashboard/international"
          >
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
            <p className="eyebrow">INTERNATIONAL CAREER</p>
            <h1>Representing your country</h1>
            <p className="muted">
              Add national teams, international appearances and
              tournament experience.
            </p>
          </div>

          <Link className="button secondary" href="/dashboard">
            Back to dashboard
          </Link>
        </header>

        <section
          style={{
            display: "grid",
            gridTemplateColumns:
              "minmax(320px, .85fr) minmax(500px, 1.4fr)",
            gap: "24px",
            alignItems: "start",
          }}
        >
          <div
            style={{
              display: "grid",
              gap: "24px",
            }}
          >
            <article className="panel">
              <p className="eyebrow">ADD NATIONAL TEAM</p>
              <h2>International team</h2>

              <form
                onSubmit={handleInternationalSubmit}
                style={{
                  display: "grid",
                  gap: "16px",
                  marginTop: "24px",
                }}
              >
                <label>
                  Country
                  <input
                    type="text"
                    placeholder="For example: Netherlands"
                    value={country}
                    onChange={(event) =>
                      setCountry(event.target.value)
                    }
                    required
                  />
                </label>

                <label>
                  National team
                  <input
                    type="text"
                    placeholder="U15, U17, U21 or Senior team"
                    value={team}
                    onChange={(event) =>
                      setTeam(event.target.value)
                    }
                    required
                  />
                </label>

                <div className="twoColumns">
                  <label>
                    Start year
                    <input
                      type="number"
                      min="1990"
                      max="2100"
                      placeholder="2025"
                      value={startYear}
                      onChange={(event) =>
                        setStartYear(event.target.value)
                      }
                      required
                    />
                  </label>

                  <label>
                    End year
                    <input
                      type="number"
                      min="1990"
                      max="2100"
                      placeholder="2026"
                      value={endYear}
                      onChange={(event) =>
                        setEndYear(event.target.value)
                      }
                    />
                  </label>

                  <label>
                    Caps
                    <input
                      type="number"
                      min="0"
                      placeholder="8"
                      value={caps}
                      onChange={(event) =>
                        setCaps(event.target.value)
                      }
                    />
                  </label>

                  <label>
                    Goals
                    <input
                      type="number"
                      min="0"
                      placeholder="3"
                      value={goals}
                      onChange={(event) =>
                        setGoals(event.target.value)
                      }
                    />
                  </label>

                  <label>
                    Assists
                    <input
                      type="number"
                      min="0"
                      placeholder="2"
                      value={assists}
                      onChange={(event) =>
                        setAssists(event.target.value)
                      }
                    />
                  </label>
                </div>

                <label className="check">
                  <input
                    type="checkbox"
                    checked={captain}
                    onChange={(event) =>
                      setCaptain(event.target.checked)
                    }
                  />
                  I was national team captain
                </label>

                <button className="button full" type="submit">
                  Add national team
                </button>
              </form>
            </article>

            <article className="panel">
              <p className="eyebrow">ADD TOURNAMENT</p>
              <h2>International tournament</h2>

              <form
                onSubmit={handleTournamentSubmit}
                style={{
                  display: "grid",
                  gap: "16px",
                  marginTop: "24px",
                }}
              >
                <label>
                  Tournament
                  <input
                    type="text"
                    placeholder="UEFA European Championship U17"
                    value={tournamentName}
                    onChange={(event) =>
                      setTournamentName(event.target.value)
                    }
                    required
                  />
                </label>

                <div className="twoColumns">
                  <label>
                    Year
                    <input
                      type="number"
                      min="1990"
                      max="2100"
                      placeholder="2026"
                      value={tournamentYear}
                      onChange={(event) =>
                        setTournamentYear(event.target.value)
                      }
                      required
                    />
                  </label>

                  <label>
                    Host country
                    <input
                      type="text"
                      placeholder="Hungary"
                      value={hostCountry}
                      onChange={(event) =>
                        setHostCountry(event.target.value)
                      }
                    />
                  </label>

                  <label>
                    Team
                    <input
                      type="text"
                      placeholder="Netherlands U17"
                      value={tournamentTeam}
                      onChange={(event) =>
                        setTournamentTeam(event.target.value)
                      }
                    />
                  </label>

                  <label>
                    Result
                    <input
                      type="text"
                      placeholder="Winner, quarter-final or group stage"
                      value={tournamentResult}
                      onChange={(event) =>
                        setTournamentResult(event.target.value)
                      }
                    />
                  </label>
                </div>

                <button className="button full" type="submit">
                  Add tournament
                </button>
              </form>
            </article>

            {message && (
              <p className="formMessage successMessage">
                {message}
              </p>
            )}
          </div>

          <div
            style={{
              display: "grid",
              gap: "24px",
            }}
          >
            <article className="panel">
              <div className="panelHeader">
                <div>
                  <p className="eyebrow">NATIONAL TEAMS</p>
                  <h2>International appearances</h2>
                </div>

                <span className="taskCount">
                  {entries.length} teams
                </span>
              </div>

              <div
                style={{
                  display: "grid",
                  gap: "18px",
                }}
              >
                {entries.map((entry) => (
                  <article
                    key={entry.id}
                    style={{
                      padding: "24px",
                      borderRadius: "18px",
                      border: "1px solid var(--border)",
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
                        <p className="eyebrow">
                          {entry.country}
                        </p>

                        <h3
                          style={{
                            margin: "8px 0",
                            fontSize: "25px",
                          }}
                        >
                          {entry.country} {entry.team}
                        </h3>
                      </div>

                      <strong>
                        {entry.startYear} –{" "}
                        {entry.endYear || "Present"}
                      </strong>
                    </div>

                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns:
                          "repeat(3, minmax(90px, 1fr))",
                        gap: "12px",
                        marginTop: "22px",
                      }}
                    >
                      <div className="summaryCard">
                        <strong>{entry.caps}</strong>
                        <p>Caps</p>
                      </div>

                      <div className="summaryCard">
                        <strong>{entry.goals}</strong>
                        <p>Goals</p>
                      </div>

                      <div className="summaryCard">
                        <strong>{entry.assists}</strong>
                        <p>Assists</p>
                      </div>
                    </div>

                    {entry.captain && (
                      <span
                        className="captainBadge"
                        style={{ marginTop: "18px" }}
                      >
                        National team captain
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => removeEntry(entry.id)}
                      style={{
                        display: "block",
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

            <article className="panel">
              <div className="panelHeader">
                <div>
                  <p className="eyebrow">
                    INTERNATIONAL TOURNAMENTS
                  </p>
                  <h2>Tournament history</h2>
                </div>

                <span className="taskCount">
                  {tournaments.length} tournaments
                </span>
              </div>

              <div
                style={{
                  display: "grid",
                  gap: "16px",
                }}
              >
                {tournaments.map((tournament) => (
                  <article
                    key={tournament.id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "22px",
                      padding: "22px",
                      borderRadius: "16px",
                      background: "rgba(255,255,255,.035)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <div>
                      <h3 style={{ margin: "0 0 8px" }}>
                        {tournament.name}
                      </h3>

                      <p className="muted" style={{ margin: 0 }}>
                        {[
                          tournament.team,
                          tournament.hostCountry,
                          tournament.result,
                          tournament.year,
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        removeTournament(tournament.id)
                      }
                      style={{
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
          </div>
        </section>
      </section>
    </main>
  );
}
