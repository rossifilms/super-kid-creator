"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useHeroFlowStore } from "@/store/hero-flow-store";

const heroes = [
  {
    id: "power-hero",
    name: "Power Hero",
    image:
      "/superheroes/Josh_rossi_6_year_old_superhero_unique_A_logo_on_chest_lifting__53563cda-0c46-48dd-b23e-302c2b02dc59.png",
  },
  {
    id: "power-hero-2",
    name: "Power Hero II",
    image:
      "/superheroes/Josh_rossi_6_year_old_superhero_unique_A_logo_on_chest_lifting__9351ba77-f191-4cff-b1e3-802eff38b090.png",
  },
  {
    id: "liquid-metal",
    name: "Liquid Metal",
    image:
      "/superheroes/Josh_rossi_8_year_old_super_hero_with_Liquid_Metal_suite_manipu_8f0f8e99-90a8-4179-a60a-cc4c6002bd08.png",
  },
  {
    id: "liquid-metal-2",
    name: "Liquid Metal II",
    image:
      "/superheroes/Josh_rossi_8_year_old_super_hero_with_Liquid_Metal_suite_manipu_ef6aa56b-7e5b-443d-bc8c-0d67b4f50374.png",
  },
  {
    id: "fish-girl",
    name: "Fish Girl",
    image:
      "/superheroes/Josh_rossi_8_year_old_superhero_called_fish_girl_full_body_phot_3d55f742-a02f-4d9c-8ac3-acd0970506c3.png",
  },
  {
    id: "fish-girl-2",
    name: "Fish Girl II",
    image:
      "/superheroes/Josh_rossi_8_year_old_superhero_called_fish_girl_full_body_phot_96899136-26b5-4649-be07-453180eb255c.png",
  },
  {
    id: "fire-girl",
    name: "Fire Girl",
    image:
      "/superheroes/Josh_rossi_8_year_old_superhero_named_firegirl_movie_poster_ful_b2fc04d4-dde8-41a6-8509-b16b6edc1aa0.png",
  },
  {
    id: "super-suit-1",
    name: "Super Suit",
    image:
      "/superheroes/Josh_rossi_8_year_old_superhero_with_a_supersuit_movie_poster_f_45a9b283-447c-4da1-8984-febb18319e69.png",
  },
  {
    id: "super-suit-2",
    name: "Super Suit II",
    image:
      "/superheroes/Josh_rossi_8_year_old_superhero_with_a_supersuit_movie_poster_f_46fc2160-13b4-45cb-ac6e-c28fa9814357.png",
  },
  {
    id: "super-suit-3",
    name: "Super Suit III",
    image:
      "/superheroes/Josh_rossi_8_year_old_superhero_with_a_supersuit_movie_poster_f_9330368a-6003-414b-a135-80a379cb496e.png",
  },
  {
    id: "super-suit-4",
    name: "Super Suit IV",
    image:
      "/superheroes/Josh_rossi_8_year_old_superhero_with_a_supersuit_movie_poster_f_9ce56707-2a1e-46ee-bcb2-91e2d235f91f.png",
  },
  {
    id: "super-suit-5",
    name: "Super Suit V",
    image:
      "/superheroes/Josh_rossi_8_year_old_superhero_with_a_supersuit_movie_poster_f_c0dd3ee6-21a6-46a6-a964-2551836f7754.png",
  },
  {
    id: "super-suit-6",
    name: "Super Suit VI",
    image:
      "/superheroes/Josh_rossi_8_year_old_superhero_with_a_supersuit_movie_poster_f_d955fae6-eb8d-4b5a-8919-aa49d3eecadb.png",
  },
  {
    id: "planet-blaster",
    name: "Planet Blaster",
    image:
      "/superheroes/Josh_rossi_a_10_year_old_male_kid_superhero_blasting_a_planet_i_1148103b-d71f-4201-9211-247007001751.png",
  },
  {
    id: "planet-blaster-2",
    name: "Planet Blaster II",
    image:
      "/superheroes/Josh_rossi_a_10_year_old_male_kid_superhero_blasting_a_planet_i_cb0ea9b3-b905-442f-8766-ae49d7e378ca.png",
  },
  {
    id: "green-surfer",
    name: "Green Surfer",
    image:
      "/superheroes/Josh_rossi_a_green_superhero_gangster_kid_male_hes_surfing_on_a_768e02f6-7ba7-4aa3-a5b0-287b0f7413a4.png",
  },
  {
    id: "purple-destroyer",
    name: "Purple Destroyer",
    image:
      "/superheroes/Josh_rossi_a_purple_superhero_gangster_kid_male_hes_destroying__a9c6b17e-7b7b-4a34-bddf-48ee5f266505.png",
  },
  {
    id: "purple-destroyer-2",
    name: "Purple Destroyer II",
    image:
      "/superheroes/Josh_rossi_a_purple_superhero_gangster_kid_male_hes_destroying__aaab3790-f150-4fef-abf4-a39e2d6ed668.png",
  },
  {
    id: "flying-crasher",
    name: "Flying Crasher",
    image:
      "/superheroes/Josh_rossi_boy_superhero_flying_into_a_building_and_crashing_ph_0eb9ff9a-2743-4222-b462-0df21155f325.png",
  },
  {
    id: "mermaid",
    name: "Mermaid",
    image:
      "/superheroes/Josh_rossi_mermaid_woman_swimming_in_water_next_to_da_cave_with_a0b5d4e3-ab98-46f5-9451-89a30c7e14a6.png",
  },
];

export default function SelectHeroPage() {
  const router = useRouter();
  const [selectedHero, setSelectedHero] = useState<string | null>(null);

  const setStoreHero = useHeroFlowStore((s) => s.setSelectedHero);

  const handleFinish = () => {
    const hero = heroes.find((h) => h.id === selectedHero);
    if (hero) {
      setStoreHero(hero);
      router.push("/processing");
    }
  };

  return (
    <div className="min-h-screen bg-surface-dark text-white">
      {/* Progress Bar */}
      <div className="w-full bg-white/5">
        <div className="h-1 bg-gradient-to-r from-primary to-accent w-full transition-all" />
      </div>

      {/* Header */}
      <div className="max-w-5xl mx-auto px-6 pt-10 pb-6">
        <button
          onClick={() => router.back()}
          className="text-white/40 hover:text-white/70 transition-colors text-sm flex items-center gap-1 mb-8"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Back
        </button>

        <p className="text-primary-light text-sm font-semibold tracking-wide uppercase mb-2">
          Step 3 of 3
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">
          Choose Your Superhero
        </h1>
        <p className="text-white/40 text-lg">
          Pick the hero you want to become. Tap to select.
        </p>
      </div>

      {/* Hero Grid */}
      <div className="max-w-5xl mx-auto px-6 pb-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {heroes.map((hero) => (
            <button
              key={hero.id}
              onClick={() => setSelectedHero(hero.id)}
              className={`group relative rounded-2xl overflow-hidden border-2 transition-all aspect-[3/4] ${
                selectedHero === hero.id
                  ? "border-primary shadow-xl shadow-primary/30 scale-[1.02]"
                  : "border-white/5 hover:border-white/20 hover:shadow-lg"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={hero.image}
                alt={hero.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform group-hover:scale-105"
                loading="lazy"
              />

              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

              {/* Name */}
              <div className="absolute bottom-0 inset-x-0 p-4">
                <p className="font-bold text-white text-sm">{hero.name}</p>
              </div>

              {/* Selected checkmark */}
              {selectedHero === hero.id && (
                <div className="absolute top-3 right-3 w-9 h-9 bg-primary rounded-full flex items-center justify-center shadow-lg">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="max-w-5xl mx-auto px-6 pb-12">
        <button
          onClick={handleFinish}
          disabled={!selectedHero}
          className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all ${
            selectedHero
              ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-0.5"
              : "bg-white/5 text-white/20 cursor-not-allowed"
          }`}
        >
          Create My Superhero
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
          </svg>
        </button>
        {!selectedHero && (
          <p className="text-center text-white/20 text-sm mt-3">
            Select a hero to continue
          </p>
        )}
      </div>
    </div>
  );
}
