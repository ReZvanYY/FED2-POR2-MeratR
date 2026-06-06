import React from "react";
import { Link } from "react-router-dom";
import { projectData } from "../types/FeaturedProjects";

export const FeaturedProjects: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {projectData.map((project) => (
          <article 
            key={project.id} 
            className="border border-white/10 bg-black hover:border-red-500/50 transition-colors duration-300 flex flex-col group overflow-hidden"
          >
            {/* Image Section */}
            <div className="aspect-video relative overflow-hidden border-b border-white/10">
              <img
                src={project.imageUrl}
                alt={project.imageAlt}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              {/* Subtle red overlay on hover */}
              <div aria-hidden="true" className="absolute inset-0 bg-red-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            </div>

            {/* Text & Content Section */}
            <div className="p-6 flex flex-col grow">
              <h3 className="text-xl font-bold mb-4">{project.title}</h3>
              
              {/*  descriptions grid look */}
              <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-10">
                {project.description}
              </p>

              {/* Technologies Tags - Showing a maximum of 6 to keep the card clean */}
              <ul aria-label="Core technologies" className="flex flex-wrap gap-2 mb-8 list-none p-0 mt-4">
                {project.technologies.slice(0, 6).map((tech) => (
                  <li key={tech} className="bg-white/10 px-2 py-1 rounded-sm text-[0.6rem] font-bold text-gray-300 tracking-wider">
                    {tech}
                  </li>
                ))}
                {project.technologies.length > 6 && (
                  <li className="bg-white/10 px-2 py-1 rounded-sm text-[0.6rem] font-bold text-gray-300 tracking-wider">
                    +{project.technologies.length - 6}
                  </li>
                )}
              </ul>

              {/* Action Button aligned to bottom */}
              <Link
                to={`/projects/${project.id}`}
                aria-label={`View details for ${project.title}`}
                className="block w-full text-center border border-white/20 px-4 py-3 hover:bg-white hover:text-black transition-colors text-xs font-semibold tracking-wider mt-auto"
              >
                VIEW DETAILS
              </Link>
            </div>
          </article>
        ))}

      </div>
    </div>
  );
};