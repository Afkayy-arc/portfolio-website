import { experience, personalInfo, projects, stack } from "@/constants/data";

// Rendered on the server, so it is in the HTML for search engines and for visitors without JavaScript.
export default function Summary() {
  const { email, social } = personalInfo;
  return (
    <>
      <h1>{personalInfo.headline}</h1>
      <p>{personalInfo.summary}</p>
      <div className="acts">
        <a className="b" href={`mailto:${email}`}>Email me</a>
        <a className="b o" href={personalInfo.cvPath} download="Muhammad_Abdullah_CV.pdf">Download CV</a>
      </div>
      <h2>Work</h2>
      <dl>
        {projects.filter((p) => p.featured).map((p) => (
          <div key={p.title}>
            <dt>{p.liveUrl ? <a href={p.liveUrl}>{p.title}</a> : p.title}</dt>
            <dd>{p.summary}</dd>
          </div>
        ))}
      </dl>
      <h2>Experience</h2>
      <dl>
        {experience.map((e) => (
          <div key={e.company}>
            <dt>{e.role}<span>{e.period}</span></dt>
            <dd>{e.company}, {e.place}. {e.detail}</dd>
          </div>
        ))}
      </dl>
      <h2>Tools</h2>
      <p>{stack.join(", ")}.</p>
      <h2>Contact</h2>
      <p>
        <a href={`mailto:${email}`}>{email}</a>, <a href={social.linkedin}>LinkedIn</a>, <a href={social.upwork}>Upwork</a> or <a href={social.github}>GitHub</a>. I reply within a working day.
      </p>
    </>
  );
}
