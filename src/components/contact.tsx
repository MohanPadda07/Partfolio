"use client";

import Image from "next/image";
import { ArrowUpRight, Github, Linkedin, Mail, Phone } from "lucide-react";
import { MagneticLink } from "@/components/magnetic";
import { Section } from "@/components/section";
import { profile, socials } from "@/data/portfolio";

const icon = {
  email: Mail,
  github: Github,
  linkedin: Linkedin,
  phone: Phone,
};

export function Contact() {
  const email =
    socials.find((s) => s.kind === "email")?.href ??
    "mailto:mohanpadda2007@gmail.com";
  const github = socials.find((s) => s.kind === "github")?.href;

  return (
    <Section id="contact" mode="scale" className="section-contact">
      <div className="contact-scene glass-panel">
        <Image
          src="/images/contact-orbit.png"
          alt=""
          fill
          sizes="100vw"
          className="contact-image"
        />
        <div className="contact-overlay" aria-hidden />
        <div data-reveal className="contact-copy">
          <p className="label">Get in touch</p>
          <h2>
            Let&apos;s build
            <br />
            <span>what&apos;s next.</span>
          </h2>
          <div className="actions contact-actions">
            <MagneticLink
              href={email}
              className="button primary button-shimmer contact-cta"
            >
              Say hello{" "}
              <b>
                <ArrowUpRight size={16} aria-hidden />
              </b>
            </MagneticLink>
            {github && (
              <MagneticLink
                href={github}
                target="_blank"
                rel="noreferrer"
                className="button secondary"
              >
                GitHub
              </MagneticLink>
            )}
          </div>
        </div>
      </div>
      <footer>
        {socials.map((x) => {
          const Icon = icon[x.kind];
          return (
            <a
              key={x.label}
              href={x.href}
              target={
                x.kind === "github" || x.kind === "linkedin"
                  ? "_blank"
                  : undefined
              }
              rel="noreferrer"
              data-cursor="magnetic"
              className="footer-link"
            >
              <Icon size={15} aria-hidden />
              {x.label}
            </a>
          );
        })}
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
      </footer>
    </Section>
  );
}
