import { PROJECTS } from "@/content/site";
import { ProjectGallery } from "./ProjectGallery";

/** Section 04 — Selected Works. */
export function SelectedProjects() {
  return (
    <section id="works" data-theme="dark" aria-labelledby="works-title" className="relative bg-charcoal text-ivory">
      <ProjectGallery projects={PROJECTS} />
    </section>
  );
}
