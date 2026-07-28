"use client";

import Image from "next/image";
import { aboutFacts, profile, terminalCommands } from "@/data/portfolio";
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
        <div data-reveal className="terminal-wrap">
          <Image
            src="/images/about-terminal.png"
            alt=""
            fill
            className="terminal-image"
            sizes="(max-width: 800px) 100vw, 50vw"
          />
          <div className="terminal" aria-label="Terminal profile">
            {terminalCommands.map((x) => (
              <div key={x.command}>
                <code>
                  mohan@core:~$ {x.command}
                </code>
                {x.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            ))}
            <code>
              mohan@core:~$ <em />
            </code>
          </div>
        </div>
      </div>
    </Section>
  );
}
