"use client";

import { aboutFacts, profile } from "@/data/portfolio";
import { Section } from "@/components/section";

export function About() {
  return (
    <Section id="about" mode="clip">
      <div className="split">
        <div data-reveal>
          <p className="label">About</p>
          <h2>
            Built in the field.
            <br />
            Shaped at UTM.
          </h2>
          <p className="lede">
            {profile.headline}
          </p>
          <ul className="fact-list">
            {aboutFacts.map((fact) => (
              <li key={fact} data-reveal>
                {fact}
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal className="about-panel glass-panel" aria-label="Recruiter snapshot">
          <div className="about-panel-head">
            <p className="about-kicker">Recruiter snapshot</p>
            <h3>{profile.name}</h3>
            <p>
              {profile.education.degree.split("|")[0].trim()} at {profile.education.school}.
            </p>
          </div>

          <div className="about-stat-grid">
            <article className="about-stat">
              <span>Recent role</span>
              <strong>Deployment Specialist</strong>
              <p>Yobo AI</p>
            </article>
            <article className="about-stat">
              <span>Focus</span>
              <strong>Full-stack products</strong>
              <p>AI systems and software engineering</p>
            </article>
            <article className="about-stat">
              <span>Location</span>
              <strong>{profile.location}</strong>
              <p>Studying and building in Ontario</p>
            </article>
            <article className="about-stat">
              <span>Education</span>
              <strong>September 2025 - June 2029</strong>
              <p>Computer Science at UTM</p>
            </article>
          </div>

          <div className="about-proof">
            {aboutFacts.map((fact) => (
              <article key={fact} className="about-proof-item">
                <span aria-hidden />
                <p>{fact}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
