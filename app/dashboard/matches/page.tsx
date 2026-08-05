"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import "../dashboard.css";

type Match = {
  id: number;
  date: string;
  opponent: string;
  competition: string;
  result: string;
  position: string;
  minutes: number;
  goals: number;
  assists: number;
  rating: number;
};

export default function MatchesPage() {
  const [matches, setMatches] = useState<Match[]>([
    {
      id: 1,
      date: "2026-08-16",
      opponent: "Feyenoord U19",
      competition: "League match",
      result: "3-1",
      position: "LW",
      minutes: 90,
      goals: 2,
      assists: 1,
      rating: 8.9,
    },
    {
      id: 2,
      date: "2026-08-23",
      opponent: "Ajax U19",
      competition: "League match",
      result: "1-1",
      position: "LW",
      minutes: 90,
      goals: 0,
      assists: 2,
      rating: 8.1,
    },
  ]);

  const [date, setDate] = useState("");
  const [opponent, setOpponent] = useState("");
  const [competition, setCompetition] = useState("");
  const [result, setResult] = useState("");
  const [position, setPosition] = useState("");
  const [minutes, setMinutes] = useState("");
  const [goals, setGoals] = useState("");
  const [assists, setAssists] = useState("");
  const [rating, setRating] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newMatch: Match = {
      id: Date.now(),
      date,
      opponent,
      competition,
      result,
      position,
      minutes: Number(minutes) || 0,
      goals: Number(goals) || 0,
      assists: Number(assists) || 0,
      rating: Number(rating) || 0,
    };

    setMatches((currentMatches) => [newMatch, ...currentMatches]);

    setDate("");
    setOpponent("");
    setCompetition("");
    setResult("");
    setPosition("");
    setMinutes("");
    setGoals("");
    setAssists("");
    setRating("");
    setMessage("Match added successfully.");
  }

  function removeMatch(id: number) {
    setMatches((currentMatches) =>
      currentMatches.filter((match) => match.id !== id)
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
          <Link className="active" href="/dashboard/matches">
            Matches
          </Link>
          <Link href="/dashboard/career">Career</Link>
          <Link href="/dashboard/messages">Messages</Link>
          <Link href="/dashboard/settings">Settings</Link>
          <Link href="/login">Log out</Link>
        </nav>
      </aside>

      <section className="dashboardContent">
        <header className="dashboardTop">
          <div>
            <p className="eyebrow">PLAYER MATCHES</p>
            <h1>Match history</h1>
            <p className="muted">
              Add your matches and track your performance over time.
            </p>
          </div>

          <Link className="button secondary" href="/dashboard">
            Back to dashboard
          </Link>
        </header>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(320px, 0.8fr) minmax(500px, 1.4fr)",
            gap: "24px",
          }}
        >
          <article className="panel">
            <p className="eyebrow">ADD MATCH</p>
            <h2>Add match details</h2>

            <form
              onSubmit={handleSubmit}
              style={{
                display: "grid",
                gap: "16px",
                marginTop: "24px",
              }}
            >
              <label>
                Match date
                <input
                  type="date"
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                  required
                />
              </label>

              <label>
                Opponent
                <input
                  type="text"
                  placeholder="For example: Ajax U19"
                  value={opponent}
                  onChange={(event) => setOpponent(event.target.value)}
                  required
                />
              </label>

              <label>
                Competition
                <input
                  type="text"
                  placeholder="League, cup or friendly"
                  value={competition}
                  onChange={(event) => setCompetition(event.target.value)}
                />
              </label>

              <div className="twoColumns">
                <label>
                  Result
                  <input
                    type="text"
                    placeholder="3-1"
                    value={result}
                    onChange={(event) => setResult(event.target.value)}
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
                  Minutes
                  <input
                    type="number"
                    min="0"
                    max="150"
                    placeholder="90"
                    value={minutes}
                    onChange={(event) => setMinutes(event.target.value)}
                  />
                </label>

                <label>
                  Rating
                  <input
                    type="number"
                    min="0"
                    max="10"
                    step="0.1"
                    placeholder="8.5"
                    value={rating}
                    onChange={(event) => setRating(event.target.value)}
                  />
                </label>

                <label>
                  Goals
                  <input
                    type="number"
                    min="0"
                    placeholder="0"
                    value={goals}
                    onChange={(event) => setGoals(event.target.value)}
                  />
                </label>

                <label>
                  Assists
                  <input
                    type="number"
                    min="0"
                    placeholder="0"
                    value={assists}
                    onChange={(event) => setAssists(event.target.value)}
                  />
                </label>
              </div>

              {message && (
                <p className="formMessage successMessage">{message}</p>
              )}

              <button className="button full" type="submit">
                Add match
              </button>
            </form>
          </article>

          <article className="panel">
            <div className="panelHeader">
              <div>
                <p className="eyebrow">MATCH HISTORY</p>
                <h2>Your recent matches</h2>
              </div>

              <span className="taskCount">{matches.length} matches</span>
            </div>

            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  minWidth: "850px",
                }}
              >
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Opponent</th>
                    <th>Result</th>
                    <th>Position</th>
                    <th>Minutes</th>
                    <th>Goals</th>
                    <th>Assists</th>
                    <th>Rating</th>
                    <th />
                  </tr>
                </thead>

                <tbody>
                  {matches.map((match) => (
                    <tr key={match.id}>
                      <td>{match.date}</td>
                      <td>
                        <strong>{match.opponent}</strong>
                        <span
                          style={{
                            display: "block",
                            marginTop: "5px",
                            color: "var(--muted)",
                            fontSize: "12px",
                          }}
                        >
                          {match.competition || "No competition added"}
                        </span>
                      </td>
                      <td>{match.result || "-"}</td>
                      <td>{match.position || "-"}</td>
                      <td>{match.minutes}</td>
                      <td>{match.goals}</td>
                      <td>{match.assists}</td>
                      <td>
                        <strong>{match.rating || "-"}</strong>
                      </td>
                      <td>
                        <button
                          type="button"
                          onClick={() => removeMatch(match.id)}
                          style={{
                            border: 0,
                            background: "transparent",
                            color: "#ff8fa1",
                            cursor: "pointer",
                          }}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>
        </section>
      </section>
    </main>
  );
}
