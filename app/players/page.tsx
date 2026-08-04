import Link from "next/link";

export default function PlayersPage() {
  return (
    <main>
      <header className="nav shell">
        <Link className="brand" href="/"><span className="brandMark">PV</span><span>PLAYERVISION</span></Link>
        <nav><Link href="/">Home</Link><Link href="/login">Login</Link><Link className="button small" href="/register">Create profile</Link></nav>
      </header>
      <section className="section shell">
        <p className="eyebrow">DISCOVER PLAYERS</p>
        <h1 className="sectionTitle">Find football talent</h1>
        <div className="filters">
          <input placeholder="Search player or club" />
          <select defaultValue=""><option value="" disabled>Position</option><option>Goalkeeper</option><option>Defender</option><option>Midfielder</option><option>Forward</option></select>
          <select defaultValue=""><option value="" disabled>Country</option><option>Netherlands</option><option>Belgium</option><option>Germany</option></select>
          <button className="button small">Search</button>
        </div>
        <div className="emptyState">
          <div>⚽</div><h2>Player profiles will appear here</h2>
          <p>Once players publish their profiles, scouts can search and filter them here.</p>
        </div>
      </section>
    </main>
  );
}
