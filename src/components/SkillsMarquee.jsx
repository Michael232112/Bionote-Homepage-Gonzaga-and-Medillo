import React from 'react';

const StarIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="#ffac25"
    stroke="#ffac25"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
  </svg>
);

const CircleIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="black"
    stroke="black"
    strokeWidth="1.5"
  >
    <circle cx="12" cy="12" r="10" />
  </svg>
);

const SkillsMarquee = () => {
  const skills = [
    { text: 'VIDEO EDITING', outline: true },
    { text: 'GRAPHIC DESIGN', outline: false },
    { text: 'WEB DESIGN', outline: true },
    { text: 'COPYWRITING', outline: false },
    { text: 'BRANDING', outline: true },
  ];

  return (
    <div className="col-span-1 md:col-span-12 py-10 overflow-hidden relative">
      {/* Gradient Fades */}
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-cream to-transparent z-10"></div>
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-cream to-transparent z-10"></div>

      {/* Scrolling Content */}
      <div className="flex gap-12 whitespace-nowrap animate-scroll items-center">
        {/* First set */}
        {skills.map((skill, index) => (
          <React.Fragment key={index}>
            <span
              className={`text-5xl md:text-7xl font-bold tight-spacing ${
                skill.outline
                  ? 'text-transparent stroke-text'
                  : 'text-black'
              }`}
            >
              {skill.text}
            </span>
            {index % 2 === 0 ? <StarIcon /> : <CircleIcon />}
          </React.Fragment>
        ))}

        {/* Duplicate for seamless loop */}
        {skills.map((skill, index) => (
          <React.Fragment key={`dup-${index}`}>
            <span
              className={`text-5xl md:text-7xl font-bold tight-spacing ${
                skill.outline
                  ? 'text-transparent stroke-text'
                  : 'text-black'
              }`}
            >
              {skill.text}
            </span>
            {index % 2 === 0 ? <StarIcon /> : <CircleIcon />}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default SkillsMarquee;
