import React from 'react';

const EducationCard = () => {
  return (
    <div className="bg-[#111111] text-white p-8 rounded-3xl shadow-lg relative overflow-hidden flex-1 group">
      {/* Background Icon */}
      <div className="absolute -right-6 -top-6 text-accent opacity-20 transition-transform group-hover:scale-110 duration-500">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="160"
          height="160"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
          <path d="M22 10v6" />
          <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
        </svg>
      </div>

      <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-8">
        Education
      </h2>
      <div className="relative z-10">
        <h3 className="text-3xl font-bold tight-spacing text-accent">
          BSIT Student
        </h3>
        <p className="text-lg text-gray-300 mt-2 font-normal tracking-tight">
          3rd Year Undergraduate
        </p>
        <p className="text-base text-gray-500 mt-6 border-t border-gray-800 pt-6 font-normal">
          Cebu Technological University
          <br />
          Argao Campus
        </p>
      </div>
    </div>
  );
};

export default EducationCard;
