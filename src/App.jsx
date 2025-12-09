import React from 'react';
import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutCard from './components/AboutCard';
import EducationCard from './components/EducationCard';
import InterestsCard from './components/InterestsCard';
import SkillsMarquee from './components/SkillsMarquee';
import FeaturedProject from './components/FeaturedProject';
import ExperienceCard from './components/ExperienceCard';
import Footer from './components/Footer';

function App() {
  return (
    <div className="text-[#111111] antialiased overflow-x-hidden">
      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="relative pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
        {/* Hero Section */}
        <Hero />

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* About Card */}
          <AboutCard />

          {/* Profile / Education Column */}
          <div className="col-span-1 md:col-span-5 flex flex-col gap-6">
            {/* Education Card */}
            <EducationCard />

            {/* Interests Card */}
            <InterestsCard />
          </div>

          {/* Skills Marquee */}
          <SkillsMarquee />

          {/* Experience */}
          <ExperienceCard />

          {/* Featured Project */}
          <FeaturedProject />
        </div>

        {/* Footer */}
        <Footer />
      </main>
    </div>
  );
}

export default App;
