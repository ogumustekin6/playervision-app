import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="authPage">
      <section className="authCard">
        <Link className="brand centered" href="/">
          <span className="brandMark">PV</span><span>PLAYERVISION</span>
        </Link>
        <p className="eyebrow">WELCOME BACK</p>
        <h1>Log in to your account</h1>
        <form>
          <label>Email address<input type="email" placeholder="you@example.com" required /></label>
          <label>Password<input type="password" placeholder="Your password" required /></label>
          <div className="formRow">
            <label className="check"><input type="checkbox" /> Remember me</label>
            <Link href="/forgot-password">Forgot password?</Link>
          </div>
          <button className="button full" type="submit">Log in</button>
        </form>
        <p className="authFooter">No account yet? <Link href="/register">Create profile</Link></p>
      </section>
    </main>
  );
}
