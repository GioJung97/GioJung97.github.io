import { getCollection } from "astro:content";

// Featured first, then by `order` (higher first). Shared by the home page and /projects/.
export async function getSortedProjects() {
  return (await getCollection("projects")).sort(
    (a, b) => Number(b.data.pinned) - Number(a.data.pinned) || b.data.order - a.data.order,
  );
}

export const HOME_PROJECT_LIMIT = 6;
