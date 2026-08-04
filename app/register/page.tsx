import Link from "next/link";

export default function RegisterPage() {
  return (
    <main className="authPage">
      <section className="authCard wide">
        <Link className="brand centered" href="/">
          <span className="brandMark">PV</span><span>PLAYERVISION</span>
        </Link>
        <p className="eyebrow">JOIN PLAYERVISION</p>
        <h1>Create your player account</h1>
        <form>
          <div className="twoColumns">
            <label>First name<input type="text" placeholder="First name" required /></label>
            <label>Last name<input type="text" placeholder="Last name" required /></label>
          </div>
          <label>Email address<input type="email" placeholder="you@example.com" required /></label>
          <div className="twoColumns">
            <label>Password<input type="password" placeholder="At least 8 characters" minLength={8} required /></label>
            <label>Repeat password<input type="password" placeholder="Repeat password" minLength={8} required /></label>
          </div>
          <label className="check"><input type="checkbox" required /> I agree to the terms and privacy policy.</label>
          <button className="button full" type="submit">Create account</button>
        </form>
        <p className="authFooter">Already registered? <Link href="/login">Log in</Link></p>
      </section>
    </main>
  );
}
