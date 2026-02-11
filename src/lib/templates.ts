export interface FaceZone {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface TemplateConfig {
  id: string;
  name: string;
  description: string;
  imagePath: string;
  thumbnailPath: string;
  faceZone: FaceZone;
  defaultBackground: string;
  accentColor: string;
}

export const templates: TemplateConfig[] = [
  {
    id: "classic-hero",
    name: "Classic Hero",
    description: "A mighty caped crusader ready to save the day",
    imagePath: "/templates/classic-hero.svg",
    thumbnailPath: "/templates/classic-hero-thumb.svg",
    faceZone: { x: 512, y: 180, width: 200, height: 240 },
    defaultBackground: "city",
    accentColor: "#dc2626",
  },
  {
    id: "space-ranger",
    name: "Space Ranger",
    description: "Blast off to adventure among the stars",
    imagePath: "/templates/space-ranger.svg",
    thumbnailPath: "/templates/space-ranger-thumb.svg",
    faceZone: { x: 512, y: 180, width: 200, height: 240 },
    defaultBackground: "space",
    accentColor: "#2563eb",
  },
  {
    id: "ninja",
    name: "Ninja",
    description: "A stealthy shadow warrior with amazing skills",
    imagePath: "/templates/ninja.svg",
    thumbnailPath: "/templates/ninja-thumb.svg",
    faceZone: { x: 512, y: 180, width: 200, height: 240 },
    defaultBackground: "dojo",
    accentColor: "#171717",
  },
  {
    id: "wizard",
    name: "Wizard",
    description: "A powerful sorcerer wielding ancient magic",
    imagePath: "/templates/wizard.svg",
    thumbnailPath: "/templates/wizard-thumb.svg",
    faceZone: { x: 512, y: 180, width: 200, height: 240 },
    defaultBackground: "castle",
    accentColor: "#7c3aed",
  },
  {
    id: "ocean-guardian",
    name: "Ocean Guardian",
    description: "Protector of the seas and all marine life",
    imagePath: "/templates/ocean-guardian.svg",
    thumbnailPath: "/templates/ocean-guardian-thumb.svg",
    faceZone: { x: 512, y: 180, width: 200, height: 240 },
    defaultBackground: "ocean",
    accentColor: "#0891b2",
  },
  {
    id: "tech-titan",
    name: "Tech Titan",
    description: "A genius inventor in a high-tech super suit",
    imagePath: "/templates/tech-titan.svg",
    thumbnailPath: "/templates/tech-titan-thumb.svg",
    faceZone: { x: 512, y: 180, width: 200, height: 240 },
    defaultBackground: "lab",
    accentColor: "#ea580c",
  },
];

export interface BackgroundConfig {
  id: string;
  name: string;
  color: string;
  imagePath?: string;
}

export const backgrounds: BackgroundConfig[] = [
  { id: "city", name: "City Skyline", color: "#1e3a5f", imagePath: "/backgrounds/city.svg" },
  { id: "space", name: "Outer Space", color: "#0f0a2e", imagePath: "/backgrounds/space.svg" },
  { id: "dojo", name: "Ancient Dojo", color: "#2d1b0e", imagePath: "/backgrounds/dojo.svg" },
  { id: "castle", name: "Magic Castle", color: "#1a0a3e", imagePath: "/backgrounds/castle.svg" },
  { id: "ocean", name: "Deep Ocean", color: "#0a2e4a", imagePath: "/backgrounds/ocean.svg" },
  { id: "lab", name: "Tech Lab", color: "#1a1a2e", imagePath: "/backgrounds/lab.svg" },
  { id: "sunset", name: "Sunset", color: "#ff6b35" },
  { id: "flames", name: "Flames", color: "#dc2626" },
  { id: "ice", name: "Ice", color: "#bfdbfe" },
  { id: "forest", name: "Forest", color: "#064e3b" },
];

export const heroFonts = [
  { id: "impact", name: "Impact", family: "Impact, sans-serif" },
  { id: "comic", name: "Comic", family: "'Comic Sans MS', cursive" },
  { id: "bold", name: "Bold", family: "Arial Black, sans-serif" },
  { id: "futuristic", name: "Futuristic", family: "'Courier New', monospace" },
];

export function getTemplate(id: string): TemplateConfig | undefined {
  return templates.find((t) => t.id === id);
}

export function getBackground(id: string): BackgroundConfig | undefined {
  return backgrounds.find((b) => b.id === id);
}
