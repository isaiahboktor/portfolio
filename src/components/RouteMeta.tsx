import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { projects } from "../data/projects";

const siteName = "Isaiah Boktor — Engineering Portfolio";
const defaultDescription =
  "Mechanical engineering portfolio spanning semiconductor equipment, thermal modeling, CAD, robotics, experimental design, and research.";

function setMeta(name: string, content: string, attribute: "name" | "property" = "name") {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${name}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }
  element.content = content;
}

function setCanonical(pathname: string) {
  const href = `https://portfolio-isaiahboktors-projects.vercel.app${pathname === "/" ? "/" : pathname}`;
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!element) {
    element = document.createElement("link");
    element.rel = "canonical";
    document.head.appendChild(element);
  }
  element.href = href;
  setMeta("og:url", href, "property");
}

export function RouteMeta() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });

    const projectId = location.pathname.startsWith("/projects/") ? location.pathname.split("/").pop() : null;
    const project = projects.find((item) => item.id === projectId);

    let title = siteName;
    let description = defaultDescription;

    if (project) {
      title = `${project.title} — Isaiah Boktor`;
      description = project.tagline;
    } else if (location.pathname === "/projects") {
      title = `Engineering Projects — Isaiah Boktor`;
      description = "Nine engineering case studies spanning analysis, CAD, build, test, manufacturing, and research.";
    } else if (location.pathname === "/resume") {
      title = `Resume — Isaiah Boktor`;
      description = "Isaiah Boktor's mechanical engineering resume and experience.";
    }

    document.title = title;
    setMeta("description", description);
    setMeta("robots", "index, follow");
    setMeta("og:title", title, "property");
    setMeta("og:description", description, "property");
    setMeta("og:type", project ? "article" : "website", "property");
    setMeta("twitter:card", "summary_large_image");
    setCanonical(location.pathname);
  }, [location.pathname]);

  return null;
}
