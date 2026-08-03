export interface Project {
  readonly name: string;
  readonly description: string;
  readonly status: "en cours" | "disponible";
  readonly tags: readonly string[];
  readonly url: string;
  readonly featured: boolean;
}
