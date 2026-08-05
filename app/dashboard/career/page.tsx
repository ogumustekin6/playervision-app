"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import "../dashboard.css";
import "./career.css";

type CareerEntry = {
  id: number;
  club: string;
  team: string;
  position: string;
  competition: string;
  startYear: string;
  endYear: string;
  current: boolean;
  captain: boolean;
};

type Honour = {
  id: number;
  title: string;
  year: string;
  result: string;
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
      captain: false,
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
      captain: true,
    },
  ]);

  const [honours, setHonours] = useState<Honour[]>([
    {
      id: 1,
      title: "Regional Championship",
      year: "2024",
      result: "Winner",
    },
  ]);

  const [club, setClub] = useState("");
  const [team, setTeam] = useState("");
  const [position, setPosition] = useState("");
  const [competition, setCompetition] = useState("");
  const [startYear, setStartYear] = useState("");
  const [endYear, setEndYear] = useState("");
  const [current, setCurrent] = useState(false);
  const [captain, setCaptain] = useState(false);

  const [honourTitle, setHonourTitle] = useState("");
  const [honourYear, setHonourYear] = useState("");
  const [honourResult, setHonourResult] = useState("");

  const [message, setMessage] = useState("");

  function handleCareerSubmit(event: FormEvent<HTMLFormElement>) {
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
      captain,
    };

    setEntries((currentEntries) => [newEntry, ...currentEntries]);

    setClub("");
    setTeam("");
    setPosition("");
    setCompetition("");
    setStartYear("");
    setEndYear("");
    setCurrent(false);
    setCaptain(false);
    setMessage("Career entry added.");
  }

  function handleHonourSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newHonour: Honour = {
      id: Date.now(),
      title: honourTitle,
      year: honourYear,
      result: honourResult,
    };

    setHonours((currentHonours) => [newHonour, ...currentHonours]);

    setHonourTitle("");
    setHonourYear("");
    setHonourResult("");
    setMessage("Honour added.");
  }

  function removeEntry(id: number) {
    setEntries((currentEntries) =>
      currentEntries.filter((entry) => entry.id !== id)
    );
  }

  function removeHonour(id: number) {
    setHonours((currentHonours) =>
      currentHonours.filter((honour) => honour.id !== id)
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

        <section className="careerGrid">
          <div className="careerForms">
            <article className="panel">
              <p className="eyebrow">ADD CAREER ENTRY</p>
              <h2>Add club or academy</h2>

              <form
                className="careerForm"
                onSubmit={handleCareerSubmit}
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
                      onChange={(event) =>
                        setPosition(event.target.value)
                      }
                    />
                  </label>

                  <label>
                    Competition
                    <input
                      type="text"
                      placeholder="Competition name"
                      value={competition}
                      onChange={(event) =>
                        setCompetition(event.target.value)
                      }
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
                      placeholder="2025"
                      value={endYear}
                      onChange={(event) =>
                        setEndYear(event.target.value)
                      }
                      disabled={current}
                    />
                  </label>
                </div>

                <div className="careerChecks">
                  <label className="check">
                    <input
                      type="checkbox"
                      checked={current}
                      onChange={(event) =>
                        setCurrent(event.target.checked)
                      }
                    />
                    This is my current club
                  </label>

                  <label className="check">
                    <input
                      type="checkbox"
                      checked={captain}
                      onChange={(event) =>
                        setCaptain(event.target.checked)
                      }
                    />
                    I was team captain
                  </label>
                </div>

                <button className="button full" type="submit">
                  Add to career
                </button>
              </form>
            </article>

            <article className="panel">
              <p className="eyebrow">HONOURS</p>
              <h2>Add an achievement</h2>

              <form
                className="careerForm"
                onSubmit={handleHonourSubmit}
              >
                <label>
                  Honour or tournament
                  <input
                    type="text"
                    placeholder="For example: Regional Championship"
                    value={honourTitle}
                    onChange={(event) =>
                      setHonourTitle(event.target.value)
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
                      placeholder="2025"
                      value={honourYear}
                      onChange={(event) =>
                        setHonourYear(event.target.value)
                      }
                      required
                    />
                  </label>

                  <label>
                    Result
                    <input
                      type="text"
                      placeholder="Winner, runner-up or finalist"
                      value={honourResult}
                      onChange={(event) =>
                        setHonourResult(event.target.value)
                      }
                    />
                  </label>
                </div>

                <button className="button full" type="submit">
                  Add honour
                </button>
              </form>
            </article>

            {message && (
              <p className="formMessage successMessage">{message}</p>
            )}
          </div>

          <div className="careerOverview">
            <article className="panel">
              <div className="panelHeader">
                <div>
                  <p className="eyebrow">CAREER TIMELINE</p>
                  <h2>Club history</h2>
                </div>

                <span className="taskCount">
                  {entries.length} entries
                </span>
              </div>

              <div className="careerTimeline">
                {entries.map((entry) => (
                  <article
                    className="careerTimelineItem"
                    key={entry.id}
                  >
                    <span
                      className={
                        entry.current
                          ? "careerDot currentCareerDot"
                          : "careerDot"
                      }
                    />

                    <div className="careerTimelineContent">
                      <div className="careerTimelineTop">
                        <div>
                          <span className="careerStatus">
                            {entry.current
                              ? "Current club"
                              : "Previous club"}
                          </span>

                          <h3>{entry.club}</h3>
                        </div>

                        <strong>
                          {entry.startYear} –{" "}
                          {entry.current
                            ? "Present"
                            : entry.endYear || "Unknown"}
                        </strong>
                      </div>

                      <p>
                        {[entry.team, entry.position, entry.competition]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>

                      {entry.captain && (
                        <span className="captainBadge">
                          Team captain
                        </span>
                      )}

                      <button
                        type="button"
                        className="removeCareerButton"
                        onClick={() => removeEntry(entry.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </article>

            <article className="panel">
              <div className="panelHeader">
                <div>
                  <p className="eyebrow">HONOURS</p>
                  <h2>Achievements</h2>
                </div>

                <span className="taskCount">
                  {honours.length} honours
                </span>
              </div>

              {honours.length === 0 ? (
                <p className="muted">No honours added yet.</p>
              ) : (
                <div className="honoursList">
                  {honours.map((honour) => (
                    <article className="honourItem" key={honour.id}>
                      <span className="honourIcon">🏆</span>

                      <div>
                        <h3>{honour.title}</h3>
                        <p>
                          {[honour.result, honour.year]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeHonour(honour.id)}
                      >
                        Remove
                      </button>
                    </article>
                  ))}
                </div>
              )}
            </article>
          </div>
        </section>
      </section>
    </main>
  );
}
