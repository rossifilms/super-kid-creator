export interface FaceSwapScene {
  id: string;
  name: string;
  description: string;
  imagePath: string;
  thumbnailPath: string;
  accentColor: string;
}

export const faceSwapScenes: FaceSwapScene[] = [
  {
    id: "classic-hero",
    name: "Classic Hero",
    description: "A mighty superhero lifting the world on their shoulders",
    imagePath: "/faceswap-scenes/classic-hero.png",
    thumbnailPath: "/faceswap-scenes/classic-hero-thumb.png",
    accentColor: "#dc2626",
  },
  {
    id: "space-ranger",
    name: "Space Ranger",
    description: "A cosmic hero blasting through the galaxy",
    imagePath: "/faceswap-scenes/space-ranger.png",
    thumbnailPath: "/faceswap-scenes/space-ranger-thumb.png",
    accentColor: "#2563eb",
  },
  {
    id: "ninja-warrior",
    name: "Ninja Warrior",
    description: "A stealthy warrior surfing through the action",
    imagePath: "/faceswap-scenes/ninja-warrior.png",
    thumbnailPath: "/faceswap-scenes/ninja-warrior-thumb.png",
    accentColor: "#16a34a",
  },
  {
    id: "power-wizard",
    name: "Power Wizard",
    description: "A mighty sorcerer unleashing devastating power",
    imagePath: "/faceswap-scenes/power-wizard.png",
    thumbnailPath: "/faceswap-scenes/power-wizard-thumb.png",
    accentColor: "#7c3aed",
  },
  {
    id: "ocean-guardian",
    name: "Ocean Guardian",
    description: "Protector of the seas with amazing aquatic powers",
    imagePath: "/faceswap-scenes/ocean-guardian.png",
    thumbnailPath: "/faceswap-scenes/ocean-guardian-thumb.png",
    accentColor: "#0891b2",
  },
  {
    id: "tech-titan",
    name: "Tech Titan",
    description: "A genius in a liquid metal super suit",
    imagePath: "/faceswap-scenes/tech-titan.png",
    thumbnailPath: "/faceswap-scenes/tech-titan-thumb.png",
    accentColor: "#ea580c",
  },
  {
    id: "fire-hero",
    name: "Fire Hero",
    description: "A blazing hero with the power of flames",
    imagePath: "/faceswap-scenes/fire-hero.png",
    thumbnailPath: "/faceswap-scenes/fire-hero-thumb.png",
    accentColor: "#ef4444",
  },
  {
    id: "super-suit",
    name: "Super Suit",
    description: "An armored hero ready for any battle",
    imagePath: "/faceswap-scenes/super-suit.png",
    thumbnailPath: "/faceswap-scenes/super-suit-thumb.png",
    accentColor: "#6366f1",
  },
  {
    id: "flying-hero",
    name: "Flying Hero",
    description: "Soaring through the city at incredible speed",
    imagePath: "/faceswap-scenes/flying-hero.png",
    thumbnailPath: "/faceswap-scenes/flying-hero-thumb.png",
    accentColor: "#0284c7",
  },
];

export function getFaceSwapScene(id: string): FaceSwapScene | undefined {
  return faceSwapScenes.find((s) => s.id === id);
}
