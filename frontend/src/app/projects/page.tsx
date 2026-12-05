import { Chapter } from "@/components/bare/Exhibit";
import { ResearchFocus } from "@/components/ResearchFocus";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("/projects", "Proyek", "Proyek riset Samuel Indra Bastian di bidang perangkat lunak, sistem komputer, dan elektronika.");

export default function ProjectsPage() {
  return <section className="frame page-top archive-page">
    <Chapter id="PROYEK" label="Proyek riset" />
    <header className="archive-title entrance"><h1>Sebuah ruang <em>eksperimen.</em></h1><p className="lead">Catatan tentang proyek riset, arsitektur, dan eksperimen yang saya kerjakan. Kunjungi repositori masing-masing untuk mengikuti perkembangannya.</p></header>
    <ResearchFocus />
  </section>;
}
