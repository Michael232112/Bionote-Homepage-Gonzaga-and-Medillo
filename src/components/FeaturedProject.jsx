import React from 'react';

const FeaturedProject = () => {
  return (
    <div
      id="project"
      className="col-span-1 md:col-span-12 mt-4"
    >
      <div className="relative bg-white rounded-3xl p-8 md:p-16 overflow-hidden min-h-[500px] flex items-center justify-center group border border-gray-100 shadow-sm">
        {/* Background Noise Texture */}
        <div
          className="absolute inset-0 opacity-40 mix-blend-multiply pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.1'/%3E%3C/svg%3E")`,
          }}
        ></div>

        <div className="relative z-10 w-full max-w-4xl text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 bg-cream text-xs font-bold uppercase tracking-widest mb-8 text-black">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
            Featured Project
          </div>

          {/* Title */}
          <h2 className="text-6xl md:text-8xl font-bold super-tight mb-10 text-black">
            Pulse AI
          </h2>

          {/* Project Preview Image */}
          <div className="relative w-full flex justify-center my-8">
            <img
              src="/pulse-ai-hero.png"
              alt="Pulse AI Hero Section"
              className="rounded-2xl shadow-2xl border border-gray-200 max-w-full md:max-w-3xl transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          {/* CTA Button */}
          <div className="mt-16">
            <a
              href="https://pulse-ai-w44h.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-accent text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-black transition-all duration-300 shadow-lg tracking-tight hover:-translate-y-1"
            >
              View Live Site
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedProject;
