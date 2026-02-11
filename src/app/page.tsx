import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-surface-dark text-white flex flex-col">
      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 relative overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px] pointer-events-none" />

        {/* Logo */}
        <div className="flex items-center gap-3 mb-8 z-10">
          <span className="text-4xl">⚡</span>
          <span className="font-bold text-2xl tracking-tight text-white/90">
            Super Kid Creator
          </span>
        </div>

        {/* Hero images preview */}
        <div className="flex items-end gap-3 mb-10 z-10">
          <div className="w-20 h-28 sm:w-24 sm:h-32 rounded-xl overflow-hidden border-2 border-white/10 -rotate-6 shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/superheroes/Josh_rossi_8_year_old_superhero_named_firegirl_movie_poster_ful_b2fc04d4-dde8-41a6-8509-b16b6edc1aa0.png"
              alt="Fire Girl Hero"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-28 h-36 sm:w-32 sm:h-44 rounded-xl overflow-hidden border-2 border-primary/40 shadow-2xl shadow-primary/20 z-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/superheroes/Josh_rossi_8_year_old_super_hero_with_Liquid_Metal_suite_manipu_8f0f8e99-90a8-4179-a60a-cc4c6002bd08.png"
              alt="Liquid Metal Hero"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-20 h-28 sm:w-24 sm:h-32 rounded-xl overflow-hidden border-2 border-white/10 rotate-6 shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/superheroes/Josh_rossi_a_green_superhero_gangster_kid_male_hes_surfing_on_a_768e02f6-7ba7-4aa3-a5b0-287b0f7413a4.png"
              alt="Green Surfer Hero"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl font-extrabold text-center mb-4 z-10 leading-tight">
          Turn Your Kid Into a{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-accent">
            Superhero
          </span>
        </h1>
        <p className="text-lg sm:text-xl text-white/50 text-center max-w-md mb-12 z-10">
          Upload your photos, customize your look, and choose your hero identity.
        </p>

        {/* Single CTA Button */}
        <Link
          href="/upload"
          className="z-10 group relative inline-flex items-center justify-center gap-3 px-12 py-5 bg-gradient-to-r from-primary to-primary-light text-white rounded-2xl font-bold text-xl shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all hover:-translate-y-1 hover:scale-105"
        >
          Get Started
          <svg
            className="w-6 h-6 transition-transform group-hover:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
            />
          </svg>
        </Link>
      </main>

      {/* Footer */}
      <footer className="px-6 py-6 text-center text-sm text-white/20">
        <p>Super Kid Creator &bull; Made with love for little heroes everywhere</p>
      </footer>
    </div>
  );
}
