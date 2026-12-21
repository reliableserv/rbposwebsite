import fs from "node:fs";
import path from "node:path";

const getAllImages = (folderName: string): string[] => {
  const publicDir = path.join(process.cwd(), "public");
  const targetDir = path.join(publicDir, "events", folderName);

  try {
    if (!fs.existsSync(targetDir)) return [];

    return fs
      .readdirSync(targetDir, { withFileTypes: true })
      .filter(
        (entry) =>
          entry.isFile() &&
          entry.name.toLowerCase().endsWith(".webp")
      )
      .sort((a, b) =>
        a.name.localeCompare(b.name, undefined, {
          numeric: true,
          sensitivity: "base",
        })
      )
      .map(
        ({ name }) =>
          `/events/${folderName}/${encodeURIComponent(name)}`
      );
  } catch (error) {
    console.error(`Failed to retrieve images from ${folderName}:`, error);
    return [];
  }
};

export const collections = [
  {
    label: "Christmas Party 2026",
    images: getAllImages("christmasparty2026"),
    descriptions:
      "Celebrate the holidays with our annual Christmas party!",
    place: 'Legazpi City, Albay'
  },
  {
    label: "Team Building 2026",
    images: getAllImages("teambuilding2026"),
    descriptions:
      "Strengthen your team bonds with our exciting team building activities.",
    place: 'Okada Paranaque City, Manila'
  },
];

export type GalleryCollection = (typeof collections)[number];