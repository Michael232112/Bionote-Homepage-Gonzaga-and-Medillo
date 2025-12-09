import React from 'react';

const Hero = () => {
  return (
    <header className="relative mb-24 md:mb-32">
      {/* Spinning Badge */}
      <div className="absolute top-0 right-4 md:right-12 z-10 hidden md:block animate-spin-slow">
        <svg viewBox="0 0 100 100" width="100" height="100">
          <path
            id="circlePath"
            d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
            fill="transparent"
          />
          <text fontSize="11" fontWeight="bold" letterSpacing="-1px">
            <textPath
              href="#circlePath"
              className="uppercase fill-black font-bold"
            >
              Creative • Developer • Designer •
            </textPath>
          </text>
        </svg>
      </div>

      <div className="relative z-10">
        <h1 className="text-7xl md:text-9xl super-tight leading-[0.85] font-bold text-black mb-6">
          MICHAEL<br />
          <span className="pl-2 md:pl-20">THOMAS</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 font-normal tracking-tight mt-8 max-w-xl leading-tight">
          Visual storyteller & technical creative engineering experiences that
          people remember, not just scroll past.
        </p>
      </div>

      {/* Orange Smiley Decoration */}
      <div className="absolute -top-10 right-0 md:right-1/4 -z-0 opacity-90 rotate-12">
        <svg
          width="200"
          height="200"
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-32 h-32 md:w-56 md:h-56"
        >
          <circle cx="100" cy="100" r="95" stroke="#ffac25" strokeWidth="8" />
          <path
            d="M60 70C60 70 65 60 75 60C85 60 90 70 90 70"
            stroke="#ffac25"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M110 70C110 70 115 60 125 60C135 60 140 70 140 70"
            stroke="#ffac25"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M50 120C50 120 80 150 150 120"
            stroke="#ffac25"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </header>
  );
};

export default Hero;
