import React from "react";
import { Link } from "react-router-dom";
import { FeaturedProjects } from "../components/FeaturedProjects";

const Home: React.FC = () => {
  return (
    <main className="bg-black text-white font-montserrat w-full">
      {/* Hero Section */}
      <section
        aria-labelledby="hero-heading"
        className="min-h-[calc(100vh-73px)] flex flex-col justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="max-w-3xl space-y-6 animate-fade-in">
          <p
            className="text-red-500 font-medium tracking-widest uppercase text-sm"
            aria-hidden="true">
            Available for Projects
          </p>

          <h1
            id="hero-heading"
            className="text-5xl md:text-7xl font-black tracking-tight leading-none">
            ENGINEERING <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-white to-red-400">
              DIGITAL EXPERIENCES
            </span>
          </h1>

          <p className="text-gray-200 text-lg md:text-xl font-light max-w-xl leading-relaxed">
            Hi, I'm Merat, a Frontend Developer focused on building clean,
            modular, and performant web applications with cutting-edge user
            interfaces.
          </p>

          <div className="pt-4 flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="border border-white/20 text-white font-semibold px-8 py-3 rounded-none hover:border-red-500 hover:bg-red-500/10 transition-all duration-300 tracking-wider text-sm"
              aria-label="Get in touch with me">
              LET'S TALK
            </Link>
          </div>
        </div>
      </section>

      {/* Professional Approach */}
      <section
        aria-labelledby="methodology-heading"
        className="border-t border-white/10 py-32 bg-zinc-950 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="methodology-heading" className="text-3xl font-black mb-8">
            The Methodology
          </h2>
          <p className="text-gray-400 text-xl font-light leading-relaxed mb-8">
            The most sophisticated architecture is meaningless if it doesn't
            serve its audience. I build digital experiences by putting the user
            first designing interfaces and integrating systems that prioritize
            accessibility, performance, and real-world utility. My goal is to
            translate complex technical requirements into effortless user
            journeys.
          </p>
        </div>
      </section>

      {/* Technical Expertise */}
      <section
        aria-labelledby="expertise-heading"
        className="border-t border-white/10 py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2
              id="expertise-heading"
              className="text-3xl md:text-4xl font-black tracking-tight">
              Technical Expertise
            </h2>
            <div aria-hidden="true" className="w-12 h-1 bg-red-600 mt-4"></div>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-8 list-none p-0">
            <li className="p-8 border border-white/10 bg-black hover:border-red-500/50 transition-colors duration-300">
              <h3 className="text-xl font-bold mb-4">Frontend Architecture</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Crafting responsive, accessible, and highly performant user
                interfaces utilizing modern React, TypeScript, and utility-first
                CSS frameworks.
              </p>
            </li>
            <li className="p-8 border border-white/10 bg-black hover:border-red-500/50 transition-colors duration-300">
              <h3 className="text-xl font-bold mb-4">UI/UX Translation</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Bridging the gap between conceptual design and functional code,
                turning intricate Figma wireframes into pixel-perfect,
                interactive applications.
              </p>
            </li>
            <li className="p-8 border border-white/10 bg-black hover:border-red-500/50 transition-colors duration-300">
              <h3 className="text-xl font-bold mb-4">Performance First</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Optimized asset loading, clean component architecture, and
                lightning-fast user experiences.
              </p>
            </li>
          </ul>
        </div>
      </section>

      {/* Featured Work */}
      <section
        aria-labelledby="work-heading"
        className="border-t border-white/10 py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 flex justify-between items-end">
            <div>
              <h2
                id="work-heading"
                className="text-3xl md:text-4xl font-black tracking-tight">
                Featured Work
              </h2>
              <div
                aria-hidden="true"
                className="w-12 h-1 bg-red-600 mt-4"></div>
            </div>
            <Link
              to="/projects"
              className="hidden md:block text-sm font-semibold tracking-wider hover:text-red-500 transition-colors">
              VIEW ALL PROJECTS <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
          <FeaturedProjects />
        </div>
      </section>

      {/* Secondary CTA */}
      <section
        aria-labelledby="cta-heading"
        className="border-t border-white/10 py-32 bg-black text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            id="cta-heading"
            className="text-4xl md:text-5xl font-black tracking-tight mb-6">
            Ready to build something great?
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            Currently open for new opportunities and collaborations.
          </p>
          <Link
            to="/contact"
            aria-label="Navigate to the contact page to get in touch"
            className="inline-block bg-red-600 text-white font-semibold px-10 py-4 rounded-none hover:bg-white hover:text-black transition-all duration-300 transform tracking-wider text-sm">
            GET IN TOUCH
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Home;
