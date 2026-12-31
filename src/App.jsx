import { useEffect, useState } from "react";
import { t, ar, greeting, socialMediaLinks, skills, degrees, certifications, experience, myProjects, contactPageData } from "./portfolio.js";

const read = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
const save = (key, value) => { try { localStorage.setItem(key, value); } catch { /* storage blocked */ } };
const out = { target: "_blank", rel: "noopener noreferrer" };
const nav = [["about", t("Home", "الرئيسية")], ["skills", t("Skills", "المهارات")], ["journey", t("Journey", "المسيرة")], ["projects", t("Projects", "المشاريع")], ["certificates", t("Certificates", "الشهادات")], ["contact", t("Contact", "تواصل")]];

function Section({ id, title, children }) {
  return (<section id={id}><h2>{title}</h2>{children}</section>);
}

export default function App() {
  const [theme, setTheme] = useState(() => read("theme") || "dark");
  useEffect(() => { document.documentElement.dataset.theme = theme; save("theme", theme); }, [theme]);
  const switchLanguage = () => { save("lang", ar ? "en" : "ar"); window.location.reload(); };
  const jobs = experience.sections.flatMap((s) => s.experiences);

  return (
    <>
      <header>
        <nav>{nav.map(([id, label]) => <a key={id} href={"#" + id}>{label}</a>)}</nav>
        <div className="tools">
          <button onClick={switchLanguage}><img src={ar ? "/flags/en-us.png" : "/flags/sa.png"} alt="" />{ar ? "EN" : "ع"}</button>
          <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={t("Change theme", "تغيير المظهر")}>{theme === "dark" ? "☀" : "☾"}</button>
        </div>
      </header>
      <main>
        <div id="about" className="hero">
          <img src="/me.jpg" alt={greeting.title} />
          <h1>{greeting.title}</h1>
          <p>{greeting.subTitle}</p>
          <div className="row">
            <a className="btn" href="#contact">{t("Contact me", "تواصل معي")}</a>
            <a className="btn ghost" href={greeting.resumeLink} {...out}>{t("Download CV", "تحميل السيرة الذاتية")}</a>
          </div>
        </div>

        <Section id="skills" title={t("Skills", "المهارات")}>
          <div className="grid">
            {skills.data.map((group) => (
              <article key={group.title}>
                <h3>{group.title}</h3>
                <ul>{group.skills.map((s) => <li key={s}>{s}</li>)}</ul>
                <div className="chips">{group.softwareSkills.map((s) => <span key={s.skillName}>{s.skillName}</span>)}</div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="journey" title={t("Experience & Education", "الخبرات والتعليم")}>
          <div className="grid">
            {jobs.map((j) => <article key={j.title}><small>{j.duration}</small><h3>{j.title}</h3><b>{j.company}</b><p>{j.description}</p></article>)}
            {degrees.degrees.map((d) => <article key={d.title}><small>{d.duration}</small><h3>{d.subtitle}</h3><b>{d.title}</b>{d.descriptions.map((x) => <p key={x}>{x}</p>)}</article>)}
          </div>
        </Section>

        <Section id="projects" title={t("Projects", "المشاريع")}>
          <div className="grid">
            {myProjects.map((p) => <a className="card" key={p.url} href={p.url} {...out}><img src={p.image} alt="" loading="lazy" /><h3>{p.name}</h3><p>{p.description}</p></a>)}
          </div>
        </Section>

        <Section id="certificates" title={t("Certificates", "الشهادات")}>
          <div className="grid small">
            {certifications.certifications.map((c) => <a className="card" key={c.certificate_link} href={c.certificate_link} {...out}><h3>{c.title}</h3><p>{c.subtitle}</p></a>)}
          </div>
        </Section>

        <Section id="contact" title={contactPageData.contactSection.title}>
          <p>{contactPageData.contactSection.description}</p>
          <p>{contactPageData.addressSection.subtitle}</p>
          <div className="row">{socialMediaLinks.map((s) => <a className="btn ghost" key={s.name} href={s.link} {...out}>{s.name}</a>)}</div>
        </Section>
      </main>
      <footer>© {new Date().getFullYear()} {greeting.title}</footer>
    </>
  );
}
