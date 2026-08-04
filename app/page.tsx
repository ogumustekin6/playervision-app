import Link from "next/link";

const features = [
  ["01", "Create your profile", "Show your position, club, career and football information."],
  ["02", "Add YouTube highlights", "Paste a YouTube link and display your best football moments."],
  ["03", "Get discovered", "Make your profile visible to clubs and scouts searching for talent."],
];

export default function HomePage() {
  return (
    <main>
      <header className="nav shell">
        <Link className="brand" href="/">
          <span className="brandMark">PV</span>
          <span>PLAYERVISION</span>
        </Link>
        <nav>
          <Link href="#how">How it works</Link>
          <Link href="/players">Discover players</Link>
          <Link href="/login">Login</Link>
          <Link className="button small" href="/register">Create profile</Link>
        </nav>
      </header>

      <section className="hero shell">
        <div className="heroCopy">
          <p className="eyebrow">FOOTBALL TALENT. ONE PLATFORM.</p>
          <h1>See the talent.<br /><span>Shape the future.</span></h1>
          <p className="lead">
            Build your professional football profile, add YouTube highlights
            and become visible to clubs and scouts.
          </p>
          <div className="actions">
            <Link className="button" href="/register">Create your profile</Link>
            <Link className="button secondary" href="/players">Discover players</Link>
          </div>
          <div className="trust">
            <strong>Professional profiles</strong>
            <span>•</span>
            <strong>YouTube highlights</strong>
            <span>•</span>
            <strong>Scout-ready</strong>
          </div>
        </div>

        <div className="playerCard">
          <div className="cardGlow" />
          <div className="rating">PV</div>
          <div className="playerSilhouette">⚽</div>
          <div className="cardContent">
            <p className="position">LW · NETHERLANDS</p>
            <h2>Your name</h2>
            <p>Club · U21</p>
            <div className="stats">
              <span><b>18</b> AGE</span>
              <span><b>178</b> CM</span>
              <span><b>L</b> FOOT</span>
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="section shell">
        <p className="eyebrow">HOW IT WORKS</p>
        <h2 className="sectionTitle">Your football CV in three steps</h2>
        <div className="featureGrid">
          {features.map(([number, title, text]) => (
            <article className="feature" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
