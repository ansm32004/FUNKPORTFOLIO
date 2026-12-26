import fs from "fs/promises";
import path from "path";
import { CASE_STUDY_SLUGS, visibilityMap } from "@/data/caseStudies";

const DATA_FILE_PATH = path.join(process.cwd(), "src/data/visibility.json");

export const DEFAULT_VISIBILITY = visibilityMap(true);

// Every known slug, defaulting to visible unless explicitly set to false.
function normalize(data = {}) {
  return Object.fromEntries(CASE_STUDY_SLUGS.map((slug) => [slug, data[slug] !== false]));
}

/**
 * Reads visibility state from disk
 */
export async function getVisibility() {
  try {
    const raw = await fs.readFile(DATA_FILE_PATH, "utf8");
    const parsed = JSON.parse(raw.trim());
    return normalize(parsed);
  } catch {
    // If file doesn't exist or is corrupted, reset to defaults
    const fallback = { ...DEFAULT_VISIBILITY };
    await saveVisibility(fallback);
    return fallback;
  }
}

/**
 * Saves entire visibility object to disk
 */
export async function saveVisibility(visibilityData) {
  try {
    const dir = path.dirname(DATA_FILE_PATH);
    await fs.mkdir(dir, { recursive: true });
    const cleanData = normalize(visibilityData);
    await fs.writeFile(
      DATA_FILE_PATH,
      JSON.stringify(cleanData, null, 2) + "\n",
      "utf8"
    );
    return true;
  } catch (err) {
    console.error("Failed to save visibility data:", err);
    return false;
  }
}

/**
 * Updates visibility for a single case study slug
 */
export async function setCaseStudyVisibility(slug, isVisible) {
  if (!CASE_STUDY_SLUGS.includes(slug)) {
    throw new Error(`Unknown case study: ${slug}`);
  }
  const current = await getVisibility();
  const updated = {
    ...current,
    [slug]: Boolean(isVisible),
  };
  await saveVisibility(updated);
  return updated;
}
