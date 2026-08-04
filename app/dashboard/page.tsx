import Link from "next/link";

const tasks = [
  ["Profile photo", false],
  ["Football information", true],
  ["Current club", true],
  ["YouTube highlight", false],
  ["Biography", false],
];

export default function DashboardPage() {
  return (
    <main className="dashboard">
      <aside className="sidebar">
        <Link className="brand" href="/"><span className="brandMark">PV</span><span>PLAYERVISION</span></Link>
        <nav>
          <Link className="active" href="/dashboard">Dashboard</Link>
          <Link href="/dashboard/profile">My profile</Link>
          <Link href="/dashboard/videos">Videos</Link>
          <Link href="/dashboard/career">Career</Link>
          <Link href="/dashboard/statistics">Statistics</Link>
          <Link href="/dashboard/settings">Settings</Link>
        </nav>
      </aside>
      <section className="dashboardContent">
        <div className="dashboardTop">
          <div><p className="eyebrow">PLAYER DASHBOARD</p><h1>Welcome to PlayerVision</h1></div>
          <Link className="button small" href="/p/demo-player">View public profile</Link>
        </div>
        <div className="dashboardGrid">
          <article className="panel progressPanel">
            <p>Profile completion</p>
            <strong>40%</strong>
            <div className="progress"><span style={{width:"40%"}} /></div>
            <p className="muted">Complete your profile so scouts receive a clear and professional overview.</p>
          </article>
          <article className="panel">
            <h2>Complete your profile</h2>
            <div className="taskList">
              {tasks.map(([name, done]) => (
                <div className="task" key={String(name)}>
                  <span className={done ? "done" : ""}>{done ? "✓" : ""}</span>
                  <p>{name}</p>
                </div>
              ))}
            </div>
          </article>
          <article className="panel">
            <h2>Add YouTube highlight</h2>
            <p className="muted">Paste the URL of your YouTube highlight. Videos are shown directly on your profile.</p>
            <input placeholder="https://youtube.com/watch?v=..." />
            <button className="button full">Add video</button>
          </article>
        </div>
      </section>
    </main>
  );
}
