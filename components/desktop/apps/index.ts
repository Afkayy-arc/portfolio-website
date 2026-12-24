import type { ComponentType } from "react";
import type { AppId } from "@/constants/data";
import Calendar from "./Calendar";
import Clinic from "./Clinic";
import Contact from "./Contact";
import { About, Cv, Experience, TapReview, Ticket } from "./Simple";
import Projects from "./Projects";
import Talkvane from "./Talkvane";
import Terminal from "./Terminal";
import Tickly from "./Tickly";

export const apps: Record<AppId, { title: string; App: ComponentType }> = {
  about: { title: "About me", App: About },
  talkvane: { title: "Talkvane, an AI receptionist", App: Talkvane },
  tickly: { title: "Tickly, seat booking", App: Tickly },
  tapreview: { title: "TapReview", App: TapReview },
  clinic: { title: "Dental clinic automation", App: Clinic },
  projects: { title: "Projects", App: Projects },
  calendar: { title: "Calendar", App: Calendar },
  terminal: { title: "Terminal", App: Terminal },
  experience: { title: "Experience", App: Experience },
  cv: { title: "CV", App: Cv },
  contact: { title: "New message", App: Contact },
  ticket: { title: "Your ticket", App: Ticket },
};
