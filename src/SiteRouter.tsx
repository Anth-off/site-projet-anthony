import { App } from "./App";
import { findProjectBySlug } from "./content/project-slug";
import { projects } from "./content/projects";

interface SiteRouterProps {
  readonly pathname: string;
}

function normalizePathname(pathname: string): string {
  if (pathname === "/") {
    return pathname;
  }

  return pathname.replace(/\/+$/, "") || "/";
}

function decodeSlug(value: string): string | undefined {
  try {
    return decodeURIComponent(value);
  } catch {
    return undefined;
  }
}

function ProjectFoundationPage({ slug }: { readonly slug: string }) {
  const project = findProjectBySlug(slug, projects);

  if (!project) {
    return <NotFoundPage />;
  }

  return (
    <main className="site-shell" id="contenu">
      <section className="section">
        <p className="eyebrow">Projet</p>
        <h1>{project.name}</h1>
        <p>{project.description}</p>
        <a href={project.url} rel="noreferrer" target="_blank">
          Consulter le dépôt GitHub <span aria-hidden="true">↗</span>
        </a>
      </section>
    </main>
  );
}

function NotFoundPage() {
  return (
    <main className="site-shell" id="contenu">
      <section className="section">
        <p className="eyebrow">Erreur 404</p>
        <h1>Cette page n’existe pas.</h1>
        <p>Le contenu demandé est introuvable ou n’est plus disponible.</p>
        <a href="/">Revenir à l’accueil</a>
      </section>
    </main>
  );
}

export function getRouteStatus(pathname: string): number {
  const normalizedPathname = normalizePathname(pathname);

  if (normalizedPathname === "/") {
    return 200;
  }

  const match = /^\/projets\/([^/]+)$/u.exec(normalizedPathname);
  if (!match) {
    return 404;
  }

  const slug = match[1] ? decodeSlug(match[1]) : undefined;
  return slug && findProjectBySlug(slug, projects) ? 200 : 404;
}

export function SiteRouter({ pathname }: SiteRouterProps) {
  const normalizedPathname = normalizePathname(pathname);

  if (normalizedPathname === "/") {
    return <App />;
  }

  const match = /^\/projets\/([^/]+)$/u.exec(normalizedPathname);
  const encodedSlug = match?.[1];
  const slug = encodedSlug ? decodeSlug(encodedSlug) : undefined;

  if (!slug) {
    return <NotFoundPage />;
  }

  return <ProjectFoundationPage slug={slug} />;
}
