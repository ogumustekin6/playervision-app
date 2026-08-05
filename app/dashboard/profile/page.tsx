"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import "../dashboard.css";
import "./profile.css";

export default function ProfilePage() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      "Your profile has been prepared. Saving to the database will be connected later."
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
          <Link className="active" href="/dashboard/profile">
            My profile
          </Link>
          <Link href="/dashboard/videos">Videos</Link>
          <Link href="/dashboard/statistics">Statistics</Link>
          <Link href="/dashboard/matches">Matches</Link>
          <Link href="/dashboard/career">Career</Link>
          <Link href="/dashboard/messages">Messages</Link>
          <Link href="/dashboard/settings">Settings</Link>
          <Link href="/login">Log out</Link>
        </nav>
      </aside>

      <section className="dashboardContent">
        <header className="dashboardTop">
          <div>
            <p className="eyebrow">MY PROFILE</p>
            <h1>Build your player profile</h1>
            <p className="muted">
              Add complete and accurate information so clubs and scouts can
              assess your football profile.
            </p>
          </div>

          <Link className="button secondary" href="/dashboard">
            Back to dashboard
          </Link>
        </header>

        <form className="profileForm" onSubmit={handleSubmit}>
          <article className="panel profileSection">
            <div className="sectionHeading">
              <span>01</span>
              <div>
                <h2>Profile photo</h2>
                <p className="muted">
                  Use a clear and professional football photo.
                </p>
              </div>
            </div>

            <div className="photoUpload">
              <div className="photoPreview">OG</div>

              <div>
                <label className="uploadButton">
                  Upload photo
                  <input type="file" accept="image/*" />
                </label>

                <p>
                  JPG, PNG or WEBP. Recommended size: at least 800 × 800 pixels.
                </p>
              </div>
            </div>
          </article>

          <article className="panel profileSection">
            <div className="sectionHeading">
              <span>02</span>
              <div>
                <h2>Personal information</h2>
                <p className="muted">
                  Your identity, location and basic personal information.
                </p>
              </div>
            </div>

            <div className="profileFields twoColumns">
              <label>
                First name
                <input type="text" placeholder="First name" required />
              </label>

              <label>
                Last name
                <input type="text" placeholder="Last name" required />
              </label>

              <label>
                Date of birth
                <input type="date" required />
              </label>

              <label>
                Nationality
                <input type="text" placeholder="Netherlands" required />
              </label>

              <label>
                Country of residence
                <input type="text" placeholder="Netherlands" />
              </label>

              <label>
                City
                <input type="text" placeholder="Rotterdam" />
              </label>
            </div>
          </article>

          <article className="panel profileSection">
            <div className="sectionHeading">
              <span>03</span>
              <div>
                <h2>Football information</h2>
                <p className="muted">
                  Add your physical characteristics and playing information.
                </p>
              </div>
            </div>

            <div className="profileFields twoColumns">
              <label>
                Primary position
                <select defaultValue="" required>
                  <option value="" disabled>
                    Select position
                  </option>
                  <option>Goalkeeper</option>
                  <option>Right back</option>
                  <option>Centre back</option>
                  <option>Left back</option>
                  <option>Defensive midfielder</option>
                  <option>Central midfielder</option>
                  <option>Attacking midfielder</option>
                  <option>Right winger</option>
                  <option>Left winger</option>
                  <option>Striker</option>
                </select>
              </label>

              <label>
                Secondary position
                <select defaultValue="">
                  <option value="" disabled>
                    Select position
                  </option>
                  <option>Goalkeeper</option>
                  <option>Right back</option>
                  <option>Centre back</option>
                  <option>Left back</option>
                  <option>Defensive midfielder</option>
                  <option>Central midfielder</option>
                  <option>Attacking midfielder</option>
                  <option>Right winger</option>
                  <option>Left winger</option>
                  <option>Striker</option>
                </select>
              </label>

              <label>
                Preferred foot
                <select defaultValue="" required>
                  <option value="" disabled>
                    Select preferred foot
                  </option>
                  <option>Right</option>
                  <option>Left</option>
                  <option>Both</option>
                </select>
              </label>

              <label>
                Shirt number
                <input type="number" min="1" max="99" placeholder="10" />
              </label>

              <label>
                Height in centimetres
                <input type="number" min="100" max="230" placeholder="178" />
              </label>

              <label>
                Weight in kilograms
                <input type="number" min="35" max="180" placeholder="72" />
              </label>
            </div>
          </article>

          <article className="panel profileSection">
            <div className="sectionHeading">
              <span>04</span>
              <div>
                <h2>Current club</h2>
                <p className="muted">
                  Tell scouts where and at what level you currently play.
                </p>
              </div>
            </div>

            <div className="profileFields twoColumns">
              <label>
                Current club
                <input type="text" placeholder="Club name" />
              </label>

              <label>
                Team
                <input type="text" placeholder="U19, U21 or First team" />
              </label>

              <label>
                Competition
                <input type="text" placeholder="Competition name" />
              </label>

              <label>
                Playing level
                <select defaultValue="">
                  <option value="" disabled>
                    Select playing level
                  </option>
                  <option>Professional</option>
                  <option>Semi-professional</option>
                  <option>Academy</option>
                  <option>Amateur</option>
                  <option>Free agent</option>
                </select>
              </label>

              <label>
                Contract start
                <input type="date" />
              </label>

              <label>
                Contract end
                <input type="date" />
              </label>
            </div>
          </article>

          <article className="panel profileSection">
            <div className="sectionHeading">
              <span>05</span>
              <div>
                <h2>Social media and contact</h2>
                <p className="muted">
                  Add professional links that scouts may view.
                </p>
              </div>
            </div>

            <div className="profileFields twoColumns">
              <label>
                Instagram
                <input type="url" placeholder="https://instagram.com/..." />
              </label>

              <label>
                TikTok
                <input type="url" placeholder="https://tiktok.com/@..." />
              </label>

              <label>
                X
                <input type="url" placeholder="https://x.com/..." />
              </label>

              <label>
                Personal website
                <input type="url" placeholder="https://..." />
              </label>
            </div>
          </article>

          <article className="panel profileSection">
            <div className="sectionHeading">
              <span>06</span>
              <div>
                <h2>Player biography</h2>
                <p className="muted">
                  Introduce yourself, your ambitions and your playing style.
                </p>
              </div>
            </div>

            <label>
              About me
              <textarea
                rows={8}
                maxLength={1500}
                placeholder="Describe your strengths, football experience, playing style and ambitions."
              />
            </label>
          </article>

          <article className="panel profileSection">
            <div className="visibilityRow">
              <div>
                <h2>Scout visibility</h2>
                <p className="muted">
                  Allow verified scouts and clubs to discover your profile.
                </p>
              </div>

              <label className="switch">
                <input type="checkbox" defaultChecked />
                <span />
              </label>
            </div>
          </article>

          {message && (
            <p className="formMessage successMessage">{message}</p>
          )}

          <div className="profileActions">
            <button className="button secondary" type="button">
              Save draft
            </button>

            <button className="button" type="submit">
              Save profile
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
