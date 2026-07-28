"use client";

import { GraduationCap, MapPin } from "lucide-react";
import { Section } from "@/components/section";
import { experience, involvement, profile } from "@/data/portfolio";

export function Experience() {
  return (
    <Section id="experience" mode="clip">
      <div className="experience-layout">
        <div data-reveal>
          <p className="label">Experience</p>
          <h2>
            Where the work
            <br />
            gets real.
          </h2>
          <p className="lede experience-lede">
            {experience.role} at {experience.company}, and{" "}
            {profile.education.degree.split("|")[0].trim()} at{" "}
            {profile.education.school}.
          </p>
        </div>

        <div className="timeline">
          <article data-reveal className="timeline-node education-node">
            <span className="timeline-dot" aria-hidden />
            <p className="period">{profile.education.period}</p>
            <h3 className="timeline-title">
              <GraduationCap size={22} aria-hidden />
              Education
            </h3>
            <p className="company">{profile.education.school}</p>
            <p className="location">{profile.education.degree}</p>
          </article>

          <article data-reveal className="experience-card timeline-node">
            <span className="timeline-dot" aria-hidden />
            <p className="period">{experience.period}</p>
            <h3>{experience.role}</h3>
            <p className="company">{experience.company}</p>
            <p className="location">
              <MapPin size={14} aria-hidden />
              {experience.location}
            </p>
            <ol>
              {experience.highlights.map((x, i) => (
                <li key={x}>
                  <b>{String(i + 1).padStart(2, "0")}</b>
                  {x}
                </li>
              ))}
            </ol>
          </article>

          <div data-reveal className="involvement-block">
            <p className="label">Extracurricular</p>
            <div className="involvement-grid">
              {involvement.map((item) => (
                <article key={item.organization} className="involvement-card glass-panel">
                  <p className="period">{item.period}</p>
                  <h4>
                    {item.role}
                    <span>{item.organization}</span>
                  </h4>
                  <p className="location">
                    <MapPin size={14} aria-hidden />
                    {item.location}
                  </p>
                  <ul>
                    {item.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
