import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <div className="bg-white/60 backdrop-blur-md border border-white/40 rounded-full px-6 py-3 flex items-center gap-6 shadow-sm">
        <span className="font-bold text-sm tracking-tighter">MTMG.</span>
        <div className="h-4 w-[1px] bg-gray-400"></div>
        <a
          href="#about"
          className="font-normal text-sm text-gray-600 hover:text-black transition-colors tracking-tight"
        >
          Profile
        </a>
        <a
          href="#project"
          className="font-normal text-sm text-gray-600 hover:text-black transition-colors tracking-tight"
        >
          Work
        </a>
        <a
          href="mailto:hello@michael.com"
          className="bg-accent hover:bg-accent-hover text-white font-bold text-sm px-5 py-2 rounded-full transition-colors tracking-tight"
        >
          Let's Talk
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
