import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { projectData } from "../types/FeaturedProjects";

// This code defines the Projects page component for a portfolio website. It imports necessary dependencies, including React, useEffect for lifecycle management, Link for navigation, and projectData which contains information about the projects to be displayed. The component uses useEffect to scroll to the top of the page when it mounts, ensuring a consistent user experience. The main content of the page includes a header section with a title and description, followed by a grid layout that maps over the projectData array to display individual project cards. Each card includes an image, title, description, technology tags, and a link to view more details about the project. The design emphasizes a clean and modern aesthetic with responsive styling and interactive hover effects.
const Projects: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-black text-white font-montserrat w-full min-h-screen pt-12 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        
        {/* Page Header */}
        <div className="mb-16 md:mb-24 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6">
            All <span className="text-transparent bg-clip-text bg-linear-to-r from-white to-red-400">Projects</span>
          </h1>
          <div aria-hidden="true" className="w-16 h-1 bg-red-600 mb-8"></div>
          <p className="text-gray-200 text-lg md:text-xl font-light max-w-2xl leading-relaxed">
            A comprehensive look at my development history, featuring high-end platforms, complex API integrations, and component-driven architecture.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectData.map((project) => (
            <article 
              key={project.id} 
              className="border border-white/10 bg-zinc-950 hover:border-red-500/50 transition-colors duration-300 flex flex-col group overflow-hidden"
            >
              {/* Image Section */}
              <div role="img" aria-label={project.imageAlt} className="aspect-video relative overflow-hidden border-b border-white/10 bg-black">
                <img
                  src={project.imageUrl}
                  alt=""
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-red-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>

              {/* Text & Content Section */}
              <div className="p-8 flex flex-col grow">
                
                <div className="flex justify-between items-start mb-4 gap-4">
                  <h2 className="text-2xl font-bold">{project.title}</h2>
                  <span className="text-red-500 text-xs font-bold tracking-widest pt-1 shrink-0">
                    {project.year}
                  </span>
                </div>
                
                <p className="text-gray-400 text-sm leading-relaxed mb-8 line-clamp-10">
                  {project.description}
                </p>

                {/* Technologies Tags*/}
                <ul aria-label="Core technologies" className="flex flex-wrap gap-2 mb-8 list-none p-0 mt-auto">
                  {project.technologies.slice(0, 6).map((tech) => (
                    <li key={tech} className="bg-white/10 px-2 py-1 rounded-sm text-[0.625rem] font-bold text-gray-300 tracking-wider">
                      {tech}
                    </li>
                  ))}
                  {project.technologies.length > 6 && (
                    <li className="bg-white/10 px-2 py-1 rounded-sm text-[0.625rem] font-bold text-gray-300 tracking-wider">
                      +{project.technologies.length - 6}
                    </li>
                  )}
                </ul>

                {/* Action Button aligned to bottom */}
                <Link
                  to={`/projects/${project.id}`}
                  aria-label={`View detailed case study for ${project.title}`}
                  className="block w-full text-center border border-white/20 bg-black px-4 py-4 hover:bg-white hover:text-black transition-colors text-xs font-bold tracking-widest mt-auto"
                >
                  VIEW CASE STUDY
                </Link>

              </div>
            </article>
          ))}
        </div>

      </div>
    </main>
  );
};

export default Projects;