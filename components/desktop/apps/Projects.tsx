"use client";

import Image from "next/image";
import { projects } from "@/constants/data";
import { AppIcon } from "../icons";
import { useDesktop } from "../store";

export default function Projects() {
  const { open } = useDesktop();
  return (
    <ul className="files">
      {projects.map((p) => (
        <li key={p.title}>
          <details>
            <summary><AppIcon id={p.app ?? p.icon ?? "projects"} /><span>{p.title}</span><span className="soft">{p.kind}</span></summary>
            <div>
              <p>{p.summary}</p>
              <p className="soft">{p.tags.join(", ")}</p>
              {p.image && <Image src={p.image} alt={`${p.title} screenshot`} width={1440} height={900} sizes="(max-width: 700px) 85vw, 600px" />}
              <div className="acts">
                {p.app && <button type="button" className="b" onClick={() => open(p.app!)}>Try it</button>}
                {p.liveUrl && <a className="b o" href={p.liveUrl} target="_blank" rel="noopener">Visit the site</a>}
                {p.repoUrl && <a className="b o" href={p.repoUrl} target="_blank" rel="noopener">Source code</a>}
              </div>
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}
