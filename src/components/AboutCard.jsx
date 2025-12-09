import React from 'react';

const AboutCard = () => {
  return (
    <div
      id="about"
      className="col-span-1 md:col-span-7 bg-white p-8 md:p-12 rounded-3xl border border-white shadow-sm relative overflow-hidden group"
    >
      {/* Decorative corner */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-cream rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>

      <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-8">
        About
      </h2>
      <div className="space-y-6">
        <p className="text-3xl md:text-4xl font-bold tight-spacing text-black leading-none">
          I am Michael Thomas M. Gonzaga.
        </p>
        <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-normal tracking-tight">
          A multidisciplinary creative blurring the lines between design and
          code. My work sits at the intersection of aesthetic precision and
          functional utility. I don't just edit videos or design graphics; I
          curate digital environments that solve problems and elevate brands.
        </p>
      </div>
      <div className="mt-10 flex gap-3 items-center">
        <div className="h-3 w-3 rounded-full bg-accent"></div>
        <span className="text-sm font-bold text-gray-500 tracking-tight">
          Based in Argao, Cebu
        </span>
      </div>
    </div>
  );
};

export default AboutCard;
