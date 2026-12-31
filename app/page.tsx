import Image from "next/image";
import { GithubIcon } from "@/components/social-icons/github-icon";
import Script from "next/script";
import { Trophy, ArrowUpRight, ArrowDown, Download } from "lucide-react";
import { withBasePath } from "@/lib/base-path";
import { identity } from "@/lib/content/identity";
import { experience } from "@/lib/content/experience";
import { education } from "@/lib/content/education";
import { skillGroups } from "@/lib/content/skills";
import { flagshipProjects } from "@/lib/content/flagship";
import contributions from "@/lib/content/contributions.json";
import { ProjectsSection } from "@/components/projects-section";

const totalStars = contributions.reduce(
  (sum, project) => sum + project.stars,
  0,
);
const studio = "https://github.com/QromaDigital/";
const products: Record<string, string> = {
  Yana: "I built offline medication tracking for patients in New Zealand and a dashboard for their pharmacies.",
  DoseStreaks:
    "My Android app helps South Africans track medication and vitals. It reads medicine labels on the device.",
  Qroma:
    "I founded this Durban agency to build websites, run digital campaigns and automate client workflows.",
};

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="sky" id="top">
        <canvas className="meadow" aria-hidden="true" />
        <Script src={withBasePath("/meadow.js")} />
        <header>
          <a className="logo" href="#top" aria-label="Ubaid Desai home">
            <Image
              src={withBasePath("/icons/spark.svg")}
              alt=""
              width={38}
              height={38}
            />
            UD
          </a>
          <nav aria-label="Main">
            <a href="#work">Work</a>
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="github" href={identity.githubUrl}>
            <GithubIcon /> GitHub <ArrowUpRight aria-hidden="true" />
          </a>
        </header>
        <div className="hero" id="main" tabIndex={-1}>
          <h1>
            Ubaid <span>Desai.</span>
          </h1>
          <p>
            Full-stack developer and founder of Qroma in Durban, South Africa. I
            build Rust tools, health apps and games.
          </p>
          <div className="actions">
            <a className="button" href="#work">
              View work <ArrowDown />
            </a>
            <a
              className="secondary"
              href={withBasePath(identity.resumeHref)}
              download
            >
              Résumé <Download />
            </a>
          </div>
        </div>
      </div>
      <main>
        <section className="highlights" aria-label="Highlights">
          <a href="#contributions">
            <Image
              src={withBasePath("/icons/spark.svg")}
              alt=""
              width={46}
              height={46}
            />
            <div>
              <h2>{(totalStars / 1_000_000).toFixed(2)}M GitHub stars</h2>
              Combined across {contributions.length} projects I’ve contributed
              to.
            </div>
          </a>
          <a href="#about">
            <Trophy size={46} fill="var(--gold)" aria-hidden="true" />
            <div>
              <h2>Jim Leech Mastercard Foundation Fellowship</h2>I was accepted
              and am currently taking part in the fellowship.
            </div>
          </a>
        </section>
        <section id="work">
          <h2>Selected work</h2>
          <div className="showcase">
            <Image
              src={withBasePath("/studio-dark.png")}
              alt="IRUI Studio showing a sortable services table and inspector"
              width={1280}
              height={800}
            />
            <div>
              <h3 className="brand">
                <Image
                  src={withBasePath("/icons/irui.svg")}
                  alt=""
                  width={52}
                  height={52}
                />
                IRUI
              </h3>
              <p>
                I built an immediate-mode UI framework for Rust. A single scene
                runs on the CPU or GPU, and when nothing changes, the renderer
                sleeps.
              </p>
              <a href={studio + "IRUI-ImmediateRenderingUserInterface"}>
                Explore IRUI ↗
              </a>
              <a href={studio + "IRUI-compare-bench"}>Compare frame costs ↗</a>
            </div>
          </div>
          <div className="columns">
            {flagshipProjects.map((project) => (
              <article key={project.name}>
                <h3>
                  <a href={project.liveUrl}>
                    <Image
                      src={withBasePath(project.iconSrc)}
                      alt=""
                      width={40}
                      height={40}
                    />
                    {project.name} ↗
                  </a>
                </h3>
                <p>{products[project.name] ?? project.description}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="contributions">
          <h2>Open source</h2>
          <div className="pair">
            <div>
              <h3>
                <a href={studio + "sculptis"}>Sculptis ↗</a>
              </h3>
              A 3D modelling and rendering engine written in Blood for AI
              agents.
            </div>
            <div>
              <h3>
                <a href={studio + "blood-anything"}>Blood Anything ↗</a>
              </h3>
              A tool for porting code to Blood in small steps and checking each
              piece against the original program.
            </div>
          </div>
          <details>
            <summary>
              My merged pull requests across {contributions.length} external
              projects
            </summary>
            <p>
              These repositories had {totalStars.toLocaleString("en-US")} stars
              combined on 31 December 2026. I counted each public repository
              once, excluding GamerDubz and QromaDigital. Each link opens one of
              my merged pull requests.
            </p>
            <div className="repos">
              {contributions.map((repo) => (
                <a key={repo.name} href={repo.url}>
                  {repo.name}{" "}
                  <span>{repo.stars.toLocaleString("en-US")} ★</span>
                </a>
              ))}
            </div>
          </details>
        </section>
        <ProjectsSection />
        <section id="about">
          <h2>About me</h2>
          <div className="pair">
            <div>
              <h3>Education & fellowship</h3>
              <p>
                I’m currently participating in the Jim Leech Mastercard
                Foundation Fellowship while running Qroma.
              </p>
              {education.map((item) => (
                <p key={item.credential}>
                  {item.credential}
                  <br />
                  {item.institution} · {item.period}
                </p>
              ))}
              <details>
                <summary>Skills & tools</summary>
                <p>Rust · IRUI · CPU and GPU rendering</p>
                {skillGroups.map((group) => (
                  <p key={group.title}>{group.skills}</p>
                ))}
              </details>
            </div>
            <div>
              <h3>Experience</h3>
              {experience
                .filter((item) => !item.role.startsWith("Student"))
                .map((item) => (
                  <details key={item.role}>
                    <summary>{item.role}</summary>
                    <strong>
                      {item.org} · {item.start} – {item.end}
                    </strong>
                    {item.bullets.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </details>
                ))}
            </div>
          </div>
        </section>
      </main>
      <footer id="contact">
        <div className="footer-inner">
          <div>
            <strong>Get in touch</strong>
            <br />
            <a href={"mailto:" + identity.email}>{identity.email}</a>
          </div>
          <nav aria-label="Social links">
            <a href={identity.linkedinUrl}>LinkedIn ↗</a>
            <a href={identity.githubUrl}>GitHub ↗</a>
            <a href="#top">Back to top ↑</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
