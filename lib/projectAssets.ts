
import { readdir } from "node:fs/promises";
import path from "node:path";

const IMAGE_EXTENSIONS = [".webp", ".png", ".jpg", ".jpeg", ".avif"];

/**
 * Normalize file names so that:
 * clone-ur-self
 * Clone Ur Self
 * clone_ur_self
 * can match the same project slug.
 */
function normalizeName(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/\.[^.]+$/, "")
    .replace(/[^a-z0-9]/g, "");
}

/**
 * Find a project screenshot using its slug.
 * Supports WebP, PNG, JPG, JPEG and AVIF.
 */
export async function findProjectImage(
  slug: string,
  preferredImage?: string
): Promise<string | undefined> {
  const directory = path.join(process.cwd(), "public", "projects");

  const files = await readdir(directory).catch(() => [] as string[]);

  // Check an explicitly supplied image only if it exists.
  if (preferredImage) {
    const preferredFile = path.basename(preferredImage);
    const exists = files.some((file) => file === preferredFile);

    if (exists) {
      return preferredImage.startsWith("/")
        ? preferredImage
        : `/projects/${encodeURIComponent(preferredFile)}`;
    }
  }

  const normalizedSlug = normalizeName(slug);

  const match = files.find((file) => {
    const extension = path.extname(file).toLowerCase();

    if (!IMAGE_EXTENSIONS.includes(extension)) {
      return false;
    }

    const baseName = path.basename(file, extension);

    return normalizeName(baseName) === normalizedSlug;
  });

  return match
    ? `/projects/${encodeURIComponent(match)}`
    : undefined;
}

/**
 * Build a map of project slugs to their screenshot paths.
 */
export async function getProjectImageMap(
  projects: { slug: string; image?: string }[]
): Promise<Record<string, string>> {
  const pairs = await Promise.all(
    projects.map(async (project) => {
      const found = await findProjectImage(
        project.slug,
        project.image
      );

      return [
        project.slug,
        found ?? `/projects/${project.slug}.webp`,
      ] as const;
    })
  );

  return Object.fromEntries(pairs);
}
