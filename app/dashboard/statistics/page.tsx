import Link from "next/link";

export default function StatisticsPage() {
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
          <Link className="active" href="/dashboard/statistics">
            Statistics
          </Link>
          <Link href="/dashboard/matches">Matches</Link>
          <Link href="/dashboard/career">Career</Link>
          <Link href="/dashboard/messages">Messages</Link>
          <Link href="/dashboard/settings">Settings</Link>
        </nav>
      </aside>

      <section className="dashboardContent">
        <header className="dashboardTop">
          <div>
            <p className="eyebrow">PLAYER STATISTICS</p>
            <h1>Season Statistics</h1>
            <p className="muted">
              Show your football performance with professional statistics.
            </p>
          </div>
        </header>

        <section className="dashboardSummary">

          <article className="summaryCard">
            <strong>26</strong>
            <p>Matches</p>
          </article>

          <article className="summaryCard">
            <strong>14</strong>
            <p>Goals</p>
          </article>

          <article className="summaryCard">
            <strong>11</strong>
            <p>Assists</p>
          </article>

          <article className="summaryCard">
            <strong>2110</strong>
            <p>Minutes</p>
          </article>

        </section>

        <section
          style={{
            marginTop:40,
            display:"grid",
            gridTemplateColumns:"2fr 1fr",
            gap:"30px"
          }}
        >

          <article className="panel">

            <h2>Detailed Statistics</h2>

            <table style={{width:"100%",marginTop:25}}>

              <tbody>

                <tr><td>Goals</td><td><strong>14</strong></td></tr>
                <tr><td>Assists</td><td><strong>11</strong></td></tr>
                <tr><td>Shots</td><td><strong>52</strong></td></tr>
                <tr><td>Shots on target</td><td><strong>31</strong></td></tr>
                <tr><td>Successful dribbles</td><td><strong>71</strong></td></tr>
                <tr><td>Pass accuracy</td><td><strong>87%</strong></td></tr>
                <tr><td>Key passes</td><td><strong>48</strong></td></tr>
                <tr><td>Tackles won</td><td><strong>22</strong></td></tr>
                <tr><td>Yellow cards</td><td><strong>3</strong></td></tr>
                <tr><td>Red cards</td><td><strong>0</strong></td></tr>

              </tbody>

            </table>

          </article>

          <article className="panel">

            <h2>Player Rating</h2>

            <div
              style={{
                height:320,
                display:"flex",
                justifyContent:"center",
                alignItems:"center",
                fontSize:80
              }}
            >
              ⭐
            </div>

            <h1
              style={{
                textAlign:"center",
                fontSize:60
              }}
            >
              84
            </h1>

            <p
              className="muted"
              style={{
                textAlign:"center"
              }}
            >
              Overall Rating
            </p>

          </article>

        </section>

      </section>

    </main>
  );
}
