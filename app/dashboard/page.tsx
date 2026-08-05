import Link from "next/link";
import "./dashboard.css";
const profileTasks = [
  {
    title: "Add a professional profile photo",
    description: "Profiles with a clear football photo receive more attention.",
    completed: false,
  },
  {
    title: "Complete your football details",
    description: "Add your position, club, preferred foot, height and weight.",
    completed: true,
  },
  {
    title: "Upload your first highlight",
    description: "Add a YouTube video with your best football moments.",
    completed: false,
  },
  {
    title: "Add your career history",
    description: "Show scouts which clubs and academies you have played for.",
    completed: false,
  },
];

export default function DashboardPage() {
  return (
    <main className="dashboard">
      <aside className="sidebar">
        <Link className="brand" href="/">
          <span className="brandMark">PV</span>
          <span>PLAYERVISION</span>
        </Link>

        <nav>
          <Link className="active" href="/dashboard">
            Dashboard
          </Link>

          <Link href="/dashboard/profile">
            My profile
          </Link>

          <Link href="/dashboard/videos">
            Videos
          </Link>

          <Link href="/dashboard/statistics">
            Statistics
          </Link>

          <Link href="/dashboard/matches">
            Matches
          </Link>

          <Link href="/dashboard/career">
            Career
          </Link>

          <Link href="/dashboard/messages">
            Messages
          </Link>

          <Link href="/dashboard/settings">
            Settings
          </Link>

          <Link href="/login">
            Log out
          </Link>
        </nav>
      </aside>

      <section className="dashboardContent">
        <header className="dashboardTop">
          <div>
            <p className="eyebrow">PLAYER DASHBOARD</p>
            <h1>Welcome back, Ozcan</h1>
            <p className="muted">
              Complete your profile and become visible to clubs and scouts.
            </p>
          </div>

          <Link className="button" href="/dashboard/profile">
            Edit profile
          </Link>
        </header>

        <section className="dashboardSummary">
          <article className="summaryCard mainSummaryCard">
            <p>Profile score</p>
            <strong>65%</strong>

            <div className="progress">
              <span style={{ width: "65%" }} />
            </div>

            <small>
              Complete four more steps to publish your profile.
            </small>
          </article>

          <article className="summaryCard">
            <span className="summaryIcon">👀</span>
            <strong>0</strong>
            <p>Profile views</p>
          </article>

          <article className="summaryCard">
            <span className="summaryIcon">⭐</span>
            <strong>0</strong>
            <p>Scout saves</p>
          </article>

          <article className="summaryCard">
            <span className="summaryIcon">🎥</span>
            <strong>0</strong>
            <p>Videos</p>
          </article>
        </section>

        <section className="dashboardMainGrid">
          <article className="panel playerOverviewPanel">
            <div className="panelHeader">
              <div>
                <p className="eyebrow">PLAYER PROFILE</p>
                <h2>Your football identity</h2>
              </div>

              <Link href="/dashboard/profile">
                Edit
              </Link>
            </div>

            <div className="dashboardPlayer">
              <div className="dashboardAvatar">
                <span>OG</span>
              </div>

              <div className="dashboardPlayerInfo">
                <h3>Ozcan Gumustekin</h3>
                <p>Left winger · Netherlands</p>
                <span>Current club not added</span>
              </div>
            </div>

            <div className="dashboardStats">
              <div>
                <strong>18</strong>
                <span>Age</span>
              </div>

              <div>
                <strong>178</strong>
                <span>Height</span>
              </div>

              <div>
                <strong>L</strong>
                <span>Foot</span>
              </div>

              <div>
                <strong>LW</strong>
                <span>Position</span>
              </div>
            </div>

            <Link
              className="button secondary full"
              href="/dashboard/profile"
            >
              View public profile
            </Link>
          </article>

          <article className="panel activityPanel">
            <div className="panelHeader">
              <div>
                <p className="eyebrow">RECENT ACTIVITY</p>
                <h2>Your latest updates</h2>
              </div>
            </div>

            <div className="emptyActivity">
              <span>⚽</span>
              <h3>No activity yet</h3>
              <p>
                Profile views, scout saves and club interest will appear here.
              </p>
            </div>
          </article>

          <article className="panel tasksPanel">
            <div className="panelHeader">
              <div>
                <p className="eyebrow">NEXT STEPS</p>
                <h2>Make your profile scout-ready</h2>
              </div>

              <span className="taskCount">1 of 4 completed</span>
            </div>

            <div className="taskList">
              {profileTasks.map((task) => (
                <div className="dashboardTask" key={task.title}>
                  <span
                    className={
                      task.completed
                        ? "taskStatus taskCompleted"
                        : "taskStatus"
                    }
                  >
                    {task.completed ? "✓" : ""}
                  </span>

                  <div>
                    <h3>{task.title}</h3>
                    <p>{task.description}</p>
                  </div>

                  {!task.completed && (
                    <Link href="/dashboard/profile">
                      Complete
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </article>
        </section>
      </section>
    </main>
  );
}
