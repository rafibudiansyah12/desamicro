import type { Experience } from "@/lib/types";

export function getExperiencePhotoUrl(experience: Experience, url?: string) {
  if (url && !url.includes("/contoh-")) return url;
  const category = experience.category.toLowerCase();
  if (category.includes("kuliner")) return "/foto-kopi.jpg";
  if (category.includes("kerajinan")) return "/foto-anyaman.jpg";
  return "/foto-batik.jpg";
}
