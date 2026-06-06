import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { projectData } from "../types/FeaturedProjects";

const ProjectDetails: React.FC = () => {
  // Grab the dynamic ID from the URL to determine which project to display. This allows us to create a single case study template that can render different content based on the project selected by the user from the projects listing page.
  const { id } = useParams<{ id: string }>();

  // Find the specific project that matches the ID from the URL parameters. This allows us to display the correct case study based on the user's selection from the projects listing page. If no project matches the ID, we will handle that case with a fallback UI.
  const project = projectData.find((p) => p.id === id);

  // Always scroll to top when this page mounts to ensure users start at the beginning of the case study.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Fallback UI if someone types a wrong URL or the project doesn't exist. This ensures we don't show a blank page and instead guide users back to the projects listing.
  if (!project) {
    return (
      <main className="bg-black text-white font-montserrat min-h-screen flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl font-black mb-4">Project Not Found</h1>
        <p className="text-gray-400 mb-8">
          The case study you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/projects"
          className="border border-white/20 px-8 py-3 hover:bg-white hover:text-black transition-colors font-semibold tracking-wider text-sm">
          RETURN TO PROJECTS
        </Link>
      </main>
    );
  }

  return (
    <main className="bg-black text-white font-montserrat w-full min-h-screen pb-32">
      {/* Hero Image */}
      <section
        aria-label="Project Hero Image"
        className="w-full h-[50vh] md:h-[60vh] bg-zinc-900 relative border-b border-white/10">
        <img
          src={project.imageUrl}
          alt={project.imageAlt}
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black to-transparent"></div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-10">
        {/* Navigation & Header */}
        <div className="mb-16">
          <Link
            to="/projects"
            className="text-gray-400 hover:text-white transition-colors text-xs font-bold tracking-widest uppercase flex items-center gap-2 mb-8">
            <span aria-hidden="true">&larr;</span> Back to Projects
          </Link>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 leading-tight drop-shadow-lg">
            {project.title}
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl font-light leading-relaxed">
            {project.caption}
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-24">
          {/* The Narrative */}
          <article className="lg:col-span-2 space-y-16">
            <section aria-labelledby="overview-heading">
              <h2
                id="overview-heading"
                className="text-2xl font-black mb-6 flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="w-8 h-0.5 bg-red-600"></span>
                Overview
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed font-light">
                {project.overview}
              </p>
            </section>

            <section aria-labelledby="challenge-heading">
              <h2
                id="challenge-heading"
                className="text-2xl font-black mb-6 flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="w-8 h-0.5 bg-red-600"></span>
                The Challenge
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed font-light">
                {project.challenge}
              </p>
            </section>

            <section aria-labelledby="solution-heading">
              <h2
                id="solution-heading"
                className="text-2xl font-black mb-6 flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="w-8 h-0.5 bg-red-600"></span>
                The Solution
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed font-light">
                {project.solution}
              </p>
            </section>
          </article>

          {/* Metadata & Links Sidebar */}
          <aside className="space-y-12 bg-zinc-950 p-8 border border-white/10 h-fit">
            {/* Meta Data */}
            <div className="space-y-6 border-b border-white/10 pb-8">
              <div>
                <h3 className="text-xs text-gray-500 font-bold tracking-widest uppercase mb-1">
                  Client / Context
                </h3>
                <p className="font-semibold text-lg">{project.client}</p>
              </div>
              <div>
                <h3 className="text-xs text-gray-500 font-bold tracking-widest uppercase mb-1">
                  Year
                </h3>
                <p className="font-semibold text-lg">{project.year}</p>
              </div>
            </div>

            {/* Technologies */}
            <div className="border-b border-white/10 pb-8">
              <h3 className="text-xs text-gray-500 font-bold tracking-widest uppercase mb-4">
                Technologies
              </h3>
              <ul
                aria-label="Technologies used"
                className="flex flex-wrap gap-2 list-none p-0">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="bg-white/10 px-3 py-1.5 rounded-sm text-xs font-bold text-gray-200 tracking-wider">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Links */}
            <div className="flex flex-col gap-4">
              <a
                href={project.LiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-black text-center font-bold px-6 py-4 rounded-none hover:bg-red-600 hover:text-white transition-colors tracking-widest text-sm">
                VIEW LIVE PROJECT
              </a>
              <a
                href={project.RepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/20 text-center font-bold px-6 py-4 hover:border-red-600 hover:bg-red-600/10 transition-colors tracking-widest text-sm">
                VIEW REPOSITORY
              </a>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default ProjectDetails;
