import { readdir } from "node:fs/promises";
import path from "node:path";

const IMAGE_EXTENSIONS = [".webp", ".png", ".jpg", ".jpeg", ".avif"];

/** Find a screenshot named <project-slug> with any supported image extension. */
export async function findProjectImage(slug: string, preferredImage?: string): Promise<string | undefined> {
  if (preferredImage) return preferredImage;
  const directory = path.join(process.cwd(), "public", "projects");
  const files = await readdir(directory).catch(() => [] as string[]);
  const match = files.find((file) => {
    const extension = path.extname(file).toLowerCase();
    const baseName = path.basename(file, extension).toLowerCase();
    return baseName === slug.toLowerCase() && IMAGE_EXTENSIONS.includes(extension);
  });
  return match ? `/projects/${encodeURIComponent(match)}` : undefined;
}

export async function getProjectImageMap(projects: { slug: string; image?: string }[]): Promise<Record<string, string>> {
  const pairs = await Promise.all(projects.map(async (project) => {
    const found = await findProjectImage(project.slug, project.image);
    return [project.slug, found ?? `/projects/${project.slug}.webp`] as const;
  }));
  return Object.fromEntries(pairs);
}
